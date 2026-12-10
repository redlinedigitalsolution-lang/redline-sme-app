import React from 'react';
import {
  CheckCircle2,
  Globe,
  Megaphone,
  MessageCircle,
  Palette,
  Smartphone,
} from 'lucide-react';
import { REDLINE_CONTACT, buildWhatsAppUrl } from '../data/pngSmeData';
import type { AppScreen } from '../types/app';

interface AboutScreenProps {
  onNavigate: (screen: AppScreen) => void;
}

const CAPABILITIES = [
  {
    title: 'SME Websites & .com.pg Domains',
    description:
      'Lightweight, fast-loading websites engineered for Papua New Guinea mobile connections and corporate tender credibility.',
    icon: Globe,
  },
  {
    title: 'Brand Identity & Product Labels',
    description:
      'Clean vector logos, coffee and honey packaging labels, shopfront signage, and readable social media templates.',
    icon: Palette,
  },
  {
    title: 'Digital Marketing & WhatsApp Flows',
    description:
      'Targeted Facebook campaigns, WhatsApp Business catalogs, and Google Maps setup that turn views into local sales.',
    icon: Megaphone,
  },
  {
    title: 'Mobile Apps & SME Tools',
    description:
      'Android-ready digital tools and training workshops helping local entrepreneurs run modern operations.',
    icon: Smartphone,
  },
];

export const AboutScreen: React.FC<AboutScreenProps> = ({ onNavigate }) => {
  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-6 sm:p-8">
        <div className="flex items-center gap-3">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#D91E2A] font-display text-xl font-extrabold text-white">
            R
          </span>
          <div>
            <p className="text-xs font-semibold text-[#D91E2A] dark:text-red-400">
              Owned &amp; Built in Papua New Guinea
            </p>
            <h2 className="font-display text-2xl font-extrabold text-neutral-900 dark:text-white">
              {REDLINE_CONTACT.companyName}
            </h2>
          </div>
        </div>

        <p className="mt-5 text-sm sm:text-base leading-relaxed text-neutral-700 dark:text-neutral-300 max-w-3xl">
          Redline Digital Solution PNG is a Papua New Guinea digital agency dedicated to helping
          small businesses, family enterprises, and emerging local brands use technology
          practically. We built the <strong>Redline SME App</strong> so entrepreneurs across all 22
          provinces can access clear business lessons, branding guidance, and local directory
          connections right from an Android phone.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={buildWhatsAppUrl(
              'Hello Redline Digital Solution PNG, I read your About page in the Redline SME App and would like to connect.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#16A34A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#15803D] whitespace-nowrap"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            WhatsApp Redline
          </a>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#D91E2A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#B81621] whitespace-nowrap"
          >
            Contact Our Team
          </button>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {CAPABILITIES.map((cap) => {
          const Icon = cap.icon;
          return (
            <div
              key={cap.title}
              className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 sm:p-6"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-[#D91E2A] dark:bg-red-950/40 dark:text-red-400">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-3.5 font-display text-base font-bold text-neutral-900 dark:text-white">
                {cap.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                {cap.description}
              </p>
            </div>
          );
        })}
      </section>

      <section className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 sm:p-6">
        <h3 className="font-display text-lg font-bold text-neutral-900 dark:text-white">
          Why We Support PNG SMEs
        </h3>
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm text-neutral-700 dark:text-neutral-300">
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="h-4 w-4 text-[#D91E2A] shrink-0 mt-0.5" aria-hidden="true" />
            <span>Plain-English advice tailored to PNG mobile networks and banking.</span>
          </div>
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="h-4 w-4 text-[#D91E2A] shrink-0 mt-0.5" aria-hidden="true" />
            <span>Transparent PGK pricing with zero hidden agency surprises.</span>
          </div>
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="h-4 w-4 text-[#D91E2A] shrink-0 mt-0.5" aria-hidden="true" />
            <span>Serving Port Moresby, Lae, Mt Hagen, Goroka, Kokopo, Madang &amp; Alotau.</span>
          </div>
        </div>
      </section>
    </div>
  );
};
