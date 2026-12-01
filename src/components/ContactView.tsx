import { useEffect, useState, type FormEvent } from 'react';
import { submitPublicOrder } from '../lib/firestoreService';
import type { FaqRecord, FrontendOptionsData, ServiceTypeKey, SiteSettingsData } from '../types';
import { ResilientImage } from './ResilientImage';

interface ContactViewProps {
  siteSettings: SiteSettingsData;
  frontendOptions: FrontendOptionsData;
  faqs: FaqRecord[];
  preselectedService?: ServiceTypeKey | null;
}

export function ContactView({
  siteSettings,
  frontendOptions,
  faqs,
  preselectedService,
}: ContactViewProps) {
  const [clientName, setClientName] = useState('');
  const [clientContact, setClientContact] = useState('');
  const [serviceType, setServiceType] = useState<ServiceTypeKey>(preselectedService ?? 'seo');
  const [projectDetails, setProjectDetails] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedRecord, setSubmittedRecord] = useState<{
    id: string;
    name: string;
    service: ServiceTypeKey;
  } | null>(null);
  const [copiedPhone, setCopiedPhone] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setServiceType(preselectedService);
    }
  }, [preselectedService]);

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(siteSettings.phoneDisplay);
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || !clientContact.trim()) return;
    setIsSubmitting(true);
    setSubmitError(null);

    const submittedName = clientName.trim();
    const submittedService = serviceType;

    try {
      const orderId = await submitPublicOrder({
        clientName: submittedName,
        clientContact: clientContact.trim(),
        serviceKey: submittedService,
        projectDetails: projectDetails.trim() || undefined,
        source: 'contact_form',
      });
      setSubmittedRecord({ id: orderId, name: submittedName, service: submittedService });
      setClientName('');
      setClientContact('');
      setProjectDetails('');
    } catch {
      setSubmitError('রিকোয়েস্ট পাঠাতে সমস্যা হয়েছে। অনুগ্রহ করে সরাসরি WhatsApp-এ মেসেজ দিন।');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col w-full gap-6">
      {/* Top Grid on Desktop: Availability & Persona Left, Instant Channels Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left Column: Hero Status + Persona Snapshot */}
        <div className="lg:col-span-6 flex flex-col gap-5">
          <section className="relative overflow-hidden rounded-2xl bg-surface-container-low p-5 shadow-sm flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary/10 text-primary text-[11px] font-bold tracking-wide uppercase">
                  <span className="w-2 h-2 rounded-full bg-primary-container" />
                  <span>{frontendOptions.contactAvailBadge}</span>
                </span>
                <div className="flex items-center gap-1 text-on-surface-variant text-[12px] font-semibold">
                  <span className="material-symbols-outlined text-[16px] text-primary">bolt</span>
                  <span>{siteSettings.responseTime}</span>
                </div>
              </div>

              <h1 className="text-[24px] md:text-[28px] font-bold text-on-surface mb-1.5 leading-snug">
                {frontendOptions.contactPageTitle}
              </h1>
              <p className="text-[14px] text-on-surface-variant leading-relaxed">
                {frontendOptions.contactPageSubtitle}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2.5 mt-4 bg-surface-container-lowest rounded-xl p-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-surface-container-high flex items-center justify-center text-primary shrink-0">
                  <span className="material-symbols-outlined text-[18px]">verified</span>
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="text-[11px] text-on-surface-variant truncate">টার্নঅ্যারাউন্ড</span>
                  <span className="text-[13px] text-on-surface font-bold truncate tabular-nums">
                    {siteSettings.turnaroundTime}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-surface-container-high flex items-center justify-center text-secondary shrink-0">
                  <span className="material-symbols-outlined text-[18px]">schedule</span>
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="text-[11px] text-on-surface-variant truncate">সক্রিয় সময়</span>
                  <span className="text-[13px] text-on-surface font-bold truncate tabular-nums">
                    {siteSettings.activeHours}
                  </span>
                </div>
              </div>
            </div>
          </section>

          <section className="rounded-2xl bg-surface-container-lowest p-4 md:p-5 shadow-sm flex items-center gap-4">
            <div className="relative shrink-0">
              <ResilientImage
                src={siteSettings.portraitUrl}
                alt={siteSettings.writerName}
                className="w-16 h-16 rounded-2xl object-cover shadow-inner"
                fallbackIcon="person"
                fallbackClassName="w-16 h-16 rounded-2xl bg-primary-container/15 text-primary"
              />
              <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-primary-container text-on-primary flex items-center justify-center shadow-xs">
                <span className="material-symbols-outlined text-[12px]">edit_note</span>
              </div>
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-[18px] font-bold text-on-surface truncate">
                {siteSettings.writerName}
              </span>
              <span className="text-[13px] text-primary font-semibold truncate">
                {siteSettings.writerTitle}
              </span>
              <p className="text-[12px] text-on-surface-variant line-clamp-2 mt-0.5">
                {frontendOptions.contactBioLine}
              </p>
            </div>
          </section>
        </div>

        {/* Right Column: High Priority One-Tap Channels */}
        <section className="lg:col-span-6 flex flex-col gap-4 justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[18px] font-bold text-on-surface flex items-center gap-1.5">
              <span className="material-symbols-outlined text-primary text-[20px]">
                quickreply
              </span>
              {frontendOptions.contactChannelsHeading}
            </span>
            <span className="text-[11px] text-primary font-bold px-2.5 py-0.5 rounded-full bg-primary/10">
              {frontendOptions.contactChannelsBadge}
            </span>
          </div>

          <div className="rounded-2xl bg-surface-container-lowest p-5 shadow-md flex flex-col justify-between gap-3 relative overflow-hidden">
            <div className="absolute -right-4 -top-4 w-24 h-24 bg-primary-container/10 rounded-full blur-xl pointer-events-none" />
            <div className="flex items-start justify-between gap-2 relative z-10">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-primary-container text-on-primary flex items-center justify-center shadow-sm shrink-0">
                  <span className="material-symbols-outlined text-[26px]">chat</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[18px] font-bold text-on-surface">
                    {frontendOptions.waCardTitle}
                  </span>
                  <span className="text-[11px] text-primary font-bold">
                    {frontendOptions.waCardSubtitle}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyPhone}
                title="নম্বর কপি করুন"
                className="text-[12px] text-on-surface-variant font-mono bg-surface-container hover:bg-surface-container-high px-2.5 py-1 rounded-md flex items-center gap-1 cursor-pointer transition-colors tabular-nums shrink-0"
              >
                <span>{copiedPhone ? 'কপি হয়েছে!' : siteSettings.phoneDisplay}</span>
                <span className="material-symbols-outlined text-[14px]">
                  {copiedPhone ? 'check' : 'content_copy'}
                </span>
              </button>
            </div>
            <p className="text-[14px] text-on-surface-variant leading-relaxed relative z-10">
              {frontendOptions.waCardDesc}
            </p>
            <a
              href={`${siteSettings.whatsappBase}?text=${encodeURIComponent(
                frontendOptions.whatsappDefaultGreeting ||
                  'হ্যালো! আমি WordCraft-এর সার্ভিস সম্পর্কে কথা বলতে চাই।'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full h-12 rounded-xl bg-primary-container text-on-primary font-semibold text-[14px] flex items-center justify-center gap-2 hover:opacity-95 active:scale-[0.99] transition-all shadow-md"
            >
              <span className="material-symbols-outlined text-[20px]">forum</span>
              <span>{frontendOptions.waCardBtn}</span>
            </a>
          </div>

          <div className="rounded-2xl bg-surface-container-lowest p-5 shadow-md flex flex-col justify-between gap-3 relative overflow-hidden">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-inverse-surface text-inverse-on-surface flex items-center justify-center shadow-sm shrink-0">
                  <span className="material-symbols-outlined text-[24px]">call</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[18px] font-bold text-on-surface">
                    {frontendOptions.callCardTitle}
                  </span>
                  <span className="text-[12px] text-on-surface-variant tabular-nums">
                    {siteSettings.activeHours}
                  </span>
                </div>
              </div>
              <span className="text-[12px] text-on-surface-variant font-mono bg-surface-container px-2.5 py-1 rounded-md tabular-nums shrink-0">
                {siteSettings.phoneDisplay}
              </span>
            </div>
            <p className="text-[14px] text-on-surface-variant leading-relaxed">
              {frontendOptions.callCardDesc}
            </p>
            <a
              href={`tel:${siteSettings.phoneRaw}`}
              className="w-full h-12 rounded-xl bg-inverse-surface text-inverse-on-surface font-semibold text-[14px] flex items-center justify-center gap-2 hover:opacity-95 active:scale-[0.99] transition-all shadow-md"
            >
              <span className="material-symbols-outlined text-[20px]">phone_forwarded</span>
              <span>{frontendOptions.callCardBtn}</span>
            </a>
          </div>
        </section>
      </div>

      {/* Bottom Grid on Desktop: Quick Project Inquiry Form Left, Process + FAQ Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Quick Project Inquiry Form */}
        {frontendOptions.showInquiryForm !== false && (
          <section className="lg:col-span-7 rounded-2xl bg-surface-container-lowest p-5 md:p-6 shadow-md flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2 text-secondary">
                <span className="material-symbols-outlined text-[20px]">assignment</span>
                <h2 className="text-[18px] font-bold text-on-surface">
                  {frontendOptions.inquiryTitle}
                </h2>
              </div>
              <p className="text-[13px] text-on-surface-variant">
                {frontendOptions.inquirySubtitle}
              </p>
            </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="clientName" className="text-[13px] font-semibold text-on-surface">
                  আপনার নাম <span className="text-error">*</span>
                </label>
                <div className="relative flex items-center">
                  <span className="material-symbols-outlined absolute left-3 text-[18px] text-tertiary">
                    person
                  </span>
                  <input
                    id="clientName"
                    type="text"
                    required
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="উদা: সাজিদ করিম"
                    className="w-full h-11 pl-10 pr-3 rounded-lg bg-surface-container-low text-on-surface text-[14px] outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-secondary transition-all"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="clientContact"
                  className="text-[13px] font-semibold text-on-surface"
                >
                  ইমেইল অথবা মোবাইল নম্বর <span className="text-error">*</span>
                </label>
                <div className="relative flex items-center">
                  <span className="material-symbols-outlined absolute left-3 text-[18px] text-tertiary">
                    alternate_email
                  </span>
                  <input
                    id="clientContact"
                    type="text"
                    required
                    value={clientContact}
                    onChange={(e) => setClientContact(e.target.value)}
                    placeholder="hello@company.com অথবা ০১৭১..."
                    className="w-full h-11 pl-10 pr-3 rounded-lg bg-surface-container-low text-on-surface text-[14px] outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-secondary transition-all"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="serviceType" className="text-[13px] font-semibold text-on-surface">
                সার্ভিসের ধরন
              </label>
              <div className="relative flex items-center">
                <span className="material-symbols-outlined absolute left-3 text-[18px] text-tertiary">
                  category
                </span>
                <select
                  id="serviceType"
                  value={serviceType}
                  onChange={(e) => setServiceType(e.target.value as ServiceTypeKey)}
                  className="w-full h-11 pl-10 pr-8 rounded-lg bg-surface-container-low text-on-surface text-[14px] outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-secondary transition-all appearance-none cursor-pointer"
                >
                  <option value="seo">এসইও অপটিমাইজড ব্লগ ও আর্টিকেল (SEO Articles)</option>
                  <option value="web-copy">
                    ওয়েবসাইট ল্যান্ডিং পেজ ও সেলস কপি (Website Copy)
                  </option>
                  <option value="social">সোশ্যাল মিডিয়া কপি ও অ্যাডস ক্যাম্পেইন (Social Media)</option>
                  <option value="technical">
                    টেকনিক্যাল ও সফটওয়্যার ডকুমেন্টেশন (Technical Writing)
                  </option>
                  <option value="other">অন্যান্য কাস্টম কন্টেন্ট প্যাকেজ (Custom Plan)</option>
                </select>
                <span className="material-symbols-outlined absolute right-3 text-[20px] text-tertiary pointer-events-none">
                  expand_more
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="projectDetails"
                className="text-[13px] font-semibold text-on-surface"
              >
                প্রজেক্টের সংক্ষিপ্ত বিবরণ
              </label>
              <textarea
                id="projectDetails"
                rows={3}
                value={projectDetails}
                onChange={(e) => setProjectDetails(e.target.value)}
                placeholder="শব্দসংখ্যা, ডেডলাইন বা কী ধরনের ফলাফল আশা করছেন লিখুন..."
                className="w-full p-3 rounded-lg bg-surface-container-low text-on-surface text-[14px] outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-secondary transition-all resize-none"
              />
            </div>

            {submitError && (
              <p className="text-[12px] text-error font-semibold">{submitError}</p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full h-12 rounded-xl bg-secondary text-on-secondary font-semibold text-[14px] flex items-center justify-center gap-2 hover:opacity-95 active:scale-[0.99] transition-all shadow-md cursor-pointer disabled:opacity-70"
            >
              <span
                className={`material-symbols-outlined text-[20px] ${
                  isSubmitting ? 'animate-spin' : ''
                }`}
              >
                {isSubmitting ? 'refresh' : 'send'}
              </span>
              <span>{isSubmitting ? 'প্রসেস হচ্ছে...' : frontendOptions.inquiryBtnLabel}</span>
            </button>

            {submittedRecord && (
              <div
                role="status"
                className="p-3.5 rounded-xl bg-primary/10 text-primary flex items-start justify-between gap-3"
              >
                <div className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-[20px] shrink-0 mt-0.5">
                    check_circle
                  </span>
                  <div className="text-[13px] font-semibold leading-snug">
                    ধন্যবাদ, {submittedRecord.name}! আপনার ইনকোয়ারিটি ডেটাবেজে সেভ হয়েছে (Ref:{' '}
                    <span className="font-mono text-[11px]">{submittedRecord.id}</span>)। দ্রুত যোগাযোগ করা হবে।
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSubmittedRecord(null)}
                  aria-label="বার্তা বন্ধ করুন"
                  className="text-primary hover:opacity-75 cursor-pointer shrink-0"
                >
                  <span className="material-symbols-outlined text-[18px]">close</span>
                </button>
              </div>
            )}
          </form>
        </section>
        )}

        {/* Process Micro-Steps + FAQ Accordion */}
        <div
          className={`${
            frontendOptions.showInquiryForm !== false ? 'lg:col-span-5' : 'lg:col-span-12'
          } flex flex-col gap-5`}
        >
          {frontendOptions.showProcessSteps !== false && (
            <section className="flex flex-col gap-2.5">
              <span className="text-[12px] text-on-surface-variant font-bold uppercase tracking-wider">
                {frontendOptions.processHeading}
              </span>
              <div className="grid grid-cols-3 gap-2.5">
                {[
                  {
                    step: frontendOptions.step1Num,
                    title: frontendOptions.step1Title,
                    subtitle: frontendOptions.step1Sub,
                  },
                  {
                    step: frontendOptions.step2Num,
                    title: frontendOptions.step2Title,
                    subtitle: frontendOptions.step2Sub,
                  },
                  {
                    step: frontendOptions.step3Num,
                    title: frontendOptions.step3Title,
                    subtitle: frontendOptions.step3Sub,
                  },
                ].map((item, idx) => (
                  <div
                    key={`${item.title}-${idx}`}
                    className="p-3 rounded-xl bg-surface-container-low flex flex-col gap-1 items-center text-center"
                  >
                    <span className="w-7 h-7 rounded-full bg-secondary-fixed text-on-secondary-fixed font-bold text-[13px] flex items-center justify-center">
                      {item.step}
                    </span>
                    <span className="text-[13px] text-on-surface font-bold">{item.title}</span>
                    <span className="text-[11px] text-on-surface-variant leading-tight">
                      {item.subtitle}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {frontendOptions.showFaq !== false && (
            <section className="rounded-2xl bg-surface-container-lowest p-5 shadow-sm flex flex-col gap-3">
              <h2 className="text-[18px] font-bold text-on-surface">
                {frontendOptions.faqHeading}
              </h2>
              <div className="space-y-2.5">
                {faqs.map((faq) => (
                  <details
                    key={faq.id}
                    className="group rounded-xl bg-surface-container-low p-3.5 cursor-pointer"
                  >
                    <summary className="flex items-center justify-between text-[13px] text-on-surface font-semibold list-none [&::-webkit-details-marker]:hidden">
                      <span>{faq.question}</span>
                      <span className="material-symbols-outlined text-[18px] text-tertiary transition-transform group-open:rotate-180">
                        expand_more
                      </span>
                    </summary>
                    <p className="text-[13px] text-on-surface-variant mt-2 leading-relaxed">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
