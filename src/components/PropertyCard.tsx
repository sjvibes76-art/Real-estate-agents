import { ArrowRight, Bath, BedDouble, Building2, Heart, Maximize2 } from 'lucide-react';
import { useState } from 'react';
import type { AreaUnit, CurrencyCode, PropertyListing } from '../types/realEstate';
import { formatArea, formatPrice } from '../utils/realEstateMath';

interface PropertyCardProps {
  property: PropertyListing;
  currency: CurrencyCode;
  areaUnit: AreaUnit;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onViewDetails: (property: PropertyListing) => void;
  layout?: 'grid' | 'list';
}

export function PropertyCard({
  property,
  currency,
  areaUnit,
  isSaved,
  onToggleSave,
  onViewDetails,
  layout = 'grid',
}: PropertyCardProps) {
  const [imgError, setImgError] = useState(false);
  const formattedPrice = formatPrice(property.priceUSD, currency, property.status === 'For Rent');
  const formattedArea = formatArea(property.areaSqFt, areaUnit);

  return (
    <article
      className={`group bg-[#FFFDF9] border border-slate-200/80 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 ${
        layout === 'list' ? 'grid grid-cols-1 md:grid-cols-12' : 'flex flex-col'
      }`}
    >
      {/* Large Photo Container */}
      <div
        className={`relative overflow-hidden bg-[#F1F5F9] ${
          layout === 'list' ? 'md:col-span-5 aspect-[4/3] md:aspect-auto md:min-h-[270px]' : 'aspect-[4/3]'
        }`}
      >
        {!imgError && property.images[0] ? (
          <img
            src={property.images[0]}
            alt={`${property.title} in ${property.neighborhood}`}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#0F4C5C] to-[#17687D] flex flex-col items-center justify-center p-6 text-white text-center">
            <Building2 className="w-10 h-10 text-[#D9F0F1] mb-2" strokeWidth={1.5} aria-hidden="true" />
            <span className="font-serif text-base font-medium">{property.title}</span>
          </div>
        )}

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0F172A]/45 to-transparent" />

        {/* Light Aqua Status Highlight */}
        <div className="absolute top-3.5 left-3.5 bg-[#D9F0F1] text-[#0F4C5C] text-xs font-semibold px-3 py-1 rounded-full shadow-sm">
          {property.status}
          {property.isNew ? ' · New' : ''}
        </div>

        {/* Save / Favorite Heart */}
        <button
          type="button"
          onClick={() => onToggleSave(property.id)}
          aria-label={isSaved ? `Remove ${property.title} from saved homes` : `Save ${property.title}`}
          aria-pressed={isSaved}
          className={`absolute top-3.5 right-3.5 w-10 h-10 rounded-full flex items-center justify-center shadow-sm transition-colors cursor-pointer ${
            isSaved
              ? 'bg-[#FF6B4A] text-[#0F172A]'
              : 'bg-[#FFFDF9]/92 text-[#0F4C5C] hover:bg-white'
          }`}
        >
          <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} strokeWidth={1.5} />
        </button>

        {/* Small Coral Price Tag */}
        <div className="absolute bottom-3.5 left-3.5">
          <span className="inline-block bg-[#FF6B4A] text-[#0F172A] px-3.5 py-1 rounded-full text-sm font-bold tabular-nums shadow-sm">
            {formattedPrice}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className={`p-6 flex flex-col justify-between ${layout === 'list' ? 'md:col-span-7' : 'flex-1'}`}>
        <div>
          <p className="text-xs font-semibold text-[#0F4C5C] mb-1.5">
            {property.neighborhood} · {property.category}
          </p>
          <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#0F172A] leading-snug mb-2">
            {property.title}
          </h3>
          <p className="text-sm text-[#64748B] line-clamp-2 mb-4 leading-relaxed">{property.subtitle}</p>
        </div>

        <div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 py-3.5 border-t border-slate-100 text-xs sm:text-sm text-[#64748B] tabular-nums">
            {property.bedrooms > 0 && (
              <span className="inline-flex items-center gap-1.5">
                <BedDouble className="w-4 h-4 text-[#0F4C5C]" strokeWidth={1.5} aria-hidden="true" />
                {property.bedrooms} Beds
              </span>
            )}
            <span className="inline-flex items-center gap-1.5">
              <Bath className="w-4 h-4 text-[#0F4C5C]" strokeWidth={1.5} aria-hidden="true" />
              {property.bathrooms} Baths
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Maximize2 className="w-4 h-4 text-[#0F4C5C]" strokeWidth={1.5} aria-hidden="true" />
              {formattedArea}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onViewDetails(property)}
            className="mt-2.5 w-full inline-flex items-center justify-between px-5 py-2.5 rounded-full border border-[#0F4C5C]/25 text-sm font-semibold text-[#0F4C5C] hover:bg-[#0F4C5C] hover:text-white hover:border-[#0F4C5C] transition-colors duration-200 cursor-pointer"
          >
            <span>View Details</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
