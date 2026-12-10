import React from 'react';
import {
  ArrowLeft,
  BookOpen,
  Building2,
  Compass,
  Globe,
  Home,
  Info,
  Megaphone,
  MessageCircle,
  Palette,
  PhoneCall,
  Settings,
} from 'lucide-react';
import { buildWhatsAppUrl } from '../data/pngSmeData';
import type { AppScreen } from '../types/app';
import { OfflineIndicator } from './OfflineIndicator';

interface AppShellProps {
  currentScreen: AppScreen;
  pageTitle: string;
  canGoBack: boolean;
  largeText: boolean;
  onNavigate: (screen: AppScreen) => void;
  onBack: () => void;
  children: React.ReactNode;
}

const BOTTOM_TABS: { id: AppScreen; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'learn', label: 'Learn', icon: BookOpen },
  { id: 'directory', label: 'Directory', icon: Building2 },
  { id: 'contact', label: 'Contact', icon: PhoneCall },
  { id: 'settings', label: 'Settings', icon: Settings },
];

const DESKTOP_NAV: {
  id: AppScreen;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'home', label: 'Home Dashboard', icon: Home },
  { id: 'learn', label: 'SME Learning', icon: BookOpen },
  { id: 'marketing', label: 'Digital Marketing', icon: Megaphone },
  { id: 'webdev', label: 'Website Development', icon: Globe },
  { id: 'branding', label: 'Branding & Design', icon: Palette },
  { id: 'directory', label: 'Business Directory', icon: Compass },
  { id: 'contact', label: 'Contact Redline', icon: PhoneCall },
  { id: 'about', label: 'About Redline', icon: Info },
  { id: 'settings', label: 'Settings', icon: Settings },
];

function isLearnGroup(screen: AppScreen): boolean {
  return ['learn', 'marketing', 'webdev', 'branding'].includes(screen);
}

export const AppShell: React.FC<AppShellProps> = ({
  currentScreen,
  pageTitle,
  canGoBack,
  largeText,
  onNavigate,
  onBack,
  children,
}) => {
  const whatsappQuickUrl = buildWhatsAppUrl(
    'Hello Redline Digital Solution PNG, I am messaging from the Redline SME App and would like digital business advice.'
  );

  return (
    <div
      className={`min-h-screen bg-neutral-50 text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100 ${
        largeText ? 'text-[17px]' : 'text-[15px]'
      }`}
    >
      {/* Desktop Left Navigation Rail (lg+) */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:flex lg:w-64 lg:flex-col lg:border-r lg:border-neutral-200 dark:lg:border-neutral-800 lg:bg-white dark:lg:bg-neutral-900">
        <div className="flex h-16 items-center gap-3 px-5 border-b border-neutral-200 dark:border-neutral-800">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2.5 text-left focus-visible:outline-2 focus-visible:outline-[#D91E2A]"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#D91E2A] font-display text-base font-extrabold text-white">
              R
            </span>
            <span className="font-display text-base font-bold tracking-tight text-neutral-900 dark:text-white whitespace-nowrap">
              Redline SME
            </span>
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1" aria-label="Main navigation">
          {DESKTOP_NAV.map((item) => {
            const Icon = item.icon;
            const active = currentScreen === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`flex w-full min-h-[44px] items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-red-50 text-[#D91E2A] dark:bg-red-950/40 dark:text-red-400 font-semibold'
                    : 'text-neutral-700 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800/70'
                }`}
              >
                <Icon className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="border-t border-neutral-200 dark:border-neutral-800 p-4">
          <a
            href={whatsappQuickUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#15803D] whitespace-nowrap"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            WhatsApp Redline
          </a>
        </div>
      </aside>

      {/* Mobile Top App Bar (< lg) — compact 56px height */}
      <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-neutral-200/90 dark:border-neutral-800 bg-white/90 dark:bg-neutral-900/90 px-3 backdrop-blur-md lg:hidden pt-safe">
        <div className="flex items-center min-w-[44px]">
          {canGoBack ? (
            <button
              type="button"
              onClick={onBack}
              aria-label="Go back"
              className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-neutral-800 dark:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-neutral-800"
            >
              <ArrowLeft className="h-5 w-5" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate('home')}
              aria-label="Redline SME Home"
              className="flex min-h-[44px] min-w-[44px] items-center justify-center"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#D91E2A] font-display text-sm font-extrabold text-white">
                R
              </span>
            </button>
          )}
        </div>

        <h1 className="font-display text-base font-bold tracking-tight text-neutral-900 dark:text-white truncate px-2">
          {pageTitle}
        </h1>

        <div className="flex items-center justify-end min-w-[44px]">
          <button
            type="button"
            onClick={() => onNavigate('about')}
            aria-label="About Redline Digital Solution"
            className={`flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl transition-colors ${
              currentScreen === 'about'
                ? 'text-[#D91E2A]'
                : 'text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800'
            }`}
          >
            <Info className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Main Content Canvas */}
      <div className="lg:pl-64">
        <main className="mx-auto max-w-6xl px-4 py-5 pb-24 lg:px-8 lg:py-8 lg:pb-12">
          {children}
        </main>
      </div>

      {/* Offline Status Toast */}
      <OfflineIndicator />

      {/* Mobile Bottom Tab Bar (< lg) — 64px height */}
      <nav
        aria-label="Mobile bottom navigation"
        className="fixed bottom-0 left-0 right-0 z-40 border-t border-neutral-200 dark:border-neutral-800 bg-white/95 dark:bg-neutral-900/95 backdrop-blur-md lg:hidden pb-safe"
      >
        <div className="grid h-16 grid-cols-5 items-center">
          {BOTTOM_TABS.map((tab) => {
            const Icon = tab.icon;
            const active =
              tab.id === 'learn' ? isLearnGroup(currentScreen) : currentScreen === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onNavigate(tab.id)}
                className={`flex min-h-[48px] flex-col items-center justify-center gap-0.5 px-1 transition-colors ${
                  active
                    ? 'text-[#D91E2A] dark:text-red-400'
                    : 'text-neutral-500 dark:text-neutral-400 hover:text-neutral-800 dark:hover:text-neutral-200'
                }`}
              >
                <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span className="text-[11px] font-medium tracking-tight whitespace-nowrap">
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
};
