import { MessageCircle, Phone } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { AGENCY_CONFIG, BLOG_POSTS, PROPERTIES } from './data/realEstateData';
import { AboutPage } from './pages/AboutPage';
import { BlogPage } from './pages/BlogPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { LegalPage } from './pages/LegalPage';
import { NeighborhoodsPage } from './pages/NeighborhoodsPage';
import { PropertiesPage } from './pages/PropertiesPage';
import { PropertyDetailPage } from './pages/PropertyDetailPage';
import { ServicesPage } from './pages/ServicesPage';
import { TestimonialsPage } from './pages/TestimonialsPage';
import { ToolsPage } from './pages/ToolsPage';
import type {
  AreaUnit,
  BlogPost,
  CurrencyCode,
  PageRoute,
  PropertyFilters,
  PropertyListing,
} from './types/realEstate';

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

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>('home');
  const [selectedProperty, setSelectedProperty] = useState<PropertyListing>(PROPERTIES[0]);
  const [selectedBlogPost, setSelectedBlogPost] = useState<BlogPost | null>(null);
  const [filters, setFilters] = useState<PropertyFilters>(DEFAULT_FILTERS);

  const [currency, setCurrency] = useState<CurrencyCode>(() =>
    readStorage<CurrencyCode>('ac_currency', AGENCY_CONFIG.defaultCurrency)
  );
  const [areaUnit, setAreaUnit] = useState<AreaUnit>(() =>
    readStorage<AreaUnit>('ac_area_unit', AGENCY_CONFIG.defaultAreaUnit)
  );
  const [savedIds, setSavedIds] = useState<string[]>(() =>
    readStorage<string[]>('ac_saved_properties', [])
  );
  const [showMobileFab, setShowMobileFab] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowMobileFab(window.scrollY > 280);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Sync URL hash -> state on initial mount and hashchange
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace(/^#\/?/, '');
      if (!hash) {
        setCurrentPage('home');
        return;
      }
      if (hash.startsWith('property/')) {
        const slug = hash.replace('property/', '');
        const match = PROPERTIES.find((p) => p.slug === slug);
        if (match) {
          setSelectedProperty(match);
          setCurrentPage('property-detail');
          return;
        }
      }
      if (hash.startsWith('blog/')) {
        const slug = hash.replace('blog/', '');
        const post = BLOG_POSTS.find((b) => b.slug === slug) ?? null;
        setSelectedBlogPost(post);
        setCurrentPage('blog');
        return;
      }
      const validPages: PageRoute[] = [
        'home',
        'properties',
        'services',
        'about',
        'neighborhoods',
        'testimonials',
        'blog',
        'tools',
        'contact',
        'privacy',
        'terms',
      ];
      if (validPages.includes(hash as PageRoute)) {
        if (hash === 'blog') setSelectedBlogPost(null);
        setCurrentPage(hash as PageRoute);
      }
    };

    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  // Persist user preferences
  useEffect(() => {
    try {
      window.localStorage.setItem('ac_currency', JSON.stringify(currency));
      window.localStorage.setItem('ac_area_unit', JSON.stringify(areaUnit));
      window.localStorage.setItem('ac_saved_properties', JSON.stringify(savedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [currency, areaUnit, savedIds]);

  // Dynamic SEO document title & meta description per page
  useEffect(() => {
    const titles: Record<PageRoute, string> = {
      home: `${AGENCY_CONFIG.fullBrandTitle} | ${AGENCY_CONFIG.tagline}`,
      properties: `Properties & Estates | ${AGENCY_CONFIG.fullBrandTitle}`,
      'property-detail': `${selectedProperty.title} | ${AGENCY_CONFIG.fullBrandTitle}`,
      services: `Buy, Sell & Lease Advisory | ${AGENCY_CONFIG.fullBrandTitle}`,
      about: `About ${AGENCY_CONFIG.principalName} & Team | ${AGENCY_CONFIG.fullBrandTitle}`,
      neighborhoods: `Neighborhood Guides | ${AGENCY_CONFIG.fullBrandTitle}`,
      testimonials: `Client Success Stories & Sold | ${AGENCY_CONFIG.fullBrandTitle}`,
      blog: selectedBlogPost
        ? `${selectedBlogPost.title} | ${AGENCY_CONFIG.fullBrandTitle}`
        : `Market Journal & Guides | ${AGENCY_CONFIG.fullBrandTitle}`,
      'blog-detail': `${selectedBlogPost?.title ?? 'Journal'} | ${AGENCY_CONFIG.fullBrandTitle}`,
      tools: `Mortgage & Valuation Tools | ${AGENCY_CONFIG.fullBrandTitle}`,
      contact: `Book a Free Consultation | ${AGENCY_CONFIG.fullBrandTitle}`,
      privacy: `Privacy Policy | ${AGENCY_CONFIG.fullBrandTitle}`,
      terms: `Terms of Service | ${AGENCY_CONFIG.fullBrandTitle}`,
    };
    document.title = titles[currentPage];
  }, [currentPage, selectedProperty, selectedBlogPost]);

  const navigateTo = (page: PageRoute) => {
    if (page === 'blog') {
      setSelectedBlogPost(null);
    }
    setCurrentPage(page);
    window.location.hash = page === 'home' ? '' : `#/${page}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleViewProperty = (property: PropertyListing) => {
    setSelectedProperty(property);
    setCurrentPage('property-detail');
    window.location.hash = `#/property/${property.slug}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearchProperties = (partial: Partial<PropertyFilters>) => {
    setFilters({ ...DEFAULT_FILTERS, ...partial });
    navigateTo('properties');
  };

  const handleSelectNeighborhood = (neighborhoodName: string) => {
    setFilters({ ...DEFAULT_FILTERS, neighborhood: neighborhoodName });
    navigateTo('properties');
  };

  const handleOpenBlogPost = (post: BlogPost | null) => {
    setSelectedBlogPost(post);
    setCurrentPage('blog');
    window.location.hash = post ? `#/blog/${post.slug}` : '#/blog';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleSave = (id: string) => {
    setSavedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDF9] text-[#0F172A]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#0F4C5C] focus:text-white focus:rounded-full"
      >
        Skip to main content
      </a>

      <Header currentPage={currentPage} onNavigate={navigateTo} />

      <main id="main-content" className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            currency={currency}
            areaUnit={areaUnit}
            savedIds={savedIds}
            onToggleSave={handleToggleSave}
            onNavigate={navigateTo}
            onSearchProperties={handleSearchProperties}
            onViewProperty={handleViewProperty}
            onSelectNeighborhood={handleSelectNeighborhood}
            onOpenBlogPost={handleOpenBlogPost}
          />
        )}

        {currentPage === 'properties' && (
          <PropertiesPage
            filters={filters}
            onChangeFilters={setFilters}
            onResetFilters={() => setFilters(DEFAULT_FILTERS)}
            currency={currency}
            onCurrencyChange={setCurrency}
            areaUnit={areaUnit}
            onAreaUnitChange={setAreaUnit}
            savedIds={savedIds}
            onToggleSave={handleToggleSave}
            onViewProperty={handleViewProperty}
          />
        )}

        {currentPage === 'property-detail' && (
          <PropertyDetailPage
            property={selectedProperty}
            currency={currency}
            areaUnit={areaUnit}
            isSaved={savedIds.includes(selectedProperty.id)}
            savedIds={savedIds}
            onToggleSave={handleToggleSave}
            onBackToProperties={() => navigateTo('properties')}
            onViewProperty={handleViewProperty}
          />
        )}

        {currentPage === 'services' && (
          <ServicesPage currency={currency} areaUnit={areaUnit} onNavigate={navigateTo} />
        )}

        {currentPage === 'about' && <AboutPage onNavigate={navigateTo} />}

        {currentPage === 'neighborhoods' && (
          <NeighborhoodsPage
            currency={currency}
            areaUnit={areaUnit}
            onSelectNeighborhood={handleSelectNeighborhood}
            onNavigate={navigateTo}
          />
        )}

        {currentPage === 'testimonials' && (
          <TestimonialsPage currency={currency} onNavigate={navigateTo} />
        )}

        {(currentPage === 'blog' || currentPage === 'blog-detail') && (
          <BlogPage selectedPost={selectedBlogPost} onSelectPost={handleOpenBlogPost} />
        )}

        {currentPage === 'tools' && (
          <ToolsPage
            currency={currency}
            onCurrencyChange={setCurrency}
            areaUnit={areaUnit}
            onAreaUnitChange={setAreaUnit}
          />
        )}

        {currentPage === 'contact' && <ContactPage />}

        {(currentPage === 'privacy' || currentPage === 'terms') && (
          <LegalPage mode={currentPage} onNavigate={navigateTo} />
        )}
      </main>

      <Footer
        onNavigate={navigateTo}
        currency={currency}
        onCurrencyChange={setCurrency}
        areaUnit={areaUnit}
        onAreaUnitChange={setAreaUnit}
      />

      {/* Mobile Floating WhatsApp & Call Quick Actions (Compact circular buttons, hidden over home hero at y=0) */}
      {(currentPage !== 'home' || showMobileFab) && (
        <div className="md:hidden fixed bottom-3 right-3 z-30 flex items-center gap-2">
          <a
            href={`tel:${AGENCY_CONFIG.phone}`}
            aria-label="Call brokerage office"
            className="w-11 h-11 rounded-full bg-[#0F4C5C] text-white shadow-lg border border-[#2A7284] flex items-center justify-center hover:bg-[#0A3743] transition-colors"
          >
            <Phone className="w-4 h-4 text-[#D9F0F1]" strokeWidth={1.5} />
          </a>
          <a
            href={`https://wa.me/${AGENCY_CONFIG.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="w-11 h-11 rounded-full bg-[#FF6B4A] text-[#0F172A] shadow-lg flex items-center justify-center hover:bg-[#F05A38] transition-colors"
          >
            <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
          </a>
        </div>
      )}
    </div>
  );
}
