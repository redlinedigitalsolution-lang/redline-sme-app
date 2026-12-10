import { useCallback, useMemo, useState } from 'react';
import { AboutScreen } from './components/AboutScreen';
import { AppShell } from './components/AppShell';
import { BrandingScreen } from './components/BrandingScreen';
import { ContactScreen } from './components/ContactScreen';
import { DirectoryScreen } from './components/DirectoryScreen';
import { DigitalMarketingScreen } from './components/DigitalMarketingScreen';
import { HomeDashboard } from './components/HomeDashboard';
import { LearnScreen } from './components/LearnScreen';
import { SettingsScreen } from './components/SettingsScreen';
import { WebsiteDevScreen } from './components/WebsiteDevScreen';
import { DAILY_BUSINESS_TIPS, LEARNING_ARTICLES } from './data/pngSmeData';
import { useAppSettings } from './hooks/useAppSettings';
import type { AppScreen, DirectoryBusiness } from './types/app';

const SCREEN_TITLES: Record<AppScreen, string> = {
  home: 'Redline SME',
  learn: 'SME Learning',
  marketing: 'Digital Marketing',
  webdev: 'Website Development',
  branding: 'Branding & Design',
  directory: 'Business Directory',
  contact: 'Contact Redline',
  about: 'About Redline',
  settings: 'Settings',
};

export default function App() {
  const {
    settings,
    updateSetting,
    toggleBookmarkArticle,
    toggleSaveTip,
    toggleFavoriteBusiness,
    allBusinesses,
    addCustomBusiness,
    resetAllLocalData,
  } = useAppSettings();

  const [history, setHistory] = useState<AppScreen[]>(['home']);
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);
  const [selectedBusiness, setSelectedBusiness] = useState<DirectoryBusiness | null>(null);
  const [prefilledService, setPrefilledService] = useState<string | undefined>(undefined);
  const [tipIndex, setTipIndex] = useState(0);

  const currentScreen = history[history.length - 1];

  const navigateTo = useCallback((screen: AppScreen) => {
    setSelectedArticleId(null);
    setHistory((prev) => {
      if (prev[prev.length - 1] === screen) return prev;
      return [...prev, screen];
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleBack = useCallback(() => {
    if (selectedArticleId) {
      setSelectedArticleId(null);
      return;
    }
    setHistory((prev) => (prev.length > 1 ? prev.slice(0, -1) : prev));
  }, [selectedArticleId]);

  const handleOpenArticle = useCallback((articleId: string) => {
    setHistory((prev) => (prev[prev.length - 1] === 'learn' ? prev : [...prev, 'learn']));
    setSelectedArticleId(articleId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectBusinessFromHome = useCallback(
    (business: DirectoryBusiness) => {
      navigateTo('directory');
      setSelectedBusiness(business);
    },
    [navigateTo]
  );

  const handleRequestQuote = useCallback(
    (serviceLabel: string) => {
      setPrefilledService(serviceLabel);
      navigateTo('contact');
    },
    [navigateTo]
  );

  const featuredBusinesses = useMemo(() => {
    if (settings.preferredProvince === 'All PNG') {
      return allBusinesses.slice(0, 3);
    }
    const localMatches = allBusinesses.filter(
      (b) => b.province === settings.preferredProvince
    );
    if (localMatches.length >= 2) return localMatches.slice(0, 3);
    return allBusinesses.slice(0, 3);
  }, [allBusinesses, settings.preferredProvince]);

  const canGoBack = Boolean(selectedArticleId) || history.length > 1;
  const pageTitle = selectedArticleId ? 'Article Guide' : SCREEN_TITLES[currentScreen];

  return (
    <AppShell
      currentScreen={currentScreen}
      pageTitle={pageTitle}
      canGoBack={canGoBack}
      largeText={settings.largeText}
      onNavigate={navigateTo}
      onBack={handleBack}
    >
      {currentScreen === 'home' && (
        <HomeDashboard
          tipIndex={tipIndex}
          onNextTip={() => setTipIndex((i) => (i + 1) % DAILY_BUSINESS_TIPS.length)}
          savedTipIds={settings.savedTipIds}
          onToggleSaveTip={toggleSaveTip}
          lowDataMode={settings.lowDataMode}
          showDevAdBanner={settings.showDevAdBanner}
          preferredProvince={settings.preferredProvince}
          featuredArticles={LEARNING_ARTICLES.slice(0, 3)}
          featuredBusinesses={featuredBusinesses}
          onNavigate={navigateTo}
          onOpenArticle={handleOpenArticle}
          onSelectBusiness={handleSelectBusinessFromHome}
        />
      )}

      {currentScreen === 'learn' && (
        <LearnScreen
          articles={LEARNING_ARTICLES}
          selectedArticleId={selectedArticleId}
          onSelectArticle={setSelectedArticleId}
          bookmarkedIds={settings.bookmarkedArticleIds}
          onToggleBookmark={toggleBookmarkArticle}
          lowDataMode={settings.lowDataMode}
          showDevAdBanner={settings.showDevAdBanner}
          onNavigate={navigateTo}
        />
      )}

      {currentScreen === 'marketing' && (
        <DigitalMarketingScreen
          lowDataMode={settings.lowDataMode}
          showDevAdBanner={settings.showDevAdBanner}
          onOpenArticle={handleOpenArticle}
          onNavigate={navigateTo}
        />
      )}

      {currentScreen === 'webdev' && (
        <WebsiteDevScreen
          lowDataMode={settings.lowDataMode}
          showDevAdBanner={settings.showDevAdBanner}
          onOpenArticle={handleOpenArticle}
          onRequestQuote={(pkgName) =>
            handleRequestQuote(`Business Website Development (${pkgName})`)
          }
          onNavigate={navigateTo}
        />
      )}

      {currentScreen === 'branding' && (
        <BrandingScreen
          lowDataMode={settings.lowDataMode}
          showDevAdBanner={settings.showDevAdBanner}
          onOpenArticle={handleOpenArticle}
          onRequestBrandingQuote={() =>
            handleRequestQuote('Branding, Logo & Product Labels')
          }
        />
      )}

      {currentScreen === 'directory' && (
        <DirectoryScreen
          businesses={allBusinesses}
          favoriteIds={settings.favoriteBusinessIds}
          onToggleFavorite={toggleFavoriteBusiness}
          preferredProvince={settings.preferredProvince}
          lowDataMode={settings.lowDataMode}
          showDevAdBanner={settings.showDevAdBanner}
          selectedBusiness={selectedBusiness}
          onSelectBusiness={setSelectedBusiness}
          onAddBusiness={addCustomBusiness}
        />
      )}

      {currentScreen === 'contact' && (
        <ContactScreen
          preferredProvince={settings.preferredProvince}
          prefilledService={prefilledService}
          showDevAdBanner={settings.showDevAdBanner}
          onNavigate={navigateTo}
        />
      )}

      {currentScreen === 'about' && <AboutScreen onNavigate={navigateTo} />}

      {currentScreen === 'settings' && (
        <SettingsScreen
          settings={settings}
          articles={LEARNING_ARTICLES}
          onUpdateSetting={updateSetting}
          onOpenArticle={handleOpenArticle}
          onNavigate={navigateTo}
          onResetLocalData={resetAllLocalData}
        />
      )}
    </AppShell>
  );
}
