import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { AGENCY_CONFIG } from '../data/realEstateData';
import type { AreaUnit, CurrencyCode, PageRoute } from '../types/realEstate';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
  currency: CurrencyCode;
  onCurrencyChange: (c: CurrencyCode) => void;
  areaUnit: AreaUnit;
  onAreaUnitChange: (u: AreaUnit) => void;
}

export function Footer({
  onNavigate,
  currency,
  onCurrencyChange,
  areaUnit,
  onAreaUnitChange,
}: FooterProps) {
  return (
    <footer className="bg-[#0F4C5C] text-white border-t border-[#1A6275]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand & Trust */}
          <div className="space-y-4">
            <h2 className="font-serif text-2xl font-semibold text-white">
              {AGENCY_CONFIG.fullBrandTitle}
            </h2>
            <p className="text-sm text-[#D9F0F1] leading-relaxed">{AGENCY_CONFIG.tagline}</p>
            <p className="text-xs text-white/75">{AGENCY_CONFIG.cityArea}</p>
            <p className="inline-block text-xs font-medium bg-[#D9F0F1] text-[#0F4C5C] px-3 py-1 rounded-full">
              {AGENCY_CONFIG.licenseBadge}
            </p>
          </div>

          {/* Explore Links */}
          <div>
            <h3 className="font-sans text-sm font-semibold text-white mb-4">Advisory &amp; Listings</h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Featured Properties', page: 'properties' as PageRoute },
                { label: 'Buy, Sell & Rent Services', page: 'services' as PageRoute },
                { label: 'Neighborhood Guides', page: 'neighborhoods' as PageRoute },
                { label: 'Success Stories & Sold', page: 'testimonials' as PageRoute },
                { label: 'Market Journal & Tips', page: 'blog' as PageRoute },
                { label: 'Mortgage & Valuation Tools', page: 'tools' as PageRoute },
                { label: 'About Our Practice', page: 'about' as PageRoute },
              ].map((link) => (
                <li key={link.page}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.page)}
                    className="text-white/85 hover:text-[#FF6B4A] transition-colors cursor-pointer text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Hours */}
          <div>
            <h3 className="font-sans text-sm font-semibold text-white mb-4">Private Client Office</h3>
            <ul className="space-y-3 text-sm text-white/90">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D9F0F1] shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
                <span>{AGENCY_CONFIG.officeAddress}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#D9F0F1] shrink-0" strokeWidth={1.5} aria-hidden="true" />
                <a href={`tel:${AGENCY_CONFIG.phone}`} className="hover:text-[#FF6B4A] transition-colors tabular-nums">
                  {AGENCY_CONFIG.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#D9F0F1] shrink-0" strokeWidth={1.5} aria-hidden="true" />
                <a href={`mailto:${AGENCY_CONFIG.email}`} className="hover:text-[#FF6B4A] transition-colors">
                  {AGENCY_CONFIG.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 text-[#D9F0F1] shrink-0" strokeWidth={1.5} aria-hidden="true" />
                <a
                  href={`https://wa.me/${AGENCY_CONFIG.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FF6B4A] transition-colors"
                >
                  WhatsApp Direct Advisory
                </a>
              </li>
            </ul>
            <p className="text-xs text-white/70 mt-4 leading-relaxed">{AGENCY_CONFIG.officeHours}</p>
          </div>

          {/* Display Preferences & CTA */}
          <div className="space-y-5">
            <h3 className="font-sans text-sm font-semibold text-white">Display Preferences</h3>
            <div className="space-y-3">
              <div>
                <label htmlFor="footer-currency" className="block text-xs text-white/80 mb-1">
                  Currency
                </label>
                <select
                  id="footer-currency"
                  value={currency}
                  onChange={(e) => onCurrencyChange(e.target.value as CurrencyCode)}
                  className="w-full bg-[#0A3743] border border-[#2A7284] rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-[#D9F0F1]"
                >
                  <option value="USD">USD ($)</option>
                  <option value="PKR">PKR (Crore / Lac)</option>
                  <option value="EUR">EUR (€)</option>
                  <option value="GBP">GBP (£)</option>
                </select>
              </div>
              <div>
                <label htmlFor="footer-unit" className="block text-xs text-white/80 mb-1">
                  Area Unit
                </label>
                <select
                  id="footer-unit"
                  value={areaUnit}
                  onChange={(e) => onAreaUnitChange(e.target.value as AreaUnit)}
                  className="w-full bg-[#0A3743] border border-[#2A7284] rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-[#D9F0F1]"
                >
                  <option value="Sq Ft">Square Feet (Sq Ft)</option>
                  <option value="Marla">Marla</option>
                  <option value="Kanal">Kanal</option>
                </select>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="w-full py-2.5 px-5 rounded-full bg-[#FF6B4A] hover:bg-[#F05A38] text-[#0F172A] text-sm font-semibold transition-colors cursor-pointer"
              >
                Schedule Private Consultation
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="mt-12 pt-8 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/75">
          <p>
            © {new Date().getFullYear()} {AGENCY_CONFIG.fullBrandTitle}. All rights reserved. Equal Housing Opportunity.
          </p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => onNavigate('privacy')}
              className="hover:text-[#FF6B4A] transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onNavigate('terms')}
              className="hover:text-[#FF6B4A] transition-colors cursor-pointer"
            >
              Terms of Service
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="hover:text-[#FF6B4A] transition-colors cursor-pointer"
            >
              Contact Office
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
