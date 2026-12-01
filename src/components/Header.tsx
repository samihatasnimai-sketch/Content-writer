import { TAB_META } from '../data/content';
import type { FrontendOptionsData, SiteSettingsData, TabId } from '../types';
import { ResilientImage } from './ResilientImage';

interface HeaderProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  siteSettings: SiteSettingsData;
  frontendOptions: FrontendOptionsData;
  isAdmin: boolean;
}

export function Header({
  activeTab,
  onSelectTab,
  siteSettings,
  frontendOptions,
  isAdmin,
}: HeaderProps) {
  const dynamicTabs = TAB_META.map((t) => {
    const labelMap: Record<string, string> = {
      home: frontendOptions.navHomeLabel || t.labelBn,
      'services-and-pricing': frontendOptions.navServicesLabel || t.labelBn,
      'portfolio-samples': frontendOptions.navSamplesLabel || t.labelBn,
      contact: frontendOptions.navContactLabel || t.labelBn,
    };
    return {
      ...t,
      labelBn: labelMap[t.id] || t.labelBn,
    };
  });

  const currentTab =
    activeTab === 'admin'
      ? { id: 'admin', labelBn: 'অ্যাডমিন প্যানেল', headerSubtitle: 'Admin Panel' }
      : dynamicTabs.find((t) => t.id === activeTab) ?? dynamicTabs[0];

  return (
    <header className="fixed top-0 w-full z-50 pt-safe bg-surface/90 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
      <div className="max-w-6xl mx-auto h-16 px-4 md:px-6 flex items-center justify-between gap-4 md:gap-8">
        {/* Brand Zone */}
        <button
          type="button"
          onClick={() => onSelectTab('home')}
          className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg p-1 -ml-1 cursor-pointer"
        >
          <ResilientImage
            src={frontendOptions.logoUrl}
            alt={`${frontendOptions.brandName} Logo`}
            className="h-8 w-8 rounded-lg object-contain"
            fallbackIcon="edit_note"
            fallbackClassName="bg-primary-container/15 text-primary h-8 w-8 rounded-lg"
          />
          <div className="flex flex-col">
            <span className="text-[18px] font-bold text-on-surface tracking-tight leading-tight">
              {frontendOptions.brandName}
            </span>
            <span className="md:hidden text-[11px] font-semibold text-on-surface-variant tracking-wide leading-tight">
              {currentTab.headerSubtitle}
            </span>
          </div>
        </button>

        {/* Desktop Nav Links Zone */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-6 text-[14px] font-semibold"
        >
          {dynamicTabs.map((tab) => {
            const isActive = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectTab(tab.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2 px-1 whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded ${
                  isActive
                    ? 'text-primary font-bold'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {tab.labelBn}
                {isActive && (
                  <span className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-primary-container rounded-full" />
                )}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => onSelectTab('admin')}
            aria-current={activeTab === 'admin' ? 'page' : undefined}
            className={`relative py-2 px-1 whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded inline-flex items-center gap-1 ${
              activeTab === 'admin'
                ? 'text-primary font-bold'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <span className="material-symbols-outlined text-[16px]">
              {isAdmin ? 'dashboard_customize' : 'admin_panel_settings'}
            </span>
            <span>{isAdmin ? 'অ্যাডমিন প্যানেল' : 'অ্যাডমিন'}</span>
            {activeTab === 'admin' && (
              <span className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-primary-container rounded-full" />
            )}
          </button>
        </nav>

        {/* Actions Zone */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onSelectTab('admin')}
            aria-label={isAdmin ? 'অ্যাডমিন প্যানেল' : 'অ্যাডমিন লগইন'}
            title={isAdmin ? 'অ্যাডমিন প্যানেল' : 'অ্যাডমিন লগইন'}
            className={`md:hidden w-11 h-11 flex items-center justify-center rounded-full transition-colors cursor-pointer ${
              activeTab === 'admin' || isAdmin
                ? 'bg-primary-container/20 text-primary'
                : 'bg-surface-container-high text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <span className="material-symbols-outlined text-[20px]">
              {isAdmin ? 'dashboard_customize' : 'admin_panel_settings'}
            </span>
          </button>

          <a
            aria-label="সরাসরি কল করুন"
            href={`tel:${siteSettings.phoneRaw}`}
            className="w-11 h-11 flex items-center justify-center rounded-full bg-surface-container-high text-secondary hover:bg-secondary hover:text-on-secondary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
          >
            <span className="material-symbols-outlined text-[20px]">call</span>
          </a>

          <a
            href={`${siteSettings.whatsappBase}?text=${encodeURIComponent(
              frontendOptions.whatsappDefaultGreeting ||
                'হ্যালো! আমি WordCraft-এর সার্ভিস সম্পর্কে কথা বলতে চাই।'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex h-10 px-4 rounded-xl bg-primary-container text-on-primary font-semibold text-[13px] items-center justify-center gap-1.5 shadow-sm hover:opacity-95 active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-[18px]">chat</span>
            <span>WhatsApp চ্যাট</span>
          </a>

          <button
            type="button"
            onClick={() => onSelectTab('contact')}
            aria-label="প্রোফাইল ও যোগাযোগ"
            className="relative flex items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
          >
            <ResilientImage
              src={siteSettings.portraitUrl}
              alt={siteSettings.writerName}
              className="w-9 h-9 rounded-full object-cover ring-2 ring-primary-container/25"
              fallbackIcon="person"
              fallbackClassName="w-9 h-9 rounded-full bg-primary-container/15 text-primary"
            />
          </button>
        </div>
      </div>
    </header>
  );
}
