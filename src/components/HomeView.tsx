import type {
  FrontendOptionsData,
  HomeServiceColorTheme,
  HomeServiceRecord,
  ServiceTypeKey,
  SiteSettingsData,
  TabId,
  TestimonialRecord,
} from '../types';
import { ResilientImage } from './ResilientImage';
import type { AdminSectionTab } from './admin/AdminDashboard';

interface HomeViewProps {
  siteSettings: SiteSettingsData;
  frontendOptions: FrontendOptionsData;
  homeServices: HomeServiceRecord[];
  testimonials: TestimonialRecord[];
  isAdmin: boolean;
  onNavigate: (tab: TabId) => void;
  onOpenAdminSection: (section: AdminSectionTab) => void;
  onSelectService: (service: ServiceTypeKey) => void;
  onOpenCaseStudy: () => void;
}

const THEME_MAP: Record<
  HomeServiceColorTheme,
  { iconBg: string; iconText: string; badge: string; highlight: string }
> = {
  primary: {
    iconBg: 'bg-primary-container/15',
    iconText: 'text-primary',
    badge: 'bg-primary-container/20 text-on-primary-container',
    highlight: 'bg-primary-container/15 text-primary',
  },
  secondary: {
    iconBg: 'bg-secondary/15',
    iconText: 'text-secondary',
    badge: 'bg-secondary/10 text-secondary',
    highlight: 'bg-secondary/10 text-secondary',
  },
  dark: {
    iconBg: 'bg-on-surface/10',
    iconText: 'text-on-surface',
    badge: 'bg-surface-container-highest text-on-surface',
    highlight: 'bg-surface-container text-on-surface-variant',
  },
};

export function HomeView({
  siteSettings,
  frontendOptions,
  homeServices,
  testimonials,
  isAdmin,
  onNavigate,
  onOpenAdminSection,
  onSelectService,
  onOpenCaseStudy,
}: HomeViewProps) {
  const trustBadges = [
    { icon: 'verified_user', iconColor: 'text-primary', label: siteSettings.yearsExp },
    { icon: 'task_alt', iconColor: 'text-secondary', label: siteSettings.projectsDelivered },
    { icon: 'thumb_up', iconColor: 'text-primary', label: siteSettings.repeatClientRate },
    { icon: 'military_tech', iconColor: 'text-amber-500', label: siteSettings.topRatedLabel },
  ];

  const metrics = [
    {
      id: 'm1',
      icon: 'history_edu',
      iconBgClass: 'bg-primary-container/15',
      iconTextClass: 'text-primary',
      value: siteSettings.metric1Value,
      label: siteSettings.metric1Label,
    },
    {
      id: 'm2',
      icon: 'trending_up',
      iconBgClass: 'bg-secondary/15',
      iconTextClass: 'text-secondary',
      value: siteSettings.metric2Value,
      valueClass: 'text-primary',
      label: siteSettings.metric2Label,
    },
    {
      id: 'm3',
      icon: 'public',
      iconBgClass: 'bg-surface-container-highest',
      iconTextClass: 'text-on-surface',
      value: siteSettings.metric3Value,
      label: siteSettings.metric3Label,
    },
    {
      id: 'm4',
      icon: 'stars',
      iconBgClass: 'bg-amber-50',
      iconTextClass: 'text-amber-600',
      value: siteSettings.metric4Value,
      label: siteSettings.metric4Label,
    },
  ].filter((m) => m.value || m.label);

  const visibleServices = homeServices.filter((s) => s.isActive !== false);
  const homeTestimonials = testimonials.filter((t) => t.placement === 'home');
  const showCaseStudy = frontendOptions.showCaseStudy !== false;

  return (
    <div className="flex flex-col w-full gap-6">
      {isAdmin && (
        <div className="bg-primary/10 px-4 py-2.5 rounded-xl flex flex-wrap items-center justify-between gap-2">
          <span className="text-[12px] font-semibold text-primary">
            অ্যাডমিন সেশন সক্রিয় — ফ্রন্টএন্ড অপশন, কনটেন্ট, প্যাকেজ বা অর্ডার এডিট করুন।
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onOpenAdminSection('frontend')}
              className="px-3 py-1.5 rounded-lg bg-surface text-on-surface text-[12px] font-semibold cursor-pointer whitespace-nowrap shadow-xs"
            >
              ফ্রন্টএন্ড ও কনটেন্ট এডিট
            </button>
            <button
              type="button"
              onClick={() => onOpenAdminSection('orders')}
              className="px-3 py-1.5 rounded-lg bg-primary text-on-primary text-[12px] font-semibold cursor-pointer whitespace-nowrap"
            >
              অর্ডার দেখুন
            </button>
          </div>
        </div>
      )}

      {/* Top Split on Desktop: Hero Dossier Card + Featured Case Study Spotlight */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Writer Profile & Hero Dossier Card */}
        <section
          className={`${
            showCaseStudy ? 'lg:col-span-7' : 'lg:col-span-12'
          } w-full bg-surface-container-lowest rounded-2xl shadow-md p-5 md:p-6 flex flex-col justify-between gap-4 relative overflow-hidden`}
        >
          <div className="absolute -right-12 -top-12 w-44 h-44 rounded-full bg-primary-container/10 blur-2xl pointer-events-none" />
          <div className="absolute -left-12 bottom-0 w-36 h-36 rounded-full bg-secondary-container/10 blur-2xl pointer-events-none" />

          <div className="flex flex-col gap-4 z-10">
            {/* Status & Rating Row */}
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary-container/15 text-primary text-[11px] font-semibold tracking-wide">
                <span className="w-2 h-2 rounded-full bg-primary-container" />
                <span>{siteSettings.availabilityText}</span>
              </span>
              <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface-container text-on-surface text-[12px] font-bold tabular-nums">
                <span
                  className="material-symbols-outlined text-[16px] text-amber-500"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  star
                </span>
                <span>{siteSettings.ratingText}</span>
              </div>
            </div>

            {/* Core Bio Row */}
            <div className="flex items-center gap-4">
              <div className="relative shrink-0">
                <ResilientImage
                  src={siteSettings.portraitUrl}
                  alt={siteSettings.writerName}
                  className="w-20 h-20 md:w-24 md:h-24 rounded-2xl object-cover shadow-sm ring-2 ring-primary-container/20"
                  fallbackIcon="person"
                  fallbackClassName="w-20 h-20 md:w-24 md:h-24 rounded-2xl bg-primary-container/15 text-primary"
                />
                <div className="absolute -bottom-1 -right-1 p-1 bg-surface-container-lowest rounded-full shadow-sm">
                  <span
                    className="material-symbols-outlined text-[16px] text-primary flex items-center justify-center"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    verified
                  </span>
                </div>
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-[11px] text-primary font-bold tracking-wider uppercase">
                  {siteSettings.kicker}
                </span>
                <h1 className="text-[24px] md:text-[30px] font-bold text-on-surface tracking-tight leading-tight">
                  {siteSettings.writerName}
                </h1>
                <p className="text-[13px] md:text-[14px] text-on-surface-variant flex items-center gap-1.5 mt-0.5">
                  <span className="material-symbols-outlined text-[16px] text-secondary shrink-0">
                    workspace_premium
                  </span>
                  <span>{siteSettings.writerTitle}</span>
                </p>
              </div>
            </div>

            {/* Value Statement / Headline */}
            <div className="bg-surface-container-low p-3.5 md:p-4 rounded-xl">
              <p className="text-[17px] md:text-[19px] font-semibold text-on-surface leading-snug">
                {siteSettings.heroQuote}
              </p>
              <p className="text-[13px] md:text-[14px] text-on-surface-variant mt-1.5 leading-relaxed">
                {siteSettings.heroSubtext}
              </p>
            </div>

            {/* Trust Highlights */}
            <div className="flex flex-wrap gap-2">
              {trustBadges
                .filter((b) => b.label)
                .map((badge) => (
                  <span
                    key={badge.label}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-surface-container text-on-surface text-[12px] font-semibold"
                  >
                    <span className={`material-symbols-outlined text-[15px] ${badge.iconColor}`}>
                      {badge.icon}
                    </span>
                    <span>{badge.label}</span>
                  </span>
                ))}
            </div>
          </div>

          {/* Direct Connect Action Row */}
          <div className="grid grid-cols-2 gap-2.5 pt-1 z-10">
            <a
              href={`${siteSettings.whatsappBase}?text=${encodeURIComponent(
                frontendOptions.whatsappDefaultGreeting ||
                  'হ্যালো সামিহা, আমার একটি কনটেন্ট প্রজেক্ট নিয়ে কথা বলতে চাই।'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="h-11 px-3 rounded-xl bg-primary-container text-on-primary font-semibold text-[13px] flex items-center justify-center gap-1.5 shadow-sm hover:opacity-95 active:scale-[0.98] transition-all whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[18px]">chat</span>
              <span className="truncate">WhatsApp চ্যাট</span>
            </a>
            <a
              href={`tel:${siteSettings.phoneRaw}`}
              className="h-11 px-3 rounded-xl bg-secondary text-on-secondary font-semibold text-[13px] flex items-center justify-center gap-1.5 shadow-sm hover:opacity-95 active:scale-[0.98] transition-all whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[18px]">call</span>
              <span className="truncate">সরাসরি কল দিন</span>
            </a>
          </div>
        </section>

        {/* Featured Case Highlight Spotlight */}
        {showCaseStudy && (
          <section className="lg:col-span-5 w-full bg-on-surface text-surface-container-lowest p-5 md:p-6 rounded-2xl shadow-md flex flex-col justify-between gap-4 relative overflow-hidden">
            <div className="absolute -right-10 -bottom-10 w-40 h-40 rounded-full bg-primary-container/15 pointer-events-none" />
            <div className="flex flex-col gap-3 z-10">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] tracking-wider text-primary-fixed-dim font-bold flex items-center gap-1.5 uppercase">
                  <span className="material-symbols-outlined text-[16px]">auto_graph</span>
                  রিসেন্ট কেস স্টাডি
                </span>
                <span className="text-[11px] px-2.5 py-0.5 rounded bg-surface/10 text-surface font-semibold">
                  {siteSettings.featuredCaseNiche}
                </span>
              </div>

              <h2 className="text-[20px] md:text-[22px] font-semibold text-surface-bright leading-snug">
                {siteSettings.featuredCaseTitle}
              </h2>

              <p className="text-[13px] md:text-[14px] text-surface-container-high/85 leading-relaxed">
                {siteSettings.featuredCaseDesc}
              </p>
            </div>

            <div className="flex flex-col gap-3 z-10">
              <div className="grid grid-cols-2 gap-2.5">
                <div className="bg-surface/10 p-3 rounded-xl">
                  <span className="text-[11px] text-surface-container block opacity-80">
                    {siteSettings.featuredCaseStat1Label}
                  </span>
                  <span className="text-[18px] font-bold text-primary-fixed-dim tabular-nums">
                    {siteSettings.featuredCaseStat1Value}
                  </span>
                </div>
                <div className="bg-surface/10 p-3 rounded-xl">
                  <span className="text-[11px] text-surface-container block opacity-80">
                    {siteSettings.featuredCaseStat2Label}
                  </span>
                  <span className="text-[18px] font-bold text-secondary-fixed-dim tabular-nums">
                    {siteSettings.featuredCaseStat2Value}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={onOpenCaseStudy}
                className="w-full h-11 rounded-xl bg-surface/15 hover:bg-surface/25 text-surface-bright font-semibold text-[13px] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <span>সব পোর্টফোলিও স্যাম্পল দেখুন</span>
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </button>
            </div>
          </section>
        )}
      </div>

      {/* Performance Metric Bento Grid */}
      {frontendOptions.showMetrics !== false && metrics.length > 0 && (
        <section className="flex flex-col gap-3">
          <div className="flex items-center justify-between px-1">
            <h2 className="text-[18px] font-bold text-on-surface">
              {frontendOptions.metricsHeading}
            </h2>
            <span className="text-[12px] font-semibold text-on-surface-variant">
              {frontendOptions.metricsSubheading}
            </span>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {metrics.map((metric) => (
              <div
                key={metric.id}
                className="bg-surface-container-lowest p-4 rounded-2xl shadow-sm flex flex-col justify-between gap-2"
              >
                <div
                  className={`w-9 h-9 rounded-lg ${metric.iconBgClass} flex items-center justify-center ${metric.iconTextClass}`}
                >
                  <span className="material-symbols-outlined text-[20px]">{metric.icon}</span>
                </div>
                <div>
                  <span
                    className={`text-[28px] md:text-[32px] font-extrabold leading-none tracking-tight tabular-nums ${
                      metric.valueClass ?? 'text-on-surface'
                    }`}
                  >
                    {metric.value}
                  </span>
                  <p className="text-[11px] font-semibold text-on-surface-variant mt-1.5 tracking-wide">
                    {metric.label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Core Services Interactive Cards */}
      {frontendOptions.showHomeServices !== false && visibleServices.length > 0 && (
        <section className="flex flex-col gap-3">
          <div className="flex items-center justify-between px-1 gap-4">
            <div>
              <h2 className="text-[18px] font-bold text-on-surface">
                {frontendOptions.servicesHeading}
              </h2>
              <p className="text-[13px] text-on-surface-variant">
                {frontendOptions.servicesSubheading}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('services-and-pricing')}
              className="text-[13px] font-bold text-secondary hover:underline whitespace-nowrap shrink-0 cursor-pointer py-2 px-1"
            >
              {frontendOptions.servicesCtaLinkText}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {visibleServices.map((service) => {
              const theme = THEME_MAP[service.colorTheme] || THEME_MAP.primary;
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => onSelectService(service.targetService)}
                  className="text-left bg-surface-container-lowest p-4 md:p-5 rounded-2xl shadow-sm hover:shadow-md flex flex-col justify-between gap-3 transition-all active:scale-[0.99] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <div className="flex flex-col gap-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-10 h-10 rounded-xl ${theme.iconBg} flex items-center justify-center ${theme.iconText} shrink-0`}
                        >
                          <span className="material-symbols-outlined text-[22px]">
                            {service.icon}
                          </span>
                        </div>
                        <div>
                          <h3 className="text-[18px] md:text-[20px] font-semibold text-on-surface leading-snug">
                            {service.title}
                          </h3>
                          <span className="text-[12px] font-semibold text-on-surface-variant">
                            {service.subtitle}
                          </span>
                        </div>
                      </div>
                      {service.badgeText && (
                        <span
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-bold shrink-0 ${theme.badge}`}
                        >
                          {service.badgeText}
                        </span>
                      )}
                    </div>

                    <p className="text-[14px] text-on-surface-variant leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-surface-container/70 w-full">
                    <div className="flex flex-wrap gap-1.5">
                      {(service.highlightTexts || []).map((hl) => (
                        <span
                          key={hl}
                          className={`px-2 py-0.5 rounded text-[11px] font-semibold ${theme.highlight}`}
                        >
                          {hl}
                        </span>
                      ))}
                    </div>
                    <span className="material-symbols-outlined text-on-surface-variant text-[20px] shrink-0">
                      chevron_right
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* Client Testimonials Section */}
      {frontendOptions.showTestimonials !== false && homeTestimonials.length > 0 && (
        <section className="flex flex-col gap-3">
          <div className="flex items-center justify-between px-1">
            <div>
              <h2 className="text-[18px] font-bold text-on-surface">
                {frontendOptions.testimonialsHeading}
              </h2>
              <p className="text-[13px] text-on-surface-variant">প্রকৃত ফলাফল ও অভিজ্ঞতা</p>
            </div>
            <div className="flex items-center gap-1 text-primary text-[12px] font-semibold">
              <span className="material-symbols-outlined text-[18px]">verified</span>
              <span>{frontendOptions.testimonialsSubheading}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {homeTestimonials.map((review, idx) => (
              <div
                key={review.id}
                className="bg-surface-container-lowest p-4 md:p-5 rounded-2xl shadow-sm flex flex-col justify-between gap-3"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-3 min-w-0">
                      {review.avatarUrl ? (
                        <ResilientImage
                          src={review.avatarUrl}
                          alt={review.name}
                          className="w-10 h-10 rounded-full object-cover shrink-0"
                          fallbackIcon="person"
                          fallbackClassName="w-10 h-10 rounded-full bg-surface-container text-primary shrink-0"
                        />
                      ) : (
                        <div className="w-10 h-10 rounded-full bg-primary-container text-on-primary font-bold text-xs flex items-center justify-center shrink-0">
                          {review.name.slice(0, 2)}
                        </div>
                      )}
                      <div className="min-w-0">
                        <h4 className="text-[16px] font-semibold text-on-surface leading-tight truncate">
                          {review.name}
                        </h4>
                        <span className="text-[12px] text-on-surface-variant block truncate">
                          {review.role}
                        </span>
                      </div>
                    </div>
                    <div className="flex text-amber-500 shrink-0" aria-label="৫ স্টার রেটিং">
                      {Array.from({ length: 5 }).map((_, starIdx) => (
                        <span
                          key={starIdx}
                          className="material-symbols-outlined text-[16px]"
                          style={{ fontVariationSettings: "'FILL' 1" }}
                        >
                          star
                        </span>
                      ))}
                    </div>
                  </div>

                  <p className="text-[14px] text-on-surface-variant italic leading-relaxed">
                    {review.quote}
                  </p>
                </div>

                {review.projectLabel && (
                  <div
                    className={`flex items-center gap-1.5 text-[12px] font-semibold ${
                      idx % 2 === 0 ? 'text-primary' : 'text-secondary'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[15px]">task</span>
                    <span>{review.projectLabel}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Quick Project Discovery CTA Banner */}
      {frontendOptions.showHomeCta !== false && (
        <section className="bg-surface-container p-5 rounded-2xl flex flex-col md:flex-row md:items-center md:justify-between gap-4 relative overflow-hidden">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary-container text-on-primary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[20px]">bolt</span>
            </div>
            <div>
              <h3 className="text-[18px] font-bold text-on-surface">
                {frontendOptions.homeCtaTitle}
              </h3>
              <p className="text-[13px] text-on-surface-variant mt-0.5 leading-relaxed max-w-2xl">
                {frontendOptions.homeCtaDesc}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href={`${siteSettings.whatsappBase}?text=${encodeURIComponent(
                frontendOptions.whatsappDefaultGreeting ||
                  'হ্যালো সামিহা, আমি ফ্রি কনটেন্ট স্ট্র্যাটেজি ডিসকাশন করতে চাই।'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 md:flex-none h-11 px-4 rounded-xl bg-primary-container text-on-primary font-semibold text-[13px] flex items-center justify-center gap-1.5 shadow-sm hover:opacity-95 active:scale-[0.98] transition-all whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[18px]">chat</span>
              <span>{frontendOptions.homeCtaPrimaryBtn}</span>
            </a>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="h-11 px-4 rounded-xl bg-surface-container-lowest text-on-surface font-semibold text-[13px] flex items-center justify-center gap-1.5 shadow-sm hover:bg-surface-bright active:scale-[0.98] transition-all whitespace-nowrap cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">assignment</span>
              <span>{frontendOptions.homeCtaSecondaryBtn}</span>
            </button>
            <a
              href={`tel:${siteSettings.phoneRaw}`}
              className="h-11 px-4 rounded-xl bg-surface-container-lowest text-secondary font-semibold text-[13px] flex items-center justify-center gap-1 shadow-sm hover:bg-surface-bright active:scale-[0.98] transition-all whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[18px]">phone</span>
              <span>কল</span>
            </a>
          </div>
        </section>
      )}
    </div>
  );
}
