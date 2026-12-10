import React from 'react';
import { ArrowRight, CheckCircle2, Globe, MessageCircle } from 'lucide-react';
import { APP_IMAGES, WEBSITE_PACKAGES, buildWhatsAppUrl } from '../data/pngSmeData';
import type { AppScreen } from '../types/app';
import { AdMobBanner } from './AdMobBanner';
import { MediaCardImage } from './MediaCardImage';

interface WebsiteDevScreenProps {
  lowDataMode: boolean;
  showDevAdBanner: boolean;
  onOpenArticle: (articleId: string) => void;
  onRequestQuote: (packageName: string) => void;
  onNavigate: (screen: AppScreen) => void;
}

export const WebsiteDevScreen: React.FC<WebsiteDevScreenProps> = ({
  lowDataMode,
  showDevAdBanner,
  onOpenArticle,
  onRequestQuote,
}) => {
  return (
    <div className="space-y-6">
      <section className="overflow-hidden rounded-3xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900">
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:items-stretch">
          <div className="lg:col-span-5">
            <MediaCardImage
              src={APP_IMAGES.webdev}
              alt="Laptop and Android smartphone showing a responsive red and white SME website"
              titleFallback="Website Development for PNG Businesses"
              lowDataMode={lowDataMode}
              className="h-52 lg:h-full w-full"
            />
          </div>
          <div className="lg:col-span-7 p-5 sm:p-8 flex flex-col justify-center">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#D91E2A] dark:text-red-400">
              <Globe className="h-4 w-4" aria-hidden="true" />
              <span>Website Development · Redline Digital Solution PNG</span>
            </div>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-neutral-900 dark:text-white leading-tight text-balance">
              Fast, Mobile-Ready Websites Built for PNG Internet Speeds
            </h2>
            <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-neutral-600 dark:text-neutral-300">
              Win corporate tenders, rank on Google Search, and give customers a reliable home
              outside of social media with a lightweight website that loads quickly across PNG.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={buildWhatsAppUrl(
                  'Hello Redline Digital Solution PNG, I would like information about building a website for my business.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#16A34A] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#15803D] whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Chat Website Team
              </a>
              <button
                type="button"
                onClick={() => onOpenArticle('art-why-website-png')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-neutral-300 dark:border-neutral-700 px-4 py-2.5 text-sm font-semibold text-neutral-800 dark:text-neutral-100 hover:bg-neutral-50 dark:hover:bg-neutral-800 whitespace-nowrap"
              >
                Why Websites Matter in PNG
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Domain & Technical Essentials */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5">
          <h3 className="font-display text-base font-bold text-neutral-900 dark:text-white">
            .com.pg vs .com Domains
          </h3>
          <p className="mt-2 text-xs sm:text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
            Use <strong>.com.pg</strong> when targeting PNG tenders, government agencies, and local
            trust (requires IPA certificate). Choose <strong>.com</strong> for faster international
            setup and tourism reach.
          </p>
        </div>

        <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5">
          <h3 className="font-display text-base font-bold text-neutral-900 dark:text-white">
            Company Email Credibility
          </h3>
          <p className="mt-2 text-xs sm:text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
            Replace free Gmail addresses on quotes with{' '}
            <span className="font-mono-tabular">sales@yourbusiness.com.pg</span> so procurement
            officers immediately recognize your business.
          </p>
        </div>

        <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5">
          <h3 className="font-display text-base font-bold text-neutral-900 dark:text-white">
            Low-Bandwidth Engineering
          </h3>
          <p className="mt-2 text-xs sm:text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
            Redline builds lightweight mobile pages with compressed media and direct WhatsApp tap
            buttons so customers in regional provinces never get stuck waiting.
          </p>
        </div>
      </section>

      {/* Transparent PGK Packages */}
      <section>
        <div className="mb-3.5">
          <h3 className="font-display text-lg font-bold text-neutral-900 dark:text-white">
            Redline SME Website Packages (Guide Pricing)
          </h3>
          <p className="text-xs text-neutral-500 dark:text-neutral-400">
            Transparent starting investment in Papua New Guinea Kina (PGK)
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {WEBSITE_PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className={`flex flex-col justify-between rounded-2xl border p-5 sm:p-6 bg-white dark:bg-neutral-900 ${
                pkg.recommended
                  ? 'border-[#D91E2A] ring-1 ring-[#D91E2A]/20'
                  : 'border-neutral-200 dark:border-neutral-800'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                    {pkg.timeline}
                  </span>
                  {pkg.recommended && (
                    <span className="text-xs font-bold text-[#D91E2A] dark:text-red-400">
                      Most Popular
                    </span>
                  )}
                </div>
                <h4 className="mt-1.5 font-display text-lg font-bold text-neutral-900 dark:text-white">
                  {pkg.name}
                </h4>
                <p className="mt-2 font-display font-mono-tabular text-2xl font-extrabold text-neutral-900 dark:text-white">
                  {pkg.pricePGK}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
                  {pkg.bestFor}
                </p>

                <ul className="mt-4 space-y-2 border-t border-neutral-100 dark:border-neutral-800 pt-4">
                  {pkg.features.map((feat, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-700 dark:text-neutral-200"
                    >
                      <CheckCircle2
                        className="h-4 w-4 text-[#D91E2A] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => onRequestQuote(pkg.name)}
                  className={`min-h-[44px] w-full rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                    pkg.recommended
                      ? 'bg-[#D91E2A] text-white hover:bg-[#B81621]'
                      : 'bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900 hover:bg-neutral-800 dark:hover:bg-neutral-200'
                  }`}
                >
                  Request {pkg.name} Quote
                </button>
                <a
                  href={buildWhatsAppUrl(
                    `Hello Redline Digital Solution, I am interested in the ${pkg.name} (${pkg.pricePGK}) website package.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-neutral-200 dark:border-neutral-700 px-4 py-2 text-xs font-semibold text-neutral-700 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-800"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-[#16A34A]" aria-hidden="true" />
                  Ask via WhatsApp
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      <AdMobBanner visible={showDevAdBanner} placementLabel="Website Development" />
    </div>
  );
};
