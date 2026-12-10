import React from 'react';
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  Building2,
  Check,
  Globe,
  Lightbulb,
  Megaphone,
  MessageCircle,
  Palette,
  RefreshCw,
} from 'lucide-react';
import { APP_IMAGES, DAILY_BUSINESS_TIPS, buildWhatsAppUrl } from '../data/pngSmeData';
import type { AppScreen, DirectoryBusiness, LearningArticle } from '../types/app';
import { AdMobBanner } from './AdMobBanner';
import { MediaCardImage } from './MediaCardImage';

interface HomeDashboardProps {
  tipIndex: number;
  onNextTip: () => void;
  savedTipIds: string[];
  onToggleSaveTip: (tipId: string) => void;
  lowDataMode: boolean;
  showDevAdBanner: boolean;
  preferredProvince: string;
  featuredArticles: LearningArticle[];
  featuredBusinesses: DirectoryBusiness[];
  onNavigate: (screen: AppScreen) => void;
  onOpenArticle: (articleId: string) => void;
  onSelectBusiness: (business: DirectoryBusiness) => void;
}

const GROWTH_PILLARS: {
  id: AppScreen;
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    id: 'learn',
    title: 'SME Learning Articles',
    subtitle: 'Cashflow, invoicing & practical PNG guides',
    icon: BookOpen,
  },
  {
    id: 'marketing',
    title: 'Digital Marketing',
    subtitle: 'Facebook, WhatsApp Catalog & Google Maps',
    icon: Megaphone,
  },
  {
    id: 'webdev',
    title: 'Website Development',
    subtitle: '.com.pg websites & transparent PGK packages',
    icon: Globe,
  },
  {
    id: 'branding',
    title: 'Branding & Design',
    subtitle: 'Logos, coffee/honey labels & clear flyers',
    icon: Palette,
  },
];

export const HomeDashboard: React.FC<HomeDashboardProps> = ({
  tipIndex,
  onNextTip,
  savedTipIds,
  onToggleSaveTip,
  lowDataMode,
  showDevAdBanner,
  preferredProvince,
  featuredArticles,
  featuredBusinesses,
  onNavigate,
  onOpenArticle,
  onSelectBusiness,
}) => {
  const activeTip = DAILY_BUSINESS_TIPS[tipIndex % DAILY_BUSINESS_TIPS.length];
  const isTipSaved = savedTipIds.includes(activeTip.id);

  const whatsappHeroUrl = buildWhatsAppUrl(
    'Hello Redline Digital Solution PNG! I am using the Redline SME App and would like to ask about growing my business.'
  );

  return (
    <div className="space-y-6">
      {/* Hero Focal Card */}
      <section className="relative overflow-hidden rounded-3xl border border-neutral-200 dark:border-neutral-800 bg-neutral-900 text-white">
        {!lowDataMode ? (
          <div className="relative min-h-[250px] sm:min-h-[290px] flex flex-col justify-end">
            <img
              src={APP_IMAGES.heroSme}
              alt="Papua New Guinea business owner managing sales on her Android smartphone"
              referrerPolicy="no-referrer"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-neutral-950/90 via-neutral-950/55 to-neutral-950/20"
            />
            <div className="relative z-10 p-5 sm:p-8 max-w-2xl">
              <p className="text-xs font-medium text-red-200">
                Redline Digital Solution PNG · {preferredProvince}
              </p>
              <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-extrabold leading-tight tracking-tight text-balance">
                Practical Digital Tools for Papua New Guinea SMEs
              </h2>
              <p className="mt-2 text-sm sm:text-base text-neutral-200 max-w-xl leading-relaxed">
                Learn digital marketing, plan a fast mobile website, strengthen your product
                branding, and connect with local businesses nationwide.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('learn')}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#D91E2A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#B81621] active:scale-[0.98] whitespace-nowrap shrink-0"
                >
                  Start Learning
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <a
                  href={whatsappHeroUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#15803D] active:scale-[0.98] whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp Redline
                </a>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-gradient-to-br from-[#D91E2A] to-[#99151E] p-6 sm:p-8">
            <p className="text-xs font-medium text-red-100">
              Redline Digital Solution PNG · Low-Data Mode Active
            </p>
            <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-extrabold leading-tight text-balance">
              Practical Digital Tools for Papua New Guinea SMEs
            </h2>
            <p className="mt-2 text-sm text-red-50 max-w-xl leading-relaxed">
              Images paused to save your mobile data. Browse all guides, pricing, and directory
              contacts smoothly.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('learn')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-[#D91E2A] hover:bg-red-50 whitespace-nowrap shrink-0"
              >
                Start Learning
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <a
                href={whatsappHeroUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#16A34A] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#15803D] whitespace-nowrap shrink-0"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp Redline
              </a>
            </div>
          </div>
        )}
      </section>

      {/* Daily Business Tip Card + Quick Learning Tracks */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
        {/* Daily Tip */}
        <section className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 sm:p-6">
          <div>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-medium text-neutral-500 dark:text-neutral-400">
                <Lightbulb className="h-4 w-4 text-[#D91E2A]" aria-hidden="true" />
                <span>Daily PNG Business Tip</span>
                <span aria-hidden="true">·</span>
                <span>{activeTip.topic}</span>
              </div>
              <span className="font-mono-tabular text-xs text-neutral-400">
                {(tipIndex % DAILY_BUSINESS_TIPS.length) + 1}/{DAILY_BUSINESS_TIPS.length}
              </span>
            </div>

            <h3 className="mt-3 font-display text-lg font-bold text-neutral-900 dark:text-white leading-snug">
              {activeTip.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
              {activeTip.summary}
            </p>

            <div className="mt-4 rounded-xl bg-neutral-50 dark:bg-neutral-800/70 p-3.5 border border-neutral-200/70 dark:border-neutral-700/70">
              <p className="text-xs font-semibold text-neutral-800 dark:text-neutral-200">
                Today&apos;s Action Step
              </p>
              <p className="mt-1 text-xs leading-relaxed text-neutral-600 dark:text-neutral-300">
                {activeTip.actionStep}
              </p>
            </div>
          </div>

          <div className="mt-5 flex items-center justify-between gap-3 pt-3 border-t border-neutral-100 dark:border-neutral-800">
            <button
              type="button"
              onClick={onNextTip}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold text-neutral-700 dark:text-neutral-200 bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors whitespace-nowrap"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              Next Tip
            </button>
            <button
              type="button"
              onClick={() => onToggleSaveTip(activeTip.id)}
              className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                isTipSaved
                  ? 'bg-red-50 text-[#D91E2A] dark:bg-red-950/40 dark:text-red-400'
                  : 'text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800'
              }`}
            >
              {isTipSaved ? (
                <>
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  Saved
                </>
              ) : (
                <>
                  <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                  Save Tip
                </>
              )}
            </button>
          </div>
        </section>

        {/* 4 Core Growth Pillars */}
        <section className="lg:col-span-7 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-display text-lg font-bold text-neutral-900 dark:text-white">
              SME Digital Growth Hub
            </h3>
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="text-xs font-semibold text-[#D91E2A] hover:underline whitespace-nowrap py-1"
            >
              About Redline
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 flex-1">
            {GROWTH_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => onNavigate(pillar.id)}
                  className="group flex flex-col justify-between rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 text-left transition-colors hover:border-[#D91E2A]/60 dark:hover:border-red-500/60 active:scale-[0.99]"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-[#D91E2A] dark:bg-red-950/50 dark:text-red-400">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <ArrowRight
                      className="h-4 w-4 text-neutral-400 transition-transform group-hover:translate-x-0.5 group-hover:text-[#D91E2A]"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="mt-4">
                    <h4 className="font-display text-base font-bold text-neutral-900 dark:text-white">
                      {pillar.title}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
                      {pillar.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </div>

      {/* Featured Articles Strip */}
      <section>
        <div className="flex items-center justify-between mb-3.5">
          <h3 className="font-display text-lg font-bold text-neutral-900 dark:text-white">
            Recommended SME Guides
          </h3>
          <button
            type="button"
            onClick={() => onNavigate('learn')}
            className="inline-flex min-h-[40px] items-center gap-1 text-xs font-semibold text-[#D91E2A] hover:underline whitespace-nowrap"
          >
            All Articles
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {featuredArticles.map((article) => (
            <button
              key={article.id}
              type="button"
              onClick={() => onOpenArticle(article.id)}
              className="group flex flex-col overflow-hidden rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-left transition-colors hover:border-[#D91E2A]/60"
            >
              <MediaCardImage
                src={article.image}
                alt={article.imageAlt || article.title}
                titleFallback={article.title}
                lowDataMode={lowDataMode}
                className="h-40 w-full"
              />
              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <div className="flex items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400">
                    <span className="font-medium text-[#D91E2A] dark:text-red-400">
                      {article.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readMinutes} min read</span>
                  </div>
                  <h4 className="mt-1.5 font-display text-base font-bold text-neutral-900 dark:text-white leading-snug group-hover:text-[#D91E2A] transition-colors">
                    {article.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400 line-clamp-2">
                    {article.subtitle}
                  </p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-neutral-800 dark:text-neutral-200">
                  Read guide
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Local Business Directory Preview */}
      <section className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <h3 className="font-display text-lg font-bold text-neutral-900 dark:text-white">
              PNG Local Business Directory
            </h3>
            <p className="text-xs text-neutral-500 dark:text-neutral-400">
              Discover trusted local SMEs across Papua New Guinea
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('directory')}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-neutral-100 dark:bg-neutral-800 px-4 py-2 text-xs font-semibold text-neutral-900 dark:text-white hover:bg-neutral-200 dark:hover:bg-neutral-700 whitespace-nowrap"
          >
            <Building2 className="h-4 w-4 text-[#D91E2A]" aria-hidden="true" />
            Open Directory
          </button>
        </div>

        <div className="divide-y divide-neutral-100 dark:divide-neutral-800">
          {featuredBusinesses.map((biz) => (
            <button
              key={biz.id}
              type="button"
              onClick={() => onSelectBusiness(biz)}
              className="flex w-full min-h-[60px] items-center justify-between gap-4 py-3 text-left hover:bg-neutral-50 dark:hover:bg-neutral-800/50 rounded-xl px-2 -mx-2 transition-colors"
            >
              <div className="min-w-0">
                <p className="font-display text-sm font-bold text-neutral-900 dark:text-white truncate">
                  {biz.name}
                </p>
                <p className="mt-0.5 text-xs text-neutral-500 dark:text-neutral-400 truncate">
                  {biz.category} · {biz.city}
                </p>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-neutral-400" aria-hidden="true" />
            </button>
          ))}
        </div>
      </section>

      {/* Google AdMob Development Placeholder Banner */}
      <AdMobBanner visible={showDevAdBanner} placementLabel="Home Dashboard" />
    </div>
  );
};
