import { MortgageCalculator } from '../components/MortgageCalculator';
import { ValuationForm } from '../components/ValuationForm';
import type { AreaUnit, CurrencyCode } from '../types/realEstate';

interface ToolsPageProps {
  currency: CurrencyCode;
  onCurrencyChange: (c: CurrencyCode) => void;
  areaUnit: AreaUnit;
  onAreaUnitChange: (u: AreaUnit) => void;
}

export function ToolsPage({
  currency,
  onCurrencyChange,
  areaUnit,
  onAreaUnitChange,
}: ToolsPageProps) {
  return (
    <div className="bg-[#F1F5F9] min-h-screen py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-slate-200">
          <div>
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#D9F0F1] text-[#0F4C5C] text-xs font-semibold mb-3">
              Financial &amp; Appraisal Suite
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-[#0F172A] tracking-tight">
              Mortgage Calculator &amp; Valuation Tools
            </h1>
            <p className="mt-3 text-sm sm:text-base text-[#64748B] max-w-2xl">
              Model monthly financing payments across currencies or request a complimentary Comparable Market Analysis for your residence.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <select
              aria-label="Tools currency"
              value={currency}
              onChange={(e) => onCurrencyChange(e.target.value as CurrencyCode)}
              className="px-4 py-2 text-xs font-semibold rounded-full border border-slate-300 bg-[#FFFDF9] text-[#0F4C5C]"
            >
              <option value="USD">USD ($)</option>
              <option value="PKR">PKR</option>
              <option value="EUR">EUR (€)</option>
              <option value="GBP">GBP (£)</option>
            </select>
            <select
              aria-label="Tools area unit"
              value={areaUnit}
              onChange={(e) => onAreaUnitChange(e.target.value as AreaUnit)}
              className="px-4 py-2 text-xs font-semibold rounded-full border border-slate-300 bg-[#FFFDF9] text-[#0F4C5C]"
            >
              <option value="Sq Ft">Sq Ft</option>
              <option value="Marla">Marla</option>
              <option value="Kanal">Kanal</option>
            </select>
          </div>
        </div>

        <MortgageCalculator currency={currency} initialPriceUSD={2_250_000} />

        <div>
          <ValuationForm currency={currency} areaUnit={areaUnit} />
        </div>
      </div>
    </div>
  );
}
