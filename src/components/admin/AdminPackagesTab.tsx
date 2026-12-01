import { useState, type FormEvent } from 'react';
import { removeServicePackage, saveServicePackage } from '../../lib/firestoreService';
import type { ServicePackageRecord, ServiceTypeKey } from '../../types';

interface AdminPackagesTabProps {
  packages: ServicePackageRecord[];
}

const EMPTY_FORM: Omit<ServicePackageRecord, 'id' | 'createdAt' | 'updatedAt'> = {
  serviceKey: 'seo',
  orderIndex: 0,
  icon: 'article',
  kicker: 'New Content Package',
  title: '',
  description: '',
  deliverablesTitle: 'প্যাকেজে যা যা পাচ্ছেন:',
  deliverables: [],
  featuredRibbon: '',
  standardLabel: 'স্ট্যান্ডার্ড প্যাকেজ',
  standardSublabel: 'ডেলিভারি: ৪৮ ঘণ্টা',
  standardBdt: '৳১,৫০০',
  standardUsd: '$২০',
  standardUnitLabel: 'প্রতি প্রজেক্ট',
  bundleLabel: '',
  bundleSublabel: '',
  bundleBdt: '',
  bundleUsd: '',
  bundleUnitLabel: '',
  bundleBadgeText: '',
  isCustomQuote: false,
  customQuoteTitle: 'প্রজেক্ট ভিত্তিক রেট',
  customQuoteSubtitle: 'শব্দ সংখ্যা ও রিকোয়ারমেন্ট অনুসারে',
  customQuoteBadge: 'কাস্টম কোট',
  ctaLabel: 'এই প্যাকেজ অর্ডার করুন',
  whatsappText: 'Hello! I want to inquire about this service package.',
  isActive: true,
};

export function AdminPackagesTab({ packages }: AdminPackagesTabProps) {
  const [editingPkg, setEditingPkg] = useState<ServicePackageRecord | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [deliverablesText, setDeliverablesText] = useState('');
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const openCreate = () => {
    setEditingPkg(null);
    setIsCreating(true);
    setForm({ ...EMPTY_FORM, orderIndex: packages.length });
    setDeliverablesText('');
  };

  const openEdit = (pkg: ServicePackageRecord) => {
    setIsCreating(false);
    setEditingPkg(pkg);
    setForm({
      serviceKey: pkg.serviceKey,
      orderIndex: pkg.orderIndex,
      icon: pkg.icon,
      kicker: pkg.kicker,
      title: pkg.title,
      description: pkg.description,
      deliverablesTitle: pkg.deliverablesTitle || 'প্যাকেজে যা যা পাচ্ছেন:',
      deliverables: pkg.deliverables || [],
      featuredRibbon: pkg.featuredRibbon || '',
      standardLabel: pkg.standardLabel || '',
      standardSublabel: pkg.standardSublabel || '',
      standardBdt: pkg.standardBdt || '',
      standardUsd: pkg.standardUsd || '',
      standardUnitLabel: pkg.standardUnitLabel || '',
      bundleLabel: pkg.bundleLabel || '',
      bundleSublabel: pkg.bundleSublabel || '',
      bundleBdt: pkg.bundleBdt || '',
      bundleUsd: pkg.bundleUsd || '',
      bundleUnitLabel: pkg.bundleUnitLabel || '',
      bundleBadgeText: pkg.bundleBadgeText || '',
      isCustomQuote: !!pkg.isCustomQuote,
      customQuoteTitle: pkg.customQuoteTitle || '',
      customQuoteSubtitle: pkg.customQuoteSubtitle || '',
      customQuoteBadge: pkg.customQuoteBadge || '',
      ctaLabel: pkg.ctaLabel,
      whatsappText: pkg.whatsappText,
      isActive: pkg.isActive,
    });
    setDeliverablesText((pkg.deliverables || []).join('\n'));
  };

  const closeModal = () => {
    setEditingPkg(null);
    setIsCreating(false);
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    setSaving(true);
    try {
      const deliverables = deliverablesText
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean)
        .slice(0, 12);

      await saveServicePackage(
        { ...form, deliverables },
        editingPkg?.id,
        editingPkg?.createdAt
      );
      closeModal();
      setFeedback('সার্ভিস প্যাকেজ সেভ হয়েছে।');
      setTimeout(() => setFeedback(null), 2500);
    } finally {
      setSaving(false);
    }
  };

  const handleToggleActive = async (pkg: ServicePackageRecord) => {
    await saveServicePackage({ ...pkg, isActive: !pkg.isActive }, pkg.id, pkg.createdAt);
    setFeedback(pkg.isActive ? 'প্যাকেজটি হাইড করা হয়েছে।' : 'প্যাকেজটি লাইভ করা হয়েছে।');
    setTimeout(() => setFeedback(null), 2500);
  };

  const handleDelete = async (id: string) => {
    await removeServicePackage(id);
    closeModal();
    setFeedback('প্যাকেজটি ডিলিট করা হয়েছে।');
    setTimeout(() => setFeedback(null), 2500);
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-[18px] font-bold text-on-surface">সার্ভিস ও প্রাইসিং প্যাকেজ</h2>
          <p className="text-[13px] text-on-surface-variant">
            এখান থেকে নতুন সার্ভিস যোগ করুন, BDT/USD মূল্য পরিবর্তন করুন বা প্যাকেজ আপডেট করুন।
          </p>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="h-11 px-4 rounded-xl bg-primary-container text-on-primary font-semibold text-[13px] flex items-center gap-1.5 shadow-sm hover:opacity-95 cursor-pointer whitespace-nowrap"
        >
          <span className="material-symbols-outlined text-[18px]">add</span>
          <span>নতুন প্যাকেজ যোগ করুন</span>
        </button>
      </div>

      {feedback && (
        <div
          role="status"
          className="px-4 py-2.5 rounded-xl bg-primary/10 text-primary text-[13px] font-semibold flex items-center gap-2"
        >
          <span className="material-symbols-outlined text-[18px]">check_circle</span>
          <span>{feedback}</span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {packages.map((pkg) => (
          <div
            key={pkg.id}
            className={`bg-surface-container-lowest rounded-2xl p-4 shadow-sm border border-outline-variant/30 flex flex-col justify-between gap-3 ${
              !pkg.isActive ? 'opacity-65' : ''
            }`}
          >
            <div className="flex flex-col gap-2">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[20px]">{pkg.icon}</span>
                  </div>
                  <div>
                    <span className="text-[11px] font-bold uppercase text-secondary block">
                      {pkg.kicker}
                    </span>
                    <h3 className="text-[16px] font-bold text-on-surface">{pkg.title}</h3>
                  </div>
                </div>
                <span
                  className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                    pkg.isActive
                      ? 'bg-primary-container/20 text-on-primary-container'
                      : 'bg-surface-container text-on-surface-variant'
                  }`}
                >
                  {pkg.isActive ? 'সক্রিয়' : 'হাইড করা'}
                </span>
              </div>

              <p className="text-[13px] text-on-surface-variant line-clamp-2">{pkg.description}</p>

              <div className="flex flex-wrap items-center gap-2 text-[12px] font-semibold text-on-surface bg-surface-container-low p-2.5 rounded-xl tabular-nums">
                {pkg.isCustomQuote ? (
                  <span>{pkg.customQuoteBadge || 'কাস্টম কোট'}</span>
                ) : (
                  <>
                    <span>{pkg.standardBdt}</span>
                    <span aria-hidden="true">/</span>
                    <span>{pkg.standardUsd}</span>
                    {pkg.bundleBdt && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-primary">
                          বান্ডেল: {pkg.bundleBdt} ({pkg.bundleUsd})
                        </span>
                      </>
                    )}
                  </>
                )}
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 pt-2 border-t border-surface-container">
              <button
                type="button"
                onClick={() => void handleToggleActive(pkg)}
                className="h-9 px-3 rounded-lg bg-surface-container-low hover:bg-surface-container text-[12px] font-semibold text-on-surface-variant cursor-pointer"
              >
                {pkg.isActive ? 'হাইড করুন' : 'পাবলিশ করুন'}
              </button>
              <button
                type="button"
                onClick={() => openEdit(pkg)}
                className="h-9 px-3.5 rounded-lg bg-secondary text-on-secondary text-[12px] font-semibold inline-flex items-center gap-1 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[16px]">edit</span>
                <span>এডিট করুন</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Create / Edit Package Modal */}
      {(isCreating || editingPkg) && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
          className="fixed inset-0 z-50 bg-on-surface/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
        >
          <form
            onSubmit={handleSave}
            className="bg-surface-container-lowest w-full max-w-2xl rounded-t-3xl sm:rounded-2xl p-5 shadow-2xl flex flex-col gap-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between pb-3 border-b border-surface-container">
              <h3 className="text-[18px] font-bold text-on-surface">
                {isCreating ? 'নতুন সার্ভিস প্যাকেজ তৈরি করুন' : 'প্যাকেজ এডিট করুন'}
              </h3>
              <button
                type="button"
                onClick={closeModal}
                className="w-9 h-9 rounded-full bg-surface-container-high flex items-center justify-center cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="sm:col-span-2 flex flex-col gap-1">
                <label className="text-[12px] font-semibold">প্যাকেজের শিরোনাম *</label>
                <input
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="উদা: SEO আর্টিকেল ও ব্লগ পোস্ট"
                  className="h-11 px-3 rounded-lg bg-surface-container-low text-[13px] outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[12px] font-semibold">ক্যাটাগরি কী</label>
                <select
                  value={form.serviceKey}
                  onChange={(e) =>
                    setForm({ ...form, serviceKey: e.target.value as ServiceTypeKey })
                  }
                  className="h-11 px-3 rounded-lg bg-surface-container-low text-[13px] outline-none"
                >
                  <option value="seo">seo</option>
                  <option value="web-copy">web-copy</option>
                  <option value="social">social</option>
                  <option value="technical">technical</option>
                  <option value="other">other</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="flex flex-col gap-1">
                <label className="text-[12px] font-semibold">সাব-ট্যাগ (Kicker) *</label>
                <input
                  type="text"
                  required
                  value={form.kicker}
                  onChange={(e) => setForm({ ...form, kicker: e.target.value })}
                  className="h-11 px-3 rounded-lg bg-surface-container-low text-[13px] outline-none"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[12px] font-semibold">রিবন ব্যাজ (ঐচ্ছিক)</label>
                <input
                  type="text"
                  value={form.featuredRibbon || ''}
                  onChange={(e) => setForm({ ...form, featuredRibbon: e.target.value })}
                  placeholder="উদা: সবচেয়ে জনপ্রিয়"
                  className="h-11 px-3 rounded-lg bg-surface-container-low text-[13px] outline-none"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[12px] font-semibold">আইকন (Material Symbol)</label>
                <input
                  type="text"
                  required
                  value={form.icon}
                  onChange={(e) => setForm({ ...form, icon: e.target.value })}
                  placeholder="article / web / share_reviews"
                  className="h-11 px-3 rounded-lg bg-surface-container-low text-[13px] font-mono outline-none"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[12px] font-semibold">বিস্তারিত বিবরণ *</label>
              <textarea
                rows={2}
                required
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="w-full p-3 rounded-lg bg-surface-container-low text-[13px] outline-none resize-none"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[12px] font-semibold">
                ডেলিভারেবলস তালিকা (প্রতি লাইনে একটি করে পয়েন্ট)
              </label>
              <textarea
                rows={4}
                value={deliverablesText}
                onChange={(e) => setDeliverablesText(e.target.value)}
                placeholder="ইন-ডেপথ কিওয়ার্ড রিসার্চ&#10;সার্ফার এসইও অপ্টিমাইজড"
                className="w-full p-3 rounded-lg bg-surface-container-low text-[13px] outline-none"
              />
            </div>

            <div className="flex items-center gap-2">
              <input
                id="isCustomQuoteToggle"
                type="checkbox"
                checked={!!form.isCustomQuote}
                onChange={(e) => setForm({ ...form, isCustomQuote: e.target.checked })}
                className="w-4 h-4 accent-primary"
              />
              <label htmlFor="isCustomQuoteToggle" className="text-[13px] font-semibold">
                এটি কাস্টম কোট (Custom Quote) ভিত্তিক প্যাকেজ
              </label>
            </div>

            {form.isCustomQuote ? (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3 rounded-xl bg-surface-container-low">
                <input
                  type="text"
                  value={form.customQuoteTitle || ''}
                  onChange={(e) => setForm({ ...form, customQuoteTitle: e.target.value })}
                  placeholder="শিরোনাম (প্রজেক্ট ভিত্তিক রেট)"
                  className="h-10 px-3 rounded-lg bg-surface-container-lowest text-[13px] outline-none"
                />
                <input
                  type="text"
                  value={form.customQuoteSubtitle || ''}
                  onChange={(e) => setForm({ ...form, customQuoteSubtitle: e.target.value })}
                  placeholder="সাবটাইটেল"
                  className="h-10 px-3 rounded-lg bg-surface-container-lowest text-[13px] outline-none"
                />
                <input
                  type="text"
                  value={form.customQuoteBadge || ''}
                  onChange={(e) => setForm({ ...form, customQuoteBadge: e.target.value })}
                  placeholder="ব্যাজ (কাস্টম কোট)"
                  className="h-10 px-3 rounded-lg bg-surface-container-lowest text-[13px] outline-none"
                />
              </div>
            ) : (
              <div className="flex flex-col gap-3 p-3 rounded-xl bg-surface-container-low">
                <span className="text-[12px] font-bold text-on-surface">টিয়ার ১ (স্ট্যান্ডার্ড রেট)</span>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                  <input
                    type="text"
                    value={form.standardLabel || ''}
                    onChange={(e) => setForm({ ...form, standardLabel: e.target.value })}
                    placeholder="লেবেল"
                    className="col-span-2 h-10 px-2.5 rounded-lg bg-surface-container-lowest text-[12px] outline-none"
                  />
                  <input
                    type="text"
                    value={form.standardBdt || ''}
                    onChange={(e) => setForm({ ...form, standardBdt: e.target.value })}
                    placeholder="৳১,৫০০"
                    className="h-10 px-2.5 rounded-lg bg-surface-container-lowest text-[12px] outline-none"
                  />
                  <input
                    type="text"
                    value={form.standardUsd || ''}
                    onChange={(e) => setForm({ ...form, standardUsd: e.target.value })}
                    placeholder="$২০"
                    className="h-10 px-2.5 rounded-lg bg-surface-container-lowest text-[12px] outline-none"
                  />
                  <input
                    type="text"
                    value={form.standardUnitLabel || ''}
                    onChange={(e) => setForm({ ...form, standardUnitLabel: e.target.value })}
                    placeholder="প্রতি আর্টিকেল"
                    className="h-10 px-2.5 rounded-lg bg-surface-container-lowest text-[12px] outline-none"
                  />
                </div>
                <input
                  type="text"
                  value={form.standardSublabel || ''}
                  onChange={(e) => setForm({ ...form, standardSublabel: e.target.value })}
                  placeholder="ডেলিভারি সময় (উদা: ডেলিভারি: ৪৮ ঘণ্টার মধ্যে)"
                  className="h-10 px-2.5 rounded-lg bg-surface-container-lowest text-[12px] outline-none"
                />

                <span className="text-[12px] font-bold text-primary mt-1">
                  টিয়ার ২ (মাসিক / বান্ডেল রেট — ঐচ্ছিক)
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                  <input
                    type="text"
                    value={form.bundleLabel || ''}
                    onChange={(e) => setForm({ ...form, bundleLabel: e.target.value })}
                    placeholder="বান্ডেল লেবেল"
                    className="col-span-2 h-10 px-2.5 rounded-lg bg-surface-container-lowest text-[12px] outline-none"
                  />
                  <input
                    type="text"
                    value={form.bundleBdt || ''}
                    onChange={(e) => setForm({ ...form, bundleBdt: e.target.value })}
                    placeholder="৳১২,০০০"
                    className="h-10 px-2.5 rounded-lg bg-surface-container-lowest text-[12px] outline-none"
                  />
                  <input
                    type="text"
                    value={form.bundleUsd || ''}
                    onChange={(e) => setForm({ ...form, bundleUsd: e.target.value })}
                    placeholder="$১৫০"
                    className="h-10 px-2.5 rounded-lg bg-surface-container-lowest text-[12px] outline-none"
                  />
                  <input
                    type="text"
                    value={form.bundleBadgeText || ''}
                    onChange={(e) => setForm({ ...form, bundleBadgeText: e.target.value })}
                    placeholder="২০% ছাড়"
                    className="h-10 px-2.5 rounded-lg bg-surface-container-lowest text-[12px] outline-none"
                  />
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="flex flex-col gap-1">
                <label className="text-[12px] font-semibold">বাটন টেক্সট *</label>
                <input
                  type="text"
                  required
                  value={form.ctaLabel}
                  onChange={(e) => setForm({ ...form, ctaLabel: e.target.value })}
                  className="h-10 px-3 rounded-lg bg-surface-container-low text-[13px] outline-none"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[12px] font-semibold">অর্ডার পজিশন (Order)</label>
                <input
                  type="number"
                  min={0}
                  value={form.orderIndex}
                  onChange={(e) => setForm({ ...form, orderIndex: Number(e.target.value) || 0 })}
                  className="h-10 px-3 rounded-lg bg-surface-container-low text-[13px] outline-none tabular-nums"
                />
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 pt-3 border-t border-surface-container">
              {editingPkg ? (
                <button
                  type="button"
                  onClick={() => void handleDelete(editingPkg.id)}
                  className="h-10 px-3.5 rounded-xl bg-error-container text-on-error-container text-[13px] font-semibold cursor-pointer"
                >
                  ডিলিট করুন
                </button>
              ) : (
                <span />
              )}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={closeModal}
                  className="h-10 px-4 rounded-xl bg-surface-container-high text-[13px] font-semibold cursor-pointer"
                >
                  বাতিল
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="h-10 px-5 rounded-xl bg-primary-container text-on-primary text-[13px] font-semibold cursor-pointer disabled:opacity-60"
                >
                  {saving ? 'সেভ হচ্ছে...' : 'প্যাকেজ সেভ করুন'}
                </button>
              </div>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
