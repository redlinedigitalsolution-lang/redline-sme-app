import { useCallback, useEffect, useState } from 'react';
import { LOCAL_DIRECTORY_BUSINESSES } from '../data/pngSmeData';
import type { AppSettings, DirectoryBusiness } from '../types/app';

const SETTINGS_KEY = 'redline_sme_settings_v1';
const CUSTOM_DIRECTORY_KEY = 'redline_sme_custom_directory_v1';

const DEFAULT_SETTINGS: AppSettings = {
  darkMode: false,
  lowDataMode: false,
  largeText: false,
  preferredProvince: 'All PNG',
  showDevAdBanner: true,
  bookmarkedArticleIds: ['art-whatsapp-business-png'],
  savedTipIds: [],
  favoriteBusinessIds: ['dir-redline-hq'],
};

export function useAppSettings() {
  const [settings, setSettings] = useState<AppSettings>(() => {
    try {
      const raw = localStorage.getItem(SETTINGS_KEY);
      if (!raw) return DEFAULT_SETTINGS;
      return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
    } catch {
      return DEFAULT_SETTINGS;
    }
  });

  const [customBusinesses, setCustomBusinesses] = useState<DirectoryBusiness[]>(() => {
    try {
      const raw = localStorage.getItem(CUSTOM_DIRECTORY_KEY);
      if (!raw) return [];
      return JSON.parse(raw) as DirectoryBusiness[];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    } catch {
      // Ignore quota errors
    }
  }, [settings]);

  useEffect(() => {
    const root = document.documentElement;
    if (settings.darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [settings.darkMode]);

  useEffect(() => {
    try {
      localStorage.setItem(CUSTOM_DIRECTORY_KEY, JSON.stringify(customBusinesses));
    } catch {
      // Ignore quota errors
    }
  }, [customBusinesses]);

  const updateSetting = useCallback(
    <K extends keyof AppSettings>(key: K, value: AppSettings[K]) => {
      setSettings((prev) => ({ ...prev, [key]: value }));
    },
    []
  );

  const toggleBookmarkArticle = useCallback((articleId: string) => {
    setSettings((prev) => {
      const exists = prev.bookmarkedArticleIds.includes(articleId);
      return {
        ...prev,
        bookmarkedArticleIds: exists
          ? prev.bookmarkedArticleIds.filter((id) => id !== articleId)
          : [...prev.bookmarkedArticleIds, articleId],
      };
    });
  }, []);

  const toggleSaveTip = useCallback((tipId: string) => {
    setSettings((prev) => {
      const exists = prev.savedTipIds.includes(tipId);
      return {
        ...prev,
        savedTipIds: exists
          ? prev.savedTipIds.filter((id) => id !== tipId)
          : [...prev.savedTipIds, tipId],
      };
    });
  }, []);

  const toggleFavoriteBusiness = useCallback((businessId: string) => {
    setSettings((prev) => {
      const exists = prev.favoriteBusinessIds.includes(businessId);
      return {
        ...prev,
        favoriteBusinessIds: exists
          ? prev.favoriteBusinessIds.filter((id) => id !== businessId)
          : [...prev.favoriteBusinessIds, businessId],
      };
    });
  }, []);

  const addCustomBusiness = useCallback((business: Omit<DirectoryBusiness, 'id' | 'isUserSubmitted'>) => {
    const entry: DirectoryBusiness = {
      ...business,
      id: `user-biz-${Date.now()}`,
      isUserSubmitted: true,
    };
    setCustomBusinesses((prev) => [entry, ...prev]);
    return entry;
  }, []);

  const resetAllLocalData = useCallback(() => {
    setSettings(DEFAULT_SETTINGS);
    setCustomBusinesses([]);
    try {
      localStorage.removeItem(SETTINGS_KEY);
      localStorage.removeItem(CUSTOM_DIRECTORY_KEY);
    } catch {
      // Ignore
    }
  }, []);

  const allBusinesses = [...customBusinesses, ...LOCAL_DIRECTORY_BUSINESSES];

  return {
    settings,
    updateSetting,
    toggleBookmarkArticle,
    toggleSaveTip,
    toggleFavoriteBusiness,
    allBusinesses,
    addCustomBusiness,
    resetAllLocalData,
  };
}
