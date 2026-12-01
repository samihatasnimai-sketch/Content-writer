import { useEffect, useState, type FormEvent } from 'react';
import { submitPublicOrder } from '../lib/firestoreService';
import type {
  CurrencyCode,
  FrontendOptionsData,
  ServicePackageRecord,
  ServiceTypeKey,
  SiteSettingsData,
} from '../types';

interface ServicesViewProps {
  packages: ServicePackageRecord[];
  siteSettings: SiteSettingsData;
  frontendOptions: FrontendOptionsData;
  highlightedService: ServiceTypeKey | null;
  onOrderViaForm: (serviceKey: ServiceTypeKey) => void;
}

const STYLE_BY_KEY: Record<
  ServiceTypeKey,
  {
    iconWrapper: string;
    kickerColor: string;
    delivIcon: string;
    delivColor: string;
    priceColor: string;
    ctaClass: string;
  }
> = {
  seo: {
    iconWrapper: 'bg-primary/10 text-primary',
    kickerColor: 'text-primary',
    delivIcon: 'check_circle',
    delivColor: 'text-primary',
    priceColor: 'text-primary',
    ctaClass: 'bg-primary-container text-on-primary-container',
  },
  'web-copy': {
    iconWrapper: 'bg-secondary/10 text-secondary',
    kickerColor: 'text-secondary',
    delivIcon: 'verified',
    delivColor: 'text-secondary',
    priceColor: 'text-secondary',
    ctaClass: 'bg-secondary text-on-secondary',
  },
  social: {
    iconWrapper: 'bg-primary-fixed-dim/20 text-primary',
    kickerColor: 'text-primary',
    delivIcon: 'check',
    delivColor: 'text-primary',
    priceColor: 'text-primary',
    ctaClass: 'bg-surface-container-highest text-on-surface hover:bg-surface-container-high',
  },
  technical: {
    iconWrapper: 'bg-secondary/10 text-secondary',
    kickerColor: 'text-secondary',
    delivIcon: 'verified',
    delivColor: 'text-secondary',
    priceColor: 'text-secondary',
    ctaClass: 'bg-secondary text-on-secondary',
  },
  other: {
    iconWrapper: 'bg-tertiary/10 text-tertiary',
    kickerColor: 'text-tertiary',
    delivIcon: 'verified',
    delivColor: 'text-primary',
    priceColor: 'text-primary',
    ctaClass: 'bg-on-surface text-on-primary',
  },
};

export function ServicesView({
  packages,
  siteSettings,
  frontendOptions,
  highlightedService,
  onOrderViaForm,
}: ServicesViewProps) {
  const [currency, setCurrency] = useState<CurrencyCode>(frontendOptions.defaultCurrency || 'BDT');
  const [selectedPackage, setSelectedPackage] = useState<ServicePackageRecord | null>(null);

  useEffect(() => {
    setCurrency(frontendOptions.defaultCurrency || 'BDT');
  }, [frontendOptions.defaultCurrency]);

  // Direct Package Order Modal Form
  const [clientName, setClientName] = useState('');
  const [clientContact, setClientContact] = useState('');
  const [selectedTier, setSelectedTier] = useState<'standard' | 'bundle'>('standard');
  const [projectNotes, setProjectNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [orderSubmittedId, setOrderSubmittedId] = useState<string | null>(null);
  const [orderError, setOrderError] = useState<string | null>(null);

  const visiblePackages = packages.filter((p) => p.isActive !== false);

  const openOrderModal = (pkg: ServicePackageRecord) => {
    setSelectedPackage(pkg);
    setSelectedTier('standard');
    setOrderSubmittedId(null);
    setOrderError(null);
  };

  const handleDirectOrderSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!selectedPackage || !clientName.trim() || !clientContact.trim()) return;
    setSubmitting(true);
    setOrderError(null);

    try {
      let tierLabel = selectedPackage.customQuoteTitle || 'কাস্টম কোট';
      let quotedPrice = selectedPackage.customQuoteBadge || 'কাস্টম কোট';

      if (!selectedPackage.isCustomQuote) {
        if (selectedTier === 'bundle' && selectedPackage.bundleLabel) {
          tierLabel = selectedPackage.bundleLabel;
          quotedPrice =
            currency === 'BDT'
              ? selectedPackage.bundleBdt || ''
              : selectedPackage.bundleUsd || '';
        } else {
          tierLabel = selectedPackage.standardLabel || 'স্ট্যান্ডার্ড';
          quotedPrice =
            currency === 'BDT'
              ? selectedPackage.standardBdt || ''
              : selectedPackage.standardUsd || '';
        }
      }

      const id = await submitPublicOrder({
        clientName,
        clientContact,
        serviceKey: selectedPackage.serviceKey,
        packageTitle: selectedPackage.title,
        tierLabel,
        quotedPrice,
        currency,
        projectDetails: projectNotes || undefined,
        source: 'package_order',
      });

      setOrderSubmittedId(id);
      setClientName('');
      setClientContact('');
      setProjectNotes('');
    } catch {
      setOrderError('অর্ডার সাবমিট করতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন বা WhatsApp করুন।');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col w-full gap-6">
      {/* Top Banner + Header + Currency Toggle */}
      <section className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2 bg-primary/10 px-4 py-2.5 rounded-xl">
          <div className="flex items-center gap-2">
            <span
              className="material-symbols-outlined text-primary text-[18px]"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              verified_user
            </span>
            <span className="text-[12px] font-semibold text-primary tracking-wide">
              {frontendOptions.servicesTopBadge}
            </span>
          </div>
          {frontendOptions.servicesTopTag && (
            <span className="inline-flex items-center gap-1.5 text-[11px] text-on-surface-variant font-semibold bg-surface px-2.5 py-0.5 rounded-full shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-primary-container" />
              {frontendOptions.servicesTopTag}
            </span>
          )}
        </div>

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mt-1">
          <div className="flex flex-col gap-1 max-w-2xl">
            <h1 className="text-[26px] md:text-[32px] font-bold text-on-surface tracking-tight leading-snug">
              {frontendOptions.servicesPageTitle}
            </h1>
            <p className="text-[14px] md:text-[15px] text-on-surface-variant leading-relaxed">
              {frontendOptions.servicesPageSubtitle}
            </p>
          </div>

          <div
            role="group"
            aria-label="কারেন্সি নির্বাচন করুন"
            className="grid grid-cols-2 p-1 bg-surface-container-high rounded-xl shrink-0 w-full md:w-auto md:min-w-[320px]"
          >
            <button
              type="button"
              onClick={() => setCurrency('BDT')}
              className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-[13px] font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap ${
                currency === 'BDT'
                  ? 'bg-surface text-on-surface shadow-sm'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <span
                className={`material-symbols-outlined text-[16px] ${
                  currency === 'BDT' ? 'text-primary' : ''
                }`}
              >
                payments
              </span>
              <span>বাংলাদেশি টাকা (৳)</span>
            </button>
            <button
              type="button"
              onClick={() => setCurrency('USD')}
              className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-[13px] font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap ${
                currency === 'USD'
                  ? 'bg-surface text-on-surface shadow-sm'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <span
                className={`material-symbols-outlined text-[16px] ${
                  currency === 'USD' ? 'text-primary' : ''
                }`}
              >
                currency_exchange
              </span>
              <span>International ($)</span>
            </button>
          </div>
        </div>
      </section>

      {/* Main Pricing Cards Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {visiblePackages.map((pkg) => {
          const isHighlighted = highlightedService === pkg.serviceKey;
          const style = STYLE_BY_KEY[pkg.serviceKey] || STYLE_BY_KEY.seo;

          return (
            <div
              key={pkg.id}
              className={`bg-surface-container-lowest rounded-2xl p-5 shadow-md flex flex-col justify-between gap-4 relative overflow-hidden transition-all ${
                isHighlighted ? 'ring-2 ring-primary-container' : ''
              }`}
            >
              {pkg.featuredRibbon && (
                <div className="absolute top-0 right-0 bg-primary-container text-on-primary-container px-3 py-1 rounded-bl-xl text-[11px] font-bold flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">
                    local_fire_department
                  </span>
                  <span>{pkg.featuredRibbon}</span>
                </div>
              )}

              <div className="flex flex-col gap-4">
                <div className={`flex items-start gap-3.5 ${pkg.featuredRibbon ? 'pr-24' : ''}`}>
                  <div
                    className={`w-12 h-12 rounded-xl ${style.iconWrapper} flex items-center justify-center shrink-0`}
                  >
                    <span className="material-symbols-outlined text-[26px]">{pkg.icon}</span>
                  </div>
                  <div className="flex flex-col">
                    <span
                      className={`text-[11px] uppercase font-bold tracking-wider ${style.kickerColor}`}
                    >
                      {pkg.kicker}
                    </span>
                    <h2 className="text-[20px] font-bold text-on-surface leading-snug">
                      {pkg.title}
                    </h2>
                  </div>
                </div>

                <p className="text-[14px] text-on-surface-variant leading-relaxed">
                  {pkg.description}
                </p>

                {pkg.deliverables && pkg.deliverables.length > 0 && (
                  <div className="bg-surface-container-low rounded-xl p-3.5 flex flex-col gap-2">
                    {pkg.deliverablesTitle && (
                      <span className="text-[11px] uppercase font-bold text-on-surface-variant tracking-wide">
                        {pkg.deliverablesTitle}
                      </span>
                    )}
                    <div className="grid grid-cols-1 gap-2 text-on-surface">
                      {pkg.deliverables.map((item) => (
                        <div key={item} className="flex items-start gap-2 text-[13px]">
                          <span
                            className={`material-symbols-outlined text-[18px] shrink-0 mt-0.5 ${style.delivColor}`}
                          >
                            {style.delivIcon}
                          </span>
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="flex flex-col gap-3">
                {pkg.isCustomQuote ? (
                  <div className="bg-surface-container-high/60 p-3.5 rounded-xl flex items-center justify-between gap-3">
                    <div className="flex flex-col">
                      <span className="text-[16px] font-bold text-on-surface">
                        {pkg.customQuoteTitle || 'প্রজেক্ট ভিত্তিক রেট'}
                      </span>
                      <span className="text-[12px] text-on-surface-variant">
                        {pkg.customQuoteSubtitle || 'শব্দ সংখ্যা ও রিকোয়ারমেন্ট অনুসারে'}
                      </span>
                    </div>
                    <div className="bg-surface px-3 py-1.5 rounded-lg shadow-sm shrink-0">
                      <span className="text-[15px] font-bold text-primary">
                        {pkg.customQuoteBadge || 'কাস্টম কোট'}
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col gap-2.5">
                    {pkg.standardLabel && (
                      <div className="flex items-baseline justify-between gap-3 p-3 rounded-xl bg-surface-container-high/60">
                        <div className="flex flex-col">
                          <span className="text-[16px] md:text-[17px] font-bold text-on-surface">
                            {pkg.standardLabel}
                          </span>
                          {pkg.standardSublabel && (
                            <span className="text-[12px] text-on-surface-variant">
                              {pkg.standardSublabel}
                            </span>
                          )}
                        </div>
                        <div className="text-right shrink-0">
                          <div
                            className={`text-[28px] md:text-[32px] font-extrabold leading-none tabular-nums ${style.priceColor}`}
                          >
                            {currency === 'BDT' ? pkg.standardBdt : pkg.standardUsd}
                          </div>
                          {pkg.standardUnitLabel && (
                            <span className="text-[11px] font-semibold text-on-surface-variant">
                              {pkg.standardUnitLabel}
                            </span>
                          )}
                        </div>
                      </div>
                    )}

                    {pkg.bundleLabel && (
                      <div className="flex items-baseline justify-between gap-3 p-3 rounded-xl bg-primary/5">
                        <div className="flex flex-col">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="text-[16px] md:text-[17px] font-bold text-primary">
                              {pkg.bundleLabel}
                            </span>
                            {pkg.bundleBadgeText && (
                              <span className="px-1.5 py-0.5 rounded bg-primary-container text-on-primary-container text-[10px] font-bold">
                                {pkg.bundleBadgeText}
                              </span>
                            )}
                          </div>
                          {pkg.bundleSublabel && (
                            <span className="text-[12px] text-on-surface-variant">
                              {pkg.bundleSublabel}
                            </span>
                          )}
                        </div>
                        <div className="text-right shrink-0">
                          <div className="text-[28px] md:text-[32px] font-extrabold leading-none tabular-nums text-on-surface">
                            {currency === 'BDT' ? pkg.bundleBdt : pkg.bundleUsd}
                          </div>
                          {pkg.bundleUnitLabel && (
                            <span className="text-[11px] font-semibold text-on-surface-variant">
                              {pkg.bundleUnitLabel}
                            </span>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => openOrderModal(pkg)}
                  className={`w-full py-3.5 px-4 rounded-xl font-semibold text-[13px] flex items-center justify-center gap-2 shadow-sm hover:opacity-95 active:scale-[0.99] transition-all cursor-pointer ${style.ctaClass}`}
                >
                  <span className="material-symbols-outlined text-[20px]">send</span>
                  <span>{pkg.ctaLabel}</span>
                </button>
              </div>
            </div>
          );
        })}
      </section>

      {/* Editorial Authority / Why Choose Me Section */}
      {frontendOptions.showWhyChooseMe !== false && (
        <section className="flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-4 bg-primary rounded-full" />
            <h2 className="text-[20px] font-bold text-on-surface">{frontendOptions.whyHeading}</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            {[
              {
                icon: frontendOptions.why1Icon || 'workspace_premium',
                iconBgClass: 'bg-primary/10 text-primary',
                title: frontendOptions.why1Title,
                description: frontendOptions.why1Desc,
              },
              {
                icon: frontendOptions.why2Icon || 'schedule',
                iconBgClass: 'bg-secondary/10 text-secondary',
                title: frontendOptions.why2Title,
                description: frontendOptions.why2Desc,
              },
              {
                icon: frontendOptions.why3Icon || 'auto_graph',
                iconBgClass: 'bg-primary-container/20 text-on-primary-container',
                title: frontendOptions.why3Title,
                description: frontendOptions.why3Desc,
              },
            ]
              .filter((c) => c.title)
              .map((item, idx) => (
                <div
                  key={`${item.title}-${idx}`}
                  className="p-4 bg-surface-container-low rounded-xl flex items-start gap-3.5"
                >
                  <div
                    className={`w-10 h-10 rounded-lg ${item.iconBgClass} flex items-center justify-center shrink-0`}
                  >
                    <span className="material-symbols-outlined text-[22px]">{item.icon}</span>
                  </div>
                  <div className="flex flex-col">
                    <h3 className="text-[16px] font-bold text-on-surface leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-[13px] text-on-surface-variant mt-1 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
          </div>
        </section>
      )}

      {/* Warm Consultation Callout Banner */}
      {frontendOptions.showCustomDealBanner !== false && (
        <section className="bg-gradient-to-br from-surface-container-highest to-surface-container p-5 rounded-2xl flex flex-col md:flex-row md:items-center md:justify-between gap-4 relative overflow-hidden">
          <div className="flex flex-col gap-1.5 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary text-[22px]">
                contact_support
              </span>
              <span className="text-[11px] text-secondary uppercase font-bold tracking-wider">
                {frontendOptions.customDealKicker}
              </span>
            </div>
            <h3 className="text-[20px] font-bold text-on-surface">
              {frontendOptions.customDealTitle}
            </h3>
            <p className="text-[14px] text-on-surface-variant leading-relaxed">
              {frontendOptions.customDealDesc}
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href={`${siteSettings.whatsappBase}?text=${encodeURIComponent(
                frontendOptions.whatsappDefaultGreeting ||
                  'হ্যালো! আমি কাস্টম বা বাল্ক কনটেন্ট প্যাকেজ সম্পর্কে কথা বলতে চাই।'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 md:flex-none py-3 px-4 rounded-xl bg-primary-container text-on-primary-container font-semibold text-[13px] flex items-center justify-center gap-1.5 shadow-sm hover:opacity-95 transition-opacity whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[18px]">chat</span>
              <span>{frontendOptions.customDealWaBtn}</span>
            </a>
            <a
              href={`tel:${siteSettings.phoneRaw}`}
              className="flex-1 md:flex-none py-3 px-4 rounded-xl bg-surface-container-lowest text-on-surface font-semibold text-[13px] flex items-center justify-center gap-1.5 shadow-sm hover:bg-surface-bright transition-colors whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[18px]">call</span>
              <span>{frontendOptions.customDealCallBtn}</span>
            </a>
          </div>
        </section>
      )}

      {/* Package Booking Quick Order Modal (Writes directly to Firestore Orders) */}
      {selectedPackage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="package-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedPackage(null);
          }}
          className="fixed inset-0 z-50 bg-on-surface/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
        >
          <div className="bg-surface-container-lowest w-full max-w-md rounded-t-3xl sm:rounded-2xl p-5 shadow-2xl flex flex-col gap-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-surface-container">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                  <span className="material-symbols-outlined text-[20px]">
                    {selectedPackage.icon}
                  </span>
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase text-primary block">
                    প্যাকেজ অর্ডার
                  </span>
                  <h3 id="package-modal-title" className="text-[17px] font-bold text-on-surface">
                    {selectedPackage.title}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                aria-label="বন্ধ করুন"
                onClick={() => setSelectedPackage(null)}
                className="w-9 h-9 rounded-full bg-surface-container-high text-on-surface flex items-center justify-center hover:bg-surface-container-highest cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            </div>

            {orderSubmittedId ? (
              <div className="flex flex-col gap-3 text-center py-2">
                <div className="w-12 h-12 rounded-full bg-primary/15 text-primary flex items-center justify-center mx-auto">
                  <span className="material-symbols-outlined text-[26px]">check_circle</span>
                </div>
                <h4 className="text-[18px] font-bold text-on-surface">অর্ডার কনফার্ম হয়েছে!</h4>
                <p className="text-[13px] text-on-surface-variant leading-relaxed">
                  আপনার অর্ডারটি আমাদের সিস্টেমে সংরক্ষিত হয়েছে। সামিহা খুব দ্রুত আপনার দেওয়া নম্বরে/ইমেইলে যোগাযোগ করবেন।
                </p>
                <a
                  href={`${siteSettings.whatsappBase}?text=${encodeURIComponent(
                    `${selectedPackage.whatsappText} (Order Ref: ${orderSubmittedId})`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full h-11 rounded-xl bg-primary-container text-on-primary font-semibold text-[13px] flex items-center justify-center gap-2"
                >
                  <span className="material-symbols-outlined text-[18px]">chat</span>
                  <span>WhatsApp-এ দ্রুত কনফার্ম করুন</span>
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedPackage(null)}
                  className="w-full h-10 rounded-xl bg-surface-container-high text-on-surface font-semibold text-[13px] cursor-pointer"
                >
                  বন্ধ করুন
                </button>
              </div>
            ) : (
              <form onSubmit={handleDirectOrderSubmit} className="flex flex-col gap-3">
                {!selectedPackage.isCustomQuote && selectedPackage.bundleLabel && (
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedTier('standard')}
                      className={`p-2.5 rounded-xl text-left border transition-all cursor-pointer ${
                        selectedTier === 'standard'
                          ? 'bg-primary/10 border-primary text-on-surface'
                          : 'bg-surface-container-low border-transparent text-on-surface-variant'
                      }`}
                    >
                      <span className="text-[11px] font-bold block">স্ট্যান্ডার্ড</span>
                      <span className="text-[14px] font-extrabold tabular-nums">
                        {currency === 'BDT'
                          ? selectedPackage.standardBdt
                          : selectedPackage.standardUsd}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedTier('bundle')}
                      className={`p-2.5 rounded-xl text-left border transition-all cursor-pointer ${
                        selectedTier === 'bundle'
                          ? 'bg-primary/10 border-primary text-on-surface'
                          : 'bg-surface-container-low border-transparent text-on-surface-variant'
                      }`}
                    >
                      <span className="text-[11px] font-bold block text-primary">বান্ডেল</span>
                      <span className="text-[14px] font-extrabold tabular-nums">
                        {currency === 'BDT'
                          ? selectedPackage.bundleBdt
                          : selectedPackage.bundleUsd}
                      </span>
                    </button>
                  </div>
                )}

                <div className="flex flex-col gap-1">
                  <label className="text-[12px] font-semibold text-on-surface">আপনার নাম *</label>
                  <input
                    type="text"
                    required
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="উদা: সাজিদ করিম"
                    className="h-11 px-3 rounded-lg bg-surface-container-low text-[13px] outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[12px] font-semibold text-on-surface">
                    মোবাইল নম্বর অথবা ইমেইল *
                  </label>
                  <input
                    type="text"
                    required
                    value={clientContact}
                    onChange={(e) => setClientContact(e.target.value)}
                    placeholder="০১৭১... অথবা hello@brand.com"
                    className="h-11 px-3 rounded-lg bg-surface-container-low text-[13px] outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[12px] font-semibold text-on-surface">
                    প্রজেক্ট নোট (ঐচ্ছিক)
                  </label>
                  <textarea
                    rows={2}
                    value={projectNotes}
                    onChange={(e) => setProjectNotes(e.target.value)}
                    placeholder="টপিক, ওয়েবসাইট লিংক বা ডেডলাইন..."
                    className="w-full p-3 rounded-lg bg-surface-container-low text-[13px] outline-none resize-none"
                  />
                </div>

                {orderError && (
                  <p className="text-[12px] text-error font-semibold">{orderError}</p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full h-12 rounded-xl bg-primary-container text-on-primary font-semibold text-[14px] flex items-center justify-center gap-2 shadow-sm hover:opacity-95 cursor-pointer disabled:opacity-65"
                >
                  <span className="material-symbols-outlined text-[18px]">check</span>
                  <span>{submitting ? 'সাবমিট হচ্ছে...' : 'অর্ডার সাবমিট করুন'}</span>
                </button>

                <div className="grid grid-cols-2 gap-2 pt-1">
                  <a
                    href={`${siteSettings.whatsappBase}?text=${encodeURIComponent(
                      selectedPackage.whatsappText
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-10 rounded-xl bg-surface-container-high text-on-surface font-semibold text-[12px] flex items-center justify-center gap-1"
                  >
                    <span className="material-symbols-outlined text-[16px]">chat</span>
                    <span>WhatsApp চ্যাট</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      const key = selectedPackage.serviceKey;
                      setSelectedPackage(null);
                      onOrderViaForm(key);
                    }}
                    className="h-10 rounded-xl bg-surface-container-high text-secondary font-semibold text-[12px] flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[16px]">assignment</span>
                    <span>বিস্তারিত ফর্ম</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
