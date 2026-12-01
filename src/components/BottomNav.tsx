import { TAB_META } from '../data/content';
import type { FrontendOptionsData, SiteSettingsData, TabId } from '../types';

interface BottomNavProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  siteSettings: SiteSettingsData;
  frontendOptions: FrontendOptionsData;
}

export function BottomNav({
  activeTab,
  onSelectTab,
  siteSettings,
  frontendOptions,
}: BottomNavProps) {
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

  return (
    <>
      {/* Floating Dual Quick-Connect Bar (Mobile) */}
      {frontendOptions.showMobileQuickBar !== false && (
        <aside className="md:hidden fixed bottom-[72px] inset-x-0 z-40 px-4 pointer-events-none">
          <div className="max-w-md mx-auto flex items-center gap-2 pointer-events-auto">
            <a
              href={`${siteSettings.whatsappBase}?text=${encodeURIComponent(
                frontendOptions.whatsappDefaultGreeting ||
                  'হ্যালো! আমি WordCraft-এর সার্ভিস সম্পর্কে কথা বলতে চাই।'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 h-11 px-4 rounded-xl bg-primary-container text-on-primary font-semibold text-[13px] flex items-center justify-center gap-2 shadow-[0_8px_24px_-4px_rgba(16,185,129,0.35)] hover:opacity-95 active:scale-[0.98] transition-all whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[18px]">chat</span>
              <span>WhatsApp চ্যাট</span>
            </a>
            <a
              href={`tel:${siteSettings.phoneRaw}`}
              className="h-11 px-4 rounded-xl bg-secondary text-on-secondary font-semibold text-[13px] flex items-center justify-center gap-1.5 shadow-[0_8px_24px_-4px_rgba(0,81,213,0.3)] hover:opacity-95 active:scale-[0.98] transition-all whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[18px]">phone_in_talk</span>
              <span>কল করুন</span>
            </a>
          </div>
        </aside>
      )}

      {/* Bottom Tab Bar (Mobile) */}
      <nav
        aria-label="Mobile Bottom Navigation"
        className="md:hidden fixed bottom-0 w-full z-50 pb-safe bg-surface/95 backdrop-blur-xl shadow-[0_-2px_12px_rgba(0,0,0,0.05)]"
      >
        <div className="grid grid-cols-4 items-center h-16 px-2">
          {dynamicTabs.map((tab) => {
            const isActive = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectTab(tab.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex flex-col items-center justify-center gap-0.5 min-w-[56px] min-h-[44px] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg ${
                  isActive
                    ? 'text-primary font-bold'
                    : 'text-on-surface-variant hover:text-on-surface font-medium'
                }`}
              >
                <span
                  className="material-symbols-outlined text-[22px]"
                  style={isActive ? { fontVariationSettings: "'FILL' 1" } : undefined}
                >
                  {tab.icon}
                </span>
                <span className="text-[11px] leading-tight whitespace-nowrap">
                  {tab.labelBn}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
