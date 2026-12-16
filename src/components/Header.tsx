import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { AGENCY_CONFIG } from '../data/realEstateData';
import type { PageRoute } from '../types/realEstate';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

const PRIMARY_NAV: { label: string; page: PageRoute }[] = [
  { label: 'Properties', page: 'properties' },
  { label: 'Services', page: 'services' },
  { label: 'Neighborhoods', page: 'neighborhoods' },
  { label: 'Insights', page: 'blog' },
  { label: 'About', page: 'about' },
];

const MOBILE_NAV: { label: string; page: PageRoute }[] = [
  { label: 'Home', page: 'home' },
  { label: 'Properties', page: 'properties' },
  { label: 'Buy / Sell / Rent', page: 'services' },
  { label: 'Neighborhoods', page: 'neighborhoods' },
  { label: 'Testimonials & Sold', page: 'testimonials' },
  { label: 'Blog & Resources', page: 'blog' },
  { label: 'Mortgage & Valuation Tools', page: 'tools' },
  { label: 'About Us', page: 'about' },
  { label: 'Contact', page: 'contact' },
];

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (page: PageRoute) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FFFDF9]/95 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-[#0F4C5C] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6B4A]"
        >
          {AGENCY_CONFIG.agencyName}
        </button>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7">
          {PRIMARY_NAV.map((item) => {
            const active =
              currentPage === item.page ||
              (item.page === 'properties' && currentPage === 'property-detail') ||
              (item.page === 'blog' && currentPage === 'blog-detail');
            return (
              <button
                key={item.page}
                type="button"
                onClick={() => handleNav(item.page)}
                className={`text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6B4A] ${
                  active
                    ? 'text-[#0F4C5C] border-[#FF6B4A]'
                    : 'text-[#0F172A] border-transparent hover:text-[#0F4C5C] hover:border-[#D9F0F1]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 pill-shaped coral primary CTA + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('contact')}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#0F172A] bg-[#FF6B4A] hover:bg-[#F05A38] rounded-full transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C5C]"
          >
            Book a Free Consultation
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-slate-200 text-[#0F4C5C] hover:bg-[#F1F5F9] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" strokeWidth={1.5} /> : <Menu className="w-5 h-5" strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-[#FFFDF9] px-4 py-5 shadow-lg">
          <nav aria-label="Mobile Navigation" className="grid grid-cols-1 gap-1">
            {MOBILE_NAV.map((item) => {
              const active = currentPage === item.page;
              return (
                <button
                  key={item.page}
                  type="button"
                  onClick={() => handleNav(item.page)}
                  className={`w-full text-left px-4 py-2.5 rounded-full text-sm font-medium transition-colors cursor-pointer ${
                    active ? 'bg-[#0F4C5C] text-white' : 'text-[#0F172A] hover:bg-[#F1F5F9]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleNav('contact')}
              className="mt-3 w-full py-3 px-5 rounded-full bg-[#FF6B4A] hover:bg-[#F05A38] text-[#0F172A] text-sm font-semibold text-center cursor-pointer"
            >
              Book a Free Consultation
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
