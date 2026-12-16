import {
  ArrowLeft,
  Bath,
  BedDouble,
  Calendar,
  Car,
  Check,
  ChevronLeft,
  ChevronRight,
  Expand,
  Heart,
  Mail,
  MapPin,
  Maximize2,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { LeadCaptureForm } from '../components/LeadCaptureForm';
import { MortgageCalculator } from '../components/MortgageCalculator';
import { PropertyCard } from '../components/PropertyCard';
import { AGENCY_CONFIG, PRINCIPAL_PORTRAIT, PROPERTIES } from '../data/realEstateData';
import type { AreaUnit, CurrencyCode, PropertyListing } from '../types/realEstate';
import { formatArea, formatPrice } from '../utils/realEstateMath';

interface PropertyDetailPageProps {
  property: PropertyListing;
  currency: CurrencyCode;
  areaUnit: AreaUnit;
  isSaved: boolean;
  savedIds: string[];
  onToggleSave: (id: string) => void;
  onBackToProperties: () => void;
  onViewProperty: (p: PropertyListing) => void;
}

export function PropertyDetailPage({
  property,
  currency,
  areaUnit,
  isSaved,
  savedIds,
  onToggleSave,
  onBackToProperties,
  onViewProperty,
}: PropertyDetailPageProps) {
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [floorLevel, setFloorLevel] = useState<'Ground' | 'Upper'>('Ground');

  useEffect(() => {
    setActiveImgIdx(0);
    setLightboxOpen(false);
  }, [property.id]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowRight') setActiveImgIdx((i) => (i + 1) % property.images.length);
      if (e.key === 'ArrowLeft')
        setActiveImgIdx((i) => (i - 1 + property.images.length) % property.images.length);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen, property.images.length]);

  const similarProperties = PROPERTIES.filter(
    (p) => p.id !== property.id && (p.neighborhood === property.neighborhood || p.category === property.category)
  ).slice(0, 3);

  const visibleFloorRooms = property.floorPlanRooms.filter((r) => r.level === floorLevel);

  const listingSchema = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'RealEstateListing',
    name: property.title,
    description: property.description,
    datePosted: property.listedDate,
    offers: {
      '@type': 'Offer',
      price: property.priceUSD,
      priceCurrency: 'USD',
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: property.address,
      addressLocality: property.city,
    },
  });

  return (
    <div className="bg-[#FFFDF9] pb-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: listingSchema }} />

      {/* Top Breadcrumb Bar */}
      <div className="bg-[#F1F5F9] border-b border-slate-200 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackToProperties}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F4C5C] hover:text-[#FF6B4A] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
            Back to All Properties
          </button>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onToggleSave(property.id)}
              aria-pressed={isSaved}
              className={`inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs font-semibold border cursor-pointer transition-colors ${
                isSaved
                  ? 'bg-[#FF6B4A] text-[#0F172A] border-[#FF6B4A]'
                  : 'bg-[#FFFDF9] text-[#0F4C5C] border-slate-300 hover:bg-[#D9F0F1]/50'
              }`}
            >
              <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} strokeWidth={1.5} />
              {isSaved ? 'Saved to Favorites' : 'Save Property'}
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Title & Price Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <span className="inline-block text-xs font-semibold bg-[#D9F0F1] text-[#0F4C5C] px-3 py-1 rounded-full mb-2.5">
              {property.status} · {property.neighborhood} · {property.category}
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#0F172A]">
              {property.title}
            </h1>
            <p className="mt-2 text-sm sm:text-base text-[#64748B] flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-[#0F4C5C] shrink-0" strokeWidth={1.5} aria-hidden="true" />
              {property.address}, {property.neighborhood}, {property.city}
            </p>
          </div>
          <div className="lg:text-right">
            <span className="text-xs font-medium text-[#64748B] block mb-1">Offered At</span>
            <span className="inline-block bg-[#FF6B4A] text-[#0F172A] px-5 py-1.5 rounded-full font-serif text-2xl sm:text-3xl font-bold tabular-nums shadow-sm">
              {formatPrice(property.priceUSD, currency, property.status === 'For Rent')}
            </span>
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 mb-10 lg:h-[520px]">
          <div className="lg:col-span-9 relative aspect-[16/10] lg:aspect-auto lg:h-full rounded-2xl overflow-hidden bg-[#F1F5F9] group">
            <img
              src={property.images[activeImgIdx]}
              alt={`${property.title} view ${activeImgIdx + 1}`}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              className="absolute bottom-4 right-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0F4C5C]/92 text-white text-xs font-semibold hover:bg-[#0F4C5C] cursor-pointer shadow-md"
            >
              <Expand className="w-4 h-4" strokeWidth={1.5} />
              Open Gallery ({activeImgIdx + 1}/{property.images.length})
            </button>
          </div>

          <div className="lg:col-span-3 grid grid-cols-4 lg:grid-cols-1 lg:grid-rows-4 gap-3 lg:h-full min-h-0">
            {property.images.map((imgUrl, idx) => (
              <button
                key={`${imgUrl}-${idx}`}
                type="button"
                onClick={() => setActiveImgIdx(idx)}
                aria-label={`Select photo ${idx + 1}`}
                className={`relative aspect-[4/3] lg:aspect-auto lg:h-full min-h-0 rounded-2xl overflow-hidden border-2 transition-all cursor-pointer ${
                  activeImgIdx === idx ? 'border-[#FF6B4A]' : 'border-transparent opacity-80 hover:opacity-100'
                }`}
              >
                <img
                  src={imgUrl}
                  alt={`${property.title} thumbnail ${idx + 1}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Two-column Body + Sticky Agent / Lead Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Primary Column */}
          <div className="lg:col-span-8 space-y-12">
            {/* Key Specs Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 p-6 bg-[#F1F5F9] border border-slate-200/80 rounded-2xl tabular-nums">
              {property.bedrooms > 0 && (
                <div>
                  <span className="text-xs text-[#64748B] flex items-center gap-1">
                    <BedDouble className="w-3.5 h-3.5 text-[#0F4C5C]" strokeWidth={1.5} aria-hidden="true" /> Bedrooms
                  </span>
                  <p className="text-lg font-semibold text-[#0F172A] mt-0.5">{property.bedrooms}</p>
                </div>
              )}
              <div>
                <span className="text-xs text-[#64748B] flex items-center gap-1">
                  <Bath className="w-3.5 h-3.5 text-[#0F4C5C]" strokeWidth={1.5} aria-hidden="true" /> Bathrooms
                </span>
                <p className="text-lg font-semibold text-[#0F172A] mt-0.5">{property.bathrooms}</p>
              </div>
              <div>
                <span className="text-xs text-[#64748B] flex items-center gap-1">
                  <Maximize2 className="w-3.5 h-3.5 text-[#0F4C5C]" strokeWidth={1.5} aria-hidden="true" /> Interior Area
                </span>
                <p className="text-lg font-semibold text-[#0F172A] mt-0.5">
                  {formatArea(property.areaSqFt, areaUnit)}
                </p>
              </div>
              <div>
                <span className="text-xs text-[#64748B] flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-[#0F4C5C]" strokeWidth={1.5} aria-hidden="true" /> Year Built
                </span>
                <p className="text-lg font-semibold text-[#0F172A] mt-0.5">{property.yearBuilt}</p>
              </div>
              <div>
                <span className="text-xs text-[#64748B] flex items-center gap-1">
                  <Car className="w-3.5 h-3.5 text-[#0F4C5C]" strokeWidth={1.5} aria-hidden="true" /> Garage
                </span>
                <p className="text-lg font-semibold text-[#0F172A] mt-0.5">
                  {property.parkingSpaces} Spaces
                </p>
              </div>
            </div>

            {/* Description */}
            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#0F172A] mb-3">
                Architectural Overview
              </h2>
              <p className="text-base text-[#0F172A]/85 leading-relaxed">{property.description}</p>
            </div>

            {/* Amenities */}
            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#0F172A] mb-4">
                Residence Features &amp; Amenities
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {property.amenities.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-sm text-[#0F172A] bg-[#F1F5F9] px-4 py-3 rounded-xl border border-slate-200/70"
                  >
                    <Check className="w-4 h-4 text-[#0F4C5C] shrink-0" strokeWidth={1.5} aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Floor Plan Section */}
            <div className="border border-slate-200/80 rounded-2xl p-6 sm:p-8 bg-white shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-[#0F172A]">Floor Plan &amp; Dimensions</h2>
                  <p className="text-xs text-[#64748B] mt-1">
                    Architectural schematic · Total {formatArea(property.areaSqFt, areaUnit)}
                  </p>
                </div>
                <div className="inline-flex p-1 bg-[#F1F5F9] rounded-full">
                  {(['Ground', 'Upper'] as const).map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setFloorLevel(lvl)}
                      className={`px-4 py-1.5 text-xs font-semibold rounded-full cursor-pointer transition-colors ${
                        floorLevel === lvl ? 'bg-[#0F4C5C] text-white' : 'text-[#64748B]'
                      }`}
                    >
                      {lvl} Level
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                {/* Clean Vector Architectural Blueprint */}
                <div className="md:col-span-6 bg-[#F1F5F9] border border-slate-200 rounded-xl p-4">
                  <svg
                    viewBox="0 0 360 220"
                    className="w-full h-auto text-[#0F4C5C]"
                    role="img"
                    aria-label={`${floorLevel} level architectural floor plan schematic`}
                  >
                    <rect x="16" y="16" width="328" height="188" fill="#FFFDF9" stroke="#0F4C5C" strokeWidth="2.5" />
                    <line x1="16" y1="110" x2="210" y2="110" stroke="#0F4C5C" strokeWidth="1.5" />
                    <line x1="210" y1="16" x2="210" y2="204" stroke="#0F4C5C" strokeWidth="1.5" />
                    <line x1="120" y1="110" x2="120" y2="204" stroke="#0F4C5C" strokeWidth="1.5" strokeDasharray="4 3" />
                    <rect x="210" y="135" width="134" height="69" fill="#D9F0F1" stroke="#0F4C5C" strokeWidth="1.5" />
                    <text x="113" y="66" textAnchor="middle" fontSize="11" fontWeight="600" fill="#0F172A">
                      {floorLevel === 'Ground' ? 'GREAT ROOM / GALLERY' : 'PRIMARY SUITE WING'}
                    </text>
                    <text x="68" y="160" textAnchor="middle" fontSize="10" fill="#64748B">
                      {floorLevel === 'Ground' ? 'FOYER' : 'STUDY'}
                    </text>
                    <text x="165" y="160" textAnchor="middle" fontSize="10" fill="#64748B">
                      {floorLevel === 'Ground' ? 'CHEF KITCHEN' : 'GUEST SUITE'}
                    </text>
                    <text x="277" y="76" textAnchor="middle" fontSize="10" fill="#64748B">
                      {floorLevel === 'Ground' ? 'DINING LOGGIA' : 'UPPER LOUNGE'}
                    </text>
                    <text x="277" y="173" textAnchor="middle" fontSize="10" fontWeight="600" fill="#0F4C5C">
                      {floorLevel === 'Ground' ? 'TERRACE & POOL' : 'SKY DECK'}
                    </text>
                  </svg>
                </div>

                <div className="md:col-span-6 space-y-2.5">
                  {(visibleFloorRooms.length > 0 ? visibleFloorRooms : property.floorPlanRooms).map((room) => (
                    <div
                      key={`${room.level}-${room.name}`}
                      className="flex items-center justify-between py-2.5 px-4 rounded-xl bg-[#F1F5F9] text-sm"
                    >
                      <span className="font-medium text-[#0F172A]">{room.name}</span>
                      <span className="text-[#0F4C5C] tabular-nums text-xs font-semibold">
                        {room.dimensions}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Neighborhood Map & Walkability */}
            <div className="border border-slate-200/80 rounded-2xl p-6 sm:p-8 bg-white shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-[#0F172A]">Location &amp; Proximity</h2>
                  <p className="text-sm text-[#64748B] mt-1">
                    {property.address}, {property.neighborhood}
                  </p>
                </div>
                <span className="text-xs font-semibold text-[#0F4C5C] bg-[#D9F0F1] px-3.5 py-1.5 rounded-full tabular-nums">
                  Walkability Index: {property.walkScore} / 100
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-7 rounded-xl overflow-hidden border border-slate-200 bg-[#F1F5F9]">
                  <svg
                    viewBox="0 0 420 210"
                    className="w-full h-auto"
                    role="img"
                    aria-label={`Location map for ${property.neighborhood}`}
                  >
                    <rect width="420" height="210" fill="#F1F5F9" />
                    <path d="M0 75 Q 160 55, 420 95" stroke="#FFFDF9" strokeWidth="10" fill="none" />
                    <path d="M90 0 L 135 210" stroke="#FFFDF9" strokeWidth="8" fill="none" />
                    <path d="M270 0 L 245 210" stroke="#FFFDF9" strokeWidth="7" fill="none" />
                    <path d="M20 155 Q 210 135, 410 175" stroke="#CBD5E1" strokeWidth="4" fill="none" />
                    <circle cx="205" cy="98" r="24" fill="#D9F0F1" />
                    <circle cx="205" cy="98" r="9" fill="#0F4C5C" stroke="#FF6B4A" strokeWidth="3" />
                    <rect x="145" y="54" width="120" height="24" rx="12" fill="#0F4C5C" />
                    <text x="205" y="70" textAnchor="middle" fontSize="10" fontWeight="600" fill="#FFFFFF">
                      {property.neighborhood}
                    </text>
                  </svg>
                </div>

                <div className="md:col-span-5 space-y-3">
                  {property.nearbyHighlights.map((spot) => (
                    <div key={spot.label} className="flex items-center justify-between border-b border-slate-100 pb-2.5 text-sm">
                      <span className="text-[#0F172A] font-medium">{spot.label}</span>
                      <span className="text-xs text-[#0F4C5C] bg-[#D9F0F1] px-2.5 py-0.5 rounded-full font-semibold tabular-nums">
                        {spot.distance}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Embedded Mortgage Calculator */}
            {property.status === 'For Sale' && (
              <MortgageCalculator initialPriceUSD={property.priceUSD} currency={currency} compact />
            )}
          </div>

          {/* Right Sticky Sidebar: Agent Card + Schedule Viewing Form */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            <div className="bg-[#0F4C5C] text-white rounded-2xl p-6 shadow-sm">
              <div className="flex items-center gap-4">
                <img
                  src={PRINCIPAL_PORTRAIT}
                  alt={AGENCY_CONFIG.principalName}
                  referrerPolicy="no-referrer"
                  className="w-16 h-16 rounded-full object-cover border-2 border-[#D9F0F1]"
                />
                <div>
                  <p className="text-xs text-[#D9F0F1] font-medium">Listing Advisor</p>
                  <h3 className="font-serif text-xl font-semibold text-white">
                    {AGENCY_CONFIG.principalName}
                  </h3>
                  <p className="text-xs text-white/80 mt-0.5">{AGENCY_CONFIG.agencyName}</p>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-2.5">
                <a
                  href={`tel:${AGENCY_CONFIG.phone}`}
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-full bg-[#135C6E] hover:bg-[#197288] text-xs font-semibold text-white transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#D9F0F1]" strokeWidth={1.5} />
                  Call Office
                </a>
                <a
                  href={`https://wa.me/${AGENCY_CONFIG.whatsappNumber}?text=${encodeURIComponent(
                    `Hello, I am interested in ${property.title}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-full bg-[#FF6B4A] hover:bg-[#F05A38] text-xs font-semibold text-[#0F172A] transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" strokeWidth={1.5} />
                  WhatsApp
                </a>
              </div>
              <a
                href={`mailto:${AGENCY_CONFIG.email}?subject=${encodeURIComponent(`Inquiry: ${property.title}`)}`}
                className="mt-2.5 w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-full border border-white/25 text-xs text-white hover:bg-white/10 transition-colors"
              >
                <Mail className="w-3.5 h-3.5" strokeWidth={1.5} />
                {AGENCY_CONFIG.email}
              </a>
            </div>

            <div className="bg-[#FFFDF9] border border-slate-200 rounded-2xl p-6 shadow-sm">
              <LeadCaptureForm
                title="Schedule a Private Viewing"
                subtitle="Select your preferred date or request a live video walkthrough."
                submitLabel="Request Private Tour"
                contextLabel={property.title}
                compact
              />
            </div>
          </aside>
        </div>

        {/* Similar Properties */}
        {similarProperties.length > 0 && (
          <section className="mt-16 pt-12 border-t border-slate-200">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F172A] mb-8">
              Similar Residences Nearby
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {similarProperties.map((sim) => (
                <PropertyCard
                  key={sim.id}
                  property={sim}
                  currency={currency}
                  areaUnit={areaUnit}
                  isSaved={savedIds.includes(sim.id)}
                  onToggleSave={onToggleSave}
                  onViewDetails={onViewProperty}
                />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Fullscreen Lightbox Modal */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Property Image Gallery"
          className="fixed inset-0 z-50 bg-[#0F172A]/94 flex items-center justify-center p-4"
        >
          <button
            type="button"
            aria-label="Close gallery"
            onClick={() => setLightboxOpen(false)}
            className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/15 text-white hover:bg-white/25 flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" strokeWidth={1.5} />
          </button>

          <button
            type="button"
            aria-label="Previous image"
            onClick={() =>
              setActiveImgIdx((i) => (i - 1 + property.images.length) % property.images.length)
            }
            className="absolute left-4 sm:left-8 w-11 h-11 rounded-full bg-white/15 text-white hover:bg-white/25 flex items-center justify-center cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" strokeWidth={1.5} />
          </button>

          <div className="max-w-5xl w-full text-center">
            <img
              src={property.images[activeImgIdx]}
              alt={`${property.title} fullscreen view ${activeImgIdx + 1}`}
              referrerPolicy="no-referrer"
              className="max-h-[78vh] mx-auto rounded-2xl object-contain"
            />
            <p className="mt-4 text-sm text-[#D9F0F1] tabular-nums">
              {property.title} — Photo {activeImgIdx + 1} of {property.images.length}
            </p>
          </div>

          <button
            type="button"
            aria-label="Next image"
            onClick={() => setActiveImgIdx((i) => (i + 1) % property.images.length)}
            className="absolute right-4 sm:right-8 w-11 h-11 rounded-full bg-white/15 text-white hover:bg-white/25 flex items-center justify-center cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>
      )}
    </div>
  );
}
