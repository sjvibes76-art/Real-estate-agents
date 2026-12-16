import type { AreaUnit, CurrencyCode, PropertyFilters, PropertyListing, SortOption } from '../types/realEstate';

const CURRENCY_RATES_FROM_USD: Record<CurrencyCode, number> = {
  USD: 1,
  PKR: 278,
  EUR: 0.92,
  GBP: 0.79,
};

const SQFT_PER_MARLA = 272.25;
const SQFT_PER_KANAL = 5445;

export function convertPriceFromUSD(amountUSD: number, currency: CurrencyCode): number {
  const safeAmount = Number.isFinite(amountUSD) && amountUSD > 0 ? amountUSD : 0;
  return safeAmount * CURRENCY_RATES_FROM_USD[currency];
}

export function formatPrice(amountUSD: number, currency: CurrencyCode, isRental = false): string {
  const converted = convertPriceFromUSD(amountUSD, currency);
  const suffix = isRental ? ' / mo' : '';

  if (currency === 'PKR') {
    if (converted >= 10_000_000) {
      const crore = converted / 10_000_000;
      return `PKR ${crore.toFixed(2)} Cr${suffix}`;
    }
    if (converted >= 100_000) {
      const lac = converted / 100_000;
      return `PKR ${lac.toFixed(1)} Lac${suffix}`;
    }
    return `PKR ${Math.round(converted).toLocaleString('en-US')}${suffix}`;
  }

  const symbolMap: Record<Exclude<CurrencyCode, 'PKR'>, string> = {
    USD: '$',
    EUR: '€',
    GBP: '£',
  };

  return `${symbolMap[currency]}${Math.round(converted).toLocaleString('en-US')}${suffix}`;
}

export function convertAreaFromSqFt(areaSqFt: number, unit: AreaUnit): number {
  const safeSqFt = Number.isFinite(areaSqFt) && areaSqFt > 0 ? areaSqFt : 0;
  switch (unit) {
    case 'Marla':
      return safeSqFt / SQFT_PER_MARLA;
    case 'Kanal':
      return safeSqFt / SQFT_PER_KANAL;
    case 'Sq Ft':
    default:
      return safeSqFt;
  }
}

export function formatArea(areaSqFt: number, unit: AreaUnit): string {
  const converted = convertAreaFromSqFt(areaSqFt, unit);
  if (unit === 'Sq Ft') {
    return `${Math.round(converted).toLocaleString('en-US')} Sq Ft`;
  }
  if (unit === 'Marla') {
    return `${converted.toFixed(1)} Marla`;
  }
  return `${converted.toFixed(2)} Kanal`;
}

export interface MortgageInput {
  price: number;
  downPaymentPercent: number;
  interestRateAnnual: number;
  loanTermYears: number;
  includeTaxAndInsurance?: boolean;
}

export interface MortgageResult {
  loanAmount: number;
  downPaymentAmount: number;
  monthlyPrincipalAndInterest: number;
  monthlyTaxAndInsurance: number;
  totalMonthlyPayment: number;
  totalInterestPaid: number;
  totalLoanCost: number;
}

export function calculateMortgage(input: MortgageInput): MortgageResult {
  const price = Math.max(0, Number.isFinite(input.price) ? input.price : 0);
  const downPct = Math.min(95, Math.max(0, Number.isFinite(input.downPaymentPercent) ? input.downPaymentPercent : 20));
  const rateAnnual = Math.max(0, Number.isFinite(input.interestRateAnnual) ? input.interestRateAnnual : 0);
  const years = Math.min(40, Math.max(1, Number.isFinite(input.loanTermYears) ? input.loanTermYears : 30));

  const downPaymentAmount = price * (downPct / 100);
  const loanAmount = Math.max(0, price - downPaymentAmount);
  const numPayments = years * 12;
  const monthlyRate = rateAnnual / 100 / 12;

  let monthlyPI = 0;
  if (loanAmount > 0) {
    if (monthlyRate === 0) {
      monthlyPI = loanAmount / numPayments;
    } else {
      const factor = Math.pow(1 + monthlyRate, numPayments);
      monthlyPI = (loanAmount * (monthlyRate * factor)) / (factor - 1);
    }
  }

  // Standard 1.25% annual property tax + 0.35% homeowner insurance estimate
  const monthlyTaxAndInsurance = input.includeTaxAndInsurance ? (price * 0.016) / 12 : 0;
  const totalLoanCost = monthlyPI * numPayments;
  const totalInterestPaid = Math.max(0, totalLoanCost - loanAmount);

  return {
    loanAmount,
    downPaymentAmount,
    monthlyPrincipalAndInterest: monthlyPI,
    monthlyTaxAndInsurance,
    totalMonthlyPayment: monthlyPI + monthlyTaxAndInsurance,
    totalInterestPaid,
    totalLoanCost,
  };
}

export interface ValuationEstimateInput {
  areaSqFt: number;
  bedrooms: number;
  condition: 'Turnkey Luxury' | 'Recently Renovated' | 'Well Maintained' | 'Needs Updating';
  propertyType: 'Villa' | 'Penthouse' | 'Townhouse' | 'Estate' | 'Apartment' | 'Commercial';
}

export function estimateValuationRange(input: ValuationEstimateInput): { lowUSD: number; highUSD: number } {
  const safeArea = Math.max(400, Number.isFinite(input.areaSqFt) ? input.areaSqFt : 2000);
  const basePerSqFt: Record<ValuationEstimateInput['propertyType'], number> = {
    Villa: 540,
    Penthouse: 720,
    Townhouse: 460,
    Estate: 610,
    Apartment: 410,
    Commercial: 390,
  };
  const conditionMult: Record<ValuationEstimateInput['condition'], number> = {
    'Turnkey Luxury': 1.22,
    'Recently Renovated': 1.1,
    'Well Maintained': 1.0,
    'Needs Updating': 0.85,
  };

  const bedroomBonus = Math.max(0, input.bedrooms - 2) * 35_000;
  const mid = safeArea * basePerSqFt[input.propertyType] * conditionMult[input.condition] + bedroomBonus;
  return {
    lowUSD: Math.round((mid * 0.94) / 1000) * 1000,
    highUSD: Math.round((mid * 1.06) / 1000) * 1000,
  };
}

export function filterAndSortProperties(
  properties: PropertyListing[],
  filters: PropertyFilters,
  sortBy: SortOption,
  savedIds: string[] = []
): PropertyListing[] {
  const q = filters.query.trim().toLowerCase();

  const filtered = properties.filter((item) => {
    if (filters.savedOnly && !savedIds.includes(item.id)) {
      return false;
    }
    if (filters.status !== 'All' && item.status !== filters.status) {
      return false;
    }
    if (filters.category !== 'All' && item.category !== filters.category) {
      return false;
    }
    if (filters.neighborhood && filters.neighborhood !== 'All' && item.neighborhood !== filters.neighborhood) {
      return false;
    }
    if (q) {
      const haystack = `${item.title} ${item.neighborhood} ${item.city} ${item.address} ${item.category}`.toLowerCase();
      if (!haystack.includes(q)) {
        return false;
      }
    }
    if (filters.minPriceUSD !== null && item.priceUSD < filters.minPriceUSD) {
      return false;
    }
    if (filters.maxPriceUSD !== null && item.priceUSD > filters.maxPriceUSD) {
      return false;
    }
    if (filters.minBedrooms > 0 && item.bedrooms < filters.minBedrooms) {
      return false;
    }
    if (filters.minBathrooms > 0 && item.bathrooms < filters.minBathrooms) {
      return false;
    }
    if (filters.minAreaSqFt !== null && item.areaSqFt < filters.minAreaSqFt) {
      return false;
    }
    return true;
  });

  const sorted = [...filtered];
  switch (sortBy) {
    case 'price-asc':
      sorted.sort((a, b) => a.priceUSD - b.priceUSD);
      break;
    case 'price-desc':
      sorted.sort((a, b) => b.priceUSD - a.priceUSD);
      break;
    case 'area-desc':
      sorted.sort((a, b) => b.areaSqFt - a.areaSqFt);
      break;
    case 'newest':
      sorted.sort((a, b) => b.listedDate.localeCompare(a.listedDate));
      break;
    case 'featured':
    default:
      sorted.sort((a, b) => {
        if (a.featured !== b.featured) return a.featured ? -1 : 1;
        return b.listedDate.localeCompare(a.listedDate);
      });
      break;
  }

  return sorted;
}

export interface LeadValidationInput {
  name: string;
  email: string;
  phone: string;
  message?: string;
  requireMessage?: boolean;
}

export interface LeadValidationResult {
  valid: boolean;
  errors: Partial<Record<'name' | 'email' | 'phone' | 'message', string>>;
}

export function validateLeadForm(input: LeadValidationInput): LeadValidationResult {
  const errors: LeadValidationResult['errors'] = {};
  const trimmedName = input.name.trim();
  const trimmedEmail = input.email.trim();
  const trimmedPhone = input.phone.trim();
  const trimmedMessage = (input.message ?? '').trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your full name.';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailPattern.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  const digitsOnly = trimmedPhone.replace(/\D/g, '');
  if (digitsOnly.length < 7 || digitsOnly.length > 15) {
    errors.phone = 'Please enter a valid phone number (7–15 digits).';
  }

  if (input.requireMessage && trimmedMessage.length < 10) {
    errors.message = 'Please share a brief note (at least 10 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
