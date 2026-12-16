import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateMortgage,
  convertAreaFromSqFt,
  estimateValuationRange,
  filterAndSortProperties,
  formatArea,
  formatPrice,
  validateLeadForm,
} from './realEstateMath';
import type { PropertyFilters, PropertyListing } from '../types/realEstate';

const SAMPLE_LISTINGS: PropertyListing[] = [
  {
    id: 'p1',
    slug: 'crestview-villa',
    title: 'Crestview Limestone Villa',
    subtitle: 'Infinity pool residence',
    status: 'For Sale',
    featured: true,
    isNew: true,
    category: 'Villa',
    priceUSD: 2_400_000,
    neighborhood: 'Westlake Hills',
    city: 'Austin',
    address: '101 Ridge Way',
    bedrooms: 5,
    bathrooms: 5,
    areaSqFt: 5445,
    yearBuilt: 2024,
    parkingSpaces: 3,
    images: ['/img1.jpg'],
    description: 'Modern limestone villa.',
    amenities: ['Infinity Pool'],
    floorPlanRooms: [],
    walkScore: 72,
    nearbyHighlights: [],
    listedDate: '2026-11-15',
  },
  {
    id: 'p2',
    slug: 'skyline-penthouse',
    title: 'Skyline Residence Penthouse',
    subtitle: 'Full-floor penthouse',
    status: 'For Rent',
    featured: false,
    isNew: false,
    category: 'Penthouse',
    priceUSD: 12_500,
    neighborhood: 'Downtown Core',
    city: 'Austin',
    address: '200 Congress Ave',
    bedrooms: 3,
    bathrooms: 3.5,
    areaSqFt: 2722.5,
    yearBuilt: 2023,
    parkingSpaces: 2,
    images: ['/img2.jpg'],
    description: 'Downtown skyline views.',
    amenities: ['Private Lift'],
    floorPlanRooms: [],
    walkScore: 95,
    nearbyHighlights: [],
    listedDate: '2026-12-01',
  },
];

const DEFAULT_FILTERS: PropertyFilters = {
  query: '',
  status: 'All',
  category: 'All',
  neighborhood: 'All',
  minPriceUSD: null,
  maxPriceUSD: null,
  minBedrooms: 0,
  minBathrooms: 0,
  minAreaSqFt: null,
  savedOnly: false,
};

test('formatPrice formats USD and PKR Crore/Lac accurately', () => {
  assert.equal(formatPrice(1_500_000, 'USD'), '$1,500,000');
  assert.equal(formatPrice(10_000, 'USD', true), '$10,000 / mo');
  // 100,000 USD * 278 = 27,800,000 PKR = 2.78 Cr
  assert.equal(formatPrice(100_000, 'PKR'), 'PKR 2.78 Cr');
});

test('convertAreaFromSqFt and formatArea convert Marla and Kanal correctly', () => {
  assert.equal(Math.round(convertAreaFromSqFt(5445, 'Kanal') * 100) / 100, 1);
  assert.equal(Math.round(convertAreaFromSqFt(2722.5, 'Marla') * 10) / 10, 10);
  assert.equal(formatArea(5445, 'Kanal'), '1.00 Kanal');
  assert.equal(formatArea(2722.5, 'Marla'), '10.0 Marla');
  assert.equal(formatArea(3200, 'Sq Ft'), '3,200 Sq Ft');
});

test('calculateMortgage computes standard 30-year mortgage and handles 0% interest', () => {
  const res = calculateMortgage({
    price: 1_000_000,
    downPaymentPercent: 20,
    interestRateAnnual: 6,
    loanTermYears: 30,
    includeTaxAndInsurance: false,
  });
  assert.equal(res.downPaymentAmount, 200_000);
  assert.equal(res.loanAmount, 800_000);
  // 800k at 6% over 30y is ~$4,796.40/mo
  assert.ok(Math.abs(res.monthlyPrincipalAndInterest - 4796.4) < 1);

  const zeroRate = calculateMortgage({
    price: 600_000,
    downPaymentPercent: 50,
    interestRateAnnual: 0,
    loanTermYears: 25,
    includeTaxAndInsurance: false,
  });
  assert.equal(zeroRate.loanAmount, 300_000);
  assert.equal(zeroRate.monthlyPrincipalAndInterest, 1000);
  assert.equal(zeroRate.totalInterestPaid, 0);
});

test('filterAndSortProperties filters by status, query, bedrooms, savedOnly, and sorts', () => {
  const rentOnly = filterAndSortProperties(SAMPLE_LISTINGS, { ...DEFAULT_FILTERS, status: 'For Rent' }, 'featured');
  assert.equal(rentOnly.length, 1);
  assert.equal(rentOnly[0].id, 'p2');

  const bedFiltered = filterAndSortProperties(SAMPLE_LISTINGS, { ...DEFAULT_FILTERS, minBedrooms: 4 }, 'featured');
  assert.equal(bedFiltered.length, 1);
  assert.equal(bedFiltered[0].id, 'p1');

  const saved = filterAndSortProperties(SAMPLE_LISTINGS, { ...DEFAULT_FILTERS, savedOnly: true }, 'featured', ['p2']);
  assert.equal(saved.length, 1);
  assert.equal(saved[0].id, 'p2');

  const sortedAsc = filterAndSortProperties(SAMPLE_LISTINGS, DEFAULT_FILTERS, 'price-asc');
  assert.equal(sortedAsc[0].id, 'p2');
});

test('estimateValuationRange returns ordered positive range', () => {
  const est = estimateValuationRange({
    areaSqFt: 3500,
    bedrooms: 4,
    condition: 'Turnkey Luxury',
    propertyType: 'Villa',
  });
  assert.ok(est.lowUSD > 0 && est.highUSD > est.lowUSD);
});

test('validateLeadForm rejects invalid email/phone and accepts valid inquiries', () => {
  const bad = validateLeadForm({
    name: 'A',
    email: 'not-an-email',
    phone: '123',
    message: 'hi',
    requireMessage: true,
  });
  assert.equal(bad.valid, false);
  assert.ok(bad.errors.name && bad.errors.email && bad.errors.phone && bad.errors.message);

  const good = validateLeadForm({
    name: 'Elena Vance',
    email: 'elena@example.com',
    phone: '+1 512 555 0144',
    message: 'Interested in scheduling a private tour this Friday.',
    requireMessage: true,
  });
  assert.equal(good.valid, true);
  assert.deepEqual(good.errors, {});
});
