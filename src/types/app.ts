export type AppScreen =
  | 'home'
  | 'learn'
  | 'marketing'
  | 'webdev'
  | 'branding'
  | 'directory'
  | 'contact'
  | 'about'
  | 'settings';

export type ArticleCategory =
  | 'Business Basics'
  | 'Digital Marketing'
  | 'Websites'
  | 'Branding & Design';

export interface BusinessTip {
  id: string;
  topic: string;
  title: string;
  summary: string;
  actionStep: string;
  provinceFocus: string;
}

export interface LearningArticle {
  id: string;
  category: ArticleCategory;
  title: string;
  subtitle: string;
  readMinutes: number;
  publishedLabel: string;
  provinceTag: string;
  image?: string;
  imageAlt?: string;
  paragraphs: string[];
  checklist: string[];
  pngExample: string;
}

export type DirectoryCategory =
  | 'All'
  | 'Retail & Food'
  | 'Agriculture & Coffee'
  | 'Tourism & Hospitality'
  | 'Services & Trades'
  | 'Tech & Creative';

export interface DirectoryBusiness {
  id: string;
  name: string;
  category: Exclude<DirectoryCategory, 'All'>;
  city: string;
  province: string;
  description: string;
  services: string[];
  hours: string;
  phone: string;
  whatsapp: string;
  website?: string;
  partnerSince?: string;
  isUserSubmitted?: boolean;
}

export interface WebsitePackage {
  id: string;
  name: string;
  pricePGK: string;
  timeline: string;
  bestFor: string;
  features: string[];
  recommended?: boolean;
}

export interface AppSettings {
  darkMode: boolean;
  lowDataMode: boolean;
  largeText: boolean;
  preferredProvince: string;
  showDevAdBanner: boolean;
  bookmarkedArticleIds: string[];
  savedTipIds: string[];
  favoriteBusinessIds: string[];
}
