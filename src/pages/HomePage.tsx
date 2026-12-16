import { ArrowRight, ChevronLeft, ChevronRight, Search, Star } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { PropertyCard } from '../components/PropertyCard';
import {
  AGENCY_CONFIG,
  AGENCY_STATS,
  AS_SEEN_IN,
  BLOG_POSTS,
  HERO_IMAGE,
  NEIGHBORHOODS,
  PROPERTIES,
  TESTIMONIALS,
} from '../data/realEstateData';
import type {
  AreaUnit,
  BlogPost,
  CurrencyCode,
  ListingStatus,
  PageRoute,
  PropertyCategory,
  PropertyFilters,
  PropertyListing,
} from '../types/realEstate';
import { formatPrice } from '../utils/realEstateMath';

interface HomePageProps {
  currency: CurrencyCode;
  areaUnit: AreaUnit;
  savedIds: string[];
  onToggleSave: (id: string) => void;
  onNavigate: (page: PageRoute) => void;
  onSearchProperties: (partialFilters: Partial<PropertyFilters>) => void;
  onViewProperty: (property: PropertyListing) => void;
  onSelectNeighborhood: (neighborhoodName: string) => void;
  onOpenBlogPost: (post: BlogPost) => void;
}

const SERVICES_OVERVIEW = [
  {
    index: '01.',
    title: 'Buyer Advisory',
    description: 'Off-market sourcing, comparative valuation analysis, and strategic offer negotiation.',
  },
  {
    index: '02.',
    title: 'Seller Representation',
    description: 'Editorial staging, architectural photography, and targeted private buyer outreach.',
  },
  {
    index: '03.',
    title: 'Executive Leasing',
    description: 'Curated residential rentals and corporate relocation placement with vetted lease terms.',
  },
  {
    index: '04.',
    title: 'Property Management',
    description: 'Turnkey asset oversight, preventative maintenance, and transparent owner reporting.',
  },
  {
    index: '05.',
    title: 'Investment Advice',
    description: 'Yield underwriting, portfolio diversification, and long-horizon capital preservation.',
  },
];

export function HomePage({
  currency,
  areaUnit,
  savedIds,
  onToggleSave,
  onNavigate,
  onSearchProperties,
  onViewProperty,
  onSelectNeighborhood,
  onOpenBlogPost,
}: HomePageProps) {
  const [searchStatus, setSearchStatus] = useState<ListingStatus>('For Sale');
  const [searchLocation, setSearchLocation] = useState('');
  const [searchType, setSearchType] = useState<'All' | PropertyCategory>('All');
  const [searchMaxPrice, setSearchMaxPrice] = useState<string>('');
  const [searchBeds, setSearchBeds] = useState<number>(0);

  const [testimonialIdx, setTestimonialIdx] = useState(0);

  const featuredProperties = PROPERTIES.filter((p) => p.featured).slice(0, 4);
  const featuredNeighborhoods = NEIGHBORHOODS.slice(0, 4);
  const latestPosts = BLOG_POSTS.slice(0, 3);
  const activeTestimonial = TESTIMONIALS[testimonialIdx];

  const handleHeroSearch = (e: FormEvent) => {
    e.preventDefault();
    onSearchProperties({
      status: searchStatus,
      query: searchLocation,
      category: searchType,
      maxPriceUSD: searchMaxPrice ? Number(searchMaxPrice) : null,
      minBedrooms: searchBeds,
      neighborhood: 'All',
      savedOnly: false,
    });
  };

  return (
    <div className="bg-[#FFFDF9]">
      {/* 1. Full-Width Hero with Dark Teal Overlay on Bright Home Photo + Floating Search Card */}
      <section className="relative bg-[#0F4C5C] text-white overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={HERO_IMAGE}
            alt="Bright sunlit contemporary home exterior with travertine terrace and pool"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0F4C5C]/78 via-[#0F4C5C]/65 to-[#0F4C5C]/88" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-14 sm:pt-20 sm:pb-24 lg:pt-28 lg:pb-28 animate-fade-up">
          <div className="max-w-3xl">
            <span className="inline-block text-xs sm:text-sm font-semibold bg-[#D9F0F1] text-[#0F4C5C] px-3.5 py-1 rounded-full mb-3 sm:mb-4">
              {AGENCY_CONFIG.cityArea}
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-white leading-[1.08] text-balance">
              {AGENCY_CONFIG.tagline}
            </h1>
            <p className="mt-3 sm:mt-5 text-sm sm:text-lg text-white/90 max-w-2xl leading-relaxed">
              Curated architectural residences, private off-market placements, and modern real estate advisory tailored for discerning US buyers, sellers, and investors.
            </p>
          </div>

          {/* Floating Search Card */}
          <form
            onSubmit={handleHeroSearch}
            className="mt-6 sm:mt-10 bg-[#FFFDF9] rounded-2xl p-4 sm:p-6 shadow-2xl text-[#0F172A] border border-white/60"
            aria-label="Property Search"
          >
            {/* Buy / Rent Segmented Pill Switch */}
            <div className="flex items-center justify-between flex-wrap gap-3 pb-3 sm:pb-4 mb-3 sm:mb-4 border-b border-slate-200/70">
              <div className="inline-flex p-1 bg-[#F1F5F9] rounded-full" role="group" aria-label="Listing type">
                {(['For Sale', 'For Rent'] as ListingStatus[]).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => {
                      setSearchStatus(mode);
                      setSearchMaxPrice('');
                    }}
                    className={`px-5 py-1.5 text-xs sm:text-sm font-semibold rounded-full transition-colors cursor-pointer whitespace-nowrap ${
                      searchStatus === mode
                        ? 'bg-[#0F4C5C] text-white shadow-sm'
                        : 'text-[#64748B] hover:text-[#0F172A]'
                    }`}
                  >
                    {mode === 'For Sale' ? 'Buy' : 'Rent'}
                  </button>
                ))}
              </div>
              <span className="text-xs text-[#64748B]">
                Displaying prices in <strong className="text-[#0F4C5C]">{currency}</strong> · Area in{' '}
                <strong className="text-[#0F4C5C]">{areaUnit}</strong>
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-2.5 sm:gap-3.5 items-end">
              <div className="lg:col-span-4">
                <label htmlFor="hero-location" className="block text-xs font-semibold text-[#64748B] mb-1">
                  Location or Neighborhood
                </label>
                <input
                  id="hero-location"
                  type="text"
                  value={searchLocation}
                  onChange={(e) => setSearchLocation(e.target.value)}
                  placeholder="Westlake Hills, Downtown, Clarksville..."
                  className="w-full px-4 py-2.5 text-sm rounded-full border border-slate-300 bg-white focus:outline-none focus:border-[#0F4C5C]"
                />
              </div>

              <div className="lg:col-span-2">
                <label htmlFor="hero-type" className="block text-xs font-semibold text-[#64748B] mb-1">
                  Property Type
                </label>
                <select
                  id="hero-type"
                  value={searchType}
                  onChange={(e) => setSearchType(e.target.value as 'All' | PropertyCategory)}
                  className="w-full px-4 py-2.5 text-sm rounded-full border border-slate-300 bg-white focus:outline-none focus:border-[#0F4C5C]"
                >
                  <option value="All">All Types</option>
                  <option value="Villa">Villa</option>
                  <option value="Penthouse">Penthouse</option>
                  <option value="Estate">Estate</option>
                  <option value="Townhouse">Townhouse</option>
                  <option value="Apartment">Apartment</option>
                  <option value="Commercial">Commercial</option>
                </select>
              </div>

              <div className="lg:col-span-2">
                <label htmlFor="hero-price" className="block text-xs font-semibold text-[#64748B] mb-1">
                  Max Price
                </label>
                <select
                  id="hero-price"
                  value={searchMaxPrice}
                  onChange={(e) => setSearchMaxPrice(e.target.value)}
                  className="w-full px-4 py-2.5 text-sm rounded-full border border-slate-300 bg-white focus:outline-none focus:border-[#0F4C5C]"
                >
                  <option value="">Any Budget</option>
                  {searchStatus === 'For Sale' ? (
                    <>
                      <option value="1500000">Up to {formatPrice(1500000, currency)}</option>
                      <option value="2500000">Up to {formatPrice(2500000, currency)}</option>
                      <option value="3500000">Up to {formatPrice(3500000, currency)}</option>
                      <option value="5000000">Up to {formatPrice(5000000, currency)}</option>
                    </>
                  ) : (
                    <>
                      <option value="8000">Up to {formatPrice(8000, currency, true)}</option>
                      <option value="12000">Up to {formatPrice(12000, currency, true)}</option>
                      <option value="20000">Up to {formatPrice(20000, currency, true)}</option>
                    </>
                  )}
                </select>
              </div>

              <div className="lg:col-span-2">
                <label htmlFor="hero-beds" className="block text-xs font-semibold text-[#64748B] mb-1">
                  Bedrooms
                </label>
                <select
                  id="hero-beds"
                  value={searchBeds}
                  onChange={(e) => setSearchBeds(Number(e.target.value))}
                  className="w-full px-4 py-2.5 text-sm rounded-full border border-slate-300 bg-white focus:outline-none focus:border-[#0F4C5C]"
                >
                  <option value={0}>Any Beds</option>
                  <option value={2}>2+ Beds</option>
                  <option value={3}>3+ Beds</option>
                  <option value={4}>4+ Beds</option>
                  <option value={5}>5+ Beds</option>
                </select>
              </div>

              <div className="lg:col-span-2">
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-5 rounded-full bg-[#FF6B4A] hover:bg-[#F05A38] text-[#0F172A] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shadow-sm"
                >
                  <Search className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                  Search Homes
                </button>
              </div>
            </div>
          </form>
        </div>
      </section>

      {/* As Seen In / Press Strip */}
      <section className="bg-[#F1F5F9] border-b border-slate-200/80 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="text-xs font-semibold text-[#64748B] whitespace-nowrap">
            As Featured In &amp; Recognized By
          </span>
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2">
            {AS_SEEN_IN.map((outlet) => (
              <span key={outlet} className="font-serif text-sm sm:text-base font-medium text-[#0F4C5C]">
                {outlet}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Featured Properties */}
      <section className="py-16 lg:py-24 bg-[#FFFDF9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <span className="inline-block text-xs font-semibold bg-[#D9F0F1] text-[#0F4C5C] px-3 py-1 rounded-full mb-2.5">
                Curated Portfolio
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F172A] text-balance">
                Featured Residences
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('properties')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#0F4C5C]/25 text-sm font-semibold text-[#0F4C5C] hover:bg-[#0F4C5C] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              View All {PROPERTIES.length} Listings
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredProperties.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                currency={currency}
                areaUnit={areaUnit}
                isSaved={savedIds.includes(property.id)}
                onToggleSave={onToggleSave}
                onViewDetails={onViewProperty}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Services Overview */}
      <section className="py-16 lg:py-24 bg-[#F1F5F9] border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div className="max-w-2xl">
              <span className="inline-block text-xs font-semibold bg-[#D9F0F1] text-[#0F4C5C] px-3 py-1 rounded-full mb-2.5">
                Full-Spectrum Representation
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F172A] text-balance">
                Advisory Built Around Every Stage of Ownership
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#0F4C5C]/25 bg-[#FFFDF9] text-sm font-semibold text-[#0F4C5C] hover:bg-[#0F4C5C] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              Explore All Services
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {SERVICES_OVERVIEW.map((service) => (
              <div
                key={service.title}
                className="bg-[#FFFDF9] border border-slate-200/80 rounded-2xl p-6 flex flex-col justify-between shadow-sm hover:shadow-md transition-all duration-200"
              >
                <div>
                  <span className="font-serif text-xl font-semibold text-[#0F4C5C] tabular-nums block mb-3">
                    {service.index}
                  </span>
                  <h3 className="font-serif text-lg font-semibold text-[#0F172A] mb-2">{service.title}</h3>
                  <p className="text-sm text-[#64748B] leading-relaxed">{service.description}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F4C5C] hover:text-[#FF6B4A] cursor-pointer"
                >
                  Learn more
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why Choose Us — Animated Counters & Track Record */}
      <section className="py-16 lg:py-24 bg-[#0F4C5C] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <span className="inline-block text-xs font-semibold bg-[#D9F0F1] text-[#0F4C5C] px-3 py-1 rounded-full mb-3">
                Proven Track Record
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white text-balance">
                Why Families &amp; Investors Trust {AGENCY_CONFIG.agencyName}
              </h2>
              <p className="mt-4 text-sm sm:text-base text-white/85 leading-relaxed">
                We pair private-market access and rigorous valuation data with white-glove execution from initial brief to closing table.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="px-6 py-2.5 rounded-full bg-[#FF6B4A] hover:bg-[#F05A38] text-[#0F172A] text-sm font-semibold transition-colors cursor-pointer"
                >
                  Meet Principal &amp; Team
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('tools')}
                  className="px-6 py-2.5 rounded-full border border-[#D9F0F1]/50 text-white text-sm font-semibold hover:bg-white/10 transition-colors cursor-pointer"
                >
                  Mortgage &amp; Valuation Tools
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-2 gap-5 sm:gap-6">
              {AGENCY_STATS.map((stat) => (
                <div key={stat.label} className="bg-[#135C6E] border border-[#2A7284] rounded-2xl p-6">
                  <p className="font-serif text-3xl sm:text-4xl font-bold text-[#D9F0F1]">
                    <AnimatedCounter
                      target={stat.value}
                      prefix={stat.prefix}
                      suffix={stat.suffix}
                      decimals={Number.isInteger(stat.value) ? 0 : 1}
                    />
                  </p>
                  <p className="text-base font-semibold text-white mt-2">{stat.label}</p>
                  <p className="text-xs text-white/75 mt-1">{stat.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Neighborhoods We Serve */}
      <section className="py-16 lg:py-24 bg-[#FFFDF9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <span className="inline-block text-xs font-semibold bg-[#D9F0F1] text-[#0F4C5C] px-3 py-1 rounded-full mb-2.5">
                Local Expertise
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F172A] text-balance">
                Signature Neighborhoods
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('neighborhoods')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#0F4C5C]/25 text-sm font-semibold text-[#0F4C5C] hover:bg-[#0F4C5C] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              Explore All Areas
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredNeighborhoods.map((nb) => (
              <button
                key={nb.id}
                type="button"
                onClick={() => onSelectNeighborhood(nb.name)}
                className="group text-left bg-[#FFFDF9] border border-slate-200/80 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer flex flex-col"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#F1F5F9] relative">
                  <img
                    src={nb.image}
                    alt={`${nb.name} residential neighborhood`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0F172A]/65 to-transparent" />
                  <span className="absolute bottom-3 left-3 text-xs font-semibold bg-[#D9F0F1] text-[#0F4C5C] px-2.5 py-0.5 rounded-full tabular-nums">
                    Avg {formatPrice(nb.avgPriceUSD, currency)} · {nb.priceTrend}
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-[#0F172A] group-hover:text-[#0F4C5C] transition-colors">
                      {nb.name}
                    </h3>
                    <p className="text-xs text-[#64748B] mt-1.5 line-clamp-2 leading-relaxed">{nb.tagline}</p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0F4C5C]">
                    Browse {nb.name} Homes
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Client Testimonials Slider */}
      <section className="py-16 lg:py-24 bg-[#F1F5F9] border-y border-slate-200/80">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-block text-xs font-semibold bg-[#D9F0F1] text-[#0F4C5C] px-3 py-1 rounded-full mb-2.5">
                Client Perspectives
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F172A]">
                Verified Client Outcomes
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('testimonials')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#0F4C5C]/25 bg-[#FFFDF9] text-sm font-semibold text-[#0F4C5C] hover:bg-[#0F4C5C] hover:text-white transition-colors cursor-pointer"
            >
              Read Success Stories
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>

          <div className="bg-[#FFFDF9] border border-slate-200/80 rounded-2xl p-8 sm:p-10 shadow-sm">
            <div className="flex items-center gap-1 text-[#FF6B4A] mb-5" aria-label={`${activeTestimonial.rating} out of 5 stars`}>
              {Array.from({ length: activeTestimonial.rating }).map((_, idx) => (
                <Star key={idx} className="w-4 h-4 fill-current" strokeWidth={1.5} aria-hidden="true" />
              ))}
            </div>

            <blockquote className="font-serif text-xl sm:text-2xl text-[#0F172A] leading-relaxed">
              &ldquo;{activeTestimonial.quote}&rdquo;
            </blockquote>

            <div className="mt-6 pt-6 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-[#0F172A]">{activeTestimonial.clientName}</p>
                <p className="text-xs text-[#64748B] mt-0.5">
                  {activeTestimonial.clientRole} · {activeTestimonial.transactionType}
                </p>
                <p className="inline-block text-xs font-semibold bg-[#D9F0F1] text-[#0F4C5C] px-3 py-0.5 rounded-full mt-2">
                  {activeTestimonial.beforeAfterNote}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous client testimonial"
                  onClick={() =>
                    setTestimonialIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
                  }
                  className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-[#0F4C5C] hover:bg-[#F1F5F9] cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" strokeWidth={1.5} />
                </button>
                <span className="text-xs text-[#64748B] tabular-nums px-2">
                  {testimonialIdx + 1} / {TESTIMONIALS.length}
                </span>
                <button
                  type="button"
                  aria-label="Next client testimonial"
                  onClick={() => setTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length)}
                  className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-[#0F4C5C] hover:bg-[#F1F5F9] cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" strokeWidth={1.5} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Latest Blog Posts */}
      <section className="py-16 lg:py-24 bg-[#FFFDF9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <span className="inline-block text-xs font-semibold bg-[#D9F0F1] text-[#0F4C5C] px-3 py-1 rounded-full mb-2.5">
                Market Intelligence
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F172A]">
                Latest Guides &amp; Market Updates
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('blog')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#0F4C5C]/25 text-sm font-semibold text-[#0F4C5C] hover:bg-[#0F4C5C] hover:text-white transition-colors cursor-pointer"
            >
              Read All Articles
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {latestPosts.map((post) => (
              <article
                key={post.id}
                className="bg-[#FFFDF9] border border-slate-200/80 rounded-2xl overflow-hidden flex flex-col shadow-sm hover:shadow-lg transition-all duration-300"
              >
                <div className="aspect-[4/3] bg-[#F1F5F9] overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs text-[#64748B] mb-2">
                      <span className="text-[#0F4C5C] font-semibold">{post.category}</span> · {post.publishedDate} · {post.readTimeMinutes} min read
                    </p>
                    <h3 className="font-serif text-xl font-semibold text-[#0F172A] leading-snug mb-2">
                      {post.title}
                    </h3>
                    <p className="text-sm text-[#64748B] line-clamp-2">{post.excerpt}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenBlogPost(post)}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F4C5C] hover:text-[#FF6B4A] cursor-pointer"
                  >
                    Read Article
                    <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Strong Valuation CTA Banner */}
      <section className="bg-[#0F4C5C] text-white py-20 border-t border-[#1A6275]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block text-xs font-semibold bg-[#D9F0F1] text-[#0F4C5C] px-3.5 py-1 rounded-full mb-4">
            Complimentary Advisory
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white text-balance">
            Thinking of selling? Get a free property valuation.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-white/85 max-w-2xl mx-auto leading-relaxed">
            Receive an instant indicative range paired with a bespoke street-level Comparable Market Analysis prepared by our senior listing strategists.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('tools')}
              className="px-7 py-3 rounded-full bg-[#FF6B4A] hover:bg-[#F05A38] text-[#0F172A] text-sm font-semibold transition-colors cursor-pointer shadow-sm"
            >
              Get Free Home Valuation
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="px-7 py-3 rounded-full border border-[#D9F0F1]/50 text-white text-sm font-semibold hover:bg-white/10 transition-colors cursor-pointer"
            >
              Schedule Private Consultation
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
