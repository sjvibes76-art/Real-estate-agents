import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { LeadCaptureForm } from '../components/LeadCaptureForm';
import { ValuationForm } from '../components/ValuationForm';
import { FAQS } from '../data/realEstateData';
import type { AreaUnit, CurrencyCode, PageRoute } from '../types/realEstate';

interface ServicesPageProps {
  currency: CurrencyCode;
  areaUnit: AreaUnit;
  onNavigate: (page: PageRoute) => void;
}

type ServiceTab = 'Buy' | 'Sell' | 'Rent' | 'Management & Investment';

const PROCESS_STEPS: Record<ServiceTab, { step: string; title: string; detail: string }[]> = {
  Buy: [
    {
      step: '01.',
      title: 'Acquisition Brief & Underwriting',
      detail: 'Define neighborhood, architectural criteria, budget ceiling, and pre-underwritten financing.',
    },
    {
      step: '02.',
      title: 'Private & On-Market Touring',
      detail: 'Gain curated access to public listings alongside discreet off-market pocket residences.',
    },
    {
      step: '03.',
      title: 'Comparable Valuation & Negotiation',
      detail: 'Structure clean offer terms backed by street-level comparable data and seller alignment.',
    },
    {
      step: '04.',
      title: 'Due Diligence & Seamless Closing',
      detail: 'Coordinate structural inspections, title review, escrow milestones, and key handover.',
    },
  ],
  Sell: [
    {
      step: '01.',
      title: 'Data-Driven Pricing Strategy',
      detail: 'Benchmark recent closings, active competition, and architectural upgrades to maximize net equity.',
    },
    {
      step: '02.',
      title: 'Editorial Staging & Twilight Media',
      detail: 'Curate furnishings, architectural photography, 3D floor plans, and private listing dossiers.',
    },
    {
      step: '03.',
      title: 'Targeted Private & Global Launch',
      detail: 'Syndicate across luxury networks, qualified buyer registries, and vetted private broker previews.',
    },
    {
      step: '04.',
      title: 'Offer Vetting & Closing Execution',
      detail: 'Verify buyer funds, negotiate inspection terms, and steer the transaction to an on-time closing.',
    },
  ],
  Rent: [
    {
      step: '01.',
      title: 'Relocation & Lifestyle Matching',
      detail: 'Shortlist furnished or unfurnished residences near top schools, business hubs, or waterfronts.',
    },
    {
      step: '02.',
      title: 'Private Walkthroughs & Virtual Tours',
      detail: 'Conduct in-person or live high-definition tours tailored around executive schedules.',
    },
    {
      step: '03.',
      title: 'Transparent Lease Structuring',
      detail: 'Review maintenance responsibilities, renewal options, and corporate lease compliance.',
    },
    {
      step: '04.',
      title: 'Concierge Move-In Support',
      detail: 'Coordinate utility setup, HOA orientation, and property condition documentation.',
    },
  ],
  'Management & Investment': [
    {
      step: '01.',
      title: 'Yield & Capital Preservation Model',
      detail: 'Stress-test net operating income, cap rates, vacancy reserves, and micro-market liquidity.',
    },
    {
      step: '02.',
      title: 'Rigorous Tenant Placement',
      detail: 'Full credit, employment, and landlord history vetting to protect asset condition and cash flow.',
    },
    {
      step: '03.',
      title: 'Preventative Asset Stewardship',
      detail: 'Scheduled seasonal inspections, vetted vendor oversight, and immediate maintenance dispatch.',
    },
    {
      step: '04.',
      title: 'Monthly Owner Statements',
      detail: 'Receive clear income, expense, and tax-ready annual asset performance reporting.',
    },
  ],
};

export function ServicesPage({ currency, areaUnit, onNavigate }: ServicesPageProps) {
  const [activeTab, setActiveTab] = useState<ServiceTab>('Buy');
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQS[0]?.id ?? null);

  return (
    <div className="bg-[#FFFDF9]">
      {/* Header Banner */}
      <section className="bg-[#0F4C5C] text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-block text-xs font-semibold bg-[#D9F0F1] text-[#0F4C5C] px-3.5 py-1 rounded-full mb-3">
            Advisory Disciplines
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-white text-balance max-w-3xl">
            Buy, Sell, Lease &amp; Manage With Editorial Precision
          </h1>
          <p className="mt-4 text-sm sm:text-base text-white/85 max-w-2xl leading-relaxed">
            Every engagement pairs disciplined market intelligence with dedicated principal representation.
          </p>

          {/* Service Tabs */}
          <div className="mt-8 inline-flex flex-wrap gap-1.5 p-1.5 bg-[#0A3743] rounded-full" role="tablist">
            {(['Buy', 'Sell', 'Rent', 'Management & Investment'] as ServiceTab[]).map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={activeTab === tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === tab ? 'bg-[#FF6B4A] text-[#0F172A]' : 'text-white/85 hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Step-by-Step Process */}
      <section className="py-16 bg-[#F1F5F9] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-block text-xs font-semibold bg-[#D9F0F1] text-[#0F4C5C] px-3 py-1 rounded-full mb-2">
                Step-by-Step Methodology
              </span>
              <h2 className="font-serif text-3xl font-semibold text-[#0F172A]">
                How We Execute {activeTab} Engagements
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('properties')}
              className="px-5 py-2 rounded-full border border-[#0F4C5C]/25 bg-[#FFFDF9] text-sm font-semibold text-[#0F4C5C] hover:bg-[#0F4C5C] hover:text-white transition-colors cursor-pointer"
            >
              Browse Active Portfolio
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS[activeTab].map((item) => (
              <div key={item.step} className="bg-[#FFFDF9] border border-slate-200/80 rounded-2xl p-6 shadow-sm">
                <span className="font-serif text-2xl font-bold text-[#0F4C5C] tabular-nums block mb-3">
                  {item.step}
                </span>
                <h3 className="font-serif text-lg font-semibold text-[#0F172A] mb-2">{item.title}</h3>
                <p className="text-sm text-[#64748B] leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Free Home Valuation Section */}
      <section className="py-16 bg-[#FFFDF9] border-b border-slate-200" id="free-valuation">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <span className="inline-block text-xs font-semibold bg-[#D9F0F1] text-[#0F4C5C] px-3 py-1 rounded-full mb-2.5">
              Seller Advisory
            </span>
            <h2 className="font-serif text-3xl font-semibold text-[#0F172A] text-balance">
              Thinking of Selling? Start With an Accurate Valuation.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#64748B] leading-relaxed">
              Automated online portals miss architectural finishes, lot orientation, and street-level buyer demand. Use our valuation tool for an immediate benchmark followed by a personal Comparable Market Analysis.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-[#0F172A]">
              <li>• Street-level closed comparable review</li>
              <li>• Pre-listing ROI staging recommendations</li>
              <li>• Confidential off-market buyer matching option</li>
            </ul>
          </div>
          <div className="lg:col-span-7">
            <ValuationForm currency={currency} areaUnit={areaUnit} />
          </div>
        </div>
      </section>

      {/* FAQs & Consultation Form */}
      <section className="py-16 bg-[#F1F5F9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7">
            <span className="inline-block text-xs font-semibold bg-[#D9F0F1] text-[#0F4C5C] px-3 py-1 rounded-full mb-2.5">
              Common Questions
            </span>
            <h2 className="font-serif text-3xl font-semibold text-[#0F172A] mb-6">
              Frequently Asked Questions
            </h2>
            <div className="space-y-3">
              {FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id} className="bg-[#FFFDF9] border border-slate-200/80 rounded-2xl overflow-hidden shadow-sm">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-[#F1F5F9]/50"
                    >
                      <div>
                        <span className="inline-block text-xs font-semibold bg-[#D9F0F1] text-[#0F4C5C] px-2.5 py-0.5 rounded-full mb-1">
                          {faq.category}
                        </span>
                        <span className="font-serif text-base sm:text-lg font-semibold text-[#0F172A] block">
                          {faq.question}
                        </span>
                      </div>
                      {isOpen ? (
                        <ChevronUp className="w-5 h-5 text-[#0F4C5C] shrink-0" strokeWidth={1.5} />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-[#0F4C5C] shrink-0" strokeWidth={1.5} />
                      )}
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 text-sm text-[#64748B] leading-relaxed border-t border-slate-100 pt-3">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#FFFDF9] border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">
            <LeadCaptureForm
              title="Request a Service Consultation"
              subtitle="Share your buying, selling, or asset management objectives."
              submitLabel="Book Advisory Call"
              showInquiryType
              defaultInquiryType={
                activeTab === 'Sell'
                  ? 'Selling & Free Valuation'
                  : activeTab === 'Rent'
                  ? 'Luxury Leasing & Rental'
                  : activeTab === 'Management & Investment'
                  ? 'Investment Advisory'
                  : 'Buying a Property'
              }
            />
          </div>
        </div>
      </section>
    </div>
  );
}
