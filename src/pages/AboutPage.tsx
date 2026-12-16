import { Award, CheckCircle2, Mail, ShieldCheck } from 'lucide-react';
import { AGENCY_CONFIG, PRINCIPAL_PORTRAIT, TEAM_MEMBERS } from '../data/realEstateData';
import type { PageRoute } from '../types/realEstate';

interface AboutPageProps {
  onNavigate: (page: PageRoute) => void;
}

const AWARDS = [
  { year: '2026', title: 'Top 1% Luxury Brokerage Volume', issuer: 'National Real Estate Council' },
  { year: '2025', title: 'Certified International Property Specialist (CIPS)', issuer: 'Global Brokerage Board' },
  { year: '2024', title: 'Architectural Marketing Excellence Award', issuer: 'Luxury Estate Guild' },
  { year: '2023', title: 'Five-Star Client Retention Distinction', issuer: 'Independent Client Survey' },
];

const VALUES = [
  {
    title: 'Fiduciary Transparency',
    detail: 'Every valuation, inspection finding, and fee structure is presented candidly—never shaded to rush a closing.',
  },
  {
    title: 'Architectural Literacy',
    detail: 'We evaluate structural integrity, natural light, material craft, and long-term neighborhood zoning.',
  },
  {
    title: 'Discreet Execution',
    detail: 'From NDA-protected private tours to family office portfolio transfers, client confidentiality comes first.',
  },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="bg-[#FFFDF9]">
      {/* Principal Bio Hero Split */}
      <section className="py-16 lg:py-20 bg-[#F1F5F9] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-sm aspect-[3/4] max-w-md mx-auto">
              <img
                src={PRINCIPAL_PORTRAIT}
                alt={`${AGENCY_CONFIG.principalName}, Principal Broker at ${AGENCY_CONFIG.fullBrandTitle}`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <span className="inline-block text-xs font-semibold bg-[#D9F0F1] text-[#0F4C5C] px-3 py-1 rounded-full">
              About Our Practice
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-[#0F172A] text-balance">
              {AGENCY_CONFIG.principalName} &amp; {AGENCY_CONFIG.fullBrandTitle}
            </h1>
            <p className="text-base text-[#0F172A] leading-relaxed">
              Founded in 2008 on a simple conviction—that residential real estate deserves the same analytical rigor and quiet discretion as private wealth management—{AGENCY_CONFIG.fullBrandTitle} has advised over 420 families, executives, and institutional investors across {AGENCY_CONFIG.cityArea}.
            </p>
            <p className="text-base text-[#64748B] leading-relaxed">
              Before establishing the brokerage, {AGENCY_CONFIG.principalName} spent a decade in architectural development and capital markets underwriting. Today, our team combines deep neighborhood knowledge, private off-market relationships, and editorial property presentation to protect and compound our clients&apos; equity.
            </p>

            <div className="pt-3 flex flex-wrap gap-4 text-sm text-[#0F4C5C] font-medium">
              <span className="inline-flex items-center gap-2 bg-[#D9F0F1] px-3.5 py-1.5 rounded-full">
                <ShieldCheck className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                {AGENCY_CONFIG.licenseBadge}
              </span>
              <span className="inline-flex items-center gap-2 bg-[#D9F0F1] px-3.5 py-1.5 rounded-full">
                <CheckCircle2 className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                CLHMS Guild Certified
              </span>
            </div>

            <div className="pt-4">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="px-7 py-3 rounded-full bg-[#FF6B4A] hover:bg-[#F05A38] text-[#0F172A] text-sm font-semibold transition-colors cursor-pointer shadow-sm"
              >
                Schedule a Private Introduction
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-16 bg-[#FFFDF9] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <span className="inline-block text-xs font-semibold bg-[#D9F0F1] text-[#0F4C5C] px-3 py-1 rounded-full mb-2">
              Mission &amp; Principles
            </span>
            <h2 className="font-serif text-3xl font-semibold text-[#0F172A]">
              How We Represent Your Interests
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {VALUES.map((val, idx) => (
              <div key={val.title} className="bg-[#F1F5F9] border border-slate-200/80 rounded-2xl p-6">
                <span className="font-serif text-xl font-bold text-[#0F4C5C] tabular-nums block mb-2">
                  0{idx + 1}.
                </span>
                <h3 className="font-serif text-xl font-semibold text-[#0F172A] mb-2">{val.title}</h3>
                <p className="text-sm text-[#64748B] leading-relaxed">{val.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Licenses & Awards */}
      <section className="py-16 bg-[#0F4C5C] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <span className="inline-block text-xs font-semibold bg-[#D9F0F1] text-[#0F4C5C] px-3 py-1 rounded-full mb-2.5">
              Credentials &amp; Recognition
            </span>
            <h2 className="font-serif text-3xl font-semibold text-white">Licenses &amp; Industry Awards</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {AWARDS.map((item) => (
              <div key={item.title} className="bg-[#135C6E] border border-[#2A7284] rounded-2xl p-6">
                <div className="flex items-center justify-between mb-3">
                  <Award className="w-5 h-5 text-[#D9F0F1]" strokeWidth={1.5} aria-hidden="true" />
                  <span className="text-xs font-semibold bg-[#D9F0F1] text-[#0F4C5C] px-2.5 py-0.5 rounded-full tabular-nums">
                    {item.year}
                  </span>
                </div>
                <h3 className="font-serif text-lg font-semibold text-white">{item.title}</h3>
                <p className="text-xs text-white/75 mt-1.5">{item.issuer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Advisory Team */}
      <section className="py-16 lg:py-20 bg-[#FFFDF9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <span className="inline-block text-xs font-semibold bg-[#D9F0F1] text-[#0F4C5C] px-3 py-1 rounded-full mb-2">
              Advisory Leadership
            </span>
            <h2 className="font-serif text-3xl font-semibold text-[#0F172A]">Meet Our Team</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM_MEMBERS.map((member) => {
              const initials = member.name
                .split(' ')
                .map((n) => n[0])
                .join('');
              return (
                <article
                  key={member.id}
                  className="bg-[#F1F5F9] border border-slate-200/80 rounded-2xl overflow-hidden flex flex-col justify-between shadow-sm"
                >
                  <div>
                    <div className="aspect-[4/3] bg-[#0F4C5C] overflow-hidden flex items-center justify-center">
                      {member.image ? (
                        <img
                          src={member.image}
                          alt={member.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover object-top"
                        />
                      ) : (
                        <div className="text-center p-6">
                          <span className="font-serif text-4xl font-semibold text-[#D9F0F1] tracking-wider">
                            {initials}
                          </span>
                          <p className="text-xs text-white/80 mt-2">{member.specialty}</p>
                        </div>
                      )}
                    </div>
                    <div className="p-5">
                      <h3 className="font-serif text-xl font-semibold text-[#0F172A]">{member.name}</h3>
                      <p className="text-xs font-semibold text-[#0F4C5C] mt-0.5">{member.role}</p>
                      <p className="text-xs text-[#64748B] mt-1">
                        {member.license} · {member.experienceYears} yrs exp.
                      </p>
                      <p className="text-sm text-[#64748B] mt-3 leading-relaxed">{member.bio}</p>
                    </div>
                  </div>
                  <div className="px-5 pb-5">
                    <a
                      href={`mailto:${member.email}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F4C5C] hover:text-[#FF6B4A]"
                    >
                      <Mail className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                      {member.email}
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
