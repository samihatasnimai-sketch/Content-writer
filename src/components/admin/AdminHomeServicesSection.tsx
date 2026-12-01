import { useState, type FormEvent } from 'react';
import { removeHomeService, saveHomeService } from '../../lib/firestoreService';
import type { HomeServiceColorTheme, HomeServiceRecord, ServiceTypeKey } from '../../types';

interface AdminHomeServicesSectionProps {
  homeServices: HomeServiceRecord[];
}

export function AdminHomeServicesSection({ homeServices }: AdminHomeServicesSectionProps) {
  const [editing, setEditing] = useState<HomeServiceRecord | null>(null);
  const [creating, setCreating] = useState(false);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const [targetService, setTargetService] = useState<ServiceTypeKey>('seo');
  const [orderIndex, setOrderIndex] = useState(0);
  const [icon, setIcon] = useState('edit_document');
  const [colorTheme, setColorTheme] = useState<HomeServiceColorTheme>('primary');
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [badgeText, setBadgeText] = useState('');
  const [description, setDescription] = useState('');
  const [highlightsText, setHighlightsText] = useState('');
  const [isActive, setIsActive] = useState(true);

  const openCreate = () => {
    setEditing(null);
    setCreating(true);
    setTargetService('seo');
    setOrderIndex(homeServices.length);
    setIcon('edit_document');
    setColorTheme('primary');
    setTitle('');
    setSubtitle('');
    setBadgeText('');
    setDescription('');
    setHighlightsText('ফিচার ১\nফিচার ২');
    setIsActive(true);
  };

  const openEdit = (svc: HomeServiceRecord) => {
    setCreating(false);
    setEditing(svc);
    setTargetService(svc.targetService);
    setOrderIndex(svc.orderIndex);
    setIcon(svc.icon);
    setColorTheme(svc.colorTheme || 'primary');
    setTitle(svc.title);
    setSubtitle(svc.subtitle);
    setBadgeText(svc.badgeText || '');
    setDescription(svc.description);
    setHighlightsText((svc.highlightTexts || []).join('\n'));
    setIsActive(svc.isActive !== false);
  };

  const closeModal = () => {
    setCreating(false);
    setEditing(null);
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    setSaving(true);
    try {
      const highlightTexts = highlightsText
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean)
        .slice(0, 6);

      await saveHomeService(
        {
          targetService,
          orderIndex,
          icon,
          colorTheme,
          title,
          subtitle,
          badgeText,
          description,
          highlightTexts,
          isActive,
        },
        editing?.id,
        editing?.createdAt
      );
      closeModal();
      setFeedback('হোম সার্ভিস কার্ড সেভ করা হয়েছে।');
      setTimeout(() => setFeedback(null), 2500);
    } finally {
      setSaving(false);
    }
  };

  const handleToggleActive = async (svc: HomeServiceRecord) => {
    await saveHomeService(
      {
        ...svc,
        isActive: !svc.isActive,
      },
      svc.id,
      svc.createdAt
    );
  };

  const handleDelete = async (id: string) => {
    await removeHomeService(id);
    closeModal();
    setFeedback('সার্ভিস কার্ড ডিলিট করা হয়েছে।');
    setTimeout(() => setFeedback(null), 2500);
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-[17px] font-bold text-on-surface">
            হোম পেজ সার্ভিস কার্ড ({homeServices.length})
          </h3>
          <p className="text-[12px] text-on-surface-variant">
            হোম পেজের &quot;প্রধান সার্ভিসসমূহ&quot; অংশের কার্ডগুলো এডিট, হাইড বা নতুন কার্ড যোগ করুন।
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="h-10 px-4 rounded-xl bg-primary-container text-on-primary font-semibold text-[13px] flex items-center gap-1.5 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]">add</span>
          <span>নতুন হোম সার্ভিস</span>
        </button>
      </div>

      {feedback && (
        <div className="px-4 py-2.5 rounded-xl bg-primary/10 text-primary text-[13px] font-semibold">
          {feedback}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {homeServices.map((svc) => (
          <div
            key={svc.id}
            className={`bg-surface-container-lowest rounded-2xl p-4 shadow-sm border border-outline-variant/30 flex flex-col justify-between gap-3 ${
              svc.isActive === false ? 'opacity-60' : ''
            }`}
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[20px]">{svc.icon}</span>
                  </div>
                  <div>
                    <h4 className="text-[15px] font-bold text-on-surface">{svc.title}</h4>
                    <span className="text-[11px] text-on-surface-variant">{svc.subtitle}</span>
                  </div>
                </div>
                {svc.badgeText && (
                  <span className="px-2 py-0.5 rounded bg-primary-container/20 text-on-primary-container text-[10px] font-bold">
                    {svc.badgeText}
                  </span>
                )}
              </div>
              <p className="text-[12px] text-on-surface-variant mt-2 line-clamp-2">
                {svc.description}
              </p>
            </div>

            <div className="flex items-center justify-between gap-2 pt-2 border-t border-surface-container">
              <button
                type="button"
                onClick={() => void handleToggleActive(svc)}
                className="text-[12px] font-semibold text-on-surface-variant hover:text-on-surface cursor-pointer"
              >
                {svc.isActive !== false ? 'দৃশ্যমান (হাইড করুন)' : 'হাইড করা (চালু করুন)'}
              </button>
              <button
                type="button"
                onClick={() => openEdit(svc)}
                className="h-8 px-3 rounded-lg bg-secondary text-on-secondary text-[12px] font-semibold cursor-pointer inline-flex items-center gap-1"
              >
                <span className="material-symbols-outlined text-[14px]">edit</span>
                <span>এডিট</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {(creating || editing) && (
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
            className="bg-surface-container-lowest w-full max-w-lg rounded-t-3xl sm:rounded-2xl p-5 shadow-2xl flex flex-col gap-3 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between pb-3 border-b border-surface-container">
              <h3 className="text-[17px] font-bold text-on-surface">
                {creating ? 'নতুন হোম সার্ভিস কার্ড' : 'হোম সার্ভিস কার্ড এডিট'}
              </h3>
              <button
                type="button"
                onClick={closeModal}
                className="w-9 h-9 rounded-full bg-surface-container-high flex items-center justify-center cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="flex flex-col gap-1">
                <label className="text-[12px] font-semibold">কার্ডের শিরোনাম *</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="h-10 px-3 rounded-lg bg-surface-container-low text-[13px] outline-none"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[12px] font-semibold">সাবটাইটেল *</label>
                <input
                  type="text"
                  required
                  value={subtitle}
                  onChange={(e) => setSubtitle(e.target.value)}
                  className="h-10 px-3 rounded-lg bg-surface-container-low text-[13px] outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <div className="flex flex-col gap-1">
                <label className="text-[12px] font-semibold">লিঙ্কড সার্ভিস</label>
                <select
                  value={targetService}
                  onChange={(e) => setTargetService(e.target.value as ServiceTypeKey)}
                  className="h-10 px-2.5 rounded-lg bg-surface-container-low text-[12px] outline-none"
                >
                  <option value="seo">SEO</option>
                  <option value="web-copy">Web Copy</option>
                  <option value="social">Social</option>
                  <option value="technical">Technical</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[12px] font-semibold">কালার থিম</label>
                <select
                  value={colorTheme}
                  onChange={(e) => setColorTheme(e.target.value as HomeServiceColorTheme)}
                  className="h-10 px-2.5 rounded-lg bg-surface-container-low text-[12px] outline-none"
                >
                  <option value="primary">সবুজ (Primary)</option>
                  <option value="secondary">নীল (Secondary)</option>
                  <option value="dark">ডার্ক (Slate)</option>
                </select>
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[12px] font-semibold">আইকন নাম</label>
                <input
                  type="text"
                  value={icon}
                  onChange={(e) => setIcon(e.target.value)}
                  className="h-10 px-2.5 rounded-lg bg-surface-container-low text-[12px] font-mono outline-none"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[12px] font-semibold">অর্ডার ইনডেক্স</label>
                <input
                  type="number"
                  min={0}
                  max={1000}
                  value={orderIndex}
                  onChange={(e) => setOrderIndex(Number(e.target.value) || 0)}
                  className="h-10 px-2.5 rounded-lg bg-surface-container-low text-[12px] outline-none"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[12px] font-semibold">টপ ব্যাজ (ঐচ্ছিক, যেমন: জনপ্রিয়)</label>
              <input
                type="text"
                value={badgeText}
                onChange={(e) => setBadgeText(e.target.value)}
                className="h-10 px-3 rounded-lg bg-surface-container-low text-[13px] outline-none"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[12px] font-semibold">বিবরণ *</label>
              <textarea
                rows={2}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full p-3 rounded-lg bg-surface-container-low text-[13px] outline-none resize-none"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[12px] font-semibold">হাইলাইট ট্যাগসমূহ (প্রতি লাইনে একটি)</label>
              <textarea
                rows={2}
                value={highlightsText}
                onChange={(e) => setHighlightsText(e.target.value)}
                className="w-full p-3 rounded-lg bg-surface-container-low text-[13px] outline-none resize-none"
              />
            </div>

            <label className="inline-flex items-center gap-2 text-[13px] font-semibold cursor-pointer">
              <input
                type="checkbox"
                checked={isActive}
                onChange={(e) => setIsActive(e.target.checked)}
                className="w-4 h-4 accent-primary"
              />
              <span>হোম পেজে সক্রিয় রাখুন</span>
            </label>

            <div className="flex items-center justify-between gap-2 pt-3 border-t border-surface-container">
              {editing ? (
                <button
                  type="button"
                  onClick={() => void handleDelete(editing.id)}
                  className="h-10 px-4 rounded-xl bg-error-container text-on-error-container text-[13px] font-semibold cursor-pointer"
                >
                  ডিলিট
                </button>
              ) : (
                <span />
              )}
              <div className="flex gap-2">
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
                  className="h-10 px-5 rounded-xl bg-primary-container text-on-primary text-[13px] font-semibold cursor-pointer"
                >
                  {saving ? 'সেভ হচ্ছে...' : 'সেভ করুন'}
                </button>
              </div>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
