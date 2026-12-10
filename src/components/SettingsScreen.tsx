import React, { useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  Info,
  Moon,
  RotateCcw,
  ShieldCheck,
  Smartphone,
  Type,
  WifiOff,
} from 'lucide-react';
import { PNG_PROVINCES } from '../data/pngSmeData';
import { ADMOB_CONFIG, isCapacitorAndroidRuntime } from '../services/admob';
import type { AppScreen, AppSettings, LearningArticle } from '../types/app';
import { PWAInstallButton } from './PWAInstallButton';

interface SettingsScreenProps {
  settings: AppSettings;
  articles: LearningArticle[];
  onUpdateSetting: <K extends keyof AppSettings>(key: K, value: AppSettings[K]) => void;
  onOpenArticle: (articleId: string) => void;
  onNavigate: (screen: AppScreen) => void;
  onResetLocalData: () => void;
}

export const SettingsScreen: React.FC<SettingsScreenProps> = ({
  settings,
  articles,
  onUpdateSetting,
  onOpenArticle,
  onNavigate,
  onResetLocalData,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);
  const [resetMessage, setResetMessage] = useState('');

  const bookmarkedArticles = articles.filter((a) =>
    settings.bookmarkedArticleIds.includes(a.id)
  );
  const isNativeAndroid = isCapacitorAndroidRuntime();

  const handleConfirmReset = () => {
    onResetLocalData();
    setConfirmReset(false);
    setResetMessage('Preferences and saved bookmarks have been reset.');
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      {/* Display & Data Preferences */}
      <section className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 divide-y divide-neutral-100 dark:divide-neutral-800">
        <div className="p-5">
          <h2 className="font-display text-lg font-bold text-neutral-900 dark:text-white">
            App Settings &amp; Preferences
          </h2>
          <p className="mt-0.5 text-xs text-neutral-500 dark:text-neutral-400">
            Customize reading comfort, PNG data usage, and province defaults
          </p>
        </div>

        {/* Province Preference */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-5">
          <div>
            <p className="text-sm font-semibold text-neutral-900 dark:text-white">
              Preferred Province / Town
            </p>
            <p className="text-xs text-neutral-500 dark:text-neutral-400">
              Highlights nearby businesses in the local directory
            </p>
          </div>
          <select
            value={settings.preferredProvince}
            onChange={(e) => onUpdateSetting('preferredProvince', e.target.value)}
            aria-label="Preferred province"
            className="h-11 rounded-xl border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 px-3.5 text-sm font-medium text-neutral-900 dark:text-white focus:border-[#D91E2A] focus:outline-none"
          >
            {PNG_PROVINCES.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>

        {/* Low-Data Mode */}
        <div className="flex items-center justify-between gap-4 p-5">
          <div className="flex items-start gap-3">
            <WifiOff className="h-5 w-5 text-[#D91E2A] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold text-neutral-900 dark:text-white">
                Low-Data Mode (Save Mobile Credit)
              </p>
              <p className="text-xs text-neutral-500 dark:text-neutral-400">
                Replaces large photos with fast typographic cards on 3G/4G networks
              </p>
            </div>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={settings.lowDataMode}
            aria-label="Toggle Low-Data Mode"
            onClick={() => onUpdateSetting('lowDataMode', !settings.lowDataMode)}
            className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors ${
              settings.lowDataMode ? 'bg-[#D91E2A]' : 'bg-neutral-300 dark:bg-neutral-700'
            }`}
          >
            <span
              className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${
                settings.lowDataMode ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>

        {/* Large Text */}
        <div className="flex items-center justify-between gap-4 p-5">
          <div className="flex items-start gap-3">
            <Type className="h-5 w-5 text-[#D91E2A] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold text-neutral-900 dark:text-white">
                Large Reading Text
              </p>
              <p className="text-xs text-neutral-500 dark:text-neutral-400">
                Increases article and dashboard font sizes for easier reading
              </p>
            </div>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={settings.largeText}
            aria-label="Toggle Large Reading Text"
            onClick={() => onUpdateSetting('largeText', !settings.largeText)}
            className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors ${
              settings.largeText ? 'bg-[#D91E2A]' : 'bg-neutral-300 dark:bg-neutral-700'
            }`}
          >
            <span
              className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${
                settings.largeText ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>

        {/* Dark Mode */}
        <div className="flex items-center justify-between gap-4 p-5">
          <div className="flex items-start gap-3">
            <Moon className="h-5 w-5 text-[#D91E2A] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold text-neutral-900 dark:text-white">
                Dark Theme
              </p>
              <p className="text-xs text-neutral-500 dark:text-neutral-400">
                Reduces glare when reading guides at night
              </p>
            </div>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={settings.darkMode}
            aria-label="Toggle Dark Theme"
            onClick={() => onUpdateSetting('darkMode', !settings.darkMode)}
            className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors ${
              settings.darkMode ? 'bg-[#D91E2A]' : 'bg-neutral-300 dark:bg-neutral-700'
            }`}
          >
            <span
              className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${
                settings.darkMode ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>
      </section>

      {/* Saved Articles */}
      <section className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bookmark className="h-4 w-4 text-[#D91E2A]" aria-hidden="true" />
            <h3 className="font-display text-base font-bold text-neutral-900 dark:text-white">
              Saved Articles ({bookmarkedArticles.length})
            </h3>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('learn')}
            className="text-xs font-semibold text-[#D91E2A] hover:underline"
          >
            Browse All
          </button>
        </div>

        {bookmarkedArticles.length === 0 ? (
          <p className="text-xs text-neutral-500 dark:text-neutral-400">
            No articles saved yet. Tap the bookmark icon on any SME guide to keep it here.
          </p>
        ) : (
          <div className="divide-y divide-neutral-100 dark:divide-neutral-800">
            {bookmarkedArticles.map((article) => (
              <button
                key={article.id}
                type="button"
                onClick={() => onOpenArticle(article.id)}
                className="flex w-full min-h-[48px] items-center justify-between gap-3 py-2.5 text-left hover:text-[#D91E2A] transition-colors"
              >
                <span className="text-sm font-medium text-neutral-800 dark:text-neutral-200 truncate">
                  {article.title}
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 text-neutral-400" aria-hidden="true" />
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Android & Installability */}
      <section className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 space-y-4">
        <div className="flex items-center gap-2">
          <Smartphone className="h-4 w-4 text-[#D91E2A]" aria-hidden="true" />
          <h3 className="font-display text-base font-bold text-neutral-900 dark:text-white">
            Android App &amp; Offline Installation
          </h3>
        </div>
        <PWAInstallButton variant="card" />
      </section>

      {/* AdMob Development & SDK Preparation */}
      <section className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <ShieldCheck className="h-5 w-5 text-[#D91E2A] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h3 className="font-display text-base font-bold text-neutral-900 dark:text-white">
                Google AdMob Banner Placeholder
              </h3>
              <p className="text-xs text-neutral-500 dark:text-neutral-400">
                Development test mode active — no live ads are served during development
              </p>
            </div>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={settings.showDevAdBanner}
            aria-label="Toggle AdMob Placeholder Banner"
            onClick={() => onUpdateSetting('showDevAdBanner', !settings.showDevAdBanner)}
            className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors ${
              settings.showDevAdBanner ? 'bg-[#D91E2A]' : 'bg-neutral-300 dark:bg-neutral-700'
            }`}
          >
            <span
              className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${
                settings.showDevAdBanner ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>

        <div className="rounded-xl bg-neutral-50 dark:bg-neutral-800/70 border border-neutral-200/80 dark:border-neutral-700 p-3.5 space-y-1.5 text-xs">
          <p className="text-neutral-700 dark:text-neutral-300">
            <strong>Runtime:</strong>{' '}
            {isNativeAndroid ? 'Android Capacitor Native' : 'Web / PWA Development Preview'}
          </p>
          <p className="font-mono-tabular text-neutral-600 dark:text-neutral-400 break-all">
            Test App ID: {ADMOB_CONFIG.androidAppId}
          </p>
          <p className="font-mono-tabular text-neutral-600 dark:text-neutral-400 break-all">
            Test Banner ID: {ADMOB_CONFIG.testBannerAdUnitId}
          </p>
        </div>
      </section>

      {/* About & Reset */}
      <section className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 space-y-3">
        <button
          type="button"
          onClick={() => onNavigate('about')}
          className="flex min-h-[48px] w-full items-center justify-between rounded-xl bg-neutral-50 dark:bg-neutral-800/60 px-4 py-3 text-left hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
        >
          <div className="flex items-center gap-3">
            <Info className="h-4 w-4 text-[#D91E2A]" aria-hidden="true" />
            <span className="text-sm font-semibold text-neutral-900 dark:text-white">
              About Redline Digital Solution PNG
            </span>
          </div>
          <ArrowRight className="h-4 w-4 text-neutral-400" aria-hidden="true" />
        </button>

        {!confirmReset ? (
          <button
            type="button"
            onClick={() => {
              setConfirmReset(true);
              setResetMessage('');
            }}
            className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-neutral-200 dark:border-neutral-700 px-4 py-2 text-xs font-semibold text-neutral-600 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-800"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset Saved Preferences &amp; Bookmarks
          </button>
        ) : (
          <div className="rounded-xl border border-red-200 dark:border-red-900/50 bg-red-50/70 dark:bg-red-950/25 p-4 space-y-3">
            <p className="text-xs font-medium text-neutral-800 dark:text-neutral-200">
              Reset all locally saved settings, bookmarks, and custom directory entries?
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="min-h-[40px] flex-1 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmReset}
                className="min-h-[40px] flex-1 rounded-lg bg-[#D91E2A] text-xs font-semibold text-white"
              >
                Confirm Reset
              </button>
            </div>
          </div>
        )}

        {resetMessage && (
          <p className="text-xs font-medium text-[#16A34A] dark:text-emerald-400">
            {resetMessage}
          </p>
        )}
      </section>
    </div>
  );
};
