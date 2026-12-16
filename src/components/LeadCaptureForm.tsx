import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { validateLeadForm } from '../utils/realEstateMath';

interface LeadCaptureFormProps {
  title?: string;
  subtitle?: string;
  submitLabel?: string;
  contextLabel?: string;
  showInquiryType?: boolean;
  defaultInquiryType?: string;
  compact?: boolean;
}

export function LeadCaptureForm({
  title = 'Speak With an Advisor',
  subtitle = 'Receive confidential guidance and same-day scheduling.',
  submitLabel = 'Send Request',
  contextLabel,
  showInquiryType = false,
  defaultInquiryType = 'Buying a Property',
  compact = false,
}: LeadCaptureFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [inquiryType, setInquiryType] = useState(defaultInquiryType);
  const [preferredDate, setPreferredDate] = useState('');
  const [message, setMessage] = useState(
    contextLabel ? `I would like to schedule a private consultation regarding ${contextLabel}.` : ''
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateLeadForm({
      name,
      email,
      phone,
      message,
      requireMessage: !compact,
    });

    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-[#D9F0F1]/60 border border-[#0F4C5C]/20 rounded-2xl p-6 text-left">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-[#0F4C5C] shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
          <div>
            <h3 className="font-serif text-xl font-semibold text-[#0F172A]">Request Confirmed</h3>
            <p className="text-sm text-[#0F172A]/85 mt-1 leading-relaxed">
              Thank you, <span className="font-semibold text-[#0F4C5C]">{name}</span>. Our advisory team has received your{' '}
              {showInquiryType ? inquiryType.toLowerCase() : 'consultation'} inquiry and will contact you at{' '}
              <span className="font-medium text-[#0F4C5C]">{email}</span> within 2 business hours.
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setName('');
                setEmail('');
                setPhone('');
                setPreferredDate('');
                setMessage('');
              }}
              className="mt-4 text-xs font-semibold text-[#0F4C5C] underline hover:text-[#FF6B4A] cursor-pointer"
            >
              Submit another inquiry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {(title || subtitle) && (
        <div className="mb-2">
          {title && <h3 className="font-serif text-xl font-semibold text-[#0F172A]">{title}</h3>}
          {subtitle && <p className="text-sm text-[#64748B] mt-1">{subtitle}</p>}
        </div>
      )}

      <div>
        <label htmlFor={`lead-name-${compact ? 'c' : 'f'}`} className="block text-xs font-semibold text-[#0F172A] mb-1">
          Full Name
        </label>
        <input
          id={`lead-name-${compact ? 'c' : 'f'}`}
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Elena Vance"
          aria-invalid={Boolean(errors.name)}
          className={`w-full px-4 py-2.5 text-sm rounded-xl border bg-[#FFFDF9] text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0F4C5C]/25 ${
            errors.name ? 'border-[#D94426]' : 'border-slate-300 focus:border-[#0F4C5C]'
          }`}
        />
        {errors.name && (
          <p className="mt-1 text-xs text-[#C43B20] flex items-center gap-1" role="alert">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
            {errors.name}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor={`lead-email-${compact ? 'c' : 'f'}`} className="block text-xs font-semibold text-[#0F172A] mb-1">
            Email Address
          </label>
          <input
            id={`lead-email-${compact ? 'c' : 'f'}`}
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.com"
            aria-invalid={Boolean(errors.email)}
            className={`w-full px-4 py-2.5 text-sm rounded-xl border bg-[#FFFDF9] text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0F4C5C]/25 ${
              errors.email ? 'border-[#D94426]' : 'border-slate-300 focus:border-[#0F4C5C]'
            }`}
          />
          {errors.email && (
            <p className="mt-1 text-xs text-[#C43B20] flex items-center gap-1" role="alert">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`lead-phone-${compact ? 'c' : 'f'}`} className="block text-xs font-semibold text-[#0F172A] mb-1">
            Phone / WhatsApp
          </label>
          <input
            id={`lead-phone-${compact ? 'c' : 'f'}`}
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+1 (512) 555-0194"
            aria-invalid={Boolean(errors.phone)}
            className={`w-full px-4 py-2.5 text-sm rounded-xl border bg-[#FFFDF9] text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0F4C5C]/25 ${
              errors.phone ? 'border-[#D94426]' : 'border-slate-300 focus:border-[#0F4C5C]'
            }`}
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-[#C43B20] flex items-center gap-1" role="alert">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      {showInquiryType && (
        <div>
          <label htmlFor="lead-inquiry-type" className="block text-xs font-semibold text-[#0F172A] mb-1">
            Inquiry Type
          </label>
          <select
            id="lead-inquiry-type"
            value={inquiryType}
            onChange={(e) => setInquiryType(e.target.value)}
            className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-300 bg-[#FFFDF9] text-[#0F172A] focus:outline-none focus:border-[#0F4C5C]"
          >
            <option value="Buying a Property">Buying a Property</option>
            <option value="Selling & Free Valuation">Selling &amp; Free Valuation</option>
            <option value="Luxury Leasing & Rental">Luxury Leasing &amp; Rental</option>
            <option value="Property Management">Property Management</option>
            <option value="Investment Advisory">Investment Advisory</option>
          </select>
        </div>
      )}

      {compact && (
        <div>
          <label htmlFor="lead-date" className="block text-xs font-semibold text-[#0F172A] mb-1">
            Preferred Viewing Date (Optional)
          </label>
          <input
            id="lead-date"
            type="date"
            value={preferredDate}
            onChange={(e) => setPreferredDate(e.target.value)}
            className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-300 bg-[#FFFDF9] text-[#0F172A] focus:outline-none focus:border-[#0F4C5C]"
          />
        </div>
      )}

      <div>
        <label htmlFor={`lead-message-${compact ? 'c' : 'f'}`} className="block text-xs font-semibold text-[#0F172A] mb-1">
          Message {compact ? '(Optional)' : ''}
        </label>
        <textarea
          id={`lead-message-${compact ? 'c' : 'f'}`}
          rows={compact ? 3 : 4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your timeline, neighborhood preferences, or specific questions."
          aria-invalid={Boolean(errors.message)}
          className={`w-full px-4 py-2.5 text-sm rounded-xl border bg-[#FFFDF9] text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0F4C5C]/25 ${
            errors.message ? 'border-[#D94426]' : 'border-slate-300 focus:border-[#0F4C5C]'
          }`}
        />
        {errors.message && (
          <p className="mt-1 text-xs text-[#C43B20] flex items-center gap-1" role="alert">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
            {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="w-full py-3 px-6 rounded-full bg-[#FF6B4A] hover:bg-[#F05A38] text-[#0F172A] font-semibold text-sm transition-colors duration-200 cursor-pointer shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C5C]"
      >
        {submitLabel}
      </button>
    </form>
  );
}
