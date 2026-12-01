import { useEffect, useState, type FormEvent } from 'react';
import { BRAND_ASSETS } from '../../data/content';
import {
  DEFAULT_FRONTEND_OPTIONS,
  DEFAULT_SITE_SETTINGS,
  saveFrontendOptions,
  saveSiteSettings,
} from '../../lib/firestoreService';
import type { CurrencyCode, FrontendOptionsData, SiteSettingsData } from '../../types';
import { ResilientImage } from '../ResilientImage';

interface AdminFrontendStudioTabProps {
  siteSettings: SiteSettingsData;
  frontendOptions: FrontendOptionsData;
}

type StudioSubTab = 'options' | 'profile' | 'home' | 'services' | 'samples' | 'contact';

export function AdminFrontendStudioTab({
  siteSettings,
  frontendOptions,
}: AdminFrontendStudioTabProps) {
  const [subTab, setSubTab] = useState<StudioSubTab>('options');
  const [profileForm, setProfileForm] = useState<SiteSettingsData>(siteSettings);
  const [frontForm, setFrontForm] = useState<FrontendOptionsData>(frontendOptions);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    setProfileForm(siteSettings);
  }, [siteSettings]);

  useEffect(() => {
    setFrontForm(frontendOptions);
  }, [frontendOptions]);

  const handleSaveAll = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setFeedback(null);
    setErrorMsg(null);
    try {
      await Promise.all([saveSiteSettings(profileForm), saveFrontendOptions(frontForm)]);
      setFeedback('সব ফ্রন্টএন্ড অপশন, প্রোফাইল ও পেজ কনটেন্ট লাইভ আপডেট হয়েছে!');
      setTimeout(() => setFeedback(null), 3500);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'সেভ করতে সমস্যা হয়েছে।');
    } finally {
      setSaving(false);
    }
  };

  const handleResetDefaults = async () => {
    setSaving(true);
    setFeedback(null);
    try {
      setProfileForm(DEFAULT_SITE_SETTINGS);
      setFrontForm(DEFAULT_FRONTEND_OPTIONS);
      await Promise.all([
        saveSiteSettings(DEFAULT_SITE_SETTINGS),
        saveFrontendOptions(DEFAULT_FRONTEND_OPTIONS),
      ]);
      setFeedback('সব অপশন ও টেক্সট ডিফল্ট অবস্থায় রিস্টোর করা হয়েছে।');
      setTimeout(() => setFeedback(null), 3000);
    } finally {
      setSaving(false);
    }
  };

  const toggleItems: { key: keyof FrontendOptionsData; label: string; desc: string }[] = [
    { key: 'showCaseStudy', label: 'হিরো কেস স্টাডি কার্ড', desc: 'হোম পেজের ডানপাশের ডার্ক কেস স্টাডি কার্ড' },
    { key: 'showMetrics', label: 'পারফরম্যান্স ম্যাট্রিক্স', desc: '৪টি সংখ্যাভিত্তিক সাফল্য কার্ড (৫০০k+, ৯৫%+ ইত্যাদি)' },
    { key: 'showHomeServices', label: 'প্রধান সার্ভিসসমূহ', desc: 'হোম পেজের ইন্টারেক্টিভ সার্ভিস কার্ড গ্রিড' },
    { key: 'showTestimonials', label: 'ক্লায়েন্ট মতামত (হোম)', desc: 'হোম পেজের ক্লায়েন্ট রিভিউ অংশ' },
    { key: 'showHomeCta', label: 'হোম বটম CTA ব্যানার', desc: '"নতুন প্রজেক্ট নিয়ে ভাবছেন?" অ্যাকশন ব্যানার' },
    { key: 'showWhyChooseMe', label: 'কেন আমাকে বেছে নেবেন', desc: 'সার্ভিস পেজের ৩টি বিশেষ সুবিধার কার্ড' },
    { key: 'showCustomDealBanner', label: 'কাস্টম ডিল ব্যানার', desc: 'সার্ভিস পেজের বাল্ক/কাস্টম প্রজেক্ট ব্যানার' },
    { key: 'showSamplesDossier', label: 'স্যাম্পল ROI মেট্রিক্স বক্স', desc: 'স্যাম্পল পেজের ডার্ক র‍্যাঙ্কিং ও ROI কার্ড' },
    { key: 'showInquiryForm', label: 'প্রজেক্ট ইনকোয়ারি ফর্ম', desc: 'যোগাযোগ পেজের অনলাইন অর্ডার/ইনকোয়ারি ফর্ম' },
    { key: 'showProcessSteps', label: 'কাজের প্রসেস (১-২-৩)', desc: 'যোগাযোগ পেজের ৩ ধাপের কাজের প্রক্রিয়া' },
    { key: 'showFaq', label: 'FAQ প্রশ্নোত্তর সেকশন', desc: 'যোগাযোগ পেজের সচরাচর জিজ্ঞাসিত প্রশ্ন' },
    { key: 'showMobileQuickBar', label: 'মোবাইল WhatsApp ও কল বার', desc: 'মোবাইল স্ক্রিনের নিচে ফ্লোটিং WhatsApp/কল বাটন' },
  ];

  return (
    <form onSubmit={handleSaveAll} className="flex flex-col gap-5">
      {/* Sticky / Top Action Header */}
      <div className="bg-surface-container-lowest rounded-2xl p-4 md:p-5 shadow-sm border border-outline-variant/30 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-[18px] font-bold text-on-surface">
            ফ্রন্টএন্ড অপশন ও ফুল সাইট কনটেন্ট এডিটর
          </h2>
          <p className="text-[12px] text-on-surface-variant">
            সাইটের লোগো, মেনু, সেকশন ভিজিবিলিটি, হিরো, ম্যাট্রিক্স, হোম/সার্ভিস/স্যাম্পল/যোগাযোগ পেজের সব লেখা এখান থেকে পরিবর্তন করুন।
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={saving}
            onClick={() => void handleResetDefaults()}
            className="h-10 px-3.5 rounded-xl bg-surface-container-high hover:bg-surface-container-highest text-on-surface text-[12px] font-semibold cursor-pointer"
          >
            ডিফল্ট রিস্টোর
          </button>
          <button
            type="submit"
            disabled={saving}
            className="h-10 px-5 rounded-xl bg-primary-container text-on-primary text-[13px] font-semibold flex items-center gap-1.5 shadow-sm cursor-pointer disabled:opacity-65"
          >
            <span className="material-symbols-outlined text-[18px]">save</span>
            <span>{saving ? 'সেভ হচ্ছে...' : 'সব পরিবর্তন সেভ করুন'}</span>
          </button>
        </div>
      </div>

      {feedback && (
        <div className="px-4 py-3 rounded-xl bg-primary/10 text-primary text-[13px] font-semibold flex items-center gap-2">
          <span className="material-symbols-outlined text-[18px]">check_circle</span>
          <span>{feedback}</span>
        </div>
      )}

      {errorMsg && (
        <div className="px-4 py-3 rounded-xl bg-error-container text-on-error-container text-[13px] font-semibold">
          {errorMsg}
        </div>
      )}

      {/* Sub-Navigation Pills */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {[
          { id: 'options' as const, label: 'ব্র্যান্ড ও ফ্রন্টএন্ড অপশন', icon: 'toggle_on' },
          { id: 'profile' as const, label: 'প্রোফাইল, হিরো ও ম্যাট্রিক্স', icon: 'person_edit' },
          { id: 'home' as const, label: 'হোম পেজ কনটেন্ট', icon: 'home' },
          { id: 'services' as const, label: 'সার্ভিস ও Why Choose Me', icon: 'design_services' },
          { id: 'samples' as const, label: 'স্যাম্পল ও ROI বক্স', icon: 'auto_stories' },
          { id: 'contact' as const, label: 'যোগাযোগ ও কাজের প্রসেস', icon: 'contact_mail' },
        ].map((item) => {
          const active = subTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSubTab(item.id)}
              className={`h-9 px-3.5 rounded-xl text-[12px] font-semibold flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors ${
                active
                  ? 'bg-secondary text-on-secondary shadow-sm'
                  : 'bg-surface-container-high text-on-surface-variant hover:bg-surface-container-highest'
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* 1. Branding, Nav & Section Visibility Options */}
      {subTab === 'options' && (
        <div className="flex flex-col gap-5">
          <section className="bg-surface-container-lowest rounded-2xl p-5 shadow-sm border border-outline-variant/30 flex flex-col gap-4">
            <h3 className="text-[16px] font-bold text-on-surface">
              ব্র্যান্ডিং, মেনু লেবেল এবং ডিফল্ট সেটিংস
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-[12px] font-semibold">ব্র্যান্ড / ওয়েবসাইটের নাম *</label>
                <input
                  type="text"
                  required
                  value={frontForm.brandName}
                  onChange={(e) => setFrontForm({ ...frontForm, brandName: e.target.value })}
                  className="h-10 px-3 rounded-lg bg-surface-container-low text-[13px] outline-none"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[12px] font-semibold">ডিফল্ট কারেন্সি (সার্ভিস পেজ)</label>
                <select
                  value={frontForm.defaultCurrency}
                  onChange={(e) =>
                    setFrontForm({ ...frontForm, defaultCurrency: e.target.value as CurrencyCode })
                  }
                  className="h-10 px-3 rounded-lg bg-surface-container-low text-[13px] outline-none"
                >
                  <option value="BDT">বাংলাদেশি টাকা (৳ BDT)</option>
                  <option value="USD">International ($ USD)</option>
                </select>
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[12px] font-semibold">লোগো URL</label>
              <div className="flex items-center gap-2">
                <ResilientImage
                  src={frontForm.logoUrl}
                  alt="Logo preview"
                  className="w-10 h-10 rounded-lg object-contain bg-surface-container shrink-0"
                  fallbackIcon="edit_note"
                  fallbackClassName="w-10 h-10 rounded-lg bg-primary/10 text-primary shrink-0"
                />
                <input
                  type="text"
                  required
                  value={frontForm.logoUrl}
                  onChange={(e) => setFrontForm({ ...frontForm, logoUrl: e.target.value })}
                  className="flex-1 h-10 px-3 rounded-lg bg-surface-container-low text-[13px] outline-none"
                />
                <button
                  type="button"
                  onClick={() => setFrontForm({ ...frontForm, logoUrl: BRAND_ASSETS.logoUrl })}
                  className="h-10 px-3 rounded-lg bg-surface-container-high text-[12px] font-semibold cursor-pointer whitespace-nowrap"
                >
                  ডিফল্ট লোগো
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <div className="flex flex-col gap-1">
                <label className="text-[12px] font-semibold">মেনু ১ (হোম)</label>
                <input
                  type="text"
                  required
                  value={frontForm.navHomeLabel}
                  onChange={(e) => setFrontForm({ ...frontForm, navHomeLabel: e.target.value })}
                  className="h-10 px-3 rounded-lg bg-surface-container-low text-[13px] outline-none"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[12px] font-semibold">মেনু ২ (সার্ভিস)</label>
                <input
                  type="text"
                  required
                  value={frontForm.navServicesLabel}
                  onChange={(e) =>
                    setFrontForm({ ...frontForm, navServicesLabel: e.target.value })
                  }
                  className="h-10 px-3 rounded-lg bg-surface-container-low text-[13px] outline-none"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[12px] font-semibold">মেনু ৩ (স্যাম্পল)</label>
                <input
                  type="text"
                  required
                  value={frontForm.navSamplesLabel}
                  onChange={(e) => setFrontForm({ ...frontForm, navSamplesLabel: e.target.value })}
                  className="h-10 px-3 rounded-lg bg-surface-container-low text-[13px] outline-none"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[12px] font-semibold">মেনু ৪ (যোগাযোগ)</label>
                <input
                  type="text"
                  required
                  value={frontForm.navContactLabel}
                  onChange={(e) => setFrontForm({ ...frontForm, navContactLabel: e.target.value })}
                  className="h-10 px-3 rounded-lg bg-surface-container-low text-[13px] outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-[12px] font-semibold">
                  টপ এনাউন্সমেন্ট / নোটিশ ব্যানার (খালি রাখলে দেখাবে না)
                </label>
                <input
                  type="text"
                  value={frontForm.maintenanceNotice}
                  onChange={(e) =>
                    setFrontForm({ ...frontForm, maintenanceNotice: e.target.value })
                  }
                  placeholder="যেমন: এই সপ্তাহে নতুন ২টি প্রজেক্ট স্লট ফাঁকা আছে!"
                  className="h-10 px-3 rounded-lg bg-surface-container-low text-[13px] outline-none"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[12px] font-semibold">ডিফল্ট WhatsApp মেসেজ টেক্সট</label>
                <input
                  type="text"
                  value={frontForm.whatsappDefaultGreeting}
                  onChange={(e) =>
                    setFrontForm({ ...frontForm, whatsappDefaultGreeting: e.target.value })
                  }
                  className="h-10 px-3 rounded-lg bg-surface-container-low text-[13px] outline-none"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[12px] font-semibold">
                ফুটার কপিরাইট টেক্সট (খালি রাখলে অটো জেনারেট হবে)
              </label>
              <input
                type="text"
                value={frontForm.footerText}
                onChange={(e) => setFrontForm({ ...frontForm, footerText: e.target.value })}
                placeholder={`© ${new Date().getFullYear()} ${frontForm.brandName} · ${profileForm.writerName}`}
                className="h-10 px-3 rounded-lg bg-surface-container-low text-[13px] outline-none"
              />
            </div>
          </section>

          <section className="bg-surface-container-lowest rounded-2xl p-5 shadow-sm border border-outline-variant/30 flex flex-col gap-4">
            <div>
              <h3 className="text-[16px] font-bold text-on-surface">
                ফ্রন্টএন্ড সেকশন ভিজিবিলিটি কন্ট্রোল (Show / Hide)
              </h3>
              <p className="text-[12px] text-on-surface-variant">
                যে কোনো সেকশন এক ক্লিকে অন বা অফ করতে পারবেন।
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {toggleItems.map((item) => {
                const checked = Boolean(frontForm[item.key]);
                return (
                  <label
                    key={item.key}
                    className={`p-3.5 rounded-xl border transition-all flex items-start justify-between gap-3 cursor-pointer ${
                      checked
                        ? 'bg-primary/5 border-primary/30'
                        : 'bg-surface-container-low border-transparent opacity-75'
                    }`}
                  >
                    <div>
                      <span className="text-[13px] font-bold text-on-surface block">
                        {item.label}
                      </span>
                      <span className="text-[11px] text-on-surface-variant leading-snug block mt-0.5">
                        {item.desc}
                      </span>
                    </div>
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={(e) =>
                        setFrontForm({ ...frontForm, [item.key]: e.target.checked })
                      }
                      className="w-5 h-5 accent-primary mt-0.5 shrink-0"
                    />
                  </label>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {/* 2. Profile, Hero, Trust Badges, Metrics & Case Study */}
      {subTab === 'profile' && (
        <div className="flex flex-col gap-5">
          <section className="bg-surface-container-lowest rounded-2xl p-5 shadow-sm border border-outline-variant/30 flex flex-col gap-4">
            <h3 className="text-[16px] font-bold text-on-surface">রাইটার প্রোফাইল ও যোগাযোগ তথ্য</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-[12px] font-semibold">আপনার নাম *</label>
                <input
                  type="text"
                  required
                  value={profileForm.writerName}
                  onChange={(e) => setProfileForm({ ...profileForm, writerName: e.target.value })}
                  className="h-10 px-3 rounded-lg bg-surface-container-low text-[13px] outline-none"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[12px] font-semibold">পদবী / স্পেশালিটি *</label>
                <input
                  type="text"
                  required
                  value={profileForm.writerTitle}
                  onChange={(e) => setProfileForm({ ...profileForm, writerTitle: e.target.value })}
                  className="h-10 px-3 rounded-lg bg-surface-container-low text-[13px] outline-none"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[12px] font-semibold">টপ কিকার ট্যাগ (উদা: Pro Content Specialist)</label>
                <input
                  type="text"
                  required
                  value={profileForm.kicker}
                  onChange={(e) => setProfileForm({ ...profileForm, kicker: e.target.value })}
                  className="h-10 px-3 rounded-lg bg-surface-container-low text-[13px] outline-none"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[12px] font-semibold">রেটিং ব্যাজ (উদা: ৫.০ (৯২+ রিভিউ))</label>
                <input
                  type="text"
                  required
                  value={profileForm.ratingText}
                  onChange={(e) => setProfileForm({ ...profileForm, ratingText: e.target.value })}
                  className="h-10 px-3 rounded-lg bg-surface-container-low text-[13px] outline-none"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[12px] font-semibold">এভেইলেবিলিটি ব্যাজ</label>
                <input
                  type="text"
                  required
                  value={profileForm.availabilityText}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, availabilityText: e.target.value })
                  }
                  className="h-10 px-3 rounded-lg bg-surface-container-low text-[13px] outline-none"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[12px] font-semibold">প্রোফাইল ছবি পাথ / URL</label>
                <div className="flex items-center gap-2">
                  <ResilientImage
                    src={profileForm.portraitUrl}
                    alt="Portrait"
                    className="w-10 h-10 rounded-lg object-cover shrink-0"
                  />
                  <input
                    type="text"
                    required
                    value={profileForm.portraitUrl}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, portraitUrl: e.target.value })
                    }
                    className="flex-1 h-10 px-3 rounded-lg bg-surface-container-low text-[13px] outline-none"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setProfileForm({
                        ...profileForm,
                        portraitUrl: '/assets/aistudio/Samiha_db8bc18d.jpg',
                      })
                    }
                    className="h-10 px-3 rounded-lg bg-surface-container-high text-[12px] font-semibold cursor-pointer whitespace-nowrap"
                  >
                    আমার ছবি
                  </button>
                </div>
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[12px] font-semibold">ফোন (Raw &amp; Display)</label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    required
                    value={profileForm.phoneRaw}
                    onChange={(e) => setProfileForm({ ...profileForm, phoneRaw: e.target.value })}
                    className="h-10 px-3 rounded-lg bg-surface-container-low text-[13px] font-mono outline-none"
                  />
                  <input
                    type="text"
                    required
                    value={profileForm.phoneDisplay}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, phoneDisplay: e.target.value })
                    }
                    className="h-10 px-3 rounded-lg bg-surface-container-low text-[13px] font-mono outline-none"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[12px] font-semibold">WhatsApp লিংক</label>
                <input
                  type="text"
                  required
                  value={profileForm.whatsappBase}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, whatsappBase: e.target.value })
                  }
                  className="h-10 px-3 rounded-lg bg-surface-container-low text-[13px] font-mono outline-none"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[12px] font-semibold">হিরো হেডলাইন কোট</label>
              <input
                type="text"
                required
                value={profileForm.heroQuote}
                onChange={(e) => setProfileForm({ ...profileForm, heroQuote: e.target.value })}
                className="h-10 px-3 rounded-lg bg-surface-container-low text-[13px] outline-none"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[12px] font-semibold">হিরো সাবটেক্সট</label>
              <textarea
                rows={2}
                required
                value={profileForm.heroSubtext}
                onChange={(e) => setProfileForm({ ...profileForm, heroSubtext: e.target.value })}
                className="w-full p-3 rounded-lg bg-surface-container-low text-[13px] outline-none resize-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="flex flex-col gap-1">
                <label className="text-[12px] font-semibold">রেসপন্স সময়</label>
                <input
                  type="text"
                  value={profileForm.responseTime}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, responseTime: e.target.value })
                  }
                  className="h-10 px-3 rounded-lg bg-surface-container-low text-[13px] outline-none"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[12px] font-semibold">টার্নঅ্যারাউন্ড</label>
                <input
                  type="text"
                  value={profileForm.turnaroundTime}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, turnaroundTime: e.target.value })
                  }
                  className="h-10 px-3 rounded-lg bg-surface-container-low text-[13px] outline-none"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[12px] font-semibold">সক্রিয় সময়</label>
                <input
                  type="text"
                  value={profileForm.activeHours}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, activeHours: e.target.value })
                  }
                  className="h-10 px-3 rounded-lg bg-surface-container-low text-[13px] outline-none"
                />
              </div>
            </div>
          </section>

          <section className="bg-surface-container-lowest rounded-2xl p-5 shadow-sm border border-outline-variant/30 flex flex-col gap-4">
            <h3 className="text-[16px] font-bold text-on-surface">
              ট্রাস্ট ব্যাজ ও পারফরম্যান্স ম্যাট্রিক্স (হোম পেজ)
            </h3>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <div className="flex flex-col gap-1">
                <label className="text-[12px] font-semibold">ব্যাজ ১ (অভিজ্ঞতা)</label>
                <input
                  type="text"
                  value={profileForm.yearsExp}
                  onChange={(e) => setProfileForm({ ...profileForm, yearsExp: e.target.value })}
                  className="h-9 px-3 rounded-lg bg-surface-container-low text-[12px] outline-none"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[12px] font-semibold">ব্যাজ ২ (প্রজেক্ট)</label>
                <input
                  type="text"
                  value={profileForm.projectsDelivered}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, projectsDelivered: e.target.value })
                  }
                  className="h-9 px-3 rounded-lg bg-surface-container-low text-[12px] outline-none"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[12px] font-semibold">ব্যাজ ৩ (রিপিট রেট)</label>
                <input
                  type="text"
                  value={profileForm.repeatClientRate}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, repeatClientRate: e.target.value })
                  }
                  className="h-9 px-3 rounded-lg bg-surface-container-low text-[12px] outline-none"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[12px] font-semibold">ব্যাজ ৪ (রেটিং ট্যাগ)</label>
                <input
                  type="text"
                  value={profileForm.topRatedLabel}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, topRatedLabel: e.target.value })
                  }
                  className="h-9 px-3 rounded-lg bg-surface-container-low text-[12px] outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2 border-t border-surface-container">
              {[
                { vKey: 'metric1Value' as const, lKey: 'metric1Label' as const, idx: 1 },
                { vKey: 'metric2Value' as const, lKey: 'metric2Label' as const, idx: 2 },
                { vKey: 'metric3Value' as const, lKey: 'metric3Label' as const, idx: 3 },
                { vKey: 'metric4Value' as const, lKey: 'metric4Label' as const, idx: 4 },
              ].map((m) => (
                <div key={m.idx} className="p-3 rounded-xl bg-surface-container-low flex flex-col gap-2">
                  <span className="text-[11px] font-bold text-primary">ম্যাট্রিক্স কার্ড {m.idx}</span>
                  <input
                    type="text"
                    placeholder="মান (যেমন ৫০০k+)"
                    value={profileForm[m.vKey]}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, [m.vKey]: e.target.value })
                    }
                    className="h-9 px-2.5 rounded-lg bg-surface-container-lowest text-[13px] font-bold outline-none"
                  />
                  <input
                    type="text"
                    placeholder="লেবেল"
                    value={profileForm[m.lKey]}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, [m.lKey]: e.target.value })
                    }
                    className="h-9 px-2.5 rounded-lg bg-surface-container-lowest text-[12px] outline-none"
                  />
                </div>
              ))}
            </div>
          </section>

          <section className="bg-surface-container-lowest rounded-2xl p-5 shadow-sm border border-outline-variant/30 flex flex-col gap-4">
            <h3 className="text-[16px] font-bold text-on-surface">হিরো ফিচার্ড কেস স্টাডি কার্ড</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="flex flex-col gap-1">
                <label className="text-[12px] font-semibold">নিশ ব্যাজ</label>
                <input
                  type="text"
                  value={profileForm.featuredCaseNiche}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, featuredCaseNiche: e.target.value })
                  }
                  className="h-10 px-3 rounded-lg bg-surface-container-low text-[13px] outline-none"
                />
              </div>
              <div className="md:col-span-2 flex flex-col gap-1">
                <label className="text-[12px] font-semibold">কেস স্টাডি শিরোনাম</label>
                <input
                  type="text"
                  value={profileForm.featuredCaseTitle}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, featuredCaseTitle: e.target.value })
                  }
                  className="h-10 px-3 rounded-lg bg-surface-container-low text-[13px] outline-none"
                />
              </div>
            </div>
            <textarea
              rows={2}
              value={profileForm.featuredCaseDesc}
              onChange={(e) =>
                setProfileForm({ ...profileForm, featuredCaseDesc: e.target.value })
              }
              className="w-full p-3 rounded-lg bg-surface-container-low text-[13px] outline-none resize-none"
            />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <input
                type="text"
                placeholder="স্ট্যাট ১ লেবেল"
                value={profileForm.featuredCaseStat1Label}
                onChange={(e) =>
                  setProfileForm({ ...profileForm, featuredCaseStat1Label: e.target.value })
                }
                className="h-10 px-3 rounded-lg bg-surface-container-low text-[12px] outline-none"
              />
              <input
                type="text"
                placeholder="স্ট্যাট ১ মান"
                value={profileForm.featuredCaseStat1Value}
                onChange={(e) =>
                  setProfileForm({ ...profileForm, featuredCaseStat1Value: e.target.value })
                }
                className="h-10 px-3 rounded-lg bg-surface-container-low text-[12px] font-bold outline-none"
              />
              <input
                type="text"
                placeholder="স্ট্যাট ২ লেবেল"
                value={profileForm.featuredCaseStat2Label}
                onChange={(e) =>
                  setProfileForm({ ...profileForm, featuredCaseStat2Label: e.target.value })
                }
                className="h-10 px-3 rounded-lg bg-surface-container-low text-[12px] outline-none"
              />
              <input
                type="text"
                placeholder="স্ট্যাট ২ মান"
                value={profileForm.featuredCaseStat2Value}
                onChange={(e) =>
                  setProfileForm({ ...profileForm, featuredCaseStat2Value: e.target.value })
                }
                className="h-10 px-3 rounded-lg bg-surface-container-low text-[12px] font-bold outline-none"
              />
            </div>
          </section>
        </div>
      )}

      {/* 3. Home Page Content */}
      {subTab === 'home' && (
        <section className="bg-surface-container-lowest rounded-2xl p-5 shadow-sm border border-outline-variant/30 flex flex-col gap-4">
          <h3 className="text-[16px] font-bold text-on-surface">হোম পেজ সেকশন হেডিং ও CTA</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <label className="text-[12px] font-semibold">ম্যাট্রিক্স সেকশন শিরোনাম</label>
              <input
                type="text"
                value={frontForm.metricsHeading}
                onChange={(e) => setFrontForm({ ...frontForm, metricsHeading: e.target.value })}
                className="h-10 px-3 rounded-lg bg-surface-container-low text-[13px] outline-none"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[12px] font-semibold">ম্যাট্রিক্স সাবহেডিং</label>
              <input
                type="text"
                value={frontForm.metricsSubheading}
                onChange={(e) => setFrontForm({ ...frontForm, metricsSubheading: e.target.value })}
                className="h-10 px-3 rounded-lg bg-surface-container-low text-[13px] outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex flex-col gap-1">
              <label className="text-[12px] font-semibold">সার্ভিস সেকশন শিরোনাম</label>
              <input
                type="text"
                value={frontForm.servicesHeading}
                onChange={(e) => setFrontForm({ ...frontForm, servicesHeading: e.target.value })}
                className="h-10 px-3 rounded-lg bg-surface-container-low text-[13px] outline-none"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[12px] font-semibold">সার্ভিস সাবহেডিং</label>
              <input
                type="text"
                value={frontForm.servicesSubheading}
                onChange={(e) => setFrontForm({ ...frontForm, servicesSubheading: e.target.value })}
                className="h-10 px-3 rounded-lg bg-surface-container-low text-[13px] outline-none"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[12px] font-semibold">ডানদিকের লিংক টেক্সট</label>
              <input
                type="text"
                value={frontForm.servicesCtaLinkText}
                onChange={(e) =>
                  setFrontForm({ ...frontForm, servicesCtaLinkText: e.target.value })
                }
                className="h-10 px-3 rounded-lg bg-surface-container-low text-[13px] outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <label className="text-[12px] font-semibold">ক্লায়েন্ট মতামত শিরোনাম</label>
              <input
                type="text"
                value={frontForm.testimonialsHeading}
                onChange={(e) =>
                  setFrontForm({ ...frontForm, testimonialsHeading: e.target.value })
                }
                className="h-10 px-3 rounded-lg bg-surface-container-low text-[13px] outline-none"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[12px] font-semibold">ভেরিফাইড ট্যাগ</label>
              <input
                type="text"
                value={frontForm.testimonialsSubheading}
                onChange={(e) =>
                  setFrontForm({ ...frontForm, testimonialsSubheading: e.target.value })
                }
                className="h-10 px-3 rounded-lg bg-surface-container-low text-[13px] outline-none"
              />
            </div>
          </div>

          <div className="pt-3 border-t border-surface-container flex flex-col gap-3">
            <h4 className="text-[14px] font-bold text-primary">হোম বটম CTA ব্যানার</h4>
            <input
              type="text"
              value={frontForm.homeCtaTitle}
              onChange={(e) => setFrontForm({ ...frontForm, homeCtaTitle: e.target.value })}
              placeholder="শিরোনাম"
              className="h-10 px-3 rounded-lg bg-surface-container-low text-[13px] outline-none"
            />
            <textarea
              rows={2}
              value={frontForm.homeCtaDesc}
              onChange={(e) => setFrontForm({ ...frontForm, homeCtaDesc: e.target.value })}
              className="w-full p-3 rounded-lg bg-surface-container-low text-[13px] outline-none resize-none"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                value={frontForm.homeCtaPrimaryBtn}
                onChange={(e) => setFrontForm({ ...frontForm, homeCtaPrimaryBtn: e.target.value })}
                placeholder="WhatsApp বাটন টেক্সট"
                className="h-10 px-3 rounded-lg bg-surface-container-low text-[13px] outline-none"
              />
              <input
                type="text"
                value={frontForm.homeCtaSecondaryBtn}
                onChange={(e) =>
                  setFrontForm({ ...frontForm, homeCtaSecondaryBtn: e.target.value })
                }
                placeholder="ফর্ম বাটন টেক্সট"
                className="h-10 px-3 rounded-lg bg-surface-container-low text-[13px] outline-none"
              />
            </div>
          </div>
        </section>
      )}

      {/* 4. Services Page Copy & Why Choose Me */}
      {subTab === 'services' && (
        <div className="flex flex-col gap-5">
          <section className="bg-surface-container-lowest rounded-2xl p-5 shadow-sm border border-outline-variant/30 flex flex-col gap-4">
            <h3 className="text-[16px] font-bold text-on-surface">সার্ভিস পেজ হেডার ও ব্যানার</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="টপ ব্যাজ"
                value={frontForm.servicesTopBadge}
                onChange={(e) => setFrontForm({ ...frontForm, servicesTopBadge: e.target.value })}
                className="h-10 px-3 rounded-lg bg-surface-container-low text-[13px] outline-none"
              />
              <input
                type="text"
                placeholder="টপ ট্যাগ (যেমন রিভিশন ফ্রি)"
                value={frontForm.servicesTopTag}
                onChange={(e) => setFrontForm({ ...frontForm, servicesTopTag: e.target.value })}
                className="h-10 px-3 rounded-lg bg-surface-container-low text-[13px] outline-none"
              />
            </div>
            <input
              type="text"
              placeholder="পেজ টাইটেল"
              value={frontForm.servicesPageTitle}
              onChange={(e) => setFrontForm({ ...frontForm, servicesPageTitle: e.target.value })}
              className="h-10 px-3 rounded-lg bg-surface-container-low text-[13px] font-bold outline-none"
            />
            <textarea
              rows={2}
              value={frontForm.servicesPageSubtitle}
              onChange={(e) => setFrontForm({ ...frontForm, servicesPageSubtitle: e.target.value })}
              className="w-full p-3 rounded-lg bg-surface-container-low text-[13px] outline-none resize-none"
            />
          </section>

          <section className="bg-surface-container-lowest rounded-2xl p-5 shadow-sm border border-outline-variant/30 flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <label className="text-[12px] font-semibold">সেকশন শিরোনাম (&quot;Why Choose Me&quot;)</label>
              <input
                type="text"
                value={frontForm.whyHeading}
                onChange={(e) => setFrontForm({ ...frontForm, whyHeading: e.target.value })}
                className="h-10 px-3 rounded-lg bg-surface-container-low text-[13px] font-bold outline-none"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {[
                { iKey: 'why1Icon' as const, tKey: 'why1Title' as const, dKey: 'why1Desc' as const, n: 1 },
                { iKey: 'why2Icon' as const, tKey: 'why2Title' as const, dKey: 'why2Desc' as const, n: 2 },
                { iKey: 'why3Icon' as const, tKey: 'why3Title' as const, dKey: 'why3Desc' as const, n: 3 },
              ].map((card) => (
                <div key={card.n} className="p-3.5 rounded-xl bg-surface-container-low flex flex-col gap-2">
                  <span className="text-[11px] font-bold text-primary">কার্ড {card.n}</span>
                  <input
                    type="text"
                    placeholder="Material Icon"
                    value={frontForm[card.iKey]}
                    onChange={(e) => setFrontForm({ ...frontForm, [card.iKey]: e.target.value })}
                    className="h-9 px-2.5 rounded-lg bg-surface-container-lowest text-[12px] font-mono outline-none"
                  />
                  <input
                    type="text"
                    placeholder="শিরোনাম"
                    value={frontForm[card.tKey]}
                    onChange={(e) => setFrontForm({ ...frontForm, [card.tKey]: e.target.value })}
                    className="h-9 px-2.5 rounded-lg bg-surface-container-lowest text-[13px] font-semibold outline-none"
                  />
                  <textarea
                    rows={3}
                    placeholder="বিবরণ"
                    value={frontForm[card.dKey]}
                    onChange={(e) => setFrontForm({ ...frontForm, [card.dKey]: e.target.value })}
                    className="w-full p-2.5 rounded-lg bg-surface-container-lowest text-[12px] outline-none resize-none"
                  />
                </div>
              ))}
            </div>
          </section>

          <section className="bg-surface-container-lowest rounded-2xl p-5 shadow-sm border border-outline-variant/30 flex flex-col gap-3">
            <h3 className="text-[16px] font-bold text-on-surface">কাস্টম ডিল ব্যানার (নিচের অংশ)</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="কিকার (Custom Deal)"
                value={frontForm.customDealKicker}
                onChange={(e) => setFrontForm({ ...frontForm, customDealKicker: e.target.value })}
                className="h-10 px-3 rounded-lg bg-surface-container-low text-[13px] outline-none"
              />
              <input
                type="text"
                placeholder="শিরোনাম"
                value={frontForm.customDealTitle}
                onChange={(e) => setFrontForm({ ...frontForm, customDealTitle: e.target.value })}
                className="h-10 px-3 rounded-lg bg-surface-container-low text-[13px] font-bold outline-none"
              />
            </div>
            <textarea
              rows={2}
              value={frontForm.customDealDesc}
              onChange={(e) => setFrontForm({ ...frontForm, customDealDesc: e.target.value })}
              className="w-full p-3 rounded-lg bg-surface-container-low text-[13px] outline-none resize-none"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                value={frontForm.customDealWaBtn}
                onChange={(e) => setFrontForm({ ...frontForm, customDealWaBtn: e.target.value })}
                className="h-10 px-3 rounded-lg bg-surface-container-low text-[13px] outline-none"
              />
              <input
                type="text"
                value={frontForm.customDealCallBtn}
                onChange={(e) => setFrontForm({ ...frontForm, customDealCallBtn: e.target.value })}
                className="h-10 px-3 rounded-lg bg-surface-container-low text-[13px] outline-none"
              />
            </div>
          </section>
        </div>
      )}

      {/* 5. Samples Page Copy & ROI Dossier */}
      {subTab === 'samples' && (
        <div className="flex flex-col gap-5">
          <section className="bg-surface-container-lowest rounded-2xl p-5 shadow-sm border border-outline-variant/30 flex flex-col gap-3">
            <h3 className="text-[16px] font-bold text-on-surface">স্যাম্পল পেজ হেডার</h3>
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                value={frontForm.samplesBadge}
                onChange={(e) => setFrontForm({ ...frontForm, samplesBadge: e.target.value })}
                className="h-10 px-3 rounded-lg bg-surface-container-low text-[13px] outline-none"
              />
              <input
                type="text"
                value={frontForm.samplesUpdateTag}
                onChange={(e) => setFrontForm({ ...frontForm, samplesUpdateTag: e.target.value })}
                className="h-10 px-3 rounded-lg bg-surface-container-low text-[13px] outline-none"
              />
            </div>
            <input
              type="text"
              value={frontForm.samplesPageTitle}
              onChange={(e) => setFrontForm({ ...frontForm, samplesPageTitle: e.target.value })}
              className="h-10 px-3 rounded-lg bg-surface-container-low text-[13px] font-bold outline-none"
            />
            <textarea
              rows={2}
              value={frontForm.samplesPageSubtitle}
              onChange={(e) => setFrontForm({ ...frontForm, samplesPageSubtitle: e.target.value })}
              className="w-full p-3 rounded-lg bg-surface-container-low text-[13px] outline-none resize-none"
            />
          </section>

          <section className="bg-surface-container-lowest rounded-2xl p-5 shadow-sm border border-outline-variant/30 flex flex-col gap-3">
            <h3 className="text-[16px] font-bold text-on-surface">র‍্যাঙ্কিং ও ROI ডোসিয়ার কার্ড (ডার্ক ব্যানার)</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <input
                type="text"
                placeholder="কিকার"
                value={frontForm.dossierKicker}
                onChange={(e) => setFrontForm({ ...frontForm, dossierKicker: e.target.value })}
                className="h-10 px-3 rounded-lg bg-surface-container-low text-[13px] outline-none"
              />
              <input
                type="text"
                placeholder="শিরোনাম"
                value={frontForm.dossierTitle}
                onChange={(e) => setFrontForm({ ...frontForm, dossierTitle: e.target.value })}
                className="h-10 px-3 rounded-lg bg-surface-container-low text-[13px] font-bold outline-none"
              />
              <input
                type="text"
                placeholder="ডানপাশের ট্যাগ (Q1 Data)"
                value={frontForm.dossierTag}
                onChange={(e) => setFrontForm({ ...frontForm, dossierTag: e.target.value })}
                className="h-10 px-3 rounded-lg bg-surface-container-low text-[13px] outline-none"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="p-3 rounded-xl bg-surface-container-low flex flex-col gap-2">
                <span className="text-[11px] font-bold text-primary">ডোসিয়ার বক্স ১</span>
                <input
                  type="text"
                  value={frontForm.dossierStat1Label}
                  onChange={(e) => setFrontForm({ ...frontForm, dossierStat1Label: e.target.value })}
                  className="h-9 px-2.5 rounded-lg bg-surface-container-lowest text-[12px] outline-none"
                />
                <input
                  type="text"
                  value={frontForm.dossierStat1Value}
                  onChange={(e) => setFrontForm({ ...frontForm, dossierStat1Value: e.target.value })}
                  className="h-9 px-2.5 rounded-lg bg-surface-container-lowest text-[14px] font-bold outline-none"
                />
                <input
                  type="text"
                  value={frontForm.dossierStat1Desc}
                  onChange={(e) => setFrontForm({ ...frontForm, dossierStat1Desc: e.target.value })}
                  className="h-9 px-2.5 rounded-lg bg-surface-container-lowest text-[12px] outline-none"
                />
              </div>
              <div className="p-3 rounded-xl bg-surface-container-low flex flex-col gap-2">
                <span className="text-[11px] font-bold text-secondary">ডোসিয়ার বক্স ২</span>
                <input
                  type="text"
                  value={frontForm.dossierStat2Label}
                  onChange={(e) => setFrontForm({ ...frontForm, dossierStat2Label: e.target.value })}
                  className="h-9 px-2.5 rounded-lg bg-surface-container-lowest text-[12px] outline-none"
                />
                <input
                  type="text"
                  value={frontForm.dossierStat2Value}
                  onChange={(e) => setFrontForm({ ...frontForm, dossierStat2Value: e.target.value })}
                  className="h-9 px-2.5 rounded-lg bg-surface-container-lowest text-[14px] font-bold outline-none"
                />
                <input
                  type="text"
                  value={frontForm.dossierStat2Desc}
                  onChange={(e) => setFrontForm({ ...frontForm, dossierStat2Desc: e.target.value })}
                  className="h-9 px-2.5 rounded-lg bg-surface-container-lowest text-[12px] outline-none"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                value={frontForm.dossierFooterLeft}
                onChange={(e) => setFrontForm({ ...frontForm, dossierFooterLeft: e.target.value })}
                className="h-10 px-3 rounded-lg bg-surface-container-low text-[12px] outline-none"
              />
              <input
                type="text"
                value={frontForm.dossierFooterRight}
                onChange={(e) => setFrontForm({ ...frontForm, dossierFooterRight: e.target.value })}
                className="h-10 px-3 rounded-lg bg-surface-container-low text-[12px] outline-none"
              />
            </div>
          </section>

          <section className="bg-surface-container-lowest rounded-2xl p-5 shadow-sm border border-outline-variant/30 flex flex-col gap-3">
            <h3 className="text-[16px] font-bold text-on-surface">স্যাম্পল পেজ বটম CTA বক্স</h3>
            <input
              type="text"
              value={frontForm.samplesCtaTitle}
              onChange={(e) => setFrontForm({ ...frontForm, samplesCtaTitle: e.target.value })}
              className="h-10 px-3 rounded-lg bg-surface-container-low text-[13px] font-bold outline-none"
            />
            <textarea
              rows={2}
              value={frontForm.samplesCtaDesc}
              onChange={(e) => setFrontForm({ ...frontForm, samplesCtaDesc: e.target.value })}
              className="w-full p-3 rounded-lg bg-surface-container-low text-[13px] outline-none resize-none"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <input
                type="text"
                value={frontForm.samplesCtaBtn}
                onChange={(e) => setFrontForm({ ...frontForm, samplesCtaBtn: e.target.value })}
                className="h-10 px-3 rounded-lg bg-surface-container-low text-[13px] outline-none"
              />
              <input
                type="text"
                value={frontForm.samplesCtaReplyNote}
                onChange={(e) => setFrontForm({ ...frontForm, samplesCtaReplyNote: e.target.value })}
                className="h-10 px-3 rounded-lg bg-surface-container-low text-[13px] outline-none"
              />
            </div>
          </section>
        </div>
      )}

      {/* 6. Contact Page Copy & Process Steps */}
      {subTab === 'contact' && (
        <div className="flex flex-col gap-5">
          <section className="bg-surface-container-lowest rounded-2xl p-5 shadow-sm border border-outline-variant/30 flex flex-col gap-3">
            <h3 className="text-[16px] font-bold text-on-surface">যোগাযোগ পেজ হেডার ও বায়ো</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="এভেইলেবিলিটি ব্যাজ"
                value={frontForm.contactAvailBadge}
                onChange={(e) => setFrontForm({ ...frontForm, contactAvailBadge: e.target.value })}
                className="h-10 px-3 rounded-lg bg-surface-container-low text-[13px] outline-none"
              />
              <input
                type="text"
                placeholder="বায়ো শর্ট লাইন"
                value={frontForm.contactBioLine}
                onChange={(e) => setFrontForm({ ...frontForm, contactBioLine: e.target.value })}
                className="h-10 px-3 rounded-lg bg-surface-container-low text-[13px] outline-none"
              />
            </div>
            <input
              type="text"
              value={frontForm.contactPageTitle}
              onChange={(e) => setFrontForm({ ...frontForm, contactPageTitle: e.target.value })}
              className="h-10 px-3 rounded-lg bg-surface-container-low text-[13px] font-bold outline-none"
            />
            <textarea
              rows={2}
              value={frontForm.contactPageSubtitle}
              onChange={(e) => setFrontForm({ ...frontForm, contactPageSubtitle: e.target.value })}
              className="w-full p-3 rounded-lg bg-surface-container-low text-[13px] outline-none resize-none"
            />
          </section>

          <section className="bg-surface-container-lowest rounded-2xl p-5 shadow-sm border border-outline-variant/30 flex flex-col gap-3">
            <h3 className="text-[16px] font-bold text-on-surface">ইনস্ট্যান্ট WhatsApp ও কল কার্ড</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-3.5 rounded-xl bg-surface-container-low flex flex-col gap-2">
                <span className="text-[12px] font-bold text-primary">WhatsApp কার্ড</span>
                <input
                  type="text"
                  value={frontForm.waCardTitle}
                  onChange={(e) => setFrontForm({ ...frontForm, waCardTitle: e.target.value })}
                  className="h-9 px-2.5 rounded-lg bg-surface-container-lowest text-[13px] font-semibold outline-none"
                />
                <input
                  type="text"
                  value={frontForm.waCardSubtitle}
                  onChange={(e) => setFrontForm({ ...frontForm, waCardSubtitle: e.target.value })}
                  className="h-9 px-2.5 rounded-lg bg-surface-container-lowest text-[12px] outline-none"
                />
                <textarea
                  rows={2}
                  value={frontForm.waCardDesc}
                  onChange={(e) => setFrontForm({ ...frontForm, waCardDesc: e.target.value })}
                  className="w-full p-2.5 rounded-lg bg-surface-container-lowest text-[12px] outline-none resize-none"
                />
                <input
                  type="text"
                  value={frontForm.waCardBtn}
                  onChange={(e) => setFrontForm({ ...frontForm, waCardBtn: e.target.value })}
                  className="h-9 px-2.5 rounded-lg bg-surface-container-lowest text-[12px] outline-none"
                />
              </div>

              <div className="p-3.5 rounded-xl bg-surface-container-low flex flex-col gap-2">
                <span className="text-[12px] font-bold text-secondary">ফোন কল কার্ড</span>
                <input
                  type="text"
                  value={frontForm.callCardTitle}
                  onChange={(e) => setFrontForm({ ...frontForm, callCardTitle: e.target.value })}
                  className="h-9 px-2.5 rounded-lg bg-surface-container-lowest text-[13px] font-semibold outline-none"
                />
                <textarea
                  rows={3}
                  value={frontForm.callCardDesc}
                  onChange={(e) => setFrontForm({ ...frontForm, callCardDesc: e.target.value })}
                  className="w-full p-2.5 rounded-lg bg-surface-container-lowest text-[12px] outline-none resize-none"
                />
                <input
                  type="text"
                  value={frontForm.callCardBtn}
                  onChange={(e) => setFrontForm({ ...frontForm, callCardBtn: e.target.value })}
                  className="h-9 px-2.5 rounded-lg bg-surface-container-lowest text-[12px] outline-none"
                />
              </div>
            </div>
          </section>

          <section className="bg-surface-container-lowest rounded-2xl p-5 shadow-sm border border-outline-variant/30 flex flex-col gap-4">
            <h3 className="text-[16px] font-bold text-on-surface">
              ইনকোয়ারি ফর্ম ও কাজের ৩টি ধাপ (Process Steps)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="ফর্ম শিরোনাম"
                value={frontForm.inquiryTitle}
                onChange={(e) => setFrontForm({ ...frontForm, inquiryTitle: e.target.value })}
                className="h-10 px-3 rounded-lg bg-surface-container-low text-[13px] font-bold outline-none"
              />
              <input
                type="text"
                placeholder="ফর্ম সাবমিট বাটন টেক্সট"
                value={frontForm.inquiryBtnLabel}
                onChange={(e) => setFrontForm({ ...frontForm, inquiryBtnLabel: e.target.value })}
                className="h-10 px-3 rounded-lg bg-surface-container-low text-[13px] outline-none"
              />
            </div>
            <input
              type="text"
              placeholder="ফর্ম সাবটাইটেল"
              value={frontForm.inquirySubtitle}
              onChange={(e) => setFrontForm({ ...frontForm, inquirySubtitle: e.target.value })}
              className="h-10 px-3 rounded-lg bg-surface-container-low text-[13px] outline-none"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 border-t border-surface-container">
              <input
                type="text"
                placeholder="প্রসেস সেকশন হেডিং"
                value={frontForm.processHeading}
                onChange={(e) => setFrontForm({ ...frontForm, processHeading: e.target.value })}
                className="h-10 px-3 rounded-lg bg-surface-container-low text-[13px] font-bold outline-none"
              />
              <input
                type="text"
                placeholder="FAQ সেকশন হেডিং"
                value={frontForm.faqHeading}
                onChange={(e) => setFrontForm({ ...frontForm, faqHeading: e.target.value })}
                className="h-10 px-3 rounded-lg bg-surface-container-low text-[13px] font-bold outline-none"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {[
                { n: 'step1Num' as const, t: 'step1Title' as const, s: 'step1Sub' as const, idx: 1 },
                { n: 'step2Num' as const, t: 'step2Title' as const, s: 'step2Sub' as const, idx: 2 },
                { n: 'step3Num' as const, t: 'step3Title' as const, s: 'step3Sub' as const, idx: 3 },
              ].map((st) => (
                <div key={st.idx} className="p-3 rounded-xl bg-surface-container-low flex flex-col gap-2">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={frontForm[st.n]}
                      onChange={(e) => setFrontForm({ ...frontForm, [st.n]: e.target.value })}
                      className="w-12 h-9 px-2 rounded-lg bg-surface-container-lowest text-[13px] font-bold text-center outline-none"
                    />
                    <input
                      type="text"
                      value={frontForm[st.t]}
                      onChange={(e) => setFrontForm({ ...frontForm, [st.t]: e.target.value })}
                      className="flex-1 h-9 px-2.5 rounded-lg bg-surface-container-lowest text-[13px] font-semibold outline-none"
                    />
                  </div>
                  <input
                    type="text"
                    value={frontForm[st.s]}
                    onChange={(e) => setFrontForm({ ...frontForm, [st.s]: e.target.value })}
                    className="h-9 px-2.5 rounded-lg bg-surface-container-lowest text-[12px] outline-none"
                  />
                </div>
              ))}
            </div>
          </section>
        </div>
      )}
    </form>
  );
}
