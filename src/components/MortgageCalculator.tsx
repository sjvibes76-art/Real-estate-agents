import { useMemo, useState } from 'react';
import type { CurrencyCode } from '../types/realEstate';
import { calculateMortgage, formatPrice } from '../utils/realEstateMath';

interface MortgageCalculatorProps {
  initialPriceUSD?: number;
  currency: CurrencyCode;
  compact?: boolean;
}

export function MortgageCalculator({
  initialPriceUSD = 1_500_000,
  currency,
  compact = false,
}: MortgageCalculatorProps) {
  const [priceUSD, setPriceUSD] = useState(initialPriceUSD);
  const [downPaymentPercent, setDownPaymentPercent] = useState(20);
  const [interestRate, setInterestRate] = useState(6.25);
  const [loanTermYears, setLoanTermYears] = useState(30);
  const [includeEscrow, setIncludeEscrow] = useState(true);

  const result = useMemo(
    () =>
      calculateMortgage({
        price: priceUSD,
        downPaymentPercent,
        interestRateAnnual: interestRate,
        loanTermYears,
        includeTaxAndInsurance: includeEscrow,
      }),
    [priceUSD, downPaymentPercent, interestRate, loanTermYears, includeEscrow]
  );

  const piPercent =
    result.totalMonthlyPayment > 0
      ? Math.round((result.monthlyPrincipalAndInterest / result.totalMonthlyPayment) * 100)
      : 100;

  return (
    <div className="bg-[#F1F5F9] border border-slate-200/80 rounded-2xl p-6 sm:p-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <h3 className="font-serif text-2xl font-semibold text-[#0F172A]">
            Mortgage &amp; EMI Estimator
          </h3>
          <p className="text-sm text-[#64748B] mt-1">
            Model monthly ownership payments in {currency}.
          </p>
        </div>
        <div className="sm:text-right">
          <span className="text-xs font-medium text-[#64748B] block">Estimated Monthly Payment</span>
          <span className="font-serif text-3xl font-bold text-[#0F4C5C] tabular-nums">
            {formatPrice(result.totalMonthlyPayment, currency, true)}
          </span>
        </div>
      </div>

      {/* Visual Payment Split Bar */}
      <div className="mt-6">
        <div className="h-2.5 w-full rounded-full bg-slate-200 overflow-hidden flex">
          <div
            className="bg-[#0F4C5C] transition-all duration-300"
            style={{ width: `${piPercent}%` }}
            aria-label="Principal and Interest proportion"
          />
          <div
            className="bg-[#FF6B4A] transition-all duration-300"
            style={{ width: `${100 - piPercent}%` }}
            aria-label="Taxes and Insurance proportion"
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#64748B] mt-2.5 tabular-nums">
          <span>
            Principal &amp; Interest:{' '}
            <strong className="text-[#0F4C5C]">{formatPrice(result.monthlyPrincipalAndInterest, currency)}/mo</strong>
          </span>
          {includeEscrow && (
            <span>
              Est. Tax &amp; Insurance:{' '}
              <strong className="text-[#0F172A]">{formatPrice(result.monthlyTaxAndInsurance, currency)}/mo</strong>
            </span>
          )}
        </div>
      </div>

      <div className={`grid grid-cols-1 ${compact ? 'sm:grid-cols-2' : 'md:grid-cols-2 lg:grid-cols-4'} gap-5 mt-6`}>
        <div>
          <label htmlFor="calc-price" className="block text-xs font-semibold text-[#0F172A] mb-1.5">
            Property Price (USD Base)
          </label>
          <input
            id="calc-price"
            type="number"
            min={50000}
            step={25000}
            value={priceUSD}
            onChange={(e) => setPriceUSD(Math.max(0, Number(e.target.value)))}
            className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-[#FFFDF9] text-[#0F172A] font-medium tabular-nums focus:outline-none focus:border-[#0F4C5C]"
          />
          <span className="text-xs text-[#64748B] mt-1 block tabular-nums">
            {formatPrice(priceUSD, currency)}
          </span>
        </div>

        <div>
          <label htmlFor="calc-down" className="block text-xs font-semibold text-[#0F172A] mb-1.5">
            Down Payment ({downPaymentPercent}%)
          </label>
          <input
            id="calc-down"
            type="range"
            min={5}
            max={80}
            step={5}
            value={downPaymentPercent}
            onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
            className="w-full accent-[#0F4C5C] mt-2 cursor-pointer"
          />
          <span className="text-xs text-[#64748B] mt-1 block tabular-nums">
            {formatPrice(result.downPaymentAmount, currency)} down
          </span>
        </div>

        <div>
          <label htmlFor="calc-rate" className="block text-xs font-semibold text-[#0F172A] mb-1.5">
            Interest Rate (% Annual)
          </label>
          <input
            id="calc-rate"
            type="number"
            min={0}
            max={25}
            step={0.125}
            value={interestRate}
            onChange={(e) => setInterestRate(Math.max(0, Number(e.target.value)))}
            className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-[#FFFDF9] text-[#0F172A] font-medium tabular-nums focus:outline-none focus:border-[#0F4C5C]"
          />
        </div>

        <div>
          <label htmlFor="calc-term" className="block text-xs font-semibold text-[#0F172A] mb-1.5">
            Loan Term
          </label>
          <select
            id="calc-term"
            value={loanTermYears}
            onChange={(e) => setLoanTermYears(Number(e.target.value))}
            className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-[#FFFDF9] text-[#0F172A] font-medium tabular-nums focus:outline-none focus:border-[#0F4C5C]"
          >
            <option value={10}>10 Years</option>
            <option value={15}>15 Years</option>
            <option value={20}>20 Years</option>
            <option value={25}>25 Years</option>
            <option value={30}>30 Years</option>
          </select>
        </div>
      </div>

      <div className="mt-5 pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#64748B] tabular-nums">
        <label className="inline-flex items-center gap-2 cursor-pointer font-medium text-[#0F172A]">
          <input
            type="checkbox"
            checked={includeEscrow}
            onChange={(e) => setIncludeEscrow(e.target.checked)}
            className="w-4 h-4 accent-[#0F4C5C] rounded"
          />
          Include estimated property tax &amp; homeowner insurance
        </label>
        <div className="flex flex-wrap gap-5">
          <span>
            Loan Principal: <strong className="text-[#0F4C5C]">{formatPrice(result.loanAmount, currency)}</strong>
          </span>
          <span>
            Total Interest: <strong className="text-[#0F4C5C]">{formatPrice(result.totalInterestPaid, currency)}</strong>
          </span>
        </div>
      </div>
    </div>
  );
}
