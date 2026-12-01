import type {
  FaqItem,
  HomeServiceItem,
  PerformanceMetric,
  PortfolioSampleItem,
  ServicePackage,
  TabId,
  TestimonialItem,
} from '../types';

export const BRAND_ASSETS = {
  logoUrl:
    'https://lh3.googleusercontent.com/aida/ALJJyrBI2xPSd__8LdBZRtTkyjbQlmCzqmWGRBeavmoainIXd7M9HJ8CU4kHt8DuLGidxc8gN12vZuv6qqcbJQxtd-HNzH9iltL6YjgwLjrvgCDATOFY8Z3OcTx7p9hgE9xDJFZQLjiXshIQLVIMkCYza23Ma8dNdpYURDeHjJwe_od_dwQWsQulOiJMpZVZPvZBWW0Q3VUnp2Q90gpfDnvTbxQ2mZquw34WhxSIPR8P7kU',
  writerPortraitUrl: '/assets/aistudio/Samiha_db8bc18d.jpg',
  phoneRaw: '+8801789554433',
  phoneDisplay: '+880 1789-554433',
  whatsappBase: 'https://wa.me/8801789554433',
};

export const TAB_META: {
  id: TabId;
  labelBn: string;
  headerSubtitle: string;
  icon: string;
}[] = [
  { id: 'home', labelBn: 'হোম', headerSubtitle: 'Home', icon: 'home' },
  {
    id: 'services-and-pricing',
    labelBn: 'সার্ভিস ও রেট',
    headerSubtitle: 'Services And Pricing',
    icon: 'design_services',
  },
  {
    id: 'portfolio-samples',
    labelBn: 'স্যাম্পল',
    headerSubtitle: 'Portfolio Samples',
    icon: 'auto_stories',
  },
  { id: 'contact', labelBn: 'যোগাযোগ', headerSubtitle: 'Contact', icon: 'mark_email_unread' },
];

export const TRUST_BADGES = [
  { icon: 'verified_user', iconColor: 'text-primary', label: '৫+ Years Exp.' },
  { icon: 'task_alt', iconColor: 'text-secondary', label: '২০০+ প্রজেক্ট ডেলিভারি' },
  { icon: 'thumb_up', iconColor: 'text-primary', label: '৯৮% রিপিট ক্লায়েন্ট' },
  { icon: 'military_tech', iconColor: 'text-amber-500', label: 'Top-Rated Writer' },
];

export const PERFORMANCE_METRICS: PerformanceMetric[] = [
  {
    id: 'words',
    icon: 'history_edu',
    iconBgClass: 'bg-primary-container/15',
    iconTextClass: 'text-primary',
    value: '৫০০k+',
    label: 'শব্দ লিখিত ও পাবলিশড',
  },
  {
    id: 'seo-rank',
    icon: 'trending_up',
    iconBgClass: 'bg-secondary/15',
    iconTextClass: 'text-secondary',
    value: '#১ পেইজ',
    valueClass: 'text-primary',
    label: 'গুগল SEO র‍্যাঙ্কিং রেজাল্ট',
  },
  {
    id: 'brands',
    icon: 'public',
    iconBgClass: 'bg-surface-container-highest',
    iconTextClass: 'text-on-surface',
    value: '৫০+',
    label: 'গ্লোবাল ও লোকাল ব্র্যান্ড',
  },
  {
    id: 'rating',
    icon: 'stars',
    iconBgClass: 'bg-amber-50',
    iconTextClass: 'text-amber-600',
    value: '৫/৫',
    label: 'স্টার ক্লায়েন্ট রিভিউ স্কোর',
  },
];

export const HOME_SERVICES: HomeServiceItem[] = [
  {
    id: 'seo-articles',
    targetService: 'seo',
    icon: 'feed',
    iconBgClass: 'bg-primary-container/15',
    iconTextClass: 'text-primary',
    title: 'SEO আর্টিকেল ও ব্লগ পোস্ট',
    subtitle: 'অর্গানিক সার্চ ট্রাফিক বৃদ্ধি',
    badge: {
      text: 'জনপ্রিয়',
      className: 'bg-surface-container text-on-surface',
    },
    description:
      'ইনটেনসিভ কি-ওয়ার্ড রিসার্চ, কম্পিটিটর অ্যানালিসিস এবং গুগল হেল্পফুল কনটেন্ট গাইডলাইন মেনে লিখিত গভীর লং-ফর্ম আর্টিক্যাল।',
    highlights: [
      {
        text: 'সার্চ ইন্টেন্ট ফোকাসড',
        className: 'bg-surface-container text-on-surface-variant',
      },
      {
        text: '+৪৫% ট্রাফিক লিফট',
        className: 'bg-primary-container/10 text-primary font-semibold',
      },
    ],
  },
  {
    id: 'website-copy',
    targetService: 'web-copy',
    icon: 'laptop_mac',
    iconBgClass: 'bg-secondary-container/15',
    iconTextClass: 'text-secondary',
    title: 'ওয়েবসাইট কপিরাইটিং',
    subtitle: 'হাই-কনভার্টিং ল্যান্ডিং পেজ',
    badge: {
      text: 'হাই-ROI',
      className: 'bg-secondary-fixed text-on-secondary-fixed',
    },
    description:
      'হোমপেজ, সার্ভিস ও ল্যান্ডিং পেইজের জন্য আকর্ষণীয় ও অ্যাকশন-ড্রাইভেন কপি—যা ভিজিটরকে সরাসরি ক্রেতায় পরিণত করে।',
    highlights: [
      {
        text: 'ক্লিয়ার CTA',
        className: 'bg-surface-container text-on-surface-variant',
      },
      {
        text: '২.৮x লিড কনভার্সন',
        className: 'bg-secondary-container/10 text-secondary font-semibold',
      },
    ],
  },
  {
    id: 'social-copy',
    targetService: 'social',
    icon: 'share',
    iconBgClass: 'bg-surface-container-highest',
    iconTextClass: 'text-on-surface',
    title: 'সোশ্যাল মিডিয়া কনটেন্ট',
    subtitle: 'এনগেজিং LinkedIn & FB কপি',
    description:
      'ফাউন্ডার ও ব্র্যান্ডের সোশ্যাল প্রেজেন্স তৈরি করতে স্টোরিটেলিং এবং ভাইরাল হুক সম্বলিত পোস্ট ও ক্যারোজাল স্ক্রিপ্ট।',
    highlights: [
      {
        text: 'ব্র্যান্ড অথরিটি',
        className: 'bg-surface-container text-on-surface-variant',
      },
      {
        text: 'হাই এনগেজমেন্ট',
        className: 'bg-surface-container text-on-surface-variant',
      },
    ],
  },
  {
    id: 'email-funnel',
    targetService: 'other',
    icon: 'mark_email_read',
    iconBgClass: 'bg-primary-container/15',
    iconTextClass: 'text-primary',
    title: 'ইমেইল নিউজলেটার ও ফানেল',
    subtitle: 'সেলস ড্রাইভেন সিকোয়েন্স',
    description:
      'হাই ওপেন-রেট সাবজেক্ট লাইন এবং ক্লিয়ার ভ্যালু-অফারসহ ওয়েলকাম ও প্রমোশনাল ইমেইল সিকোয়েন্স।',
    highlights: [
      {
        text: '৪০%+ ওপেন রেট',
        className: 'bg-surface-container text-on-surface-variant',
      },
    ],
  },
];

export const HOME_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'tanvir',
    name: 'তানভীর আহমেদ',
    role: 'ফাউন্ডার, CloudDev Tech',
    quote:
      '“জারিন আপুর লেখা আমাদের সফটওয়্যার প্ল্যাটফর্মের সাইনআপ ৪০% বাড়িয়েছে। লেখার গভীরতা এবং গুগলের অ্যালগরিদম বোঝার দক্ষতা সত্যিই অসাধারণ!”',
    projectLabel: 'ল্যান্ডিং পেজ ও সেলস কপি প্রজেক্ট',
    projectAccentClass: 'text-primary',
    avatarUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuChKsaWPWFcbr0XfAeMYPmv1MhfERsVwe7rW1hcLPp6JWbfeubClxKiz5aqGwZzqDiVzbFzENjJKFWUBtVl4qOYw1kr4mruOOcitECwm5bTo9eS2OTS2Keu9eHn1J2EQeU15KRcbVpbvmBqnL1NI49QyoKrRkkv8MHM5-_abzQ6EDe2xLbG2xhMW2q4GhwETFb8lAHspzVuHEo6WYzHzG4I8o_VpuIGcwsbdIOVRQ',
  },
  {
    id: 'nusrat',
    name: 'নুসরাত জাহান',
    role: 'হেড অব গ্রোথ, Fabriq Lifestyle',
    quote:
      '“ই-কমার্স ব্লগ সিরিজ ও প্রোডাক্ট স্টোরিটেলিংয়ের মাধ্যমে আমাদের অর্গানিক সার্চ ভিজিবিলিটি ৩ মাসে দ্বিগুণ হয়েছে। প্রতিটি আর্টিকেল ছিল পাঠকবান্ধব ও রিসার্চ-সমৃদ্ধ।”',
    projectLabel: 'SEO আর্টিকেল ও ব্লগ সিরিজ প্রজেক্ট',
    projectAccentClass: 'text-secondary',
    avatarUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBoEw2nVVKcq4E3JtynCf5bzDHZ4LjNjkbxg0l1bMprCH0QIWbhxQpY_G6HlAi3K0RQoSPbZV6HJvrxuU8i05DHpb5KThqR2_hF_N82_YEDPtAVIa2EKmKgfhMOLAhlIu5dusXiP6LOrfak2B_gYYLI1x1tcgUvrgRTPAylotXRfysdOFfsmjUWE-4CBKD4JflorY7c2E_5LR603RR5EM4eMHaFHZUA5g7gs7zjCg',
  },
];

export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: 'seo-package',
    serviceKey: 'seo',
    icon: 'article',
    iconWrapperClass: 'bg-primary/10 text-primary',
    kicker: 'Organic Traffic Driver',
    kickerColorClass: 'text-primary',
    title: 'SEO আর্টিকেল ও ব্লগ পোস্ট',
    description:
      'সার্চ ইঞ্জিনের প্রথম পাতায় র‍্যাঙ্ক নিশ্চিত করতে ইন-ডেপথ রিসার্চড, গুগল হেল্পফুল কনটেন্ট গাইডলাইন মেনে লেখা আর্টিকেলের সমাহার।',
    deliverablesTitle: 'প্রতিটি আর্টিকেলে অন্তর্ভুক্ত:',
    deliverablesIcon: 'check_circle',
    deliverablesIconColorClass: 'text-primary',
    deliverables: [
      'ইন-ডেপথ কিওয়ার্ড রিসার্চ ও সার্চ ইনটেন্ট ম্যাপিং',
      'সার্ফার এসইও / নিউরনরাইটার অপ্টিমাইজড (৮০+ স্কোর)',
      'কপিস্কেপ পাস প্লাজিয়ারিজম ও AI-ফ্রি ভেরিফাইড রিপোর্ট',
      'ক্লিকযোগ্য মেটা টাইটেল, ডেসক্রিপশন ও H2-H3 ফরম্যাটিং',
    ],
    featuredRibbon: 'সবচেয়ে জনপ্রিয়',
    tiers: [
      {
        label: 'স্ট্যান্ডার্ড (১,০০০ শব্দ)',
        sublabel: 'ডেলিভারি: ৪৮ ঘণ্টার মধ্যে',
        bdt: '৳১,৫০০',
        usd: '$২০',
        unitLabel: 'প্রতি আর্টিকেল',
        priceColorClass: 'text-primary',
      },
      {
        label: 'মাসিক বান্ডেল (১০টি ব্লগ)',
        sublabel: 'কনটেন্ট ক্যালেন্ডার সহ',
        bdt: '৳১২,০০০',
        usd: '$১৫০',
        unitLabel: 'প্রতি মাস',
        badgeText: '২০% ছাড়',
        isHighlighted: true,
        priceColorClass: 'text-on-surface',
      },
    ],
    ctaLabel: 'এই প্যাকেজ অর্ডার করুন',
    ctaIcon: 'send',
    ctaClassName: 'bg-primary-container text-on-primary-container',
    whatsappText: 'Hello! I want to order the SEO Blog Writing Package.',
  },
  {
    id: 'website-package',
    serviceKey: 'web-copy',
    icon: 'web',
    iconWrapperClass: 'bg-secondary/10 text-secondary',
    kicker: 'High-Converting Copy',
    kickerColorClass: 'text-secondary',
    title: 'ওয়েবসাইট কনটেন্ট ও ল্যান্ডিং পেইজ',
    description:
      'ভিজিটরকে কাস্টমারে রূপান্তর করার মনস্তাত্ত্বিক ফ্রেমওয়ার্ক (AIDA/PAS) মেনে ওয়েবসাইট কপিরাইটিং।',
    deliverablesTitle: 'প্যাকেজে যা যা পাচ্ছেন:',
    deliverablesIcon: 'verified',
    deliverablesIconColorClass: 'text-secondary',
    deliverables: [
      'হাই-কনভার্টিং হোমপেইজ ও ভ্যালু প্রপোজিশন ফ্রেমওয়ার্ক',
      'অ্যাবাউট আস, সার্ভিস ও প্রোডাক্ট পেইজ কপি (SEO সহ)',
      'শক্তিশালী কল-টু-অ্যাকশন (CTA) এবং ট্রাস্ট এলিমেন্টস',
      'ডিজাইনার-রেডি ওয়্যারফ্রেম স্টাইল ডক ফরম্যাট',
    ],
    tiers: [
      {
        label: 'ফুল ওয়েবসাইট (৫টি পেইজ)',
        sublabel: 'ডেলিভারি: ৫-৭ কার্যদিবস',
        bdt: '৳৮,০০০',
        usd: '$৮০',
        unitLabel: 'এককালীন প্রজেক্ট ফি',
        priceColorClass: 'text-secondary',
      },
    ],
    ctaLabel: 'ওয়েবসাইট অডিট ও কোট পান',
    ctaIcon: 'analytics',
    ctaClassName: 'bg-secondary text-on-secondary',
    whatsappText: 'Hello! I am interested in a Website Copy Audit and Quote.',
  },
  {
    id: 'social-package',
    serviceKey: 'social',
    icon: 'share_reviews',
    iconWrapperClass: 'bg-primary-fixed-dim/20 text-primary',
    kicker: 'Viral Engagement',
    kickerColorClass: 'text-primary',
    title: 'সোশ্যাল মিডিয়া কনটেন্ট প্যাকেজ',
    description:
      'অডিয়েন্সকে এনগেজ রাখতে ফেসবুক, লিংকডইন এবং ইনস্টাগ্রামের জন্য স্ক্রোল-স্টপিং ক্যাপশন ও স্টোরিটেলিং।',
    deliverablesTitle: 'অন্তর্ভুক্ত সুবিধাসমূহ:',
    deliverablesIcon: 'check',
    deliverablesIconColorClass: 'text-primary',
    deliverables: [
      'প্রথম ৩ সেকেন্ডে মনোযোগ আকর্ষক ভাইরাল হুকস',
      'ফেসবুক ও লিংকডইন স্পেসিফিক টোন অফ ভয়েস',
      'গ্রাফিক ডিজাইনারের জন্য প্রাসঙ্গিক ভিজ্যুয়াল আইডিয়া গাইড',
    ],
    tiers: [
      {
        label: '২০টি রেডি পোস্ট বান্ডেল',
        sublabel: 'ডেলিভারি: ৩ কার্যদিবস',
        bdt: '৳৫,০০০',
        usd: '$৫০',
        unitLabel: 'ফুল বান্ডেল ফি',
        priceColorClass: 'text-primary',
      },
    ],
    ctaLabel: 'সোশ্যাল বান্ডেল বুক করুন',
    ctaIcon: 'chat_bubble',
    ctaClassName: 'bg-surface-container-highest text-on-surface hover:bg-surface-container-high',
    whatsappText: 'Hello! I want to order the 20-Post Social Media Bundle.',
  },
  {
    id: 'pr-email-package',
    serviceKey: 'other',
    icon: 'mark_email_read',
    iconWrapperClass: 'bg-tertiary/10 text-tertiary',
    kicker: 'Corporate & Retention',
    kickerColorClass: 'text-tertiary',
    title: 'প্রেস রিলিজ ও ইমেইল কপি',
    description:
      'মিডিয়া আউটলেট ও সাবস্ক্রাইবারদের জন্য পেশাদার প্রেস রিলিজ, কোল্ড ইমেইল আউটরিচ এবং সেলস ফানেল সিকোয়েন্স।',
    deliverablesIcon: 'verified',
    deliverablesIconColorClass: 'text-primary',
    deliverables: [
      'জার্নালিস্টিক স্টাইলের প্রেস রিলিজ ও সিন্ডিকেশন রেডি বয়লারপ্লেট',
      'উচ্চ ওপেন ও ক্লিক রেট পাওয়ার সাবজেক্ট লাইন এবং বডি কপি',
    ],
    customQuote: {
      title: 'প্রজেক্ট ভিত্তিক রেট',
      subtitle: 'শব্দ সংখ্যা ও রিকোয়ারমেন্ট অনুসারে',
      badgeText: 'কাস্টম কোট',
    },
    ctaLabel: 'রিকোয়ারমেন্ট আলোচনা করুন',
    ctaIcon: 'support_agent',
    ctaClassName: 'bg-on-surface text-on-primary',
    whatsappText: 'Hello! I want to discuss a Press Release or Email Copywriting project.',
  },
];

export const WHY_CHOOSE_ME = [
  {
    icon: 'workspace_premium',
    iconBgClass: 'bg-primary/10 text-primary',
    title: '৫+ বছরের বাস্তব অভিজ্ঞতা',
    description:
      'দেশি ও বিদেশি টেকনোলজি, ফিনটেক, ই-কমার্স ও হেলথকেয়ার ব্র্যান্ডের জন্য সফল কনটেন্ট ডেলিভারির ট্র্যাক রেকর্ড।',
  },
  {
    icon: 'schedule',
    iconBgClass: 'bg-secondary/10 text-secondary',
    title: 'অন-টাইম ডেলিভারি গ্যারান্টি',
    description:
      'প্রতিটি প্রজেক্টে ডেডলাইনকে সর্বোচ্চ প্রাধান্য দেওয়া হয়। পূর্বনির্ধারিত সময়ের এক মুহূর্তও পরে নয়।',
  },
  {
    icon: 'auto_graph',
    iconBgClass: 'bg-primary-container/20 text-on-primary-container',
    title: 'গুগল হেল্পফুল কনটেন্ট গাইডলাইন',
    description:
      'অ্যালগরিদম পরিবর্তনের সাথে মানিয়ে নেওয়া ই-ই-এ-টি (E-E-A-T) ফ্রেমওয়ার্ক ভিত্তিক কনটেন্ট যা দীর্ঘমেয়াদে ট্রাফিক দেয়।',
  },
];

export const SAMPLE_CATEGORIES = [
  { id: 'all' as const, label: 'সব স্যাম্পল', icon: 'apps' },
  { id: 'seo' as const, label: 'SEO ব্লগ', icon: 'travel_explore' },
  { id: 'webcopy' as const, label: 'ওয়েবসাইট কপি', icon: 'web' },
  { id: 'social' as const, label: 'সোশ্যাল মিডিয়া', icon: 'share' },
  { id: 'casestudy' as const, label: 'কেস স্টাডি', icon: 'insights' },
];

export const PORTFOLIO_SAMPLES: PortfolioSampleItem[] = [
  {
    id: 'fintech-preview',
    category: 'webcopy',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAUIrwDGcGjsjIjjkBh08rs6fOiAuA1RfZXUNEEqES7ocZtZ0Bc8pENlRymtwjXH_lMSg2ItFxTq-7dZsxUGvoBlhFvRai1Qe3p4OtMejEeDuZJV73Q08Ruhi6TBLJGqNF2VRe6jFrqGIKvGFMl0uVls8YnPwqhInzH9aTahydMfEk5T-HNnKTLkGtAOMQ0t3-kj_QXpAI9vf8gNEIpr94oDucb3u1IP_1a--NtKQ',
    imageAlt: 'FinTech SaaS banking mobile app UI and landing page headline preview',
    nicheIcon: 'account_balance',
    nicheLabel: 'ফিনটেক ও ব্যাংকিং',
    cornerBadge: '+১১২% লিফট',
    cornerBadgeClass: 'bg-primary-container text-on-primary-container',
    typeLabel: 'ওয়েবসাইট কপি ও ভ্যালু প্রপোজিশন',
    typeColorClass: 'text-secondary',
    clientOrigin: 'ইউএস বেসড ক্লায়েন্ট',
    title: 'FinTech Startup Homepage Copy',
    description:
      'জটিল ফাইন্যান্সিয়াল টেকনোলজিকে ব্যবহারকারীর কাছে সহজ, বিশ্বাসযোগ্য ও আকর্ষণীয় ভাষায় উপস্থাপন। নতুন হিরো কপি ও কল-টু-অ্যাকশন রিরাইট।',
    resultLabel: 'কনভার্সন রেট বৃদ্ধি:',
    resultIcon: 'conversion_path',
    resultIconColorClass: 'text-primary',
    resultDisplay: {
      type: 'conversion',
      from: '২.৪%',
      to: '৫.১%',
    },
    modalBtnLabel: 'লাইভ প্রিভিউ দেখুন',
    modalBtnIcon: 'preview',
    toggleBtnLabel: 'ফুল কপি পড়ুন',
    toggleBtnIcon: 'article',
    excerptTitle: 'হিরো সেকশন কপি এক্সসার্প্ট:',
    excerptIcon: 'format_quote',
    excerptIconClass: 'text-primary-container',
    excerptType: 'quote',
    excerptQuote:
      '"Simplify cross-border commerce without hidden forex fees. Empowering over 10,000 global merchants with automated, bank-grade financial reconciliation in seconds."',
    excerptFooter: 'ইনসাইট: ক্লাউড পেমেন্ট ফানেল অপ্টিমাইজড',
    modalContent: {
      title: 'FinTech Landing Page Preview',
      icon: 'credit_card',
      kicker: 'Live Conversion Blueprint',
      kickerColorClass: 'text-primary',
      heading: '"Zero Hidden Exchange Fees. Total Control."',
      bodyParagraphs: [
        'Standard banks charge up to 4.2% on international remittances without telling you upfront. We re-engineered cross-border payouts with guaranteed real-time mid-market rates and zero subscription tiers.',
      ],
      ctaBadge: 'CTA: Open Free Multi-Currency Account',
      footerNote:
        'ফলাফল: ট্রাফিক বাউন্স রেট ৫৪% থেকে কমে ২৮% এ নেমেছে এবং অ্যাক্টিভ সাইন-আপ বৃদ্ধি পেয়েছে ১১২%।',
    },
  },
  {
    id: 'health-serp',
    category: 'seo',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC19znqEdj6XpGUeraif5nRxcIM4yr-SkEdTLB7HA4UtzHP_gvEp_cBrAGBNGwgvoI3a0tBPPdxinOmUDsWvcgSQIvxAhVtVWOWkk5HW5LMaiEMQMMsvi60SpLjZiFAQC5Zx8jK3XFks1T94ETIYjog1eG6U6cNGJo89OaYaCM1fGzdY87XHK03c5MtUkH968Xdgy5XV_44GL7WcGujur2y88UqcINF7WMAeMMR8Q',
    imageAlt: 'Editorial flatlay photo of wellness herbal tea and natural organic lifestyle notebooks',
    nicheIcon: 'spa',
    nicheLabel: 'হেলথকেয়ার ও ওয়েলনেস',
    cornerBadge: '২৫০০ শব্দ',
    cornerBadgeClass: 'bg-secondary-container text-on-secondary-container',
    typeLabel: 'SEO এভারগ্রিন গাইড',
    typeColorClass: 'text-primary',
    clientOrigin: 'পাবলিশড ইন হেলথ ব্লগ',
    title: 'Health & Wellness SEO Long-form Guide',
    description:
      'ইনটেন্ড-ড্রাইভেন কিওয়ার্ড রিসার্চ এবং গভীর মেডিকেল রেফারেন্স সহ ফুল স্ট্রাকচার্ড পিলার কনটেন্ট। গুগল হেল্পফুল কনটেন্ট নির্দেশিকা মান্য করে রচিত।',
    resultLabel: 'কিওয়ার্ড র‍্যাঙ্কিং রেজাল্ট:',
    resultIcon: 'search_check',
    resultIconColorClass: 'text-primary',
    resultDisplay: {
      type: 'badge',
      badgeText: '৪টি কিওয়ার্ডে টপ ৫-এ অবস্থান',
    },
    modalBtnLabel: 'SERP প্রুফ দেখুন',
    modalBtnIcon: 'query_stats',
    toggleBtnLabel: 'আউটলাইন পড়ুন',
    toggleBtnIcon: 'menu_book',
    excerptTitle: 'কনটেন্ট আর্কিটেকচার স্ট্রাকচার:',
    excerptIcon: 'list_alt',
    excerptIconClass: 'text-primary',
    excerptType: 'list',
    excerptList: [
      'মেটাবলিজম ও ডায়েট মিথ: সাইন্টিফিক ফ্যাক্ট-চেক',
      'হরমোনাল ব্যালেন্সের জন্য শীর্ষ ৫টি ন্যাচারাল কম্পোনেন্ট',
      'ইন্টারেক্টিভ ক্যালোরি ক্যালকুলেটর প্রম্পট এবং অ্যাকশনেবল রুটিন',
    ],
    modalContent: {
      title: 'Health SEO SERP Position Proof',
      icon: 'search_check',
      kicker: 'Google Search Console Verified',
      kickerColorClass: 'text-secondary',
      serpRows: [
        { query: '1. "herbal metabolism booster scientific guide"', rank: '#2 Position' },
        { query: '2. "hormonal balance natural meal schedule"', rank: '#3 Position' },
        { query: '3. "ayurvedic stress adaptogens breakdown"', rank: '#4 Position' },
      ],
      footerNote:
        'সম্পূর্ণ কনটেন্টটি E-E-A-T (Experience, Expertise, Authoritativeness, Trustworthiness) নীতি পুরোপুরি মেনে লেখা হয়েছে।',
    },
  },
  {
    id: 'linkedin-post',
    category: 'social',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCwZGnMm4v9vpFwgs9QDAIbNcY3HO2JhYZ2HhIQJWOvFzn8Up-mDHrxD_FYTjF-GquYbpJPbMXsNrMdkbjKwLaBXLNQZxJSsvnCbIO7qXAjOfo4puthENoOpY9Ea09-sKh5le7aeVb88fwMLows_NY1apjHSCWdQPupVOYWvEznbhc8b0OhuKMhgnZQGa1XRmOM2-sCSWQ4f06c3uTX9MGIHgakIXLOipA65PL0CA',
    imageAlt: 'Modern executive workspace with laptop displaying LinkedIn analytics graphs',
    nicheIcon: 'terminal',
    nicheLabel: 'সফটওয়্যার / B2B SaaS',
    cornerBadge: '৩০ দিনের সিরিজ',
    cornerBadgeClass: 'bg-primary-container text-on-primary-container',
    typeLabel: 'সোশ্যাল মিডিয়া স্ট্র্যাটেজি',
    typeColorClass: 'text-secondary',
    clientOrigin: 'ফাউন্ডার ব্র্যান্ডিং',
    title: 'B2B SaaS 30-Day LinkedIn Authority Campaign',
    description:
      'কোম্পানি ফাউন্ডারের পার্সোনাল ব্র্যান্ডিং ও থট লিডারশিপ পোস্ট সিরিজ। হাই-হুক স্টোরিটেলিং এবং ফ্রেমওয়ার্ক ব্রেকডাউন।',
    resultLabel: 'ফলাফল:',
    resultIcon: 'trending_up',
    resultIconColorClass: 'text-secondary',
    resultDisplay: {
      type: 'stacked',
      primaryText: '১২০k+ ইমপ্রেশন',
      secondaryText: '৪৫+ কোয়ালিফাইড ইনবাউন্ড লিড',
    },
    modalBtnLabel: 'পোস্ট স্যাম্পল',
    modalBtnIcon: 'visibility',
    toggleBtnLabel: 'হুক ফ্রেমওয়ার্ক',
    toggleBtnIcon: 'psychology',
    excerptTitle: 'সর্বোচ্চ পারফর্ম করা পোস্ট হুক:',
    excerptIcon: 'psychology_alt',
    excerptIconClass: 'text-secondary',
    excerptType: 'quote',
    excerptQuote:
      '"Most B2B founders spend $10k on ads before getting their messaging right. Here is the exact 4-step framework we used to scale ARR to $50k organically:"',
    modalContent: {
      title: 'LinkedIn Viral Post Sample',
      icon: 'campaign',
      kicker: '30-Day Thought Leadership Series',
      kickerColorClass: 'text-secondary',
      socialHeader: {
        initials: 'FD',
        author: 'Founder / SaaS Architect',
        series: '30-Day Thought Leadership Series',
      },
      bodyParagraphs: [
        '"I watched 12 SaaS startups fail in 2023. Not because their code was bad. But because their copy sounded like an encyclopedia.',
        'If your target customer cannot explain what your tool solves in under 5 seconds, your churn is already starting on the landing page."',
      ],
      socialStats: ['840+ Reactions', '112 Comments', '68 Reposts'],
    },
  },
  {
    id: 'ecom-preview',
    category: 'casestudy',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBxLbUfjNrWDefsQJgrl1IuhrIJst6zLkXDx0FL7AFJifZRQe8I0U-LXqfR0-rl0l4UiMNf_xkpRbl2VeojVTps2yfIXgKM97bNaul3ihtHHH6EUaqI0Jk80DFPlocoRxCx1F6BDVyZioBXyKYlFJ_yZ9KHESPe67J3vlFcMgSYCK_5z6jGiBlsDH_Wm-46m0WGgKoP4ks6PAHbHcLCSZt2Wl6YzKH6NhyzxeYQbQ',
    imageAlt: 'Luxury sustainable artisan leather goods packaging product photography',
    nicheIcon: 'shopping_bag',
    nicheLabel: 'ই-কমার্স ও রিটেইল',
    cornerBadge: 'ব্র্যান্ড স্টোরি',
    cornerBadgeClass: 'bg-surface-container-highest text-on-surface',
    typeLabel: 'ব্র্যান্ড স্টোরিটেলিং ও প্রোডাক্ট কপি',
    typeColorClass: 'text-primary',
    clientOrigin: 'D2C লাক্সারি ব্র্যান্ড',
    title: 'E-commerce Brand Storytelling & Descriptions',
    description:
      'হস্তনির্মিত চামড়াজাত পণ্যের ব্র্যান্ড ভয়েস গঠন এবং ৪০+ প্রোডাক্ট ডেসক্রিপশন যাতে রয়েছে সেন্সরি ওয়ার্ডপ্লে ও আর্ট অফ পার্সুয়েশন।',
    resultLabel: 'কার্ট অ্যাড রেট:',
    resultIcon: 'add_shopping_cart',
    resultIconColorClass: 'text-primary',
    resultDisplay: {
      type: 'badge',
      badgeText: '+২৮% সেলস ভ্যালু বৃদ্ধি',
    },
    modalBtnLabel: 'স্টোরি স্যাম্পল',
    modalBtnIcon: 'storefront',
    toggleBtnLabel: 'ডেসক্রিপশন কপি',
    toggleBtnIcon: 'receipt_long',
    excerptTitle: 'প্রোডাক্ট ডেসক্রিপশন এক্সসার্প্ট:',
    excerptIcon: 'local_mall',
    excerptIconClass: 'text-primary',
    excerptType: 'quote',
    excerptQuote:
      '"Hand-stitched from full-grain vegetable-tanned leather, this travel tote ages with character—telling your journey with every patina developed over decades."',
    modalContent: {
      title: 'E-commerce Brand Story',
      icon: 'auto_stories',
      kicker: 'Heritage Leather Co. Brand Dossier',
      kickerColorClass: 'text-primary',
      bodyParagraphs: [
        '"We do not make luggage to sit in pristine closets. We build rugged leather goods engineered to withstand monsoon rains, airport tarmac grit, and thirty years of unexpected train connections. Born in Dhaka, celebrated globally."',
      ],
      impactBox: {
        label: 'ইমপ্যাক্ট:',
        text: 'এভারেজ অর্ডার ভ্যালু (AOV) $৪৫ থেকে বৃদ্ধি পেয়ে $৫৮ তে পৌঁছেছে।',
      },
    },
  },
];

export const PORTFOLIO_REVIEWS: TestimonialItem[] = [
  {
    id: 'tr',
    name: 'তানভীর রহমান',
    role: 'মার্কেটিং হেড, PayCraft Ltd.',
    quote:
      '"আমাদের ফিনটেক ল্যান্ডিং পেজের কনভার্সন রেট ডাবল হয়েছে ওনার কপির পর। ডেডলাইনের ৩ দিন আগেই ড্রাফট সাবমিট করেছিলেন। অসাম সার্ভিস!"',
    projectLabel: '',
    projectAccentClass: '',
    avatarInitials: 'TR',
    avatarBgClass: 'bg-secondary-container text-on-secondary',
    badgeText: 'ভেরিফায়েড প্রোজেক্ট',
  },
  {
    id: 'ss',
    name: 'ডা. সাদিয়া সুলতানা',
    role: 'ফাউন্ডার, সুস্থতা ডট কম',
    quote:
      '"আমাদের হেলথ আর্টিকেলে দেওয়া প্রতিটি কিওয়ার্ড র‍্যাঙ্ক করেছে। লেখার গভীরতা ও মেডিকেল রিসার্চ সত্যিই চোখে পড়ার মতো ছিল।"',
    projectLabel: '',
    projectAccentClass: '',
    avatarInitials: 'SS',
    avatarBgClass: 'bg-primary-container text-on-primary',
    badgeText: 'ভেরিফায়েড ক্লায়েন্ট',
  },
  {
    id: 'km',
    name: 'কায়সার মাহমুদ',
    role: 'CEO, AppScale B2B',
    quote:
      '"LinkedIn ক্যাম্পেইন থেকে মাত্র ১ মাসে আমাদের ইনবক্সে ৪৫টিরও বেশি রিয়েল B2B কোয়ারি এসেছে। উনি অডিয়েন্স সাইকোলজি বোঝেন।"',
    projectLabel: '',
    projectAccentClass: '',
    avatarInitials: 'KM',
    avatarBgClass: 'bg-tertiary-container text-on-tertiary-container',
    badgeText: 'ভেরিফায়েড লিড',
  },
];

export const CONTACT_FAQS: FaqItem[] = [
  {
    id: 'payment',
    question: 'পেমেন্ট প্রসেস কেমন?',
    answer:
      'সাধারণত ৫০% অ্যাডভান্স ও খসড়া রিভিউ শেষে বাকি ৫০% বিকাশ, নগদ বা সরাসরি ব্যাংক ট্রান্সফারে গ্রহণ করা হয়।',
  },
  {
    id: 'revisions',
    question: 'কয়বার রিভিশন দেওয়া যায়?',
    answer:
      'প্রতিটি প্রজেক্টেই আনলিমিটেড মাইনর রিভিশন অন্তর্ভুক্ত, যাতে আপনার ব্র্যান্ডের টোন পুরোপুরি পারফেক্ট থাকে।',
  },
];

export const PROCESS_STEPS = [
  { step: '১', title: 'ব্রিফিং', subtitle: 'লক্ষ্য ও নিশ যাচাই' },
  { step: '২', title: 'খসড়া প্রস্তুত', subtitle: '২৪-৪৮ ঘণ্টার ডেলিভারি' },
  { step: '৩', title: 'রিভিশন ও ফাইনাল', subtitle: '১০০% স্যাটিসফ্যাকশন' },
];
