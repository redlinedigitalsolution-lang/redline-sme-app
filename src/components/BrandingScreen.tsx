import React, { useState } from 'react';
import { ArrowRight, CheckSquare, MessageCircle, Palette, Square } from 'lucide-react';
import { APP_IMAGES, BRANDING_PILLARS, buildWhatsAppUrl } from '../data/pngSmeData';
import { AdMobBanner } from './AdMobBanner';
import { MediaCardImage } from './MediaCardImage';

interface BrandingScreenProps {
  lowDataMode: boolean;
  showDevAdBanner: boolean;
  onOpenArticle: (articleId: string) => void;
  onRequestBrandingQuote: () => void;
}

const PRINT_CHECKLIST = [
  'Business name & logo clearly visible at top',
  'Price clearly written in PGK (avoid "PM for price")',
  'Active WhatsApp / phone number & town included',
  'High-contrast text readable on small phone screens',
  'Vector logo files (SVG / PDF) saved for future printing',
];

export const BrandingScreen: React.FC<BrandingScreenProps> = ({
  lowDataMode,
  showDevAdBanner,
  onOpenArticle,
  onRequestBrandingQuote,
}) => {
  const [checkedItems, setCheckedItems] = useState<number[]>([0, 1]);

  const toggleCheck = (index: number) => {
    setCheckedItems((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  return (
    <div className="space-y-6">
      <section className="overflow-hidden rounded-3xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900">
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:items-stretch">
          <div className="lg:col-span-5">
            <MediaCardImage
              src={APP_IMAGES.branding}
              alt="Papua New Guinea coffee bags with minimalist red and white packaging design"
              titleFallback="Branding & Graphic Design Tips"
              lowDataMode={lowDataMode}
              className="h-52 lg:h-full w-full"
            />
          </div>
          <div className="lg:col-span-7 p-5 sm:p-8 flex flex-col justify-center">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#D91E2A] dark:text-red-400">
              <Palette className="h-4 w-4" aria-hidden="true" />
              <span>Business Branding &amp; Graphic Design</span>
            </div>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-neutral-900 dark:text-white leading-tight text-balance">
              Look Trustworthy on Shelves, Uniforms, and Social Feeds
            </h2>
            <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-neutral-600 dark:text-neutral-300">
              Great local PNG products deserve clean, confident presentation. Learn how simple
              colors, legible labels, and tidy flyers help customers remember your brand.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onRequestBrandingQuote}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#D91E2A] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#B81621] whitespace-nowrap"
              >
                Request Brand Design
              </button>
              <a
                href={buildWhatsAppUrl(
                  'Hello Redline Digital Solution PNG, I need help with a logo, product labels, or social media design for my business.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#16A34A] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#15803D] whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp Designer
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Design Pillars */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {BRANDING_PILLARS.map((pillar) => (
          <div
            key={pillar.id}
            className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 sm:p-6 flex flex-col justify-between"
          >
            <div>
              <h3 className="font-display text-lg font-bold text-neutral-900 dark:text-white">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                {pillar.summary}
              </p>
            </div>
            <div className="mt-4 rounded-xl bg-neutral-50 dark:bg-neutral-800/70 p-3.5 border border-neutral-200/70 dark:border-neutral-700/70">
              <p className="text-xs font-semibold text-[#D91E2A] dark:text-red-400">
                Practical Rule
              </p>
              <p className="mt-0.5 text-xs text-neutral-700 dark:text-neutral-200">
                {pillar.rule}
              </p>
            </div>
          </div>
        ))}
      </section>

      {/* Interactive Pre-Print & Flyer Check */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 sm:p-6">
          <div className="flex items-center justify-between gap-2 mb-3">
            <h3 className="font-display text-lg font-bold text-neutral-900 dark:text-white">
              Pre-Print &amp; Flyer Self-Check
            </h3>
            <span className="font-mono-tabular text-xs font-semibold text-[#D91E2A]">
              {checkedItems.length}/{PRINT_CHECKLIST.length} ready
            </span>
          </div>
          <p className="text-xs text-neutral-500 dark:text-neutral-400 mb-4">
            Tap items below before posting your next flyer on Facebook or sending stickers to print:
          </p>

          <div className="space-y-2">
            {PRINT_CHECKLIST.map((item, idx) => {
              const checked = checkedItems.includes(idx);
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => toggleCheck(idx)}
                  className="flex w-full min-h-[48px] items-center gap-3 rounded-xl border border-neutral-200/80 dark:border-neutral-800 bg-neutral-50/70 dark:bg-neutral-800/40 px-4 py-2.5 text-left hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                >
                  {checked ? (
                    <CheckSquare className="h-5 w-5 text-[#D91E2A] shrink-0" aria-hidden="true" />
                  ) : (
                    <Square className="h-5 w-5 text-neutral-400 shrink-0" aria-hidden="true" />
                  )}
                  <span
                    className={`text-sm ${
                      checked
                        ? 'font-medium text-neutral-900 dark:text-white'
                        : 'text-neutral-600 dark:text-neutral-300'
                    }`}
                  >
                    {item}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 sm:p-6 space-y-4">
          <h3 className="font-display text-lg font-bold text-neutral-900 dark:text-white">
            Supermarket &amp; Retail Packaging Guide
          </h3>
          <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
            Selling highland coffee, honey, coconut oil, or snacks? Learn what Port Moresby and Lae
            retail buyers look for on your product packaging.
          </p>
          <button
            type="button"
            onClick={() => onOpenArticle('art-packaging-branding-png')}
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-neutral-900 dark:bg-neutral-100 px-4 py-2.5 text-sm font-semibold text-white dark:text-neutral-900 hover:bg-neutral-800 dark:hover:bg-neutral-200"
          >
            Read Packaging Guide
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </section>

      <AdMobBanner visible={showDevAdBanner} placementLabel="Branding & Design" />
    </div>
  );
};
