import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Info,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { PNG_PROVINCES, REDLINE_CONTACT, buildWhatsAppUrl } from '../data/pngSmeData';
import type { AppScreen } from '../types/app';
import { AdMobBanner } from './AdMobBanner';

interface ContactScreenProps {
  preferredProvince: string;
  prefilledService?: string;
  showDevAdBanner: boolean;
  onNavigate: (screen: AppScreen) => void;
}

const SERVICE_OPTIONS = [
  'Business Website Development',
  'Branding, Logo & Product Labels',
  'Digital Marketing & Facebook Ads',
  'SME Digital Training / Consultation',
  'Directory Listing Request',
];

export const ContactScreen: React.FC<ContactScreenProps> = ({
  preferredProvince,
  prefilledService,
  showDevAdBanner,
  onNavigate,
}) => {
  const [name, setName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [province, setProvince] = useState(
    preferredProvince === 'All PNG' ? 'NCD (Port Moresby)' : preferredProvince
  );
  const [service, setService] = useState(prefilledService || SERVICE_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);

  useEffect(() => {
    if (prefilledService) {
      setService(prefilledService);
    }
  }, [prefilledService]);

  const composedInquiry = `Hello Redline Digital Solution PNG,
Name: ${name || 'PNG Business Owner'}
Business: ${businessName || 'Not specified'}
Province: ${province}
Service Needed: ${service}
Details: ${message || 'I would like a quote and consultation.'}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      setError('Please enter your name and a brief message about your business.');
      return;
    }
    setError('');
    setSubmittedSummary(composedInquiry);
  };

  return (
    <div className="space-y-6">
      {/* Direct WhatsApp Hero Card */}
      <section className="rounded-3xl bg-gradient-to-br from-[#D91E2A] to-[#A6141E] p-6 sm:p-8 text-white">
        <p className="text-xs font-medium text-red-100">Redline Digital Solution PNG</p>
        <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-extrabold leading-tight text-balance">
          Talk Directly With Our PNG Digital Team
        </h2>
        <p className="mt-2 text-sm sm:text-base text-red-50 max-w-2xl leading-relaxed">
          Need a website quote, logo refresh, product packaging labels, or social media guidance?
          Message us directly on WhatsApp for fast local support.
        </p>

        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href={buildWhatsAppUrl(
              'Hello Redline Digital Solution PNG! I am contacting you from the Redline SME App.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-[#15803D] transition-colors whitespace-nowrap"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            Chat on WhatsApp Now
          </a>
          <a
            href={REDLINE_CONTACT.phoneHref}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#D91E2A] hover:bg-red-50 transition-colors whitespace-nowrap"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call {REDLINE_CONTACT.phoneDisplay}
          </a>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Inquiry Form */}
        <section className="lg:col-span-7 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 sm:p-6">
          <h3 className="font-display text-lg font-bold text-neutral-900 dark:text-white">
            Send a Service Inquiry
          </h3>
          <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
            Prepare your inquiry and send via WhatsApp or Email in one tap.
          </p>

          {submittedSummary ? (
            <div className="mt-5 rounded-2xl border border-emerald-200 dark:border-emerald-900/50 bg-emerald-50/70 dark:bg-emerald-950/20 p-5 space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle2
                  className="h-5 w-5 text-[#16A34A] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <h4 className="font-display text-base font-bold text-neutral-900 dark:text-white">
                    Inquiry Ready to Send
                  </h4>
                  <p className="mt-1 text-xs text-neutral-600 dark:text-neutral-300">
                    Choose WhatsApp or Email below to deliver your message directly to Redline
                    Digital Solution PNG.
                  </p>
                </div>
              </div>

              <pre className="whitespace-pre-wrap rounded-xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 p-3.5 text-xs text-neutral-700 dark:text-neutral-200 font-sans leading-relaxed">
                {submittedSummary}
              </pre>

              <div className="flex flex-wrap gap-3">
                <a
                  href={buildWhatsAppUrl(submittedSummary)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#16A34A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#15803D]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Send via WhatsApp
                </a>
                <a
                  href={`mailto:${REDLINE_CONTACT.email}?subject=${encodeURIComponent(
                    `SME Inquiry: ${service}`
                  )}&body=${encodeURIComponent(submittedSummary)}`}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#D91E2A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#B81621]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Send via Email
                </a>
                <button
                  type="button"
                  onClick={() => setSubmittedSummary(null)}
                  className="inline-flex min-h-[44px] items-center rounded-xl border border-neutral-300 dark:border-neutral-700 px-4 py-2 text-xs font-semibold text-neutral-700 dark:text-neutral-200"
                >
                  Edit Inquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
              {error && (
                <p className="rounded-xl bg-red-50 dark:bg-red-950/40 px-3.5 py-2.5 text-xs font-medium text-[#D91E2A] dark:text-red-300">
                  {error}
                </p>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Mary Kila"
                    className="h-11 w-full rounded-xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 px-3.5 text-sm focus:border-[#D91E2A] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                    Business Name
                  </label>
                  <input
                    type="text"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="e.g., Kila Apparel PNG"
                    className="h-11 w-full rounded-xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 px-3.5 text-sm focus:border-[#D91E2A] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                    Province / Town
                  </label>
                  <select
                    value={province}
                    onChange={(e) => setProvince(e.target.value)}
                    className="h-11 w-full rounded-xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 px-3 text-sm focus:border-[#D91E2A] focus:outline-none"
                  >
                    {PNG_PROVINCES.filter((p) => p !== 'All PNG').map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                    Service Needed
                  </label>
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="h-11 w-full rounded-xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 px-3 text-sm focus:border-[#D91E2A] focus:outline-none"
                  >
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                  How Can We Help? *
                </label>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your business goals, timeline, or questions..."
                  className="w-full rounded-xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 p-3.5 text-sm focus:border-[#D91E2A] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#D91E2A] px-5 py-3 text-sm font-bold text-white hover:bg-[#B81621] transition-colors"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                Prepare &amp; Send Inquiry
              </button>
            </form>
          )}
        </section>

        {/* Office Details */}
        <aside className="lg:col-span-5 space-y-4">
          <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 sm:p-6 space-y-4">
            <h3 className="font-display text-lg font-bold text-neutral-900 dark:text-white">
              Redline Office &amp; Channels
            </h3>

            <div className="space-y-3 text-sm text-neutral-700 dark:text-neutral-300">
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-[#D91E2A] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-neutral-900 dark:text-white">Redline Base</p>
                  <p className="text-xs text-neutral-600 dark:text-neutral-400">
                    Banz, Jiwaka Province
                    <br />
                    Papua New Guinea
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="h-4 w-4 text-[#D91E2A] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-neutral-900 dark:text-white">Support Hours</p>
                  <p className="text-xs text-neutral-600 dark:text-neutral-400">
                    {REDLINE_CONTACT.hours}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="h-4 w-4 text-[#D91E2A] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-neutral-900 dark:text-white">Phone &amp; WhatsApp</p>
                  <a
                    href={REDLINE_CONTACT.phoneHref}
                    className="font-mono-tabular text-xs text-[#D91E2A] hover:underline"
                  >
                    {REDLINE_CONTACT.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="h-4 w-4 text-[#D91E2A] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-neutral-900 dark:text-white">Email</p>
                  <a
                    href={`mailto:${REDLINE_CONTACT.email}`}
                    className="text-xs text-[#D91E2A] hover:underline"
                  >
                    {REDLINE_CONTACT.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-neutral-100 dark:border-neutral-800">
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-neutral-100 dark:bg-neutral-800 px-4 py-2 text-xs font-semibold text-neutral-900 dark:text-white hover:bg-neutral-200 dark:hover:bg-neutral-700"
              >
                <Info className="h-4 w-4 text-[#D91E2A]" aria-hidden="true" />
                About Redline Digital Solution PNG
              </button>
            </div>
          </div>
        </aside>
      </div>

      <AdMobBanner visible={showDevAdBanner} placementLabel="Contact Screen" />
    </div>
  );
};
