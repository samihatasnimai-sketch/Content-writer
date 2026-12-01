import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  writeBatch,
  type Unsubscribe,
} from 'firebase/firestore';
import type { User } from 'firebase/auth';
import {
  BRAND_ASSETS,
  CONTACT_FAQS,
  HOME_SERVICES,
  HOME_TESTIMONIALS,
  PERFORMANCE_METRICS,
  PORTFOLIO_REVIEWS,
  PORTFOLIO_SAMPLES,
  PROCESS_STEPS,
  SERVICE_PACKAGES,
  WHY_CHOOSE_ME,
} from '../data/content';
import type {
  AdminUserRecord,
  ClientOrderRecord,
  CurrencyCode,
  FaqRecord,
  FrontendOptionsData,
  HomeServiceColorTheme,
  HomeServiceRecord,
  OrderSource,
  OrderStatus,
  PortfolioSampleRecord,
  ServicePackageRecord,
  ServiceTypeKey,
  SiteSettingsData,
  TestimonialRecord,
} from '../types';
import { OperationType, db, handleFirestoreError } from './firebase';

export const PRIMARY_ADMIN_EMAIL = 'samihatasnimai@gmail.com';

export function sanitizeEmailKey(email: string): string {
  return email.trim().toLowerCase().replace(/[^a-z0-9]/g, '_');
}

function clip(val: string | undefined, maxLen: number, fallback = ''): string {
  const s = (val ?? fallback).trim();
  return s.length > maxLen ? s.slice(0, maxLen) : s;
}

function compactObject<T extends Record<string, unknown>>(obj: T): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(obj)) {
    if (v !== undefined && v !== '') {
      out[k] = v;
    }
  }
  return out;
}

export function generateDocId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 8);
  return `${prefix}_${Date.now()}_${rand}`.replace(/[^a-zA-Z0-9_-]/g, '_');
}

export const DEFAULT_SITE_SETTINGS: SiteSettingsData = {
  writerName: 'জারিন তাসনিম সামিহা',
  writerTitle: 'কনটেন্ট স্ট্র্যাটেজিস্ট ও SEO এক্সপার্ট',
  kicker: 'Pro Content Specialist',
  availabilityText: 'নতুন প্রজেক্টে এভেইলেবল',
  ratingText: '৫.০ (৯২+ রিভিউ)',
  heroQuote: '“৫+ বছরের অভিজ্ঞতায় আপনার ব্যবসার জন্য সেলস-ড্রাইভেন ও হাই-কনভার্টিং কনটেন্ট।”',
  heroSubtext:
    'শুধু লেখা নয়, গুগল র‍্যাঙ্কিং বৃদ্ধি এবং অডিয়েন্সকে নিয়মিত পেইং কাস্টমারে রূপান্তরের স্ট্র্যাটেজি।',
  portraitUrl: BRAND_ASSETS.writerPortraitUrl,
  phoneRaw: BRAND_ASSETS.phoneRaw,
  phoneDisplay: BRAND_ASSETS.phoneDisplay,
  whatsappBase: BRAND_ASSETS.whatsappBase,
  responseTime: '~১৫ মিনিট রেসপন্স',
  turnaroundTime: '২৪ - ৪৮ ঘণ্টা',
  activeHours: 'সকাল ৯টা - রাত ১১টা',
  yearsExp: '৫+ Years Exp.',
  projectsDelivered: '২০০+ প্রজেক্ট ডেলিভারি',
  repeatClientRate: '৯৮% রিপিট ক্লায়েন্ট',
  topRatedLabel: 'Top-Rated Writer',
  metric1Value: PERFORMANCE_METRICS[0].value,
  metric1Label: PERFORMANCE_METRICS[0].label,
  metric2Value: PERFORMANCE_METRICS[1].value,
  metric2Label: PERFORMANCE_METRICS[1].label,
  metric3Value: PERFORMANCE_METRICS[2].value,
  metric3Label: PERFORMANCE_METRICS[2].label,
  metric4Value: PERFORMANCE_METRICS[3].value,
  metric4Label: PERFORMANCE_METRICS[3].label,
  featuredCaseNiche: 'SaaS নিশ',
  featuredCaseTitle: 'কিভাবে একটি বিটুবি স্টার্টআপের অর্গানিক ট্রাফিক ৩ মাসে ১৮০% বৃদ্ধি পেয়েছে',
  featuredCaseDesc:
    'প্রপার কম্পিটিটর গ্যাপ অ্যানালিসিস এবং ১০টি ফোকাসড পিলারের সাহায্যে হাই-ইনটেন্ট ইউজার অ্যাকুইজিশন নিশ্চিত করা হয়েছিল।',
  featuredCaseStat1Label: 'সার্চ ইমপ্রেশন',
  featuredCaseStat1Value: '+২২০% গ্রোথ',
  featuredCaseStat2Label: 'অর্গানিক কনভার্সন',
  featuredCaseStat2Value: '৪.২% কনভার্সন',
};

export const DEFAULT_FRONTEND_OPTIONS: FrontendOptionsData = {
  // Branding & Navigation
  brandName: 'WordCraft',
  logoUrl: BRAND_ASSETS.logoUrl,
  navHomeLabel: 'হোম',
  navServicesLabel: 'সার্ভিস ও রেট',
  navSamplesLabel: 'স্যাম্পল',
  navContactLabel: 'যোগাযোগ',
  footerText: '',
  maintenanceNotice: '',
  whatsappDefaultGreeting: 'হ্যালো! আমি WordCraft-এর সার্ভিস সম্পর্কে কথা বলতে চাই।',

  // Display Options & Section Toggles
  defaultCurrency: 'BDT',
  showCaseStudy: true,
  showMetrics: true,
  showHomeServices: true,
  showTestimonials: true,
  showHomeCta: true,
  showWhyChooseMe: true,
  showCustomDealBanner: true,
  showSamplesDossier: true,
  showProcessSteps: true,
  showFaq: true,
  showInquiryForm: true,
  showMobileQuickBar: true,

  // Home Page Copy
  metricsHeading: 'পারফরম্যান্স ম্যাট্রিক্স',
  metricsSubheading: 'ভেরিফাইড ট্র্যাক রেকর্ড',
  servicesHeading: 'প্রধান সার্ভিসসমূহ',
  servicesSubheading: 'আপনার ব্র্যান্ডের বৃদ্ধির জন্য স্পেশালাইজড কনটেন্ট',
  servicesCtaLinkText: 'সব রেট দেখুন',
  testimonialsHeading: 'ক্লায়েন্ট মতামত',
  testimonialsSubheading: 'ভেরিফাইড রিভিউ',
  homeCtaTitle: 'নতুন প্রজেক্ট নিয়ে ভাবছেন?',
  homeCtaDesc:
    'মাত্র ২ মিনিটের ফ্রি ডিসকাশনে জেনে নিন আপনার ওয়েবসাইটের জন্য কোন ধরনের কনটেন্ট সবচেয়ে বেশি ফলপ্রসূ হবে।',
  homeCtaPrimaryBtn: 'ফ্রি কনসাল্টেশন',
  homeCtaSecondaryBtn: 'ব্রিফ পাঠান',

  // Services Page Copy & Why Choose Me
  servicesTopBadge: '১০০% স্বচ্ছ মূল্যতালিকা · হিডেন চার্জ নেই',
  servicesTopTag: 'রিভিশন ফ্রি',
  servicesPageTitle: 'কাস্টমাইজড কনটেন্ট প্যাকেজ',
  servicesPageSubtitle:
    'আপনার ব্র্যান্ড ও বিজনেসের বৃদ্ধির জন্য প্রিমিয়াম ডিজিটাল কপি। কোনো লুকানো শর্ত নেই—সরাসরি ফলাফল ও দৃশ্যমান রূপান্তর।',
  whyHeading: 'কেন আমার কনটেন্ট বেছে নেবেন?',
  why1Icon: WHY_CHOOSE_ME[0].icon,
  why1Title: WHY_CHOOSE_ME[0].title,
  why1Desc: WHY_CHOOSE_ME[0].description,
  why2Icon: WHY_CHOOSE_ME[1].icon,
  why2Title: WHY_CHOOSE_ME[1].title,
  why2Desc: WHY_CHOOSE_ME[1].description,
  why3Icon: WHY_CHOOSE_ME[2].icon,
  why3Title: WHY_CHOOSE_ME[2].title,
  why3Desc: WHY_CHOOSE_ME[2].description,
  customDealKicker: 'Custom Deal',
  customDealTitle: 'কাস্টম বা বাল্ক প্যাকেজ দরকার?',
  customDealDesc:
    'আপনার স্পেসিফিক রিকোয়ারমেন্ট, বড় ভলিউম বা লং-টার্ম চুক্তির ক্ষেত্রে সরাসরি ফোনে বা WhatsApp-এ কথা বলে রেট ফিক্স করুন।',
  customDealWaBtn: 'WhatsApp আলোচনা',
  customDealCallBtn: 'সরাসরি কল',

  // Samples Page Copy & Proven Results Dossier
  samplesBadge: 'লাইভ পোর্টফোলিও ও প্রুফ',
  samplesUpdateTag: 'আপডেট: ২০২৬',
  samplesPageTitle: 'বাস্তব ফলাফল ও কনটেন্ট শোকেস',
  samplesPageSubtitle:
    'শুধুমাত্র মিষ্টি শব্দ নয়, ব্যবসায়িক গ্রোথ এবং গুগল টপ র‍্যাঙ্কিং নিশ্চিত করা লেখার প্রমাণসমূহ।',
  dossierKicker: 'র‍্যাঙ্কিং ও ROI মেট্রিক্স',
  dossierTitle: 'প্রমাণিত ব্যবসায়িক সাফল্য',
  dossierTag: 'Q1 Data',
  dossierStat1Label: 'গুগল ১ম পেজ',
  dossierStat1Value: '#৩',
  dossierStat1Desc: 'কিওয়ার্ড: "Best SaaS Marketing Strategies"',
  dossierStat2Label: 'অর্গানিক বৃদ্ধি',
  dossierStat2Value: '+৩৪০%',
  dossierStat2Desc: 'মাত্র ৩ মাসে মোট ভিজিটর ও সার্চ ভিজিবিলিটি',
  dossierFooterLeft: 'অ্যালগরিদম আপডেট সেফ কনটেন্ট আর্কিটেকচার',
  dossierFooterRight: '১০০% অরিজিনাল',
  samplesCtaTitle: 'আপনার নির্দিষ্ট ইন্ডাস্ট্রির স্যাম্পল দরকার?',
  samplesCtaDesc:
    'রিয়েল এস্টেট, এডুটেক কিংবা ফ্যাশন—আপনার নিশের প্রাসঙ্গিক ডেমো ড্রাফট সরাসরি দেখে নিন।',
  samplesCtaBtn: 'অনুরূপ স্যাম্পল দেখতে WhatsApp-এ নক করুন',
  samplesCtaReplyNote: 'সাধারণত ৫-১০ মিনিটের মধ্যে তাৎক্ষণিক রিপ্লাই দেওয়া হয়',

  // Contact Page Copy & Process Steps
  contactAvailBadge: 'Active Availability',
  contactPageTitle: 'চলুন একসাথে আপনার প্রজেক্ট শুরু করি',
  contactPageSubtitle:
    'উচ্চমানের এসইও কন্টেন্ট, কপিরাইটিং কিংবা ব্র্যান্ড স্টোরিটেলিং—যেকোনো প্রয়োজনে সরাসরি কানেক্ট করুন। আমি সাধারণত ১৫ মিনিটের মধ্যে উত্তর দিয়ে থাকি।',
  contactBioLine: '৫+ বছরের অভিজ্ঞতা ও ৫০০+ সফল আন্তর্জাতিক প্রজেক্ট ডেলিভারি',
  contactChannelsHeading: 'ইনস্ট্যান্ট যোগাযোগ',
  contactChannelsBadge: '১-ট্যাপ অ্যাকশন',
  waCardTitle: 'WhatsApp এ চ্যাট করুন',
  waCardSubtitle: 'ইনস্ট্যান্ট রিপ্লাই গ্যারান্টি',
  waCardDesc:
    'সরাসরি প্রজেক্ট রিকোয়ারমেন্ট, রেফারেন্স ফাইল পাঠান অথবা ভয়েস নোট দিয়ে আলোচনা শুরু করুন।',
  waCardBtn: 'চ্যাট শুরু করুন',
  callCardTitle: 'সরাসরি ফোন কল করুন',
  callCardDesc:
    'জরুরি প্রজেক্ট ডেলিভারি কিংবা বিশদ আলোচনার জন্য যেকোনো সময় সরাসরি কল করতে দ্বিধা করবেন না।',
  callCardBtn: 'এখনই কল করুন',
  inquiryTitle: 'কুইক প্রজেক্ট ইনকোয়ারি',
  inquirySubtitle:
    'ফর্মটি পূরণ করুন, আপনার রিকোয়েস্ট সরাসরি আমাদের সিস্টেমে সংরক্ষিত হবে এবং দ্রুত যোগাযোগ করা হবে।',
  inquiryBtnLabel: 'রিকোয়েস্ট পাঠান',
  processHeading: 'আমাদের সাধারণ কাজের প্রসেস',
  step1Num: PROCESS_STEPS[0].step,
  step1Title: PROCESS_STEPS[0].title,
  step1Sub: PROCESS_STEPS[0].subtitle,
  step2Num: PROCESS_STEPS[1].step,
  step2Title: PROCESS_STEPS[1].title,
  step2Sub: PROCESS_STEPS[1].subtitle,
  step3Num: PROCESS_STEPS[2].step,
  step3Title: PROCESS_STEPS[2].title,
  step3Sub: PROCESS_STEPS[2].subtitle,
  faqHeading: 'সচরাচর জিজ্ঞাসিত প্রশ্ন (FAQ)',
};

export const DEFAULT_HOME_SERVICES: HomeServiceRecord[] = HOME_SERVICES.map((item, idx) => ({
  id: `hs_${item.id.replace(/[^a-zA-Z0-9_-]/g, '_')}`,
  targetService: item.targetService,
  orderIndex: idx,
  icon: item.icon,
  colorTheme:
    idx === 1 ? ('secondary' as const) : idx === 2 ? ('dark' as const) : ('primary' as const),
  title: item.title,
  subtitle: item.subtitle,
  badgeText: item.badge?.text,
  description: item.description,
  highlightTexts: item.highlights.map((h) => h.text),
  isActive: true,
}));

export const DEFAULT_SERVICE_PACKAGES: ServicePackageRecord[] = SERVICE_PACKAGES.map((pkg, idx) => {
  const stdTier = pkg.tiers?.[0];
  const bundleTier = pkg.tiers?.[1];
  return {
    id: pkg.id.replace(/[^a-zA-Z0-9_-]/g, '_'),
    serviceKey: pkg.serviceKey,
    orderIndex: idx,
    icon: pkg.icon,
    kicker: pkg.kicker,
    title: pkg.title,
    description: pkg.description,
    deliverablesTitle: pkg.deliverablesTitle,
    deliverables: pkg.deliverables,
    featuredRibbon: pkg.featuredRibbon,
    standardLabel: stdTier?.label,
    standardSublabel: stdTier?.sublabel,
    standardBdt: stdTier?.bdt,
    standardUsd: stdTier?.usd,
    standardUnitLabel: stdTier?.unitLabel,
    bundleLabel: bundleTier?.label,
    bundleSublabel: bundleTier?.sublabel,
    bundleBdt: bundleTier?.bdt,
    bundleUsd: bundleTier?.usd,
    bundleUnitLabel: bundleTier?.unitLabel,
    bundleBadgeText: bundleTier?.badgeText,
    isCustomQuote: !!pkg.customQuote,
    customQuoteTitle: pkg.customQuote?.title,
    customQuoteSubtitle: pkg.customQuote?.subtitle,
    customQuoteBadge: pkg.customQuote?.badgeText,
    ctaLabel: pkg.ctaLabel,
    whatsappText: pkg.whatsappText,
    isActive: true,
  };
});

export const DEFAULT_PORTFOLIO_SAMPLES: PortfolioSampleRecord[] = PORTFOLIO_SAMPLES.map((s, idx) => ({
  id: s.id.replace(/[^a-zA-Z0-9_-]/g, '_'),
  category: s.category,
  orderIndex: idx,
  imageUrl: s.imageUrl,
  nicheIcon: s.nicheIcon,
  nicheLabel: s.nicheLabel,
  cornerBadge: s.cornerBadge,
  typeLabel: s.typeLabel,
  clientOrigin: s.clientOrigin,
  title: s.title,
  description: s.description,
  resultLabel: s.resultLabel,
  resultSummary:
    s.resultDisplay.type === 'conversion'
      ? `${s.resultDisplay.from} → ${s.resultDisplay.to}`
      : s.resultDisplay.type === 'badge'
        ? s.resultDisplay.badgeText || ''
        : `${s.resultDisplay.primaryText} · ${s.resultDisplay.secondaryText}`,
  excerptTitle: s.excerptTitle,
  excerptBody:
    s.excerptType === 'quote'
      ? s.excerptQuote || ''
      : (s.excerptList || []).join('\n'),
  modalTitle: s.modalContent.title,
  modalKicker: s.modalContent.kicker,
  modalBody:
    s.modalContent.bodyParagraphs?.join('\n\n') ||
    s.modalContent.serpRows?.map((r) => `${r.query} (${r.rank})`).join('\n') ||
    '',
  modalFooterNote: s.modalContent.footerNote || s.modalContent.impactBox?.text || '',
}));

export const DEFAULT_TESTIMONIALS: TestimonialRecord[] = [
  ...HOME_TESTIMONIALS.map((t) => ({
    id: `home_${t.id}`,
    name: t.name,
    role: t.role,
    quote: t.quote,
    projectLabel: t.projectLabel,
    avatarUrl: t.avatarUrl,
    placement: 'home' as const,
  })),
  ...PORTFOLIO_REVIEWS.map((t) => ({
    id: `sample_${t.id}`,
    name: t.name,
    role: t.role,
    quote: t.quote,
    badgeText: t.badgeText,
    placement: 'samples' as const,
  })),
];

export const DEFAULT_FAQS: FaqRecord[] = CONTACT_FAQS.map((f, idx) => ({
  id: f.id,
  orderIndex: idx,
  question: f.question,
  answer: f.answer,
}));

// --- Admin Verification ---

export async function checkIsAdminUser(user: User | null): Promise<boolean> {
  if (!user || !user.email || !user.emailVerified) return false;
  const emailLower = user.email.trim().toLowerCase();
  if (emailLower === PRIMARY_ADMIN_EMAIL) return true;

  const key = sanitizeEmailKey(emailLower);
  try {
    const snap = await getDoc(doc(db, 'admins', key));
    return snap.exists();
  } catch {
    return false;
  }
}

// --- Seed Initial Data if Empty (Admin Only) ---

export async function seedInitialDatabaseIfEmpty(): Promise<void> {
  const settingsRef = doc(db, 'siteSettings', 'main');
  const frontendRef = doc(db, 'siteSettings', 'frontend');
  try {
    const [settingsSnap, frontendSnap, homeSvcSnap, pkgSnap] = await Promise.all([
      getDoc(settingsRef),
      getDoc(frontendRef),
      getDocs(collection(db, 'homeServices')),
      getDocs(collection(db, 'servicePackages')),
    ]);

    const batch = writeBatch(db);
    let hasWrites = false;

    if (!settingsSnap.exists()) {
      batch.set(settingsRef, {
        ...DEFAULT_SITE_SETTINGS,
        updatedAt: serverTimestamp(),
      });
      hasWrites = true;
    }

    if (!frontendSnap.exists()) {
      batch.set(frontendRef, {
        ...DEFAULT_FRONTEND_OPTIONS,
        updatedAt: serverTimestamp(),
      });
      hasWrites = true;
    }

    if (homeSvcSnap.empty) {
      for (const svc of DEFAULT_HOME_SERVICES) {
        const ref = doc(db, 'homeServices', svc.id);
        batch.set(
          ref,
          compactObject({
            ...svc,
            highlightTexts: svc.highlightTexts.slice(0, 6),
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          })
        );
      }
      hasWrites = true;
    }

    if (pkgSnap.empty) {
      for (const pkg of DEFAULT_SERVICE_PACKAGES) {
        const ref = doc(db, 'servicePackages', pkg.id);
        batch.set(
          ref,
          compactObject({
            ...pkg,
            deliverables: pkg.deliverables.slice(0, 12),
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          })
        );
      }

      for (const sample of DEFAULT_PORTFOLIO_SAMPLES) {
        const ref = doc(db, 'portfolioSamples', sample.id);
        batch.set(
          ref,
          compactObject({
            ...sample,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          })
        );
      }

      for (const item of DEFAULT_TESTIMONIALS) {
        const ref = doc(db, 'testimonials', item.id);
        batch.set(
          ref,
          compactObject({
            ...item,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          })
        );
      }

      for (const faq of DEFAULT_FAQS) {
        const ref = doc(db, 'faqs', faq.id);
        batch.set(ref, {
          orderIndex: faq.orderIndex,
          question: faq.question,
          answer: faq.answer,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      hasWrites = true;
    }

    if (hasWrites) {
      await batch.commit();
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'siteSettings/main');
  }
}

// --- Public Listeners ---

export function subscribeSiteSettings(cb: (data: SiteSettingsData) => void): Unsubscribe {
  const ref = doc(db, 'siteSettings', 'main');
  return onSnapshot(
    ref,
    (snap) => {
      if (snap.exists()) {
        cb({ ...DEFAULT_SITE_SETTINGS, ...(snap.data() as Partial<SiteSettingsData>) });
      } else {
        cb(DEFAULT_SITE_SETTINGS);
      }
    },
    (error) => {
      handleFirestoreError(error, OperationType.GET, 'siteSettings/main');
    }
  );
}

export function subscribeFrontendOptions(cb: (data: FrontendOptionsData) => void): Unsubscribe {
  const ref = doc(db, 'siteSettings', 'frontend');
  return onSnapshot(
    ref,
    (snap) => {
      if (snap.exists()) {
        cb({ ...DEFAULT_FRONTEND_OPTIONS, ...(snap.data() as Partial<FrontendOptionsData>) });
      } else {
        cb(DEFAULT_FRONTEND_OPTIONS);
      }
    },
    (error) => {
      handleFirestoreError(error, OperationType.GET, 'siteSettings/frontend');
    }
  );
}

export function subscribeHomeServices(cb: (items: HomeServiceRecord[]) => void): Unsubscribe {
  const q = query(collection(db, 'homeServices'), orderBy('orderIndex', 'asc'));
  return onSnapshot(
    q,
    (snap) => {
      if (snap.empty) {
        cb(DEFAULT_HOME_SERVICES);
        return;
      }
      const list: HomeServiceRecord[] = snap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<HomeServiceRecord, 'id'>),
      }));
      cb(list);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, 'homeServices');
    }
  );
}

export function subscribeServicePackages(cb: (items: ServicePackageRecord[]) => void): Unsubscribe {
  const q = query(collection(db, 'servicePackages'), orderBy('orderIndex', 'asc'));
  return onSnapshot(
    q,
    (snap) => {
      if (snap.empty) {
        cb(DEFAULT_SERVICE_PACKAGES);
        return;
      }
      const list: ServicePackageRecord[] = snap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<ServicePackageRecord, 'id'>),
      }));
      cb(list);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, 'servicePackages');
    }
  );
}

export function subscribePortfolioSamples(cb: (items: PortfolioSampleRecord[]) => void): Unsubscribe {
  const q = query(collection(db, 'portfolioSamples'), orderBy('orderIndex', 'asc'));
  return onSnapshot(
    q,
    (snap) => {
      if (snap.empty) {
        cb(DEFAULT_PORTFOLIO_SAMPLES);
        return;
      }
      const list: PortfolioSampleRecord[] = snap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<PortfolioSampleRecord, 'id'>),
      }));
      cb(list);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, 'portfolioSamples');
    }
  );
}

export function subscribeTestimonials(cb: (items: TestimonialRecord[]) => void): Unsubscribe {
  const q = query(collection(db, 'testimonials'));
  return onSnapshot(
    q,
    (snap) => {
      if (snap.empty) {
        cb(DEFAULT_TESTIMONIALS);
        return;
      }
      const list: TestimonialRecord[] = snap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<TestimonialRecord, 'id'>),
      }));
      cb(list);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, 'testimonials');
    }
  );
}

export function subscribeFaqs(cb: (items: FaqRecord[]) => void): Unsubscribe {
  const q = query(collection(db, 'faqs'), orderBy('orderIndex', 'asc'));
  return onSnapshot(
    q,
    (snap) => {
      if (snap.empty) {
        cb(DEFAULT_FAQS);
        return;
      }
      const list: FaqRecord[] = snap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<FaqRecord, 'id'>),
      }));
      cb(list);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, 'faqs');
    }
  );
}

// --- Admin-Only Listeners ---

export function subscribeOrders(cb: (items: ClientOrderRecord[]) => void): Unsubscribe {
  const q = query(collection(db, 'orders'), orderBy('createdAt', 'desc'));
  return onSnapshot(
    q,
    (snap) => {
      const list: ClientOrderRecord[] = snap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<ClientOrderRecord, 'id'>),
      }));
      cb(list);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, 'orders');
    }
  );
}

export function subscribeAdmins(cb: (items: AdminUserRecord[]) => void): Unsubscribe {
  const q = query(collection(db, 'admins'));
  return onSnapshot(
    q,
    (snap) => {
      const list: AdminUserRecord[] = snap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<AdminUserRecord, 'id'>),
      }));
      cb(list);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, 'admins');
    }
  );
}

// --- Mutations ---

export async function saveSiteSettings(data: SiteSettingsData): Promise<void> {
  const payload = {
    writerName: clip(data.writerName, 120, DEFAULT_SITE_SETTINGS.writerName),
    writerTitle: clip(data.writerTitle, 160, DEFAULT_SITE_SETTINGS.writerTitle),
    kicker: clip(data.kicker, 80, DEFAULT_SITE_SETTINGS.kicker),
    availabilityText: clip(data.availabilityText, 100, DEFAULT_SITE_SETTINGS.availabilityText),
    ratingText: clip(data.ratingText, 60, DEFAULT_SITE_SETTINGS.ratingText),
    heroQuote: clip(data.heroQuote, 400, DEFAULT_SITE_SETTINGS.heroQuote),
    heroSubtext: clip(data.heroSubtext, 500, DEFAULT_SITE_SETTINGS.heroSubtext),
    portraitUrl: clip(data.portraitUrl, 600, DEFAULT_SITE_SETTINGS.portraitUrl),
    phoneRaw: clip(data.phoneRaw, 30, DEFAULT_SITE_SETTINGS.phoneRaw),
    phoneDisplay: clip(data.phoneDisplay, 40, DEFAULT_SITE_SETTINGS.phoneDisplay),
    whatsappBase: clip(data.whatsappBase, 120, DEFAULT_SITE_SETTINGS.whatsappBase),
    responseTime: clip(data.responseTime, 80, DEFAULT_SITE_SETTINGS.responseTime),
    turnaroundTime: clip(data.turnaroundTime, 80, DEFAULT_SITE_SETTINGS.turnaroundTime),
    activeHours: clip(data.activeHours, 80, DEFAULT_SITE_SETTINGS.activeHours),
    yearsExp: clip(data.yearsExp, 60, ''),
    projectsDelivered: clip(data.projectsDelivered, 60, ''),
    repeatClientRate: clip(data.repeatClientRate, 60, ''),
    topRatedLabel: clip(data.topRatedLabel, 60, ''),
    metric1Value: clip(data.metric1Value, 40, ''),
    metric1Label: clip(data.metric1Label, 80, ''),
    metric2Value: clip(data.metric2Value, 40, ''),
    metric2Label: clip(data.metric2Label, 80, ''),
    metric3Value: clip(data.metric3Value, 40, ''),
    metric3Label: clip(data.metric3Label, 80, ''),
    metric4Value: clip(data.metric4Value, 40, ''),
    metric4Label: clip(data.metric4Label, 80, ''),
    featuredCaseNiche: clip(data.featuredCaseNiche, 60, DEFAULT_SITE_SETTINGS.featuredCaseNiche),
    featuredCaseTitle: clip(data.featuredCaseTitle, 240, DEFAULT_SITE_SETTINGS.featuredCaseTitle),
    featuredCaseDesc: clip(data.featuredCaseDesc, 500, DEFAULT_SITE_SETTINGS.featuredCaseDesc),
    featuredCaseStat1Label: clip(data.featuredCaseStat1Label, 60, DEFAULT_SITE_SETTINGS.featuredCaseStat1Label),
    featuredCaseStat1Value: clip(data.featuredCaseStat1Value, 60, DEFAULT_SITE_SETTINGS.featuredCaseStat1Value),
    featuredCaseStat2Label: clip(data.featuredCaseStat2Label, 60, DEFAULT_SITE_SETTINGS.featuredCaseStat2Label),
    featuredCaseStat2Value: clip(data.featuredCaseStat2Value, 60, DEFAULT_SITE_SETTINGS.featuredCaseStat2Value),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'siteSettings', 'main'), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'siteSettings/main');
  }
}

export async function saveFrontendOptions(data: FrontendOptionsData): Promise<void> {
  const payload = {
    brandName: clip(data.brandName, 80, 'WordCraft'),
    logoUrl: clip(data.logoUrl, 600, BRAND_ASSETS.logoUrl),
    navHomeLabel: clip(data.navHomeLabel, 40, 'হোম'),
    navServicesLabel: clip(data.navServicesLabel, 40, 'সার্ভিস ও রেট'),
    navSamplesLabel: clip(data.navSamplesLabel, 40, 'স্যাম্পল'),
    navContactLabel: clip(data.navContactLabel, 40, 'যোগাযোগ'),
    footerText: clip(data.footerText, 240, ''),
    maintenanceNotice: clip(data.maintenanceNotice, 240, ''),
    whatsappDefaultGreeting: clip(data.whatsappDefaultGreeting, 300, ''),
    defaultCurrency: data.defaultCurrency === 'USD' ? 'USD' : 'BDT',
    showCaseStudy: data.showCaseStudy !== false,
    showMetrics: data.showMetrics !== false,
    showHomeServices: data.showHomeServices !== false,
    showTestimonials: data.showTestimonials !== false,
    showHomeCta: data.showHomeCta !== false,
    showWhyChooseMe: data.showWhyChooseMe !== false,
    showCustomDealBanner: data.showCustomDealBanner !== false,
    showSamplesDossier: data.showSamplesDossier !== false,
    showProcessSteps: data.showProcessSteps !== false,
    showFaq: data.showFaq !== false,
    showInquiryForm: data.showInquiryForm !== false,
    showMobileQuickBar: data.showMobileQuickBar !== false,
    metricsHeading: clip(data.metricsHeading, 100, ''),
    metricsSubheading: clip(data.metricsSubheading, 100, ''),
    servicesHeading: clip(data.servicesHeading, 100, ''),
    servicesSubheading: clip(data.servicesSubheading, 160, ''),
    servicesCtaLinkText: clip(data.servicesCtaLinkText, 60, ''),
    testimonialsHeading: clip(data.testimonialsHeading, 100, ''),
    testimonialsSubheading: clip(data.testimonialsSubheading, 120, ''),
    homeCtaTitle: clip(data.homeCtaTitle, 160, ''),
    homeCtaDesc: clip(data.homeCtaDesc, 400, ''),
    homeCtaPrimaryBtn: clip(data.homeCtaPrimaryBtn, 60, ''),
    homeCtaSecondaryBtn: clip(data.homeCtaSecondaryBtn, 60, ''),
    servicesTopBadge: clip(data.servicesTopBadge, 120, ''),
    servicesTopTag: clip(data.servicesTopTag, 60, ''),
    servicesPageTitle: clip(data.servicesPageTitle, 140, ''),
    servicesPageSubtitle: clip(data.servicesPageSubtitle, 400, ''),
    whyHeading: clip(data.whyHeading, 120, ''),
    why1Icon: clip(data.why1Icon, 50, ''),
    why1Title: clip(data.why1Title, 120, ''),
    why1Desc: clip(data.why1Desc, 400, ''),
    why2Icon: clip(data.why2Icon, 50, ''),
    why2Title: clip(data.why2Title, 120, ''),
    why2Desc: clip(data.why2Desc, 400, ''),
    why3Icon: clip(data.why3Icon, 50, ''),
    why3Title: clip(data.why3Title, 120, ''),
    why3Desc: clip(data.why3Desc, 400, ''),
    customDealKicker: clip(data.customDealKicker, 60, ''),
    customDealTitle: clip(data.customDealTitle, 140, ''),
    customDealDesc: clip(data.customDealDesc, 400, ''),
    customDealWaBtn: clip(data.customDealWaBtn, 60, ''),
    customDealCallBtn: clip(data.customDealCallBtn, 60, ''),
    samplesBadge: clip(data.samplesBadge, 100, ''),
    samplesUpdateTag: clip(data.samplesUpdateTag, 60, ''),
    samplesPageTitle: clip(data.samplesPageTitle, 140, ''),
    samplesPageSubtitle: clip(data.samplesPageSubtitle, 400, ''),
    dossierKicker: clip(data.dossierKicker, 80, ''),
    dossierTitle: clip(data.dossierTitle, 120, ''),
    dossierTag: clip(data.dossierTag, 40, ''),
    dossierStat1Label: clip(data.dossierStat1Label, 60, ''),
    dossierStat1Value: clip(data.dossierStat1Value, 40, ''),
    dossierStat1Desc: clip(data.dossierStat1Desc, 160, ''),
    dossierStat2Label: clip(data.dossierStat2Label, 60, ''),
    dossierStat2Value: clip(data.dossierStat2Value, 40, ''),
    dossierStat2Desc: clip(data.dossierStat2Desc, 160, ''),
    dossierFooterLeft: clip(data.dossierFooterLeft, 120, ''),
    dossierFooterRight: clip(data.dossierFooterRight, 60, ''),
    samplesCtaTitle: clip(data.samplesCtaTitle, 140, ''),
    samplesCtaDesc: clip(data.samplesCtaDesc, 300, ''),
    samplesCtaBtn: clip(data.samplesCtaBtn, 100, ''),
    samplesCtaReplyNote: clip(data.samplesCtaReplyNote, 140, ''),
    contactAvailBadge: clip(data.contactAvailBadge, 60, ''),
    contactPageTitle: clip(data.contactPageTitle, 140, ''),
    contactPageSubtitle: clip(data.contactPageSubtitle, 400, ''),
    contactBioLine: clip(data.contactBioLine, 200, ''),
    contactChannelsHeading: clip(data.contactChannelsHeading, 100, ''),
    contactChannelsBadge: clip(data.contactChannelsBadge, 60, ''),
    waCardTitle: clip(data.waCardTitle, 100, ''),
    waCardSubtitle: clip(data.waCardSubtitle, 100, ''),
    waCardDesc: clip(data.waCardDesc, 300, ''),
    waCardBtn: clip(data.waCardBtn, 60, ''),
    callCardTitle: clip(data.callCardTitle, 100, ''),
    callCardDesc: clip(data.callCardDesc, 300, ''),
    callCardBtn: clip(data.callCardBtn, 60, ''),
    inquiryTitle: clip(data.inquiryTitle, 100, ''),
    inquirySubtitle: clip(data.inquirySubtitle, 300, ''),
    inquiryBtnLabel: clip(data.inquiryBtnLabel, 60, ''),
    processHeading: clip(data.processHeading, 100, ''),
    step1Num: clip(data.step1Num, 16, ''),
    step1Title: clip(data.step1Title, 60, ''),
    step1Sub: clip(data.step1Sub, 80, ''),
    step2Num: clip(data.step2Num, 16, ''),
    step2Title: clip(data.step2Title, 60, ''),
    step2Sub: clip(data.step2Sub, 80, ''),
    step3Num: clip(data.step3Num, 16, ''),
    step3Title: clip(data.step3Title, 60, ''),
    step3Sub: clip(data.step3Sub, 80, ''),
    faqHeading: clip(data.faqHeading, 100, ''),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'siteSettings', 'frontend'), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'siteSettings/frontend');
  }
}

export async function saveHomeService(
  svc: Omit<HomeServiceRecord, 'id' | 'createdAt' | 'updatedAt'>,
  existingId?: string,
  existingCreatedAt?: unknown
): Promise<void> {
  const id = existingId || generateDocId('hs');
  const highlightTexts = (svc.highlightTexts || [])
    .map((t) => clip(t, 80))
    .filter(Boolean)
    .slice(0, 6);

  const colorTheme: HomeServiceColorTheme =
    svc.colorTheme === 'secondary' || svc.colorTheme === 'dark' ? svc.colorTheme : 'primary';

  const payload: Record<string, unknown> = compactObject({
    targetService: svc.targetService,
    orderIndex: Number.isFinite(svc.orderIndex) ? Math.max(0, Math.min(1000, svc.orderIndex)) : 0,
    icon: clip(svc.icon, 50, 'article'),
    colorTheme,
    title: clip(svc.title, 120),
    subtitle: clip(svc.subtitle, 120),
    badgeText: clip(svc.badgeText, 40),
    description: clip(svc.description, 400),
    isActive: svc.isActive,
  });
  payload.highlightTexts = highlightTexts;

  const path = `homeServices/${id}`;
  try {
    if (existingId && existingCreatedAt) {
      await updateDoc(doc(db, 'homeServices', id), {
        ...payload,
        createdAt: existingCreatedAt,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(doc(db, 'homeServices', id), {
        ...payload,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, existingId ? OperationType.UPDATE : OperationType.CREATE, path);
  }
}

export async function removeHomeService(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'homeServices', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `homeServices/${id}`);
  }
}

export async function saveServicePackage(
  pkg: Omit<ServicePackageRecord, 'id' | 'createdAt' | 'updatedAt'>,
  existingId?: string,
  existingCreatedAt?: unknown
): Promise<void> {
  const id = existingId || generateDocId('pkg');
  const deliverables = (pkg.deliverables || [])
    .map((d) => clip(d, 240))
    .filter(Boolean)
    .slice(0, 12);

  const payload = compactObject({
    serviceKey: pkg.serviceKey,
    orderIndex: Number.isFinite(pkg.orderIndex) ? Math.max(0, Math.min(1000, pkg.orderIndex)) : 0,
    icon: clip(pkg.icon, 50, 'article'),
    kicker: clip(pkg.kicker, 80),
    title: clip(pkg.title, 160),
    description: clip(pkg.description, 600),
    deliverablesTitle: clip(pkg.deliverablesTitle, 120),
    featuredRibbon: clip(pkg.featuredRibbon, 60),
    standardLabel: clip(pkg.standardLabel, 120),
    standardSublabel: clip(pkg.standardSublabel, 120),
    standardBdt: clip(pkg.standardBdt, 40),
    standardUsd: clip(pkg.standardUsd, 40),
    standardUnitLabel: clip(pkg.standardUnitLabel, 60),
    bundleLabel: clip(pkg.bundleLabel, 120),
    bundleSublabel: clip(pkg.bundleSublabel, 120),
    bundleBdt: clip(pkg.bundleBdt, 40),
    bundleUsd: clip(pkg.bundleUsd, 40),
    bundleUnitLabel: clip(pkg.bundleUnitLabel, 60),
    bundleBadgeText: clip(pkg.bundleBadgeText, 40),
    isCustomQuote: !!pkg.isCustomQuote,
    customQuoteTitle: clip(pkg.customQuoteTitle, 100),
    customQuoteSubtitle: clip(pkg.customQuoteSubtitle, 120),
    customQuoteBadge: clip(pkg.customQuoteBadge, 60),
    ctaLabel: clip(pkg.ctaLabel, 80, 'অর্ডার করুন'),
    whatsappText: clip(pkg.whatsappText, 300, 'Hello! I want to inquire about this package.'),
    isActive: pkg.isActive,
  });

  // Always include deliverables array even if empty
  payload.deliverables = deliverables;

  const path = `servicePackages/${id}`;
  try {
    if (existingId && existingCreatedAt) {
      await updateDoc(doc(db, 'servicePackages', id), {
        ...payload,
        createdAt: existingCreatedAt,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(doc(db, 'servicePackages', id), {
        ...payload,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, existingId ? OperationType.UPDATE : OperationType.CREATE, path);
  }
}

export async function removeServicePackage(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'servicePackages', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `servicePackages/${id}`);
  }
}

export async function submitPublicOrder(input: {
  clientName: string;
  clientContact: string;
  serviceKey: ServiceTypeKey;
  packageTitle?: string;
  tierLabel?: string;
  quotedPrice?: string;
  currency?: CurrencyCode;
  projectDetails?: string;
  source: Exclude<OrderSource, 'admin_manual'>;
}): Promise<string> {
  const id = generateDocId('ord');
  const payload = compactObject({
    clientName: clip(input.clientName, 120),
    clientContact: clip(input.clientContact, 160),
    serviceKey: input.serviceKey,
    packageTitle: clip(input.packageTitle, 160),
    tierLabel: clip(input.tierLabel, 120),
    quotedPrice: clip(input.quotedPrice, 60),
    currency: input.currency,
    projectDetails: clip(input.projectDetails, 2000),
    status: 'new' as OrderStatus,
    source: input.source,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  try {
    await setDoc(doc(db, 'orders', id), payload);
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `orders/${id}`);
  }
}

export async function createAdminOrder(input: {
  clientName: string;
  clientContact: string;
  serviceKey: ServiceTypeKey;
  packageTitle?: string;
  tierLabel?: string;
  quotedPrice?: string;
  currency?: CurrencyCode;
  projectDetails?: string;
  status: OrderStatus;
  adminNotes?: string;
}): Promise<void> {
  const id = generateDocId('ord');
  const payload = compactObject({
    clientName: clip(input.clientName, 120),
    clientContact: clip(input.clientContact, 160),
    serviceKey: input.serviceKey,
    packageTitle: clip(input.packageTitle, 160),
    tierLabel: clip(input.tierLabel, 120),
    quotedPrice: clip(input.quotedPrice, 60),
    currency: input.currency,
    projectDetails: clip(input.projectDetails, 2000),
    status: input.status,
    source: 'admin_manual' as OrderSource,
    adminNotes: clip(input.adminNotes, 2000),
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  try {
    await setDoc(doc(db, 'orders', id), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `orders/${id}`);
  }
}

export async function updateAdminOrder(
  order: ClientOrderRecord,
  updates: Partial<ClientOrderRecord>
): Promise<void> {
  const merged = { ...order, ...updates };
  const payload = compactObject({
    clientName: clip(merged.clientName, 120),
    clientContact: clip(merged.clientContact, 160),
    serviceKey: merged.serviceKey,
    packageTitle: clip(merged.packageTitle, 160),
    tierLabel: clip(merged.tierLabel, 120),
    quotedPrice: clip(merged.quotedPrice, 60),
    currency: merged.currency,
    projectDetails: clip(merged.projectDetails, 2000),
    status: merged.status,
    source: merged.source,
    adminNotes: clip(merged.adminNotes, 2000),
    createdAt: order.createdAt || serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  try {
    await setDoc(doc(db, 'orders', order.id), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `orders/${order.id}`);
  }
}

export async function removeAdminOrder(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'orders', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `orders/${id}`);
  }
}

export async function savePortfolioSample(
  sample: Omit<PortfolioSampleRecord, 'id' | 'createdAt' | 'updatedAt'>,
  existingId?: string,
  existingCreatedAt?: unknown
): Promise<void> {
  const id = existingId || generateDocId('smp');
  const payload = compactObject({
    category: sample.category,
    orderIndex: Number.isFinite(sample.orderIndex) ? Math.max(0, Math.min(1000, sample.orderIndex)) : 0,
    imageUrl: clip(sample.imageUrl, 600),
    nicheIcon: clip(sample.nicheIcon, 50, 'article'),
    nicheLabel: clip(sample.nicheLabel, 80),
    cornerBadge: clip(sample.cornerBadge, 60),
    typeLabel: clip(sample.typeLabel, 100),
    clientOrigin: clip(sample.clientOrigin, 100),
    title: clip(sample.title, 160),
    description: clip(sample.description, 600),
    resultLabel: clip(sample.resultLabel, 100),
    resultSummary: clip(sample.resultSummary, 120),
    excerptTitle: clip(sample.excerptTitle, 120),
    excerptBody: clip(sample.excerptBody, 1200),
    modalTitle: clip(sample.modalTitle, 160),
    modalKicker: clip(sample.modalKicker, 100),
    modalBody: clip(sample.modalBody, 2000),
    modalFooterNote: clip(sample.modalFooterNote, 400),
    createdAt: existingCreatedAt || serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  try {
    await setDoc(doc(db, 'portfolioSamples', id), payload);
  } catch (error) {
    handleFirestoreError(error, existingId ? OperationType.UPDATE : OperationType.CREATE, `portfolioSamples/${id}`);
  }
}

export async function removePortfolioSample(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'portfolioSamples', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `portfolioSamples/${id}`);
  }
}

export async function saveTestimonial(
  item: Omit<TestimonialRecord, 'id' | 'createdAt' | 'updatedAt'>,
  existingId?: string,
  existingCreatedAt?: unknown
): Promise<void> {
  const id = existingId || generateDocId('rev');
  const payload = compactObject({
    name: clip(item.name, 100),
    role: clip(item.role, 120),
    quote: clip(item.quote, 800),
    projectLabel: clip(item.projectLabel, 120),
    badgeText: clip(item.badgeText, 60),
    avatarUrl: clip(item.avatarUrl, 600),
    placement: item.placement,
    createdAt: existingCreatedAt || serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  try {
    await setDoc(doc(db, 'testimonials', id), payload);
  } catch (error) {
    handleFirestoreError(error, existingId ? OperationType.UPDATE : OperationType.CREATE, `testimonials/${id}`);
  }
}

export async function removeTestimonial(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'testimonials', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `testimonials/${id}`);
  }
}

export async function saveFaq(
  item: Omit<FaqRecord, 'id' | 'createdAt' | 'updatedAt'>,
  existingId?: string,
  existingCreatedAt?: unknown
): Promise<void> {
  const id = existingId || generateDocId('faq');
  const payload = {
    orderIndex: Number.isFinite(item.orderIndex) ? Math.max(0, Math.min(1000, item.orderIndex)) : 0,
    question: clip(item.question, 240),
    answer: clip(item.answer, 1000),
    createdAt: existingCreatedAt || serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'faqs', id), payload);
  } catch (error) {
    handleFirestoreError(error, existingId ? OperationType.UPDATE : OperationType.CREATE, `faqs/${id}`);
  }
}

export async function removeFaq(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'faqs', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `faqs/${id}`);
  }
}

export async function addAdminUser(email: string, addedBy: string): Promise<void> {
  const cleanEmail = email.trim().toLowerCase();
  const id = sanitizeEmailKey(cleanEmail);
  try {
    await setDoc(doc(db, 'admins', id), {
      email: clip(cleanEmail, 160),
      role: 'admin',
      addedBy: clip(addedBy, 160),
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `admins/${id}`);
  }
}

export async function removeAdminUser(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'admins', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `admins/${id}`);
  }
}

export async function checkDatabaseSeeded(): Promise<boolean> {
  const snap = await getDocs(collection(db, 'servicePackages'));
  return !snap.empty;
}
