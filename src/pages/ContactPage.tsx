import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { LeadCaptureForm } from '../components/LeadCaptureForm';
import { AGENCY_CONFIG } from '../data/realEstateData';

export function ContactPage() {
  return (
    <div className="bg-[#F1F5F9] min-h-screen py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#D9F0F1] text-[#0F4C5C] text-xs font-semibold mb-3">
            Private Client Desk
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-[#0F172A] tracking-tight">
            Book a Free Consultation
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#64748B] leading-relaxed">
            Whether you are acquiring an architectural residence, preparing a sale, or seeking investment underwriting, our advisors respond within two business hours.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Contact Form */}
          <div className="lg:col-span-7 bg-[#FFFDF9] border border-slate-200/80 rounded-2xl shadow-sm p-6 sm:p-8">
            <LeadCaptureForm
              title="Send a Direct Inquiry"
              subtitle="All consultations are strictly confidential and carry zero obligation."
              submitLabel="Submit Inquiry"
              showInquiryType
            />
          </div>

          {/* Office Details & WhatsApp CTA */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#0F4C5C] text-white rounded-2xl shadow-sm p-6 sm:p-8 space-y-5">
              <h2 className="font-serif text-2xl font-semibold text-white">Office &amp; Direct Lines</h2>

              <div className="space-y-4 text-sm text-[#D9F0F1]/90">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#D9F0F1] shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-white">Headquarters</p>
                    <p className="text-[#D9F0F1]/85 mt-0.5">{AGENCY_CONFIG.officeAddress}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#D9F0F1] shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-white">Telephone</p>
                    <a
                      href={`tel:${AGENCY_CONFIG.phone}`}
                      className="text-[#D9F0F1]/85 hover:text-[#FF6B4A] transition-colors tabular-nums"
                    >
                      {AGENCY_CONFIG.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#D9F0F1] shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-white">Advisory Email</p>
                    <a
                      href={`mailto:${AGENCY_CONFIG.email}`}
                      className="text-[#D9F0F1]/85 hover:text-[#FF6B4A] transition-colors"
                    >
                      {AGENCY_CONFIG.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#D9F0F1] shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-white">Working Hours</p>
                    <p className="text-[#D9F0F1]/85 mt-0.5">{AGENCY_CONFIG.officeHours}</p>
                  </div>
                </div>
              </div>

              <a
                href={`https://wa.me/${AGENCY_CONFIG.whatsappNumber}?text=${encodeURIComponent(
                  'Hello, I would like to book a free real estate consultation.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full bg-[#FF6B4A] text-[#0F172A] text-sm font-semibold hover:bg-[#ff5a36] transition-colors"
              >
                <MessageCircle className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                Chat on WhatsApp Now
              </a>
            </div>

            {/* Office Location Map Schematic */}
            <div className="bg-[#FFFDF9] border border-slate-200/80 rounded-2xl shadow-sm overflow-hidden">
              <div className="p-4 border-b border-slate-200/70 flex items-center justify-between">
                <span className="text-xs font-semibold text-[#0F172A]">Congress Avenue Advisory Suite</span>
                <span className="text-xs text-[#64748B]">Valet Parking Available</span>
              </div>
              <svg
                viewBox="0 0 420 200"
                className="w-full h-auto"
                role="img"
                aria-label="Office location map schematic"
              >
                <rect width="420" height="200" fill="#F1F5F9" />
                <line x1="0" y1="60" x2="420" y2="60" stroke="#FFFDF9" strokeWidth="9" />
                <line x1="0" y1="135" x2="420" y2="135" stroke="#FFFDF9" strokeWidth="8" />
                <line x1="120" y1="0" x2="120" y2="200" stroke="#FFFDF9" strokeWidth="9" />
                <line x1="265" y1="0" x2="265" y2="200" stroke="#FFFDF9" strokeWidth="11" />
                <circle cx="265" cy="96" r="24" fill="#D9F0F1" />
                <circle cx="265" cy="96" r="9" fill="#0F4C5C" stroke="#FF6B4A" strokeWidth="3" />
                <rect x="190" y="45" width="150" height="26" rx="13" fill="#0F4C5C" />
                <text x="265" y="62" textAnchor="middle" fontSize="10" fontWeight="600" fill="#FFFDF9">
                  {AGENCY_CONFIG.agencyName} Office
                </text>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
