import { useEffect, useState } from 'react';
import { signInWithPopup, signOut, type User } from 'firebase/auth';
import { auth, googleProvider } from '../../lib/firebase';
import {
  PRIMARY_ADMIN_EMAIL,
  seedInitialDatabaseIfEmpty,
  subscribeAdmins,
  subscribeOrders,
} from '../../lib/firestoreService';
import type {
  AdminUserRecord,
  ClientOrderRecord,
  FaqRecord,
  FrontendOptionsData,
  HomeServiceRecord,
  PortfolioSampleRecord,
  ServicePackageRecord,
  SiteSettingsData,
  TestimonialRecord,
} from '../../types';
import {
  AdminReviewsAndFaqsManager,
  AdminSamplesManager,
  AdminTeamAccessManager,
} from './AdminContentTab';
import { AdminFrontendStudioTab } from './AdminFrontendStudioTab';
import { AdminHomeServicesSection } from './AdminHomeServicesSection';
import { AdminOrdersTab } from './AdminOrdersTab';
import { AdminPackagesTab } from './AdminPackagesTab';

export type AdminSectionTab = 'orders' | 'packages' | 'samples' | 'frontend' | 'team';

interface AdminDashboardProps {
  user: User | null;
  isAdmin: boolean;
  authLoading: boolean;
  siteSettings: SiteSettingsData;
  frontendOptions: FrontendOptionsData;
  homeServices: HomeServiceRecord[];
  packages: ServicePackageRecord[];
  samples: PortfolioSampleRecord[];
  testimonials: TestimonialRecord[];
  faqs: FaqRecord[];
  initialSection?: AdminSectionTab;
  onBackToSite?: () => void;
}

export function AdminDashboard({
  user,
  isAdmin,
  authLoading,
  siteSettings,
  frontendOptions,
  homeServices,
  packages,
  samples,
  testimonials,
  faqs,
  initialSection,
  onBackToSite,
}: AdminDashboardProps) {
  const [section, setSection] = useState<AdminSectionTab>(initialSection ?? 'frontend');
  const [orders, setOrders] = useState<ClientOrderRecord[]>([]);
  const [admins, setAdmins] = useState<AdminUserRecord[]>([]);
  const [loginError, setLoginError] = useState<string | null>(null);
  const [signingIn, setSigningIn] = useState(false);
  const [seeding, setSeeding] = useState(false);

  useEffect(() => {
    if (initialSection) {
      setSection(initialSection);
    }
  }, [initialSection]);

  useEffect(() => {
    if (!isAdmin) {
      setOrders([]);
      setAdmins([]);
      return;
    }

    // Automatically seed or backfill initial Firestore collections on admin login
    setSeeding(true);
    seedInitialDatabaseIfEmpty()
      .catch((err) => {
        console.error('Auto-seed error:', err);
      })
      .finally(() => setSeeding(false));

    const unsubOrders = subscribeOrders(setOrders);
    const unsubAdmins = subscribeAdmins(setAdmins);
    return () => {
      unsubOrders();
      unsubAdmins();
    };
  }, [isAdmin]);

  const handleGoogleLogin = async () => {
    setLoginError(null);
    setSigningIn(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'লগইন সম্পন্ন করা যায়নি।';
      setLoginError(msg);
    } finally {
      setSigningIn(false);
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
  };

  if (authLoading) {
    return (
      <div className="bg-surface-container-lowest rounded-2xl p-8 shadow-sm text-center">
        <span className="material-symbols-outlined text-[28px] text-primary animate-spin">
          refresh
        </span>
        <p className="text-[14px] text-on-surface-variant mt-2">সেশন যাচাই হচ্ছে...</p>
      </div>
    );
  }

  // Not signed in OR signed in with unauthorized email
  if (!user || !isAdmin) {
    return (
      <div className="max-w-lg mx-auto py-4">
        <div className="bg-surface-container-lowest rounded-2xl p-6 shadow-md border border-outline-variant/30 flex flex-col gap-4 text-center">
          <div className="w-14 h-14 rounded-2xl bg-primary-container/15 text-primary flex items-center justify-center mx-auto">
            <span className="material-symbols-outlined text-[30px]">admin_panel_settings</span>
          </div>

          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-primary">
              {frontendOptions.brandName} Admin Backend
            </span>
            <h1 className="text-[22px] font-bold text-on-surface mt-1">অ্যাডমিন প্যানেল লগইন</h1>
            <p className="text-[13px] text-on-surface-variant mt-1.5 leading-relaxed">
              সার্ভিস প্যাকেজ, ফ্রন্টএন্ড অপশন, সব পেজের কনটেন্ট, ক্লায়েন্ট অর্ডার ও পোর্টফোলিও এডিট করতে আপনার অ্যাডমিন Google অ্যাকাউন্ট দিয়ে সাইন-ইন করুন।
            </p>
          </div>

          {user && !isAdmin && (
            <div className="p-3.5 rounded-xl bg-error-container text-on-error-container text-[13px] text-left">
              <p className="font-bold">অনুমোদিত অ্যাডমিন অ্যাকাউন্ট নয়</p>
              <p className="mt-0.5">
                আপনি <span className="font-mono font-semibold">{user.email}</span> দিয়ে লগইন করেছেন। শুধুমাত্র{' '}
                <span className="font-mono font-semibold">{PRIMARY_ADMIN_EMAIL}</span> অথবা আমন্ত্রিত অ্যাডমিন ইমেইল দিয়ে এডিট করা যাবে।
              </p>
            </div>
          )}

          {loginError && (
            <div className="p-3 rounded-xl bg-error-container text-on-error-container text-[12px]">
              {loginError}
            </div>
          )}

          {!user ? (
            <button
              type="button"
              disabled={signingIn}
              onClick={() => void handleGoogleLogin()}
              className="w-full h-12 rounded-xl bg-inverse-surface text-inverse-on-surface font-semibold text-[14px] flex items-center justify-center gap-2.5 shadow-md hover:opacity-95 active:scale-[0.99] transition-all cursor-pointer disabled:opacity-70"
            >
              <span className="material-symbols-outlined text-[20px]">login</span>
              <span>{signingIn ? 'লগইন হচ্ছে...' : 'Google দিয়ে অ্যাডমিন লগইন করুন'}</span>
            </button>
          ) : (
            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={() => void handleGoogleLogin()}
                className="flex-1 h-11 rounded-xl bg-primary-container text-on-primary font-semibold text-[13px] cursor-pointer"
              >
                অন্য অ্যাকাউন্ট ব্যবহার করুন
              </button>
              <button
                type="button"
                onClick={() => void handleSignOut()}
                className="h-11 px-4 rounded-xl bg-surface-container-high text-on-surface font-semibold text-[13px] cursor-pointer"
              >
                লগআউট
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  const newOrdersCount = orders.filter((o) => o.status === 'new').length;
  const activeOrdersCount = orders.filter(
    (o) => o.status === 'contacted' || o.status === 'in_progress'
  ).length;

  return (
    <div className="flex flex-col gap-5">
      {/* Admin Header Strip */}
      <section className="bg-surface-container-lowest rounded-2xl p-4 md:p-5 shadow-sm border border-outline-variant/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-primary-container text-on-primary flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-[24px]">dashboard_customize</span>
          </div>
          <div>
            <h1 className="text-[20px] font-bold text-on-surface leading-tight">
              {frontendOptions.brandName} পূর্ণাঙ্গ অ্যাডমিন CMS
            </h1>
            <p className="text-[12px] text-on-surface-variant">
              লগইন: <span className="font-mono font-semibold text-primary">{user.email}</span>
              {seeding && ' · ডেটাবেজ সিঙ্ক হচ্ছে...'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {onBackToSite && (
            <button
              type="button"
              onClick={onBackToSite}
              className="h-10 px-3.5 rounded-xl bg-primary/10 hover:bg-primary/15 text-primary font-semibold text-[13px] flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">visibility</span>
              <span>লাইভ সাইট দেখুন</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => void handleSignOut()}
            className="h-10 px-4 rounded-xl bg-surface-container-high hover:bg-surface-container-highest text-on-surface font-semibold text-[13px] flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">logout</span>
            <span>লগআউট</span>
          </button>
        </div>
      </section>

      {/* Summary KPI Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="bg-surface-container-lowest p-4 rounded-2xl shadow-sm border border-outline-variant/25">
          <span className="text-[11px] font-bold text-secondary uppercase">নতুন অর্ডার</span>
          <div className="text-[28px] font-extrabold text-on-surface tabular-nums mt-1">
            {newOrdersCount}
          </div>
        </div>
        <div className="bg-surface-container-lowest p-4 rounded-2xl shadow-sm border border-outline-variant/25">
          <span className="text-[11px] font-bold text-primary uppercase">চলমান প্রজেক্ট</span>
          <div className="text-[28px] font-extrabold text-primary tabular-nums mt-1">
            {activeOrdersCount}
          </div>
        </div>
        <div className="bg-surface-container-lowest p-4 rounded-2xl shadow-sm border border-outline-variant/25">
          <span className="text-[11px] font-bold text-on-surface-variant uppercase">
            প্যাকেজ ও সার্ভিস
          </span>
          <div className="text-[28px] font-extrabold text-on-surface tabular-nums mt-1">
            {packages.length + homeServices.length}
          </div>
        </div>
        <div className="bg-surface-container-lowest p-4 rounded-2xl shadow-sm border border-outline-variant/25">
          <span className="text-[11px] font-bold text-on-surface-variant uppercase">
            স্যাম্পল, রিভিউ ও FAQ
          </span>
          <div className="text-[28px] font-extrabold text-on-surface tabular-nums mt-1">
            {samples.length + testimonials.length + faqs.length}
          </div>
        </div>
      </section>

      {/* Admin Sub-Navigation */}
      <nav
        aria-label="Admin Sections"
        className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
      >
        {[
          {
            id: 'frontend' as const,
            label: 'ফ্রন্টএন্ড ও কনটেন্ট',
            icon: 'tune',
          },
          {
            id: 'orders' as const,
            label: `ক্লায়েন্ট অর্ডার (${orders.length})`,
            icon: 'receipt_long',
          },
          {
            id: 'packages' as const,
            label: 'প্যাকেজ ও হোম সার্ভিস',
            icon: 'design_services',
          },
          {
            id: 'samples' as const,
            label: 'স্যাম্পল, রিভিউ ও FAQ',
            icon: 'auto_stories',
          },
          {
            id: 'team' as const,
            label: 'অ্যাডমিন টিম',
            icon: 'admin_panel_settings',
          },
        ].map((tab) => {
          const active = section === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSection(tab.id)}
              className={`h-10 px-4 rounded-xl text-[13px] font-semibold flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors ${
                active
                  ? 'bg-inverse-surface text-inverse-on-surface shadow-sm'
                  : 'bg-surface-container-high text-on-surface-variant hover:bg-surface-container-highest'
              }`}
            >
              <span className="material-symbols-outlined text-[18px]">{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Active Admin Section */}
      {section === 'frontend' && (
        <AdminFrontendStudioTab
          siteSettings={siteSettings}
          frontendOptions={frontendOptions}
        />
      )}

      {section === 'orders' && (
        <AdminOrdersTab
          orders={orders}
          packages={packages}
          whatsappBase={siteSettings.whatsappBase}
        />
      )}

      {section === 'packages' && (
        <div className="flex flex-col gap-8">
          <AdminPackagesTab packages={packages} />
          <div className="pt-4 border-t border-outline-variant/30">
            <AdminHomeServicesSection homeServices={homeServices} />
          </div>
        </div>
      )}

      {section === 'samples' && (
        <div className="flex flex-col gap-8">
          <AdminSamplesManager samples={samples} />
          <div className="pt-4 border-t border-outline-variant/30">
            <AdminReviewsAndFaqsManager testimonials={testimonials} faqs={faqs} />
          </div>
        </div>
      )}

      {section === 'team' && (
        <AdminTeamAccessManager admins={admins} currentUserEmail={user.email || ''} />
      )}
    </div>
  );
}
