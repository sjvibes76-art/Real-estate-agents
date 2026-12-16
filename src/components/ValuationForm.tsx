import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import type { AreaUnit, CurrencyCode, PropertyCategory } from '../types/realEstate';
import { estimateValuationRange, formatPrice, validateLeadForm } from '../utils/realEstateMath';

interface ValuationFormProps {
  currency: CurrencyCode;
  areaUnit: AreaUnit;
}

export function ValuationForm({ currency, areaUnit }: ValuationFormProps) {
  const [address, setAddress] = useState('');
  const [propertyType, setPropertyType] = useState<PropertyCategory>('Villa');
  const [areaInput, setAreaInput] = useState(3200);
  const [unit, setUnit] = useState<AreaUnit>(areaUnit);
  const [bedrooms, setBedrooms] = useState(4);
  const [condition, setCondition] = useState<
    'Turnkey Luxury' | 'Recently Renovated' | 'Well Maintained' | 'Needs Updating'
  >('Recently Renovated');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [estimate, setEstimate] = useState<{ lowUSD: number; highUSD: number } | null>(null);

  const convertInputToSqFt = (val: number, u: AreaUnit): number => {
    if (u === 'Marla') return val * 272.25;
    if (u === 'Kanal') return val * 5445;
    return val;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const leadCheck = validateLeadForm({ name, email, phone });
    const nextErrors: Record<string, string> = { ...leadCheck.errors };
    if (address.trim().length < 5) {
      nextErrors.address = 'Please enter the property street address or neighborhood.';
    }
    if (!Number.isFinite(areaInput) || areaInput <= 0) {
      nextErrors.area = 'Please enter a valid positive area.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    const sqFt = convertInputToSqFt(areaInput, unit);
    setEstimate(
      estimateValuationRange({
        areaSqFt: sqFt,
        bedrooms,
        condition,
        propertyType,
      })
    );
  };

  if (estimate) {
    return (
      <div className="bg-[#FFFDF9] border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-[#0F4C5C] shrink-0 mt-1" strokeWidth={1.5} aria-hidden="true" />
          <div className="w-full">
            <span className="inline-block text-xs font-semibold bg-[#D9F0F1] text-[#0F4C5C] px-3 py-1 rounded-full">
              Indicative Market Valuation Ready
            </span>
            <h3 className="font-serif text-2xl font-semibold text-[#0F172A] mt-2">{address}</h3>
            <div className="mt-5 p-6 rounded-2xl bg-[#0F4C5C] text-white">
              <span className="text-xs text-[#D9F0F1] block">Estimated Market Range</span>
              <p className="font-serif text-2xl sm:text-3xl font-bold text-white mt-1 tabular-nums">
                {formatPrice(estimate.lowUSD, currency)} – {formatPrice(estimate.highUSD, currency)}
              </p>
              <p className="text-xs text-white/80 mt-2">
                Prepared for {name} · {bedrooms} Beds · {areaInput} {unit} · {condition}
              </p>
            </div>
            <p className="text-sm text-[#64748B] mt-4 leading-relaxed">
              Senior Listing Strategist Elena Vance will follow up at <strong className="text-[#0F4C5C]">{email}</strong> with a custom Comparable Market Analysis (CMA) tailored to recent street-level closings.
            </p>
            <button
              type="button"
              onClick={() => setEstimate(null)}
              className="mt-4 text-xs font-semibold text-[#0F4C5C] underline hover:text-[#FF6B4A] cursor-pointer"
            >
              Calculate another property valuation
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="bg-[#FFFDF9] border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5 shadow-sm">
      <div>
        <h3 className="font-serif text-2xl font-semibold text-[#0F172A]">Free Home Valuation</h3>
        <p className="text-sm text-[#64748B] mt-1">
          Receive an instant indicative range plus a bespoke Comparable Market Analysis from our listing desk.
        </p>
      </div>

      <div>
        <label htmlFor="val-address" className="block text-xs font-semibold text-[#0F172A] mb-1">
          Property Street Address or Sector
        </label>
        <input
          id="val-address"
          type="text"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="e.g. 1402 Cliffside Overlook Drive, Westlake Hills"
          className={`w-full px-4 py-2.5 text-sm rounded-xl border bg-white text-[#0F172A] focus:outline-none ${
            errors.address ? 'border-[#D94426]' : 'border-slate-300 focus:border-[#0F4C5C]'
          }`}
        />
        {errors.address && (
          <p className="mt-1 text-xs text-[#C43B20] flex items-center gap-1" role="alert">
            <AlertCircle className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
            {errors.address}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label htmlFor="val-type" className="block text-xs font-semibold text-[#0F172A] mb-1">
            Property Type
          </label>
          <select
            id="val-type"
            value={propertyType}
            onChange={(e) => setPropertyType(e.target.value as PropertyCategory)}
            className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-white text-[#0F172A]"
          >
            <option value="Villa">Villa</option>
            <option value="Estate">Estate</option>
            <option value="Penthouse">Penthouse</option>
            <option value="Townhouse">Townhouse</option>
            <option value="Apartment">Apartment</option>
            <option value="Commercial">Commercial</option>
          </select>
        </div>

        <div>
          <label htmlFor="val-area" className="block text-xs font-semibold text-[#0F172A] mb-1">
            Total Area
          </label>
          <div className="flex">
            <input
              id="val-area"
              type="number"
              min={1}
              value={areaInput}
              onChange={(e) => setAreaInput(Number(e.target.value))}
              className="w-full px-3 py-2.5 text-sm rounded-l-xl border border-slate-300 bg-white text-[#0F172A] tabular-nums"
            />
            <select
              aria-label="Valuation area unit"
              value={unit}
              onChange={(e) => setUnit(e.target.value as AreaUnit)}
              className="px-2.5 py-2.5 text-xs rounded-r-xl border border-l-0 border-slate-300 bg-[#F1F5F9] text-[#0F4C5C] font-semibold"
            >
              <option value="Sq Ft">Sq Ft</option>
              <option value="Marla">Marla</option>
              <option value="Kanal">Kanal</option>
            </select>
          </div>
          {errors.area && <p className="mt-1 text-xs text-[#C43B20]">{errors.area}</p>}
        </div>

        <div>
          <label htmlFor="val-beds" className="block text-xs font-semibold text-[#0F172A] mb-1">
            Bedrooms
          </label>
          <select
            id="val-beds"
            value={bedrooms}
            onChange={(e) => setBedrooms(Number(e.target.value))}
            className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-white text-[#0F172A]"
          >
            {[1, 2, 3, 4, 5, 6, 7].map((n) => (
              <option key={n} value={n}>
                {n} {n === 1 ? 'Bedroom' : 'Bedrooms'}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="val-cond" className="block text-xs font-semibold text-[#0F172A] mb-1">
            Condition
          </label>
          <select
            id="val-cond"
            value={condition}
            onChange={(e) => setCondition(e.target.value as typeof condition)}
            className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-white text-[#0F172A]"
          >
            <option value="Turnkey Luxury">Turnkey Luxury</option>
            <option value="Recently Renovated">Recently Renovated</option>
            <option value="Well Maintained">Well Maintained</option>
            <option value="Needs Updating">Needs Updating</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-slate-100">
        <div>
          <label htmlFor="val-name" className="block text-xs font-semibold text-[#0F172A] mb-1">
            Your Name
          </label>
          <input
            id="val-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full name"
            className={`w-full px-4 py-2.5 text-sm rounded-xl border bg-white ${
              errors.name ? 'border-[#D94426]' : 'border-slate-300'
            }`}
          />
          {errors.name && <p className="mt-1 text-xs text-[#C43B20]">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="val-email" className="block text-xs font-semibold text-[#0F172A] mb-1">
            Email Address
          </label>
          <input
            id="val-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.com"
            className={`w-full px-4 py-2.5 text-sm rounded-xl border bg-white ${
              errors.email ? 'border-[#D94426]' : 'border-slate-300'
            }`}
          />
          {errors.email && <p className="mt-1 text-xs text-[#C43B20]">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="val-phone" className="block text-xs font-semibold text-[#0F172A] mb-1">
            Phone Number
          </label>
          <input
            id="val-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+1 512 555 0194"
            className={`w-full px-4 py-2.5 text-sm rounded-xl border bg-white ${
              errors.phone ? 'border-[#D94426]' : 'border-slate-300'
            }`}
          />
          {errors.phone && <p className="mt-1 text-xs text-[#C43B20]">{errors.phone}</p>}
        </div>
      </div>

      <button
        type="submit"
        className="w-full sm:w-auto px-7 py-3 rounded-full bg-[#FF6B4A] hover:bg-[#F05A38] text-[#0F172A] font-semibold text-sm transition-colors cursor-pointer shadow-sm"
      >
        Request Free Valuation Report
      </button>
    </form>
  );
}
