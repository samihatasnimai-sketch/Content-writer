export type TabId = 'home' | 'services-and-pricing' | 'portfolio-samples' | 'contact' | 'admin';

export type CurrencyCode = 'BDT' | 'USD';

export type SampleCategory = 'all' | 'seo' | 'webcopy' | 'social' | 'casestudy';

export type ServiceTypeKey = 'seo' | 'web-copy' | 'social' | 'technical' | 'other';

export type OrderStatus = 'new' | 'contacted' | 'in_progress' | 'completed' | 'cancelled';

export type OrderSource = 'contact_form' | 'package_order' | 'admin_manual';

export interface PerformanceMetric {
  id: string;
  icon: string;
  iconBgClass: string;
  iconTextClass: string;
  value: string;
  valueClass?: string;
  label: string;
}

export interface SiteSettingsData {
  writerName: string;
  writerTitle: string;
  kicker: string;
  availabilityText: string;
  ratingText: string;
  heroQuote: string;
  heroSubtext: string;
  portraitUrl: string;
  phoneRaw: string;
  phoneDisplay: string;
  whatsappBase: string;
  responseTime: string;
  turnaroundTime: string;
  activeHours: string;
  yearsExp: string;
  projectsDelivered: string;
  repeatClientRate: string;
  topRatedLabel: string;
  metric1Value: string;
  metric1Label: string;
  metric2Value: string;
  metric2Label: string;
  metric3Value: string;
  metric3Label: string;
  metric4Value: string;
  metric4Label: string;
  featuredCaseNiche: string;
  featuredCaseTitle: string;
  featuredCaseDesc: string;
  featuredCaseStat1Label: string;
  featuredCaseStat1Value: string;
  featuredCaseStat2Label: string;
  featuredCaseStat2Value: string;
}

export interface FrontendOptionsData {
  // Branding & Navigation
  brandName: string;
  logoUrl: string;
  navHomeLabel: string;
  navServicesLabel: string;
  navSamplesLabel: string;
  navContactLabel: string;
  footerText: string;
  maintenanceNotice: string;
  whatsappDefaultGreeting: string;

  // Storefront Display Options & Section Toggles
  defaultCurrency: CurrencyCode;
  showCaseStudy: boolean;
  showMetrics: boolean;
  showHomeServices: boolean;
  showTestimonials: boolean;
  showHomeCta: boolean;
  showWhyChooseMe: boolean;
  showCustomDealBanner: boolean;
  showSamplesDossier: boolean;
  showProcessSteps: boolean;
  showFaq: boolean;
  showInquiryForm: boolean;
  showMobileQuickBar: boolean;

  // Home Page Content
  metricsHeading: string;
  metricsSubheading: string;
  servicesHeading: string;
  servicesSubheading: string;
  servicesCtaLinkText: string;
  testimonialsHeading: string;
  testimonialsSubheading: string;
  homeCtaTitle: string;
  homeCtaDesc: string;
  homeCtaPrimaryBtn: string;
  homeCtaSecondaryBtn: string;

  // Services Page Content & Why Choose Me
  servicesTopBadge: string;
  servicesTopTag: string;
  servicesPageTitle: string;
  servicesPageSubtitle: string;
  whyHeading: string;
  why1Icon: string;
  why1Title: string;
  why1Desc: string;
  why2Icon: string;
  why2Title: string;
  why2Desc: string;
  why3Icon: string;
  why3Title: string;
  why3Desc: string;
  customDealKicker: string;
  customDealTitle: string;
  customDealDesc: string;
  customDealWaBtn: string;
  customDealCallBtn: string;

  // Samples Page Content & Proven Results Dossier
  samplesBadge: string;
  samplesUpdateTag: string;
  samplesPageTitle: string;
  samplesPageSubtitle: string;
  dossierKicker: string;
  dossierTitle: string;
  dossierTag: string;
  dossierStat1Label: string;
  dossierStat1Value: string;
  dossierStat1Desc: string;
  dossierStat2Label: string;
  dossierStat2Value: string;
  dossierStat2Desc: string;
  dossierFooterLeft: string;
  dossierFooterRight: string;
  samplesCtaTitle: string;
  samplesCtaDesc: string;
  samplesCtaBtn: string;
  samplesCtaReplyNote: string;

  // Contact Page Content & Process Steps
  contactAvailBadge: string;
  contactPageTitle: string;
  contactPageSubtitle: string;
  contactBioLine: string;
  contactChannelsHeading: string;
  contactChannelsBadge: string;
  waCardTitle: string;
  waCardSubtitle: string;
  waCardDesc: string;
  waCardBtn: string;
  callCardTitle: string;
  callCardDesc: string;
  callCardBtn: string;
  inquiryTitle: string;
  inquirySubtitle: string;
  inquiryBtnLabel: string;
  processHeading: string;
  step1Num: string;
  step1Title: string;
  step1Sub: string;
  step2Num: string;
  step2Title: string;
  step2Sub: string;
  step3Num: string;
  step3Title: string;
  step3Sub: string;
  faqHeading: string;
}

export type HomeServiceColorTheme = 'primary' | 'secondary' | 'dark';

export interface HomeServiceRecord {
  id: string;
  targetService: ServiceTypeKey;
  orderIndex: number;
  icon: string;
  colorTheme: HomeServiceColorTheme;
  title: string;
  subtitle: string;
  badgeText?: string;
  description: string;
  highlightTexts: string[];
  isActive: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ServicePackageRecord {
  id: string;
  serviceKey: ServiceTypeKey;
  orderIndex: number;
  icon: string;
  kicker: string;
  title: string;
  description: string;
  deliverablesTitle?: string;
  deliverables: string[];
  featuredRibbon?: string;
  standardLabel?: string;
  standardSublabel?: string;
  standardBdt?: string;
  standardUsd?: string;
  standardUnitLabel?: string;
  bundleLabel?: string;
  bundleSublabel?: string;
  bundleBdt?: string;
  bundleUsd?: string;
  bundleUnitLabel?: string;
  bundleBadgeText?: string;
  isCustomQuote?: boolean;
  customQuoteTitle?: string;
  customQuoteSubtitle?: string;
  customQuoteBadge?: string;
  ctaLabel: string;
  whatsappText: string;
  isActive: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ClientOrderRecord {
  id: string;
  clientName: string;
  clientContact: string;
  serviceKey: ServiceTypeKey;
  packageTitle?: string;
  tierLabel?: string;
  quotedPrice?: string;
  currency?: CurrencyCode;
  projectDetails?: string;
  status: OrderStatus;
  source: OrderSource;
  adminNotes?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface PortfolioSampleRecord {
  id: string;
  category: Exclude<SampleCategory, 'all'>;
  orderIndex: number;
  imageUrl: string;
  nicheIcon?: string;
  nicheLabel: string;
  cornerBadge?: string;
  typeLabel?: string;
  clientOrigin?: string;
  title: string;
  description: string;
  resultLabel: string;
  resultSummary: string;
  excerptTitle?: string;
  excerptBody?: string;
  modalTitle?: string;
  modalKicker?: string;
  modalBody?: string;
  modalFooterNote?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface TestimonialRecord {
  id: string;
  name: string;
  role: string;
  quote: string;
  projectLabel?: string;
  badgeText?: string;
  avatarUrl?: string;
  placement: 'home' | 'samples';
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface FaqRecord {
  id: string;
  orderIndex: number;
  question: string;
  answer: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface AdminUserRecord {
  id: string;
  email: string;
  role: 'admin' | 'editor';
  addedBy: string;
  createdAt?: unknown;
}

export interface HomeServiceItem {
  id: string;
  targetService: ServiceTypeKey;
  icon: string;
  iconBgClass: string;
  iconTextClass: string;
  title: string;
  subtitle: string;
  badge?: {
    text: string;
    className: string;
  };
  description: string;
  highlights: {
    text: string;
    className: string;
  }[];
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  quote: string;
  projectLabel: string;
  projectAccentClass: string;
  avatarUrl?: string;
  avatarInitials?: string;
  avatarBgClass?: string;
  badgeText?: string;
}

export interface ServicePackageTier {
  label: string;
  sublabel: string;
  bdt: string;
  usd: string;
  unitLabel: string;
  badgeText?: string;
  isHighlighted?: boolean;
  priceColorClass?: string;
}

export interface ServicePackage {
  id: string;
  serviceKey: ServiceTypeKey;
  icon: string;
  iconWrapperClass: string;
  kicker: string;
  kickerColorClass: string;
  title: string;
  description: string;
  deliverablesTitle?: string;
  deliverablesIcon: string;
  deliverablesIconColorClass: string;
  deliverables: string[];
  featuredRibbon?: string;
  tiers?: ServicePackageTier[];
  customQuote?: {
    title: string;
    subtitle: string;
    badgeText: string;
  };
  ctaLabel: string;
  ctaIcon: string;
  ctaClassName: string;
  whatsappText: string;
}

export interface PortfolioSampleItem {
  id: string;
  category: Exclude<SampleCategory, 'all'>;
  imageUrl: string;
  imageAlt: string;
  nicheIcon: string;
  nicheLabel: string;
  cornerBadge?: string;
  cornerBadgeClass?: string;
  typeLabel: string;
  typeColorClass: string;
  clientOrigin: string;
  title: string;
  description: string;
  resultLabel: string;
  resultIcon: string;
  resultIconColorClass: string;
  resultDisplay: {
    type: 'conversion' | 'badge' | 'stacked';
    from?: string;
    to?: string;
    badgeText?: string;
    primaryText?: string;
    secondaryText?: string;
  };
  modalBtnLabel: string;
  modalBtnIcon: string;
  toggleBtnLabel: string;
  toggleBtnIcon: string;
  excerptTitle: string;
  excerptIcon: string;
  excerptIconClass: string;
  excerptType: 'quote' | 'list';
  excerptQuote?: string;
  excerptList?: string[];
  excerptFooter?: string;
  modalContent: {
    title: string;
    icon: string;
    kicker: string;
    kickerColorClass: string;
    heading?: string;
    bodyParagraphs?: string[];
    ctaBadge?: string;
    footerNote?: string;
    serpRows?: { query: string; rank: string }[];
    socialHeader?: {
      initials: string;
      author: string;
      series: string;
    };
    socialStats?: string[];
    impactBox?: {
      label: string;
      text: string;
    };
  };
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

