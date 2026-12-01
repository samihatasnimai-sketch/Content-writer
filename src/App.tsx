import { useEffect, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { BottomNav } from './components/BottomNav';
import { ContactView } from './components/ContactView';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { SamplesView } from './components/SamplesView';
import { ServicesView } from './components/ServicesView';
import { AdminDashboard, type AdminSectionTab } from './components/admin/AdminDashboard';
import { TAB_META } from './data/content';
import { auth } from './lib/firebase';
import {
  DEFAULT_FAQS,
  DEFAULT_FRONTEND_OPTIONS,
  DEFAULT_HOME_SERVICES,
  DEFAULT_PORTFOLIO_SAMPLES,
  DEFAULT_SERVICE_PACKAGES,
  DEFAULT_SITE_SETTINGS,
  DEFAULT_TESTIMONIALS,
  checkIsAdminUser,
  subscribeFaqs,
  subscribeFrontendOptions,
  subscribeHomeServices,
  subscribePortfolioSamples,
  subscribeServicePackages,
  subscribeSiteSettings,
  subscribeTestimonials,
} from './lib/firestoreService';
import type {
  FaqRecord,
  FrontendOptionsData,
  HomeServiceRecord,
  PortfolioSampleRecord,
  SampleCategory,
  ServicePackageRecord,
  ServiceTypeKey,
  SiteSettingsData,
  TabId,
  TestimonialRecord,
} from './types';

function AppContent() {
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [adminSection, setAdminSection] = useState<AdminSectionTab>('frontend');
  const [highlightedService, setHighlightedService] = useState<ServiceTypeKey | null>(null);
  const [preselectedFormService, setPreselectedFormService] = useState<ServiceTypeKey | null>(null);
  const [sampleCategory, setSampleCategory] = useState<SampleCategory>('all');

  // Auth State
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [authLoading, setAuthLoading] = useState(true);

  // Live Firestore Data State
  const [siteSettings, setSiteSettings] = useState<SiteSettingsData>(DEFAULT_SITE_SETTINGS);
  const [frontendOptions, setFrontendOptions] =
    useState<FrontendOptionsData>(DEFAULT_FRONTEND_OPTIONS);
  const [homeServices, setHomeServices] = useState<HomeServiceRecord[]>(DEFAULT_HOME_SERVICES);
  const [packages, setPackages] = useState<ServicePackageRecord[]>(DEFAULT_SERVICE_PACKAGES);
  const [samples, setSamples] = useState<PortfolioSampleRecord[]>(DEFAULT_PORTFOLIO_SAMPLES);
  const [testimonials, setTestimonials] = useState<TestimonialRecord[]>(DEFAULT_TESTIMONIALS);
  const [faqs, setFaqs] = useState<FaqRecord[]>(DEFAULT_FAQS);

  useEffect(() => {
    const unsubAuth = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      if (nextUser) {
        const adminOk = await checkIsAdminUser(nextUser);
        setIsAdmin(adminOk);
      } else {
        setIsAdmin(false);
      }
      setAuthLoading(false);
    });

    const unsubSettings = subscribeSiteSettings(setSiteSettings);
    const unsubFrontend = subscribeFrontendOptions(setFrontendOptions);
    const unsubHomeServices = subscribeHomeServices(setHomeServices);
    const unsubPackages = subscribeServicePackages(setPackages);
    const unsubSamples = subscribePortfolioSamples(setSamples);
    const unsubTestimonials = subscribeTestimonials(setTestimonials);
    const unsubFaqs = subscribeFaqs(setFaqs);

    return () => {
      unsubAuth();
      unsubSettings();
      unsubFrontend();
      unsubHomeServices();
      unsubPackages();
      unsubSamples();
      unsubTestimonials();
      unsubFaqs();
    };
  }, []);

  const navigateTo = (tab: TabId) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenAdminSection = (section: AdminSectionTab) => {
    setAdminSection(section);
    navigateTo('admin');
  };

  const handleSelectServiceFromHome = (service: ServiceTypeKey) => {
    setHighlightedService(service);
    navigateTo('services-and-pricing');
  };

  const handleOpenCaseStudyFromHome = () => {
    setSampleCategory('all');
    navigateTo('portfolio-samples');
  };

  const handleOrderViaForm = (serviceKey: ServiceTypeKey) => {
    setPreselectedFormService(serviceKey);
    navigateTo('contact');
  };

  const navLabelById: Record<string, string> = {
    home: frontendOptions.navHomeLabel,
    'services-and-pricing': frontendOptions.navServicesLabel,
    'portfolio-samples': frontendOptions.navSamplesLabel,
    contact: frontendOptions.navContactLabel,
  };

  const footerDisplay =
    frontendOptions.footerText?.trim() ||
    `© ${new Date().getFullYear()} ${frontendOptions.brandName || 'WordCraft'} · ${siteSettings.writerName} — ${siteSettings.writerTitle}`;

  return (
    <div className="min-h-screen bg-surface text-on-surface flex flex-col">
      <Header
        activeTab={activeTab}
        onSelectTab={navigateTo}
        siteSettings={siteSettings}
        frontendOptions={frontendOptions}
        isAdmin={isAdmin}
      />

      <main className="flex-1 w-full pt-20 pb-36 md:pb-14">
        <div className="max-w-6xl mx-auto px-4 md:px-6 flex flex-col gap-4">
          {frontendOptions.maintenanceNotice?.trim() && activeTab !== 'admin' && (
            <div className="bg-primary-container/15 border border-primary/25 text-on-surface px-4 py-2.5 rounded-xl flex items-center justify-center gap-2 text-[13px] font-semibold text-center">
              <span className="material-symbols-outlined text-[18px] text-primary shrink-0">
                campaign
              </span>
              <span>{frontendOptions.maintenanceNotice}</span>
            </div>
          )}

          {activeTab === 'home' && (
            <HomeView
              siteSettings={siteSettings}
              frontendOptions={frontendOptions}
              homeServices={homeServices}
              testimonials={testimonials}
              isAdmin={isAdmin}
              onNavigate={navigateTo}
              onOpenAdminSection={handleOpenAdminSection}
              onSelectService={handleSelectServiceFromHome}
              onOpenCaseStudy={handleOpenCaseStudyFromHome}
            />
          )}

          {activeTab === 'services-and-pricing' && (
            <ServicesView
              packages={packages}
              siteSettings={siteSettings}
              frontendOptions={frontendOptions}
              highlightedService={highlightedService}
              onOrderViaForm={handleOrderViaForm}
            />
          )}

          {activeTab === 'portfolio-samples' && (
            <SamplesView
              samples={samples}
              testimonials={testimonials}
              siteSettings={siteSettings}
              frontendOptions={frontendOptions}
              initialCategory={sampleCategory}
            />
          )}

          {activeTab === 'contact' && (
            <ContactView
              siteSettings={siteSettings}
              frontendOptions={frontendOptions}
              faqs={faqs}
              preselectedService={preselectedFormService}
            />
          )}

          {activeTab === 'admin' && (
            <AdminDashboard
              user={user}
              isAdmin={isAdmin}
              authLoading={authLoading}
              siteSettings={siteSettings}
              frontendOptions={frontendOptions}
              homeServices={homeServices}
              packages={packages}
              samples={samples}
              testimonials={testimonials}
              faqs={faqs}
              initialSection={adminSection}
              onBackToSite={() => navigateTo('home')}
            />
          )}
        </div>
      </main>

      {/* Clean Desktop Footer */}
      <footer className="hidden md:block border-t border-surface-container bg-surface-container-low/60 py-6 mt-auto">
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between gap-4 text-[13px] text-on-surface-variant">
          <span>{footerDisplay}</span>
          <div className="flex items-center gap-6">
            {TAB_META.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => navigateTo(tab.id)}
                className="hover:text-on-surface transition-colors cursor-pointer whitespace-nowrap"
              >
                {navLabelById[tab.id] || tab.labelBn}
              </button>
            ))}
            <button
              type="button"
              onClick={() => navigateTo('admin')}
              className="hover:text-primary font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              {isAdmin ? 'অ্যাডমিন প্যানেল' : 'অ্যাডমিন লগইন'}
            </button>
          </div>
        </div>
      </footer>

      <BottomNav
        activeTab={activeTab}
        onSelectTab={navigateTo}
        siteSettings={siteSettings}
        frontendOptions={frontendOptions}
      />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppContent />
    </ErrorBoundary>
  );
}
