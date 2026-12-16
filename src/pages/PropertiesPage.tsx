import { Heart, LayoutGrid, List, RotateCcw, SlidersHorizontal } from 'lucide-react';
import { useMemo, useState } from 'react';
import { PropertyCard } from '../components/PropertyCard';
import { NEIGHBORHOODS, PROPERTIES } from '../data/realEstateData';
import type {
  AreaUnit,
  CurrencyCode,
  ListingStatus,
  PropertyCategory,
  PropertyFilters,
  PropertyListing,
  SortOption,
} from '../types/realEstate';
import { filterAndSortProperties, formatPrice } from '../utils/realEstateMath';

interface PropertiesPageProps {
  filters: PropertyFilters;
  onChangeFilters: (next: PropertyFilters) => void;
  onResetFilters: () => void;
  currency: CurrencyCode;
  onCurrencyChange: (c: CurrencyCode) => void;
  areaUnit: AreaUnit;
  onAreaUnitChange: (u: AreaUnit) => void;
  savedIds: string[];
  onToggleSave: (id: string) => void;
  onViewProperty: (property: PropertyListing) => void;
}

const ITEMS_PER_PAGE = 6;

export function PropertiesPage({
  filters,
  onChangeFilters,
  onResetFilters,
  currency,
  onCurrencyChange,
  areaUnit,
  onAreaUnitChange,
  savedIds,
  onToggleSave,
  onViewProperty,
}: PropertiesPageProps) {
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [page, setPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const filteredListings = useMemo(
    () => filterAndSortProperties(PROPERTIES, filters, sortBy, savedIds),
    [filters, sortBy, savedIds]
  );

  const totalPages = Math.max(1, Math.ceil(filteredListings.length / ITEMS_PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const paginatedListings = filteredListings.slice(
    (safePage - 1) * ITEMS_PER_PAGE,
    safePage * ITEMS_PER_PAGE
  );

  const updateFilter = <K extends keyof PropertyFilters>(key: K, value: PropertyFilters[K]) => {
    setPage(1);
    onChangeFilters({ ...filters, [key]: value });
  };

  return (
    <div className="bg-[#F1F5F9] min-h-screen py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-200">
          <div>
            <span className="inline-block text-xs font-semibold bg-[#D9F0F1] text-[#0F4C5C] px-3 py-1 rounded-full mb-2.5">
              Exclusive Inventory
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F172A]">
              Properties &amp; Estates
            </h1>
            <p className="text-sm text-[#64748B] mt-2 tabular-nums">
              Showing {filteredListings.length} {filteredListings.length === 1 ? 'residence' : 'residences'}
              {filters.savedOnly ? ' in your saved collection' : ''}
            </p>
          </div>

          {/* Toolbar Controls */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => updateFilter('savedOnly', !filters.savedOnly)}
              aria-pressed={filters.savedOnly}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                filters.savedOnly
                  ? 'bg-[#0F4C5C] text-white border-[#0F4C5C]'
                  : 'bg-[#FFFDF9] text-[#0F4C5C] border-slate-300 hover:bg-[#D9F0F1]/50'
              }`}
            >
              <Heart
                className={`w-3.5 h-3.5 ${filters.savedOnly ? 'fill-current text-[#FF6B4A]' : ''}`}
                strokeWidth={1.5}
              />
              Saved ({savedIds.length})
            </button>

            <select
              aria-label="Select currency"
              value={currency}
              onChange={(e) => onCurrencyChange(e.target.value as CurrencyCode)}
              className="px-3.5 py-2 text-xs font-semibold rounded-full border border-slate-300 bg-[#FFFDF9] text-[#0F4C5C]"
            >
              <option value="USD">USD ($)</option>
              <option value="PKR">PKR</option>
              <option value="EUR">EUR (€)</option>
              <option value="GBP">GBP (£)</option>
            </select>

            <select
              aria-label="Select area unit"
              value={areaUnit}
              onChange={(e) => onAreaUnitChange(e.target.value as AreaUnit)}
              className="px-3.5 py-2 text-xs font-semibold rounded-full border border-slate-300 bg-[#FFFDF9] text-[#0F4C5C]"
            >
              <option value="Sq Ft">Sq Ft</option>
              <option value="Marla">Marla</option>
              <option value="Kanal">Kanal</option>
            </select>

            <select
              aria-label="Sort properties"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="px-3.5 py-2 text-xs font-semibold rounded-full border border-slate-300 bg-[#FFFDF9] text-[#0F4C5C]"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="newest">Newest Listed</option>
              <option value="area-desc">Largest Area</option>
            </select>

            <div className="inline-flex rounded-full border border-slate-300 bg-[#FFFDF9] p-0.5" role="group" aria-label="View mode">
              <button
                type="button"
                aria-label="Grid view"
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded-full cursor-pointer ${
                  viewMode === 'grid' ? 'bg-[#0F4C5C] text-white' : 'text-[#64748B]'
                }`}
              >
                <LayoutGrid className="w-4 h-4" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                aria-label="List view"
                onClick={() => setViewMode('list')}
                className={`p-1.5 rounded-full cursor-pointer ${
                  viewMode === 'list' ? 'bg-[#0F4C5C] text-white' : 'text-[#64748B]'
                }`}
              >
                <List className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>

            <button
              type="button"
              onClick={() => setMobileFiltersOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-[#0F4C5C] text-white cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" strokeWidth={1.5} />
              Filters
            </button>
          </div>
        </div>

        {/* Main Sidebar + Grid */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Filter Sidebar */}
          <aside
            aria-label="Property Filters"
            className={`lg:col-span-3 bg-[#FFFDF9] border border-slate-200/80 rounded-2xl p-6 space-y-5 shadow-sm ${
              mobileFiltersOpen ? 'block' : 'hidden lg:block'
            }`}
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h2 className="font-serif text-lg font-semibold text-[#0F172A]">Refine Search</h2>
              <button
                type="button"
                onClick={() => {
                  setPage(1);
                  onResetFilters();
                }}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#64748B] hover:text-[#0F4C5C] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.5} />
                Reset
              </button>
            </div>

            <div>
              <label htmlFor="filter-query" className="block text-xs font-semibold text-[#0F172A] mb-1.5">
                Keyword or Address
              </label>
              <input
                id="filter-query"
                type="text"
                value={filters.query}
                onChange={(e) => updateFilter('query', e.target.value)}
                placeholder="Search title, street, area..."
                className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-300 bg-white focus:outline-none focus:border-[#0F4C5C]"
              />
            </div>

            <div>
              <span className="block text-xs font-semibold text-[#0F172A] mb-1.5">Status</span>
              <div className="grid grid-cols-3 gap-1 p-1 bg-[#F1F5F9] rounded-full">
                {(['All', 'For Sale', 'For Rent'] as ('All' | ListingStatus)[]).map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => updateFilter('status', st)}
                    className={`py-1.5 text-xs font-semibold rounded-full cursor-pointer transition-colors ${
                      filters.status === st
                        ? 'bg-[#0F4C5C] text-white'
                        : 'text-[#64748B] hover:text-[#0F172A]'
                    }`}
                  >
                    {st === 'All' ? 'All' : st === 'For Sale' ? 'Buy' : 'Rent'}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="filter-neighborhood" className="block text-xs font-semibold text-[#0F172A] mb-1.5">
                Neighborhood
              </label>
              <select
                id="filter-neighborhood"
                value={filters.neighborhood}
                onChange={(e) => updateFilter('neighborhood', e.target.value)}
                className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-300 bg-white"
              >
                <option value="All">All Neighborhoods</option>
                {NEIGHBORHOODS.map((nb) => (
                  <option key={nb.id} value={nb.name}>
                    {nb.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="filter-category" className="block text-xs font-semibold text-[#0F172A] mb-1.5">
                Property Type
              </label>
              <select
                id="filter-category"
                value={filters.category}
                onChange={(e) => updateFilter('category', e.target.value as 'All' | PropertyCategory)}
                className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-300 bg-white"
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

            <div>
              <label htmlFor="filter-max-price" className="block text-xs font-semibold text-[#0F172A] mb-1.5">
                Maximum Budget
              </label>
              <select
                id="filter-max-price"
                value={filters.maxPriceUSD ?? ''}
                onChange={(e) =>
                  updateFilter('maxPriceUSD', e.target.value ? Number(e.target.value) : null)
                }
                className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-300 bg-white"
              >
                <option value="">No Maximum</option>
                <option value="15000">Up to {formatPrice(15000, currency)} (Rentals)</option>
                <option value="1500000">Up to {formatPrice(1500000, currency)}</option>
                <option value="2500000">Up to {formatPrice(2500000, currency)}</option>
                <option value="3500000">Up to {formatPrice(3500000, currency)}</option>
                <option value="4500000">Up to {formatPrice(4500000, currency)}</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="filter-beds" className="block text-xs font-semibold text-[#0F172A] mb-1.5">
                  Min Beds
                </label>
                <select
                  id="filter-beds"
                  value={filters.minBedrooms}
                  onChange={(e) => updateFilter('minBedrooms', Number(e.target.value))}
                  className="w-full px-3 py-2 text-sm rounded-xl border border-slate-300 bg-white"
                >
                  <option value={0}>Any</option>
                  <option value={2}>2+</option>
                  <option value={3}>3+</option>
                  <option value={4}>4+</option>
                  <option value={5}>5+</option>
                </select>
              </div>
              <div>
                <label htmlFor="filter-baths" className="block text-xs font-semibold text-[#0F172A] mb-1.5">
                  Min Baths
                </label>
                <select
                  id="filter-baths"
                  value={filters.minBathrooms}
                  onChange={(e) => updateFilter('minBathrooms', Number(e.target.value))}
                  className="w-full px-3 py-2 text-sm rounded-xl border border-slate-300 bg-white"
                >
                  <option value={0}>Any</option>
                  <option value={2}>2+</option>
                  <option value={3}>3+</option>
                  <option value={4}>4+</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="filter-area" className="block text-xs font-semibold text-[#0F172A] mb-1.5">
                Minimum Size (Sq Ft Base)
              </label>
              <select
                id="filter-area"
                value={filters.minAreaSqFt ?? ''}
                onChange={(e) =>
                  updateFilter('minAreaSqFt', e.target.value ? Number(e.target.value) : null)
                }
                className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-300 bg-white"
              >
                <option value="">Any Size</option>
                <option value="2000">2,000+ Sq Ft</option>
                <option value="3000">3,000+ Sq Ft</option>
                <option value="4000">4,000+ Sq Ft</option>
                <option value="5445">5,445+ Sq Ft</option>
              </select>
            </div>
          </aside>

          {/* Listings Grid / List + Pagination */}
          <div className="lg:col-span-9">
            {paginatedListings.length === 0 ? (
              <div className="bg-[#FFFDF9] border border-slate-200 rounded-2xl p-12 text-center shadow-sm">
                <h2 className="font-serif text-2xl font-semibold text-[#0F172A]">
                  No Matching Properties Found
                </h2>
                <p className="text-sm text-[#64748B] mt-2 max-w-md mx-auto">
                  Try widening your budget, bedroom criteria, or clearing your active filters to explore our full portfolio.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setPage(1);
                    onResetFilters();
                  }}
                  className="mt-6 px-6 py-2.5 rounded-full bg-[#FF6B4A] hover:bg-[#F05A38] text-[#0F172A] text-sm font-semibold cursor-pointer"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <>
                <div
                  className={
                    viewMode === 'grid'
                      ? 'grid grid-cols-1 md:grid-cols-2 gap-6'
                      : 'flex flex-col gap-6'
                  }
                >
                  {paginatedListings.map((property) => (
                    <PropertyCard
                      key={property.id}
                      property={property}
                      currency={currency}
                      areaUnit={areaUnit}
                      isSaved={savedIds.includes(property.id)}
                      onToggleSave={onToggleSave}
                      onViewDetails={onViewProperty}
                      layout={viewMode}
                    />
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <nav
                    aria-label="Listings pagination"
                    className="mt-10 flex items-center justify-center gap-2"
                  >
                    <button
                      type="button"
                      disabled={safePage === 1}
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                      className="px-5 py-2 rounded-full border border-slate-300 bg-[#FFFDF9] text-sm font-medium text-[#0F4C5C] disabled:opacity-40 hover:bg-[#D9F0F1]/40 cursor-pointer disabled:cursor-not-allowed"
                    >
                      Previous
                    </button>
                    {Array.from({ length: totalPages }).map((_, idx) => {
                      const pageNum = idx + 1;
                      return (
                        <button
                          key={pageNum}
                          type="button"
                          onClick={() => setPage(pageNum)}
                          aria-current={safePage === pageNum ? 'page' : undefined}
                          className={`w-10 h-10 rounded-full text-sm font-semibold tabular-nums cursor-pointer ${
                            safePage === pageNum
                              ? 'bg-[#0F4C5C] text-white'
                              : 'border border-slate-300 bg-[#FFFDF9] text-[#0F4C5C] hover:bg-[#D9F0F1]/40'
                          }`}
                        >
                          {pageNum}
                        </button>
                      );
                    })}
                    <button
                      type="button"
                      disabled={safePage === totalPages}
                      onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                      className="px-5 py-2 rounded-full border border-slate-300 bg-[#FFFDF9] text-sm font-medium text-[#0F4C5C] disabled:opacity-40 hover:bg-[#D9F0F1]/40 cursor-pointer disabled:cursor-not-allowed"
                    >
                      Next
                    </button>
                  </nav>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
