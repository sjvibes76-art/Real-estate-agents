import { ArrowRight, GraduationCap, MapPin, TrendingUp } from 'lucide-react';
import { NEIGHBORHOODS, PROPERTIES } from '../data/realEstateData';
import type { AreaUnit, CurrencyCode, PageRoute } from '../types/realEstate';
import { formatArea, formatPrice } from '../utils/realEstateMath';

interface NeighborhoodsPageProps {
  currency: CurrencyCode;
  areaUnit: AreaUnit;
  onSelectNeighborhood: (neighborhoodName: string) => void;
  onNavigate: (page: PageRoute) => void;
}

export function NeighborhoodsPage({
  currency,
  areaUnit,
  onSelectNeighborhood,
  onNavigate,
}: NeighborhoodsPageProps) {
  return (
    <div className="bg-[#FFFDF9] min-h-screen py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-14">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#D9F0F1] text-[#0F4C5C] text-xs font-semibold mb-3">
            Local Market Intelligence
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-[#0F172A] text-balance tracking-tight">
            Neighborhoods &amp; Premier Enclaves
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#64748B] leading-relaxed">
            Explore architectural character, school districts, pricing trends, and lifestyle amenities across our core residential markets.
          </p>
        </div>

        <div className="space-y-8">
          {NEIGHBORHOODS.map((nb) => {
            const activeCount = PROPERTIES.filter((p) => p.neighborhood === nb.name).length;
            return (
              <article
                key={nb.id}
                className="bg-[#F1F5F9]/60 border border-slate-200/80 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden grid grid-cols-1 lg:grid-cols-12"
              >
                <div className="lg:col-span-5 aspect-[4/3] lg:aspect-auto bg-[#F1F5F9] overflow-hidden">
                  <img
                    src={nb.image}
                    alt={`${nb.name} architecture`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>
                <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between bg-[#FFFDF9]">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="text-xs font-semibold text-[#0F4C5C] inline-flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                        {nb.city} · {nb.commuteNote}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-[#D9F0F1] text-[#0F4C5C] text-xs font-semibold inline-flex items-center gap-1 tabular-nums">
                        <TrendingUp className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                        {nb.priceTrend}
                      </span>
                    </div>

                    <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F172A]">
                      {nb.name}
                    </h2>
                    <p className="text-sm font-medium text-[#0F4C5C] mt-1">{nb.tagline}</p>
                    <p className="text-sm text-[#64748B] mt-3 leading-relaxed">{nb.summary}</p>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-6 py-4 border-y border-slate-200/80 tabular-nums">
                      <div>
                        <span className="text-xs text-[#64748B] block">Average Price</span>
                        <span className="text-base font-semibold text-[#0F172A]">
                          {formatPrice(nb.avgPriceUSD, currency)}
                        </span>
                      </div>
                      <div>
                        <span className="text-xs text-[#64748B] block">Typical Size</span>
                        <span className="text-base font-semibold text-[#0F172A]">
                          {formatArea(nb.avgAreaSqFt, areaUnit)}
                        </span>
                      </div>
                      <div className="col-span-2 sm:col-span-1">
                        <span className="text-xs text-[#64748B] flex items-center gap-1">
                          <GraduationCap className="w-3.5 h-3.5 text-[#0F4C5C]" strokeWidth={1.5} aria-hidden="true" /> Schools
                        </span>
                        <span className="text-sm font-semibold text-[#0F172A]">{nb.schoolRating}</span>
                      </div>
                    </div>

                    <p className="mt-4 text-xs text-[#64748B]">
                      <strong className="text-[#0F172A]">Highlights:</strong> {nb.amenities.join(' · ')}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onSelectNeighborhood(nb.name)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FF6B4A] text-[#0F172A] text-sm font-semibold hover:bg-[#ff5a36] transition-colors cursor-pointer"
                    >
                      View {activeCount} {nb.name} {activeCount === 1 ? 'Listing' : 'Listings'}
                      <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('contact')}
                      className="px-5 py-2.5 rounded-full border border-[#0F4C5C]/25 text-sm font-semibold text-[#0F4C5C] hover:bg-[#D9F0F1]/60 transition-colors cursor-pointer"
                    >
                      Request Private Area Tour
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
