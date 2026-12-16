import { AGENCY_CONFIG } from '../data/realEstateData';
import type { PageRoute } from '../types/realEstate';

interface LegalPageProps {
  mode: 'privacy' | 'terms';
  onNavigate: (page: PageRoute) => void;
}

export function LegalPage({ mode, onNavigate }: LegalPageProps) {
  const isPrivacy = mode === 'privacy';

  return (
    <div className="bg-[#FFFDF9] py-14 sm:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-200 mb-8">
          <div>
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#D9F0F1] text-[#0F4C5C] text-xs font-semibold mb-2">
              Compliance &amp; Disclosures
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F172A]">
              {isPrivacy ? 'Privacy Policy' : 'Terms of Service'}
            </h1>
          </div>
          <div className="inline-flex p-1 bg-[#F1F5F9] rounded-full">
            <button
              type="button"
              onClick={() => onNavigate('privacy')}
              className={`px-4 py-1.5 text-xs font-semibold rounded-full transition-colors cursor-pointer ${
                isPrivacy ? 'bg-[#0F4C5C] text-white' : 'text-[#64748B] hover:text-[#0F172A]'
              }`}
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onNavigate('terms')}
              className={`px-4 py-1.5 text-xs font-semibold rounded-full transition-colors cursor-pointer ${
                !isPrivacy ? 'bg-[#0F4C5C] text-white' : 'text-[#64748B] hover:text-[#0F172A]'
              }`}
            >
              Terms of Service
            </button>
          </div>
        </div>

        {isPrivacy ? (
          <div className="space-y-6 text-sm sm:text-base text-[#0F172A] leading-relaxed">
            <p className="text-xs text-[#64748B]">Effective Date: December 2026 · {AGENCY_CONFIG.fullBrandTitle}</p>
            <section>
              <h2 className="font-serif text-xl font-semibold text-[#0F4C5C] mb-2">1. Information We Collect</h2>
              <p className="text-[#64748B]">
                When you request a private property tour, free valuation, or brokerage consultation, we collect your name, email address, telephone number, and property preferences strictly to respond to your inquiry and provide tailored advisory services.
              </p>
            </section>
            <section>
              <h2 className="font-serif text-xl font-semibold text-[#0F4C5C] mb-2">2. Local Preferences &amp; Saved Properties</h2>
              <p className="text-[#64748B]">
                Your saved property shortlist, selected display currency, and preferred area measurement unit are stored locally in your browser so your search experience remains continuous across visits.
              </p>
            </section>
            <section>
              <h2 className="font-serif text-xl font-semibold text-[#0F4C5C] mb-2">3. Confidentiality &amp; Data Protection</h2>
              <p className="text-[#64748B]">
                {AGENCY_CONFIG.fullBrandTitle} never sells or rents client contact information to third-party lead aggregators. You may request access, correction, or deletion of your inquiry records at any time by contacting{' '}
                <a href={`mailto:${AGENCY_CONFIG.email}`} className="text-[#0F4C5C] font-semibold underline hover:text-[#FF6B4A]">
                  {AGENCY_CONFIG.email}
                </a>.
              </p>
            </section>
          </div>
        ) : (
          <div className="space-y-6 text-sm sm:text-base text-[#0F172A] leading-relaxed">
            <p className="text-xs text-[#64748B]">Effective Date: December 2026 · {AGENCY_CONFIG.fullBrandTitle}</p>
            <section>
              <h2 className="font-serif text-xl font-semibold text-[#0F4C5C] mb-2">1. Listing Accuracy &amp; Availability</h2>
              <p className="text-[#64748B]">
                Property prices, square footage, lot dimensions, and availability statuses presented on this website are gathered from reliable public and owner-provided sources, but are subject to prior sale, price change, or withdrawal without notice.
              </p>
            </section>
            <section>
              <h2 className="font-serif text-xl font-semibold text-[#0F4C5C] mb-2">2. Financial &amp; Valuation Tools</h2>
              <p className="text-[#64748B]">
                Our mortgage payment estimator and automated valuation indicator provide illustrative planning figures only and do not constitute a mortgage commitment, formal appraisal, or legal/tax advice.
              </p>
            </section>
            <section>
              <h2 className="font-serif text-xl font-semibold text-[#0F4C5C] mb-2">3. Equal Housing Opportunity</h2>
              <p className="text-[#64748B]">
                {AGENCY_CONFIG.fullBrandTitle} ({AGENCY_CONFIG.licenseBadge}) is pledged to the letter and spirit of fair housing laws providing equal opportunity across all residential transactions.
              </p>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
