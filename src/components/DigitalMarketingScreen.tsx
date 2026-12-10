import React from 'react';
import { ArrowRight, CheckCircle2, Megaphone, MessageCircle } from 'lucide-react';
import {
  APP_IMAGES,
  DIGITAL_MARKETING_CHANNELS,
  buildWhatsAppUrl,
} from '../data/pngSmeData';
import type { AppScreen } from '../types/app';
import { AdMobBanner } from './AdMobBanner';
import { MediaCardImage } from './MediaCardImage';

interface DigitalMarketingScreenProps {
  lowDataMode: boolean;
  showDevAdBanner: boolean;
  onOpenArticle: (articleId: string) => void;
  onNavigate: (screen: AppScreen) => void;
}

export const DigitalMarketingScreen: React.FC<DigitalMarketingScreenProps> = ({
  lowDataMode,
  showDevAdBanner,
  onOpenArticle,
  onNavigate,
}) => {
  const whatsappMarketingUrl = buildWhatsAppUrl(
    'Hello Redline Digital Solution PNG, I want help setting up digital marketing and Facebook/WhatsApp campaigns for my business.'
  );

  return (
    <div className="space-y-6">
      <section className="overflow-hidden rounded-3xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900">
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:items-stretch">
          <div className="lg:col-span-5">
            <MediaCardImage
              src={APP_IMAGES.marketing}
              alt="Digital marketing performance analytics on an Android smartphone"
              titleFallback="Digital Marketing Tips for PNG SMEs"
              lowDataMode={lowDataMode}
              className="h-52 lg:h-full w-full"
            />
          </div>
          <div className="lg:col-span-7 p-5 sm:p-8 flex flex-col justify-center">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#D91E2A] dark:text-red-400">
              <Megaphone className="h-4 w-4" aria-hidden="true" />
              <span>Digital Marketing Guide · Papua New Guinea</span>
            </div>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-neutral-900 dark:text-white leading-tight text-balance">
              Reach Local Customers Where They Actually Browse
            </h2>
            <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-neutral-600 dark:text-neutral-300">
              In Papua New Guinea, digital marketing works best when it is fast to load, honest
              about PGK pricing, and connected directly to WhatsApp or phone orders.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={whatsappMarketingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#16A34A] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#15803D] whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Get Marketing Help
              </a>
              <button
                type="button"
                onClick={() => onOpenArticle('art-facebook-marketing-png')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-neutral-300 dark:border-neutral-700 px-4 py-2.5 text-sm font-semibold text-neutral-800 dark:text-neutral-100 hover:bg-neutral-50 dark:hover:bg-neutral-800 whitespace-nowrap"
              >
                Read Facebook Playbook
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Channels */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {DIGITAL_MARKETING_CHANNELS.map((item, idx) => (
          <div
            key={item.id}
            className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 sm:p-6 flex flex-col justify-between"
          >
            <div>
              <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                0{idx + 1}. {item.reach}
              </p>
              <h3 className="mt-1.5 font-display text-lg font-bold text-neutral-900 dark:text-white">
                {item.channel}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                {item.summary}
              </p>
              <ul className="mt-4 space-y-2 border-t border-neutral-100 dark:border-neutral-800 pt-4">
                {item.tips.map((tip, tipIdx) => (
                  <li
                    key={tipIdx}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-700 dark:text-neutral-200"
                  >
                    <CheckCircle2
                      className="h-4 w-4 text-[#D91E2A] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </section>

      {/* Weekly Posting Routine */}
      <section className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-lg font-bold text-neutral-900 dark:text-white">
              Simple 3-Post Weekly Schedule for Busy Owners
            </h3>
            <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
              Stay visible without spending hours on your phone every day
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#D91E2A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#B81621] whitespace-nowrap"
          >
            Book Campaign Setup
          </button>
        </div>

        <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3.5">
          <div className="rounded-xl bg-neutral-50 dark:bg-neutral-800/60 p-4 border border-neutral-200/70 dark:border-neutral-700/70">
            <p className="text-xs font-bold text-[#D91E2A] dark:text-red-400">Monday · Offer</p>
            <p className="mt-1 text-sm font-semibold text-neutral-900 dark:text-white">
              Hero Product + Clear PGK Price
            </p>
            <p className="mt-1 text-xs text-neutral-600 dark:text-neutral-300">
              Share one popular item or service with exact Kina price and pickup/delivery towns.
            </p>
          </div>
          <div className="rounded-xl bg-neutral-50 dark:bg-neutral-800/60 p-4 border border-neutral-200/70 dark:border-neutral-700/70">
            <p className="text-xs font-bold text-[#D91E2A] dark:text-red-400">Wednesday · Proof</p>
            <p className="mt-1 text-sm font-semibold text-neutral-900 dark:text-white">
              Behind the Scenes or Packing Orders
            </p>
            <p className="mt-1 text-xs text-neutral-600 dark:text-neutral-300">
              Show real staff preparing goods, fresh stock arriving, or an on-site job in progress.
            </p>
          </div>
          <div className="rounded-xl bg-neutral-50 dark:bg-neutral-800/60 p-4 border border-neutral-200/70 dark:border-neutral-700/70">
            <p className="text-xs font-bold text-[#D91E2A] dark:text-red-400">Friday · Trust</p>
            <p className="mt-1 text-sm font-semibold text-neutral-900 dark:text-white">
              Weekend Hours &amp; Customer Feedback
            </p>
            <p className="mt-1 text-xs text-neutral-600 dark:text-neutral-300">
              Post weekend opening times, location directions, and a happy customer review.
            </p>
          </div>
        </div>
      </section>

      <AdMobBanner visible={showDevAdBanner} placementLabel="Digital Marketing" />
    </div>
  );
};
