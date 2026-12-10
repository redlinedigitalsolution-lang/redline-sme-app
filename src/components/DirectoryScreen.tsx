import React, { useMemo, useState } from 'react';
import {
  Clock,
  Globe,
  Heart,
  MapPin,
  MessageCircle,
  Phone,
  Plus,
  Search,
  X,
} from 'lucide-react';
import { APP_IMAGES, PNG_PROVINCES, buildWhatsAppUrl } from '../data/pngSmeData';
import type { DirectoryBusiness, DirectoryCategory } from '../types/app';
import { AdMobBanner } from './AdMobBanner';
import { MediaCardImage } from './MediaCardImage';

interface DirectoryScreenProps {
  businesses: DirectoryBusiness[];
  favoriteIds: string[];
  onToggleFavorite: (id: string) => void;
  preferredProvince: string;
  lowDataMode: boolean;
  showDevAdBanner: boolean;
  selectedBusiness: DirectoryBusiness | null;
  onSelectBusiness: (business: DirectoryBusiness | null) => void;
  onAddBusiness: (business: Omit<DirectoryBusiness, 'id' | 'isUserSubmitted'>) => DirectoryBusiness;
}

const CATEGORIES: DirectoryCategory[] = [
  'All',
  'Retail & Food',
  'Agriculture & Coffee',
  'Tourism & Hospitality',
  'Services & Trades',
  'Tech & Creative',
];

export const DirectoryScreen: React.FC<DirectoryScreenProps> = ({
  businesses,
  favoriteIds,
  onToggleFavorite,
  preferredProvince,
  lowDataMode,
  showDevAdBanner,
  selectedBusiness,
  onSelectBusiness,
  onAddBusiness,
}) => {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<DirectoryCategory>('All');
  const [province, setProvince] = useState<string>(
    preferredProvince === 'All PNG' ? 'All PNG' : preferredProvince
  );
  const [showAddModal, setShowAddModal] = useState(false);

  // Add listing form state
  const [formName, setFormName] = useState('');
  const [formCategory, setFormCategory] =
    useState<Exclude<DirectoryCategory, 'All'>>('Retail & Food');
  const [formCity, setFormCity] = useState('');
  const [formProvince, setFormProvince] = useState<string>('NCD (Port Moresby)');
  const [formPhone, setFormPhone] = useState('');
  const [formDescription, setFormDescription] = useState('');
  const [formServices, setFormServices] = useState('');
  const [formError, setFormError] = useState('');

  const filteredBusinesses = useMemo(() => {
    const q = search.trim().toLowerCase();
    return businesses.filter((b) => {
      if (category !== 'All' && b.category !== category) return false;
      if (province !== 'All PNG' && b.province !== province) return false;
      if (!q) return true;
      return (
        b.name.toLowerCase().includes(q) ||
        b.city.toLowerCase().includes(q) ||
        b.description.toLowerCase().includes(q) ||
        b.services.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [businesses, category, province, search]);

  const handleSubmitListing = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formCity.trim() || !formPhone.trim() || !formDescription.trim()) {
      setFormError('Please fill in business name, town/suburb, phone number, and description.');
      return;
    }

    const cleanWhatsapp = formPhone.replace(/[^0-9]/g, '');
    const created = onAddBusiness({
      name: formName.trim(),
      category: formCategory,
      city: formCity.trim(),
      province: formProvince,
      description: formDescription.trim(),
      services: formServices
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean)
        .slice(0, 4),
      hours: 'Mon – Fri · 8:00 AM – 5:00 PM',
      phone: formPhone.trim(),
      whatsapp: cleanWhatsapp.startsWith('675') ? cleanWhatsapp : `675${cleanWhatsapp}`,
    });

    setFormName('');
    setFormCity('');
    setFormPhone('');
    setFormDescription('');
    setFormServices('');
    setFormError('');
    setShowAddModal(false);
    setProvince('All PNG');
    setCategory('All');
    onSelectBusiness(created);
  };

  return (
    <div className="space-y-6">
      {/* Directory Header Banner */}
      <section className="overflow-hidden rounded-3xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900">
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:items-stretch">
          <div className="lg:col-span-5">
            <MediaCardImage
              src={APP_IMAGES.directory}
              alt="Papua New Guinea local artisans and fresh produce stall"
              titleFallback="PNG Local Business Directory"
              lowDataMode={lowDataMode}
              className="h-44 lg:h-full w-full"
            />
          </div>
          <div className="lg:col-span-7 p-5 sm:p-7 flex flex-col justify-center">
            <p className="text-xs font-semibold text-[#D91E2A] dark:text-red-400">
              Papua New Guinea SME Network
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-extrabold text-neutral-900 dark:text-white leading-tight">
              Local Business Directory
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
              Connect with verified PNG small businesses, suppliers, trades, and creative services
              across Port Moresby, Lae, Highlands, and the Islands.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setShowAddModal(true)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#D91E2A] px-4 py-2 text-sm font-semibold text-white hover:bg-[#B81621] whitespace-nowrap"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                Add Your Business
              </button>
              <a
                href={buildWhatsAppUrl(
                  'Hello Redline Digital Solution PNG, I would like to list my business in the Redline SME App Directory.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-neutral-300 dark:border-neutral-700 px-4 py-2 text-sm font-semibold text-neutral-800 dark:text-neutral-100 hover:bg-neutral-50 dark:hover:bg-neutral-800 whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4 text-[#16A34A]" aria-hidden="true" />
                Submit via WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Search & Filters */}
      <div className="space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
          <div className="sm:col-span-8 relative">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search business name, town, or service (e.g., Coffee, Solar, Lae)..."
              aria-label="Search PNG business directory"
              className="h-12 w-full rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 pl-10 pr-4 text-sm text-neutral-900 dark:text-white placeholder:text-neutral-400 focus:border-[#D91E2A] focus:outline-none"
            />
          </div>

          <div className="sm:col-span-4">
            <select
              value={province}
              onChange={(e) => setProvince(e.target.value)}
              aria-label="Filter by province"
              className="h-12 w-full rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-3.5 text-sm font-medium text-neutral-800 dark:text-neutral-100 focus:border-[#D91E2A] focus:outline-none"
            >
              {PNG_PROVINCES.map((prov) => (
                <option key={prov} value={prov}>
                  {prov}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`min-h-[40px] rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#D91E2A] text-white'
                    : 'bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Directory Listing Cards */}
      {filteredBusinesses.length === 0 ? (
        <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-8 text-center">
          <p className="font-display text-base font-bold text-neutral-900 dark:text-white">
            No businesses match this filter
          </p>
          <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
            Reset the province or category filter to view all PNG directory listings.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory('All');
              setProvince('All PNG');
              setSearch('');
            }}
            className="mt-4 inline-flex min-h-[44px] items-center rounded-xl bg-[#D91E2A] px-4 py-2 text-xs font-semibold text-white"
          >
            View All PNG Businesses
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredBusinesses.map((biz) => {
            const isFav = favoriteIds.includes(biz.id);
            return (
              <div
                key={biz.id}
                className="flex flex-col justify-between rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs text-neutral-500 dark:text-neutral-400">
                        <span className="font-semibold text-[#D91E2A] dark:text-red-400">
                          {biz.category}
                        </span>
                        {biz.partnerSince ? ` · ${biz.partnerSince}` : ''}
                        {biz.isUserSubmitted ? ' · Added on this device' : ''}
                      </p>
                      <h3 className="mt-1 font-display text-lg font-bold text-neutral-900 dark:text-white">
                        {biz.name}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleFavorite(biz.id)}
                      aria-label={isFav ? 'Remove from favorites' : 'Save business'}
                      className={`flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl transition-colors shrink-0 ${
                        isFav
                          ? 'text-[#D91E2A] bg-red-50 dark:bg-red-950/40'
                          : 'text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800'
                      }`}
                    >
                      <Heart
                        className={`h-5 w-5 ${isFav ? 'fill-current' : ''}`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-neutral-600 dark:text-neutral-400">
                    <MapPin className="h-3.5 w-3.5 text-[#D91E2A] shrink-0" aria-hidden="true" />
                    <span>
                      {biz.city} · {biz.province}
                    </span>
                  </p>

                  <p className="mt-2.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                    {biz.description}
                  </p>

                  {biz.services.length > 0 && (
                    <p className="mt-3 text-xs text-neutral-500 dark:text-neutral-400">
                      Services: {biz.services.join(' · ')}
                    </p>
                  )}
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2 pt-3 border-t border-neutral-100 dark:border-neutral-800">
                  <button
                    type="button"
                    onClick={() => onSelectBusiness(biz)}
                    className="min-h-[44px] flex-1 rounded-xl bg-neutral-100 dark:bg-neutral-800 px-3.5 py-2 text-xs font-semibold text-neutral-900 dark:text-white hover:bg-neutral-200 dark:hover:bg-neutral-700 whitespace-nowrap"
                  >
                    View Details
                  </button>
                  <a
                    href={buildWhatsAppUrl(
                      `Hello ${biz.name}, I found your business on the Redline SME App.`,
                      biz.whatsapp
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[#16A34A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#15803D] whitespace-nowrap"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    WhatsApp
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <AdMobBanner visible={showDevAdBanner} placementLabel="Business Directory" />

      {/* Business Detail Modal / Bottom Sheet */}
      {selectedBusiness && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="business-detail-title"
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm p-0 sm:p-4"
        >
          <div className="w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 p-5 sm:p-6 shadow-2xl max-h-[88vh] overflow-y-auto">
            <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-neutral-300 dark:bg-neutral-700 sm:hidden" />

            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-[#D91E2A] dark:text-red-400">
                  {selectedBusiness.category}
                  {selectedBusiness.partnerSince ? ` · ${selectedBusiness.partnerSince}` : ''}
                </p>
                <h3
                  id="business-detail-title"
                  className="mt-1 font-display text-xl font-extrabold text-neutral-900 dark:text-white"
                >
                  {selectedBusiness.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onSelectBusiness(null)}
                aria-label="Close business details"
                className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-neutral-500 hover:bg-neutral-100 dark:hover:bg-neutral-800"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
              {selectedBusiness.description}
            </p>

            <div className="mt-4 space-y-2.5 rounded-2xl bg-neutral-50 dark:bg-neutral-800/60 p-4 border border-neutral-200/70 dark:border-neutral-700/70 text-xs sm:text-sm">
              <div className="flex items-center gap-2.5 text-neutral-700 dark:text-neutral-200">
                <MapPin className="h-4 w-4 text-[#D91E2A] shrink-0" aria-hidden="true" />
                <span>
                  {selectedBusiness.city}, {selectedBusiness.province}
                </span>
              </div>
              <div className="flex items-center gap-2.5 text-neutral-700 dark:text-neutral-200">
                <Clock className="h-4 w-4 text-[#D91E2A] shrink-0" aria-hidden="true" />
                <span>{selectedBusiness.hours}</span>
              </div>
              <div className="flex items-center gap-2.5 text-neutral-700 dark:text-neutral-200">
                <Phone className="h-4 w-4 text-[#D91E2A] shrink-0" aria-hidden="true" />
                <span className="font-mono-tabular">{selectedBusiness.phone}</span>
              </div>
              {selectedBusiness.website && (
                <div className="flex items-center gap-2.5 text-neutral-700 dark:text-neutral-200">
                  <Globe className="h-4 w-4 text-[#D91E2A] shrink-0" aria-hidden="true" />
                  <a
                    href={selectedBusiness.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline hover:text-[#D91E2A]"
                  >
                    {selectedBusiness.website.replace(/^https?:\/\//, '')}
                  </a>
                </div>
              )}
            </div>

            {selectedBusiness.services.length > 0 && (
              <div className="mt-4">
                <p className="text-xs font-semibold text-neutral-500 dark:text-neutral-400">
                  Key Products &amp; Services
                </p>
                <p className="mt-1 text-sm font-medium text-neutral-800 dark:text-neutral-200">
                  {selectedBusiness.services.join(' · ')}
                </p>
              </div>
            )}

            <div className="mt-6 grid grid-cols-2 gap-3">
              <a
                href={`tel:${selectedBusiness.phone.replace(/\s+/g, '')}`}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-neutral-300 dark:border-neutral-700 px-4 py-2.5 text-sm font-semibold text-neutral-900 dark:text-white hover:bg-neutral-50 dark:hover:bg-neutral-800"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call
              </a>
              <a
                href={buildWhatsAppUrl(
                  `Hello ${selectedBusiness.name}, I found your business on the Redline SME App.`,
                  selectedBusiness.whatsapp
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#15803D]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Add Business Modal */}
      {showAddModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="add-business-title"
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm p-0 sm:p-4"
        >
          <form
            onSubmit={handleSubmitListing}
            className="w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 p-5 sm:p-6 shadow-2xl max-h-[90vh] overflow-y-auto space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3
                id="add-business-title"
                className="font-display text-lg font-extrabold text-neutral-900 dark:text-white"
              >
                Add Local PNG Business
              </h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                aria-label="Close form"
                className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-neutral-500 hover:bg-neutral-100 dark:hover:bg-neutral-800"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <p className="text-xs text-neutral-500 dark:text-neutral-400">
              Save your business preview locally on this phone. To publish nationwide in future app
              updates, also message Redline on WhatsApp.
            </p>

            {formError && (
              <p className="rounded-xl bg-red-50 dark:bg-red-950/40 px-3.5 py-2.5 text-xs font-medium text-[#D91E2A] dark:text-red-300">
                {formError}
              </p>
            )}

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                  Business Name *
                </label>
                <input
                  type="text"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="e.g., Highlands Honey & Crafts"
                  className="h-11 w-full rounded-xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 px-3.5 text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                    Category
                  </label>
                  <select
                    value={formCategory}
                    onChange={(e) =>
                      setFormCategory(e.target.value as Exclude<DirectoryCategory, 'All'>)
                    }
                    className="h-11 w-full rounded-xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 px-3 text-sm"
                  >
                    {CATEGORIES.filter((c) => c !== 'All').map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                    Province
                  </label>
                  <select
                    value={formProvince}
                    onChange={(e) => setFormProvince(e.target.value)}
                    className="h-11 w-full rounded-xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 px-3 text-sm"
                  >
                    {PNG_PROVINCES.filter((p) => p !== 'All PNG').map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                    Town / Suburb *
                  </label>
                  <input
                    type="text"
                    value={formCity}
                    onChange={(e) => setFormCity(e.target.value)}
                    placeholder="e.g., Eriku, Lae"
                    className="h-11 w-full rounded-xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 px-3.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    value={formPhone}
                    onChange={(e) => setFormPhone(e.target.value)}
                    placeholder="+675 7xxx xxxx"
                    className="h-11 w-full rounded-xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 px-3.5 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                  Services (comma-separated)
                </label>
                <input
                  type="text"
                  value={formServices}
                  onChange={(e) => setFormServices(e.target.value)}
                  placeholder="e.g., Catering, Delivery, Bulk Orders"
                  className="h-11 w-full rounded-xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 px-3.5 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                  Short Description *
                </label>
                <textarea
                  rows={3}
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  placeholder="Describe what your business offers in Papua New Guinea..."
                  className="w-full rounded-xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 p-3 text-sm"
                />
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="min-h-[44px] flex-1 rounded-xl border border-neutral-300 dark:border-neutral-700 text-sm font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="min-h-[44px] flex-1 rounded-xl bg-[#D91E2A] text-sm font-semibold text-white hover:bg-[#B81621]"
              >
                Save to Directory
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
