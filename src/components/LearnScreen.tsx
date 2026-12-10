import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  MessageCircle,
  Search,
} from 'lucide-react';
import { buildWhatsAppUrl } from '../data/pngSmeData';
import type { AppScreen, ArticleCategory, LearningArticle } from '../types/app';
import { AdMobBanner } from './AdMobBanner';
import { MediaCardImage } from './MediaCardImage';

interface LearnScreenProps {
  articles: LearningArticle[];
  selectedArticleId: string | null;
  onSelectArticle: (id: string | null) => void;
  bookmarkedIds: string[];
  onToggleBookmark: (id: string) => void;
  lowDataMode: boolean;
  showDevAdBanner: boolean;
  onNavigate: (screen: AppScreen) => void;
}

type LearnFilter = 'All' | ArticleCategory | 'Saved';

const FILTER_OPTIONS: LearnFilter[] = [
  'All',
  'Business Basics',
  'Digital Marketing',
  'Websites',
  'Branding & Design',
  'Saved',
];

export const LearnScreen: React.FC<LearnScreenProps> = ({
  articles,
  selectedArticleId,
  onSelectArticle,
  bookmarkedIds,
  onToggleBookmark,
  lowDataMode,
  showDevAdBanner,
  onNavigate,
}) => {
  const [filter, setFilter] = useState<LearnFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const activeArticle = useMemo(
    () => articles.find((a) => a.id === selectedArticleId) ?? null,
    [articles, selectedArticleId]
  );

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return articles.filter((article) => {
      if (filter === 'Saved' && !bookmarkedIds.includes(article.id)) return false;
      if (filter !== 'All' && filter !== 'Saved' && article.category !== filter) return false;
      if (!q) return true;
      return (
        article.title.toLowerCase().includes(q) ||
        article.subtitle.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q)
      );
    });
  }, [articles, filter, bookmarkedIds, searchQuery]);

  if (activeArticle) {
    const isBookmarked = bookmarkedIds.includes(activeArticle.id);
    const whatsappArticleUrl = buildWhatsAppUrl(
      `Hello Redline Digital Solution, I just read "${activeArticle.title}" on the Redline SME App and need help applying it to my business.`
    );

    return (
      <article className="mx-auto max-w-3xl space-y-6">
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onSelectArticle(null)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-3.5 py-2 text-xs font-semibold text-neutral-800 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-800 whitespace-nowrap"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            All Articles
          </button>

          <button
            type="button"
            onClick={() => onToggleBookmark(activeArticle.id)}
            className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
              isBookmarked
                ? 'bg-[#D91E2A] text-white'
                : 'border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-neutral-700 dark:text-neutral-200 hover:bg-neutral-50'
            }`}
          >
            <Bookmark className="h-4 w-4" aria-hidden="true" />
            {isBookmarked ? 'Saved' : 'Save Guide'}
          </button>
        </div>

        <div className="overflow-hidden rounded-3xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900">
          {activeArticle.image && (
            <MediaCardImage
              src={activeArticle.image}
              alt={activeArticle.imageAlt || activeArticle.title}
              titleFallback={activeArticle.title}
              lowDataMode={lowDataMode}
              className="h-52 sm:h-72 w-full"
            />
          )}

          <div className="p-5 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400">
              <span className="font-semibold text-[#D91E2A] dark:text-red-400">
                {activeArticle.category}
              </span>
              <span aria-hidden="true">·</span>
              <span>{activeArticle.readMinutes} min read</span>
              <span aria-hidden="true">·</span>
              <span>{activeArticle.provinceTag}</span>
              <span aria-hidden="true">·</span>
              <span>{activeArticle.publishedLabel}</span>
            </div>

            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-neutral-900 dark:text-white leading-tight text-balance">
              {activeArticle.title}
            </h2>

            <p className="text-base font-medium text-neutral-700 dark:text-neutral-300 leading-relaxed">
              {activeArticle.subtitle}
            </p>

            <div className="space-y-4 pt-2 border-t border-neutral-100 dark:border-neutral-800">
              {activeArticle.paragraphs.map((para, index) => (
                <p
                  key={index}
                  className="text-sm sm:text-base leading-relaxed text-neutral-700 dark:text-neutral-300"
                >
                  {para}
                </p>
              ))}
            </div>

            <div className="rounded-2xl bg-neutral-50 dark:bg-neutral-800/70 border border-neutral-200/80 dark:border-neutral-700 p-5">
              <h3 className="font-display text-base font-bold text-neutral-900 dark:text-white">
                Step-by-Step Action Checklist
              </h3>
              <ul className="mt-3 space-y-2.5">
                {activeArticle.checklist.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-neutral-700 dark:text-neutral-200">
                    <CheckCircle2
                      className="h-4 w-4 text-[#D91E2A] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-red-50/70 dark:bg-red-950/25 border border-red-200/70 dark:border-red-900/50 p-5">
              <p className="text-xs font-semibold text-[#D91E2A] dark:text-red-400">
                Papua New Guinea SME Example
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-neutral-800 dark:text-neutral-200">
                {activeArticle.pngExample}
              </p>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={whatsappArticleUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#15803D] whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Ask Redline About This Topic
              </a>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-neutral-300 dark:border-neutral-700 px-4 py-2.5 text-sm font-semibold text-neutral-800 dark:text-neutral-100 hover:bg-neutral-50 dark:hover:bg-neutral-800 whitespace-nowrap"
              >
                Contact Office
              </button>
            </div>
          </div>
        </div>

        <AdMobBanner visible={showDevAdBanner} placementLabel="Article Reader" />
      </article>
    );
  }

  return (
    <div className="space-y-6">
      {/* Specialized Topic Shortcuts */}
      <section className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div>
            <h2 className="font-display text-lg font-bold text-neutral-900 dark:text-white">
              SME Digital Learning Library
            </h2>
            <p className="text-xs text-neutral-500 dark:text-neutral-400">
              Practical lessons &amp; dedicated topic playbooks for Papua New Guinea businesses
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <button
            type="button"
            onClick={() => onNavigate('marketing')}
            className="flex min-h-[48px] items-center justify-between rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-800/60 px-4 py-2.5 text-left hover:border-[#D91E2A]/60 transition-colors"
          >
            <div>
              <p className="text-xs font-bold text-neutral-900 dark:text-white">
                Digital Marketing Playbook
              </p>
              <p className="text-[11px] text-neutral-500 dark:text-neutral-400">
                Facebook, WhatsApp &amp; Maps
              </p>
            </div>
            <ArrowRight className="h-4 w-4 text-[#D91E2A] shrink-0" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('webdev')}
            className="flex min-h-[48px] items-center justify-between rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-800/60 px-4 py-2.5 text-left hover:border-[#D91E2A]/60 transition-colors"
          >
            <div>
              <p className="text-xs font-bold text-neutral-900 dark:text-white">
                Website Development Info
              </p>
              <p className="text-[11px] text-neutral-500 dark:text-neutral-400">
                .com.pg domains &amp; PGK plans
              </p>
            </div>
            <ArrowRight className="h-4 w-4 text-[#D91E2A] shrink-0" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('branding')}
            className="flex min-h-[48px] items-center justify-between rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-800/60 px-4 py-2.5 text-left hover:border-[#D91E2A]/60 transition-colors"
          >
            <div>
              <p className="text-xs font-bold text-neutral-900 dark:text-white">
                Branding &amp; Graphic Design
              </p>
              <p className="text-[11px] text-neutral-500 dark:text-neutral-400">
                Logos, labels &amp; flyers
              </p>
            </div>
            <ArrowRight className="h-4 w-4 text-[#D91E2A] shrink-0" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* Search & Filter Controls */}
      <div className="space-y-3">
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search SME guides (e.g., WhatsApp, Facebook, coffee, cashflow)..."
            aria-label="Search SME learning articles"
            className="h-12 w-full rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 pl-10 pr-4 text-sm text-neutral-900 dark:text-white placeholder:text-neutral-400 focus:border-[#D91E2A] focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {FILTER_OPTIONS.map((option) => {
            const active = filter === option;
            return (
              <button
                key={option}
                type="button"
                onClick={() => setFilter(option)}
                className={`min-h-[40px] rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#D91E2A] text-white'
                    : 'bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800'
                }`}
              >
                {option === 'Saved' ? `Saved (${bookmarkedIds.length})` : option}
              </button>
            );
          })}
        </div>
      </div>

      {/* Articles Grid */}
      {filteredArticles.length === 0 ? (
        <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-8 text-center">
          <p className="font-display text-base font-bold text-neutral-900 dark:text-white">
            No matching articles found
          </p>
          <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
            Try clearing your search or switching back to All articles.
          </p>
          <button
            type="button"
            onClick={() => {
              setFilter('All');
              setSearchQuery('');
            }}
            className="mt-4 inline-flex min-h-[44px] items-center rounded-xl bg-[#D91E2A] px-4 py-2 text-xs font-semibold text-white"
          >
            Show All Articles
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredArticles.map((article) => {
            const isSaved = bookmarkedIds.includes(article.id);
            return (
              <div
                key={article.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900"
              >
                {article.image && (
                  <MediaCardImage
                    src={article.image}
                    alt={article.imageAlt || article.title}
                    titleFallback={article.title}
                    lowDataMode={lowDataMode}
                    className="h-40 w-full"
                  />
                )}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-neutral-500 dark:text-neutral-400">
                      <span>
                        <strong className="font-semibold text-[#D91E2A] dark:text-red-400">
                          {article.category}
                        </strong>{' '}
                        · {article.readMinutes} min read
                      </span>
                      <button
                        type="button"
                        onClick={() => onToggleBookmark(article.id)}
                        aria-label={isSaved ? 'Remove bookmark' : 'Save article'}
                        className={`flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg transition-colors ${
                          isSaved
                            ? 'text-[#D91E2A] bg-red-50 dark:bg-red-950/40'
                            : 'text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200'
                        }`}
                      >
                        <Bookmark className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectArticle(article.id)}
                      className="mt-1.5 text-left group"
                    >
                      <h3 className="font-display text-base font-bold text-neutral-900 dark:text-white leading-snug group-hover:text-[#D91E2A] transition-colors">
                        {article.title}
                      </h3>
                    </button>
                    <p className="mt-2 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
                      {article.subtitle}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectArticle(article.id)}
                    className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-neutral-100 dark:bg-neutral-800 px-4 py-2 text-xs font-semibold text-neutral-900 dark:text-white hover:bg-[#D91E2A] hover:text-white transition-colors"
                  >
                    Read Full Guide
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <AdMobBanner visible={showDevAdBanner} placementLabel="SME Learning Feed" />
    </div>
  );
};
