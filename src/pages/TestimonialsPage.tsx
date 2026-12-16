import { Star } from 'lucide-react';
import { RECENTLY_SOLD, TESTIMONIALS } from '../data/realEstateData';
import type { CurrencyCode, PageRoute } from '../types/realEstate';
import { formatPrice } from '../utils/realEstateMath';

interface TestimonialsPageProps {
  currency: CurrencyCode;
  onNavigate: (page: PageRoute) => void;
}

export function TestimonialsPage({ currency, onNavigate }: TestimonialsPageProps) {
  return (
    <div className="bg-[#FFFDF9]">
      <section className="bg-[#0F4C5C] text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#D9F0F1] text-[#0F4C5C] text-xs font-semibold mb-3">
            Verified Client Outcomes
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-white text-balance max-w-3xl tracking-tight">
            Client Stories &amp; Recently Sold Portfolio
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#D9F0F1]/90 max-w-2xl leading-relaxed">
            Measurable negotiation outcomes, discreet off-market closings, and long-term advisory relationships.
          </p>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-16 sm:py-20 bg-[#F1F5F9] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-semibold text-[#0F172A] mb-8">Client Reviews</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TESTIMONIALS.map((item) => (
              <article
                key={item.id}
                className="bg-[#FFFDF9] border border-slate-200/80 rounded-2xl shadow-sm p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1 text-[#FF6B4A] mb-4" aria-label={`${item.rating} out of 5 stars`}>
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-current" strokeWidth={1.5} aria-hidden="true" />
                    ))}
                  </div>
                  <blockquote className="font-serif text-lg text-[#0F172A] leading-relaxed">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                </div>

                <div className="mt-6 pt-5 border-t border-slate-200/70">
                  <p className="text-sm font-semibold text-[#0F172A]">{item.clientName}</p>
                  <p className="text-xs text-[#64748B] mt-0.5">
                    {item.clientRole} · {item.transactionType}
                  </p>
                  <span className="inline-block mt-2.5 px-3 py-1 rounded-full bg-[#D9F0F1] text-[#0F4C5C] text-xs font-semibold">
                    {item.beforeAfterNote}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Recently Sold Properties */}
      <section className="py-16 sm:py-20 bg-[#FFFDF9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-block px-3.5 py-1 rounded-full bg-[#D9F0F1] text-[#0F4C5C] text-xs font-semibold mb-2">
                Closed Transactions
              </span>
              <h2 className="font-serif text-3xl font-semibold text-[#0F172A]">Recently Sold Residences</h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('tools')}
              className="px-6 py-2.5 rounded-full bg-[#FF6B4A] text-[#0F172A] text-sm font-semibold hover:bg-[#ff5a36] transition-colors cursor-pointer"
            >
              Get Free Home Valuation
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {RECENTLY_SOLD.map((sold) => (
              <article
                key={sold.id}
                className="bg-[#FFFDF9] border border-slate-200/80 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden"
              >
                <div className="aspect-[4/3] relative bg-[#F1F5F9] overflow-hidden">
                  <img
                    src={sold.image}
                    alt={sold.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-[#D9F0F1] text-[#0F4C5C] text-xs font-semibold px-3 py-1 rounded-full">
                    Sold · {sold.yearSold}
                  </div>
                  <div className="absolute bottom-3 left-3 bg-[#FF6B4A] text-[#0F172A] text-xs font-bold px-3 py-1 rounded-full shadow-sm tabular-nums">
                    {formatPrice(sold.soldPriceUSD, currency)}
                  </div>
                </div>
                <div className="p-5">
                  <p className="text-xs text-[#0F4C5C] font-semibold">{sold.neighborhood}</p>
                  <h3 className="font-serif text-lg font-semibold text-[#0F172A] mt-1">{sold.title}</h3>
                  <p className="text-xs text-[#64748B] mt-2 tabular-nums">
                    {sold.daysOnMarket} days on market · {sold.saleToAskRatio} of asking
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
