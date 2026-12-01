import { useState, type FormEvent } from 'react';
import {
  PRIMARY_ADMIN_EMAIL,
  addAdminUser,
  removeAdminUser,
  removeFaq,
  removePortfolioSample,
  removeTestimonial,
  saveFaq,
  savePortfolioSample,
  saveTestimonial,
} from '../../lib/firestoreService';
import type {
  AdminUserRecord,
  FaqRecord,
  PortfolioSampleRecord,
  SampleCategory,
  TestimonialRecord,
} from '../../types';
import { ResilientImage } from '../ResilientImage';

interface AdminSamplesManagerProps {
  samples: PortfolioSampleRecord[];
}

export function AdminSamplesManager({ samples }: AdminSamplesManagerProps) {
  const [editing, setEditing] = useState<PortfolioSampleRecord | null>(null);
  const [creating, setCreating] = useState(false);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const [category, setCategory] = useState<Exclude<SampleCategory, 'all'>>('seo');
  const [title, setTitle] = useState('');
  const [nicheLabel, setNicheLabel] = useState('');
  const [cornerBadge, setCornerBadge] = useState('');
  const [typeLabel, setTypeLabel] = useState('');
  const [clientOrigin, setClientOrigin] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [description, setDescription] = useState('');
  const [resultLabel, setResultLabel] = useState('ফলাফল:');
  const [resultSummary, setResultSummary] = useState('');
  const [excerptTitle, setExcerptTitle] = useState('কনটেন্ট এক্সসার্প্ট:');
  const [excerptBody, setExcerptBody] = useState('');
  const [modalTitle, setModalTitle] = useState('');
  const [modalKicker, setModalKicker] = useState('');
  const [modalBody, setModalBody] = useState('');
  const [modalFooterNote, setModalFooterNote] = useState('');

  const openCreate = () => {
    setEditing(null);
    setCreating(true);
    setCategory('seo');
    setTitle('');
    setNicheLabel('SaaS ও টেকনোলজি');
    setCornerBadge('+১০০% গ্রোথ');
    setTypeLabel('SEO আর্টিকেল');
    setClientOrigin('গ্লোবাল ক্লায়েন্ট');
    setImageUrl('/assets/aistudio/Samiha_db8bc18d.jpg');
    setDescription('');
    setResultLabel('ফলাফল:');
    setResultSummary('টপ ৩ র‍্যাঙ্কিং');
    setExcerptTitle('হাইলাইট এক্সসার্প্ট:');
    setExcerptBody('');
    setModalTitle('');
    setModalKicker('Verified Sample');
    setModalBody('');
    setModalFooterNote('');
  };

  const openEdit = (s: PortfolioSampleRecord) => {
    setCreating(false);
    setEditing(s);
    setCategory(s.category);
    setTitle(s.title);
    setNicheLabel(s.nicheLabel);
    setCornerBadge(s.cornerBadge || '');
    setTypeLabel(s.typeLabel || '');
    setClientOrigin(s.clientOrigin || '');
    setImageUrl(s.imageUrl);
    setDescription(s.description);
    setResultLabel(s.resultLabel);
    setResultSummary(s.resultSummary);
    setExcerptTitle(s.excerptTitle || '');
    setExcerptBody(s.excerptBody || '');
    setModalTitle(s.modalTitle || s.title);
    setModalKicker(s.modalKicker || '');
    setModalBody(s.modalBody || '');
    setModalFooterNote(s.modalFooterNote || '');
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
      await savePortfolioSample(
        {
          category,
          orderIndex: editing ? editing.orderIndex : samples.length,
          imageUrl: imageUrl || '/assets/aistudio/Samiha_db8bc18d.jpg',
          nicheIcon: editing?.nicheIcon || 'article',
          nicheLabel,
          cornerBadge,
          typeLabel,
          clientOrigin,
          title,
          description,
          resultLabel,
          resultSummary,
          excerptTitle,
          excerptBody,
          modalTitle: modalTitle || title,
          modalKicker,
          modalBody,
          modalFooterNote,
        },
        editing?.id,
        editing?.createdAt
      );
      closeModal();
      setFeedback('স্যাম্পল সেভ করা হয়েছে।');
      setTimeout(() => setFeedback(null), 2500);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    await removePortfolioSample(id);
    closeModal();
    setFeedback('স্যাম্পল ডিলিট করা হয়েছে।');
    setTimeout(() => setFeedback(null), 2500);
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-[18px] font-bold text-on-surface">পোর্টফোলিও স্যাম্পল ম্যানেজার</h2>
          <p className="text-[13px] text-on-surface-variant">
            নতুন কেস স্টাডি, SEO ব্লগ বা কপিরাইটিং স্যাম্পল যোগ ও এডিট করুন।
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="h-11 px-4 rounded-xl bg-primary-container text-on-primary font-semibold text-[13px] flex items-center gap-1.5 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]">add</span>
          <span>নতুন স্যাম্পল যোগ করুন</span>
        </button>
      </div>

      {feedback && (
        <div className="px-4 py-2.5 rounded-xl bg-primary/10 text-primary text-[13px] font-semibold">
          {feedback}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {samples.map((s) => (
          <div
            key={s.id}
            className="bg-surface-container-lowest rounded-2xl p-4 shadow-sm border border-outline-variant/30 flex flex-col justify-between gap-3"
          >
            <div className="flex gap-3">
              <ResilientImage
                src={s.imageUrl}
                alt={s.title}
                className="w-20 h-20 rounded-xl object-cover shrink-0 bg-surface-container"
              />
              <div className="min-w-0 flex-1">
                <span className="text-[11px] font-bold uppercase text-secondary block">
                  {s.nicheLabel} · {s.category}
                </span>
                <h3 className="text-[15px] font-bold text-on-surface truncate">{s.title}</h3>
                <p className="text-[12px] text-on-surface-variant line-clamp-2 mt-0.5">
                  {s.description}
                </p>
              </div>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-surface-container">
              <span className="text-[12px] font-semibold text-primary">{s.resultSummary}</span>
              <button
                type="button"
                onClick={() => openEdit(s)}
                className="h-9 px-3 rounded-lg bg-secondary text-on-secondary text-[12px] font-semibold cursor-pointer inline-flex items-center gap-1"
              >
                <span className="material-symbols-outlined text-[15px]">edit</span>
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
            className="bg-surface-container-lowest w-full max-w-2xl rounded-t-3xl sm:rounded-2xl p-5 shadow-2xl flex flex-col gap-3.5 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between pb-3 border-b border-surface-container">
              <h3 className="text-[18px] font-bold text-on-surface">
                {creating ? 'নতুন স্যাম্পল যোগ করুন' : 'স্যাম্পল এডিট করুন'}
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
                <label className="text-[12px] font-semibold">স্যাম্পলের শিরোনাম *</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="h-10 px-3 rounded-lg bg-surface-container-low text-[13px] outline-none"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[12px] font-semibold">ক্যাটাগরি</label>
                <select
                  value={category}
                  onChange={(e) =>
                    setCategory(e.target.value as Exclude<SampleCategory, 'all'>)
                  }
                  className="h-10 px-3 rounded-lg bg-surface-container-low text-[13px] outline-none"
                >
                  <option value="seo">SEO ব্লগ</option>
                  <option value="webcopy">ওয়েবসাইট কপি</option>
                  <option value="social">সোশ্যাল মিডিয়া</option>
                  <option value="casestudy">কেস স্টাডি</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                type="text"
                required
                value={nicheLabel}
                onChange={(e) => setNicheLabel(e.target.value)}
                placeholder="ইন্ডাস্ট্রি / নিশ"
                className="h-10 px-3 rounded-lg bg-surface-container-low text-[13px] outline-none"
              />
              <input
                type="text"
                value={cornerBadge}
                onChange={(e) => setCornerBadge(e.target.value)}
                placeholder="ব্যাজ (যেমন +১১২% লিফট)"
                className="h-10 px-3 rounded-lg bg-surface-container-low text-[13px] outline-none"
              />
              <input
                type="text"
                value={clientOrigin}
                onChange={(e) => setClientOrigin(e.target.value)}
                placeholder="ক্লায়েন্ট লোকেশন/ধরন"
                className="h-10 px-3 rounded-lg bg-surface-container-low text-[13px] outline-none"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[12px] font-semibold">কভার ইমেজ URL *</label>
              <input
                type="text"
                required
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                className="h-10 px-3 rounded-lg bg-surface-container-low text-[13px] outline-none"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[12px] font-semibold">সংক্ষিপ্ত বিবরণ *</label>
              <textarea
                rows={2}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full p-3 rounded-lg bg-surface-container-low text-[13px] outline-none resize-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                value={typeLabel}
                onChange={(e) => setTypeLabel(e.target.value)}
                placeholder="টাইপ লেবেল (যেমন SEO এভারগ্রিন গাইড)"
                className="h-10 px-3 rounded-lg bg-surface-container-low text-[13px] outline-none"
              />
              <input
                type="text"
                value={modalFooterNote}
                onChange={(e) => setModalFooterNote(e.target.value)}
                placeholder="প্রিভিউ পপ-আপ ফুটার নোট (ঐচ্ছিক)"
                className="h-10 px-3 rounded-lg bg-surface-container-low text-[13px] outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                required
                value={resultLabel}
                onChange={(e) => setResultLabel(e.target.value)}
                placeholder="ফলাফল লেবেল"
                className="h-10 px-3 rounded-lg bg-surface-container-low text-[13px] outline-none"
              />
              <input
                type="text"
                required
                value={resultSummary}
                onChange={(e) => setResultSummary(e.target.value)}
                placeholder="ফলাফল মেট্রিক (যেমন ২.৪% → ৫.১%)"
                className="h-10 px-3 rounded-lg bg-surface-container-low text-[13px] outline-none"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[12px] font-semibold">ইন-কার্ড কপি এক্সসার্প্ট</label>
              <input
                type="text"
                value={excerptTitle}
                onChange={(e) => setExcerptTitle(e.target.value)}
                placeholder="এক্সসার্প্ট শিরোনাম"
                className="h-9 px-3 rounded-lg bg-surface-container-low text-[12px] outline-none mb-1"
              />
              <textarea
                rows={2}
                value={excerptBody}
                onChange={(e) => setExcerptBody(e.target.value)}
                className="w-full p-3 rounded-lg bg-surface-container-low text-[13px] outline-none"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[12px] font-semibold">প্রিভিউ পপ-আপ কনটেন্ট</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-1">
                <input
                  type="text"
                  value={modalTitle}
                  onChange={(e) => setModalTitle(e.target.value)}
                  placeholder="মডাল শিরোনাম"
                  className="h-9 px-3 rounded-lg bg-surface-container-low text-[12px] outline-none"
                />
                <input
                  type="text"
                  value={modalKicker}
                  onChange={(e) => setModalKicker(e.target.value)}
                  placeholder="মডাল কিকার"
                  className="h-9 px-3 rounded-lg bg-surface-container-low text-[12px] outline-none"
                />
              </div>
              <textarea
                rows={3}
                value={modalBody}
                onChange={(e) => setModalBody(e.target.value)}
                className="w-full p-3 rounded-lg bg-surface-container-low text-[13px] outline-none"
              />
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-surface-container">
              {editing ? (
                <button
                  type="button"
                  onClick={() => void handleDelete(editing.id)}
                  className="h-10 px-3.5 rounded-xl bg-error-container text-on-error-container text-[13px] font-semibold cursor-pointer"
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

interface AdminReviewsAndFaqsProps {
  testimonials: TestimonialRecord[];
  faqs: FaqRecord[];
}

export function AdminReviewsAndFaqsManager({ testimonials, faqs }: AdminReviewsAndFaqsProps) {
  // Testimonial Form (Add + Edit)
  const [editingRev, setEditingRev] = useState<TestimonialRecord | null>(null);
  const [revName, setRevName] = useState('');
  const [revRole, setRevRole] = useState('');
  const [revQuote, setRevQuote] = useState('');
  const [revProjectLabel, setRevProjectLabel] = useState('');
  const [revBadgeText, setRevBadgeText] = useState('ভেরিফায়েড ক্লায়েন্ট');
  const [revAvatarUrl, setRevAvatarUrl] = useState('');
  const [revPlacement, setRevPlacement] = useState<'home' | 'samples'>('home');
  const [savingRev, setSavingRev] = useState(false);

  // FAQ Form (Add + Edit)
  const [editingFaq, setEditingFaq] = useState<FaqRecord | null>(null);
  const [faqQ, setFaqQ] = useState('');
  const [faqA, setFaqA] = useState('');
  const [faqOrder, setFaqOrder] = useState(0);
  const [savingFaq, setSavingFaq] = useState(false);

  const resetRevForm = () => {
    setEditingRev(null);
    setRevName('');
    setRevRole('');
    setRevQuote('');
    setRevProjectLabel('');
    setRevBadgeText('ভেরিফায়েড ক্লায়েন্ট');
    setRevAvatarUrl('');
    setRevPlacement('home');
  };

  const startEditRev = (t: TestimonialRecord) => {
    setEditingRev(t);
    setRevName(t.name);
    setRevRole(t.role);
    setRevQuote(t.quote);
    setRevProjectLabel(t.projectLabel || '');
    setRevBadgeText(t.badgeText || '');
    setRevAvatarUrl(t.avatarUrl || '');
    setRevPlacement(t.placement);
  };

  const handleSaveTestimonial = async (e: FormEvent) => {
    e.preventDefault();
    if (!revName.trim() || !revQuote.trim()) return;
    setSavingRev(true);
    try {
      await saveTestimonial(
        {
          name: revName,
          role: revRole || 'ক্লায়েন্ট',
          quote: revQuote,
          placement: revPlacement,
          badgeText: revBadgeText || 'ভেরিফায়েড ক্লায়েন্ট',
          projectLabel: revProjectLabel || 'কনটেন্ট প্রজেক্ট',
          avatarUrl: revAvatarUrl,
        },
        editingRev?.id,
        editingRev?.createdAt
      );
      resetRevForm();
    } finally {
      setSavingRev(false);
    }
  };

  const resetFaqForm = () => {
    setEditingFaq(null);
    setFaqQ('');
    setFaqA('');
    setFaqOrder(faqs.length);
  };

  const startEditFaq = (f: FaqRecord) => {
    setEditingFaq(f);
    setFaqQ(f.question);
    setFaqA(f.answer);
    setFaqOrder(f.orderIndex);
  };

  const handleSaveFaq = async (e: FormEvent) => {
    e.preventDefault();
    if (!faqQ.trim() || !faqA.trim()) return;
    setSavingFaq(true);
    try {
      await saveFaq(
        {
          orderIndex: editingFaq ? faqOrder : faqs.length,
          question: faqQ,
          answer: faqA,
        },
        editingFaq?.id,
        editingFaq?.createdAt
      );
      resetFaqForm();
    } finally {
      setSavingFaq(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
      {/* Testimonials Manager */}
      <div className="bg-surface-container-lowest rounded-2xl p-5 shadow-sm border border-outline-variant/30 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h3 className="text-[17px] font-bold text-on-surface">
            ক্লায়েন্ট রিভিউ ({testimonials.length})
          </h3>
          {editingRev && (
            <button
              type="button"
              onClick={resetRevForm}
              className="text-[12px] font-semibold text-secondary hover:underline cursor-pointer"
            >
              নতুন যোগ করুন
            </button>
          )}
        </div>

        <div className="flex flex-col gap-2 max-h-64 overflow-y-auto pr-1">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className={`p-3 rounded-xl flex items-start justify-between gap-2 transition-colors ${
                editingRev?.id === t.id
                  ? 'bg-primary/10 ring-1 ring-primary'
                  : 'bg-surface-container-low'
              }`}
            >
              <div className="min-w-0">
                <span className="text-[13px] font-bold text-on-surface">{t.name}</span>
                <span className="text-[11px] text-on-surface-variant block">
                  {t.role} · {t.placement === 'home' ? 'হোম পেজ' : 'স্যাম্পল পেজ'}
                </span>
                <p className="text-[12px] text-on-surface-variant line-clamp-2 mt-1">{t.quote}</p>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => startEditRev(t)}
                  aria-label="এডিট রিভিউ"
                  className="text-secondary hover:opacity-75 p-1 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]">edit</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (editingRev?.id === t.id) resetRevForm();
                    void removeTestimonial(t.id);
                  }}
                  aria-label="ডিলিট রিভিউ"
                  className="text-error hover:opacity-75 p-1 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]">delete</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        <form
          onSubmit={handleSaveTestimonial}
          className="flex flex-col gap-2.5 pt-3 border-t border-surface-container"
        >
          <span className="text-[12px] font-bold text-primary">
            {editingRev ? `রিভিউ এডিট: ${editingRev.name}` : 'নতুন রিভিউ যোগ করুন'}
          </span>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="text"
              required
              value={revName}
              onChange={(e) => setRevName(e.target.value)}
              placeholder="ক্লায়েন্ট নাম *"
              className="h-9 px-2.5 rounded-lg bg-surface-container-low text-[12px] outline-none"
            />
            <input
              type="text"
              value={revRole}
              onChange={(e) => setRevRole(e.target.value)}
              placeholder="পদবী / কোম্পানি"
              className="h-9 px-2.5 rounded-lg bg-surface-container-low text-[12px] outline-none"
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="text"
              value={revProjectLabel}
              onChange={(e) => setRevProjectLabel(e.target.value)}
              placeholder="প্রজেক্টের নাম (হোম পেজে)"
              className="h-9 px-2.5 rounded-lg bg-surface-container-low text-[12px] outline-none"
            />
            <input
              type="text"
              value={revBadgeText}
              onChange={(e) => setRevBadgeText(e.target.value)}
              placeholder="ব্যাজ (স্যাম্পল পেজে)"
              className="h-9 px-2.5 rounded-lg bg-surface-container-low text-[12px] outline-none"
            />
          </div>
          <input
            type="text"
            value={revAvatarUrl}
            onChange={(e) => setRevAvatarUrl(e.target.value)}
            placeholder="ক্লায়েন্ট ছবি URL (ঐচ্ছিক)"
            className="h-9 px-2.5 rounded-lg bg-surface-container-low text-[12px] outline-none"
          />
          <textarea
            rows={2}
            required
            value={revQuote}
            onChange={(e) => setRevQuote(e.target.value)}
            placeholder="রিভিউ কোট লিখুন... *"
            className="w-full p-2.5 rounded-lg bg-surface-container-low text-[12px] outline-none resize-none"
          />
          <div className="flex items-center justify-between gap-2">
            <select
              value={revPlacement}
              onChange={(e) => setRevPlacement(e.target.value as 'home' | 'samples')}
              className="h-9 px-2.5 rounded-lg bg-surface-container-low text-[12px] outline-none"
            >
              <option value="home">হোম পেজে দেখান</option>
              <option value="samples">স্যাম্পল পেজে দেখান</option>
            </select>
            <div className="flex gap-2">
              {editingRev && (
                <button
                  type="button"
                  onClick={resetRevForm}
                  className="h-9 px-3 rounded-lg bg-surface-container-high text-[12px] font-semibold cursor-pointer"
                >
                  বাতিল
                </button>
              )}
              <button
                type="submit"
                disabled={savingRev}
                className="h-9 px-4 rounded-lg bg-secondary text-on-secondary text-[12px] font-semibold cursor-pointer"
              >
                {savingRev ? 'সেভ হচ্ছে...' : editingRev ? 'আপডেট করুন' : 'রিভিউ যোগ করুন'}
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* FAQ Manager */}
      <div className="bg-surface-container-lowest rounded-2xl p-5 shadow-sm border border-outline-variant/30 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h3 className="text-[17px] font-bold text-on-surface">FAQ ম্যানেজার ({faqs.length})</h3>
          {editingFaq && (
            <button
              type="button"
              onClick={resetFaqForm}
              className="text-[12px] font-semibold text-secondary hover:underline cursor-pointer"
            >
              নতুন প্রশ্ন যোগ করুন
            </button>
          )}
        </div>

        <div className="flex flex-col gap-2 max-h-64 overflow-y-auto pr-1">
          {faqs.map((f) => (
            <div
              key={f.id}
              className={`p-3 rounded-xl flex items-start justify-between gap-2 transition-colors ${
                editingFaq?.id === f.id
                  ? 'bg-primary/10 ring-1 ring-primary'
                  : 'bg-surface-container-low'
              }`}
            >
              <div className="min-w-0">
                <span className="text-[13px] font-bold text-on-surface block">{f.question}</span>
                <p className="text-[12px] text-on-surface-variant line-clamp-2 mt-0.5">
                  {f.answer}
                </p>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => startEditFaq(f)}
                  aria-label="এডিট FAQ"
                  className="text-secondary hover:opacity-75 p-1 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]">edit</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (editingFaq?.id === f.id) resetFaqForm();
                    void removeFaq(f.id);
                  }}
                  aria-label="ডিলিট FAQ"
                  className="text-error hover:opacity-75 p-1 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]">delete</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        <form
          onSubmit={handleSaveFaq}
          className="flex flex-col gap-2.5 pt-3 border-t border-surface-container"
        >
          <span className="text-[12px] font-bold text-primary">
            {editingFaq ? 'প্রশ্ন এডিট করুন' : 'নতুন প্রশ্ন যোগ করুন'}
          </span>
          <input
            type="text"
            required
            value={faqQ}
            onChange={(e) => setFaqQ(e.target.value)}
            placeholder="প্রশ্ন লিখুন... *"
            className="h-9 px-2.5 rounded-lg bg-surface-container-low text-[12px] outline-none"
          />
          <textarea
            rows={3}
            required
            value={faqA}
            onChange={(e) => setFaqA(e.target.value)}
            placeholder="উত্তর লিখুন... *"
            className="w-full p-2.5 rounded-lg bg-surface-container-low text-[12px] outline-none resize-none"
          />
          <div className="flex items-center justify-between gap-2">
            {editingFaq ? (
              <div className="flex items-center gap-1.5 text-[12px]">
                <span>অর্ডার:</span>
                <input
                  type="number"
                  min={0}
                  max={1000}
                  value={faqOrder}
                  onChange={(e) => setFaqOrder(Number(e.target.value) || 0)}
                  className="w-16 h-8 px-2 rounded-lg bg-surface-container-low text-[12px] outline-none"
                />
              </div>
            ) : (
              <span />
            )}
            <div className="flex gap-2">
              {editingFaq && (
                <button
                  type="button"
                  onClick={resetFaqForm}
                  className="h-9 px-3 rounded-lg bg-surface-container-high text-[12px] font-semibold cursor-pointer"
                >
                  বাতিল
                </button>
              )}
              <button
                type="submit"
                disabled={savingFaq}
                className="h-9 px-4 rounded-lg bg-secondary text-on-secondary text-[12px] font-semibold cursor-pointer"
              >
                {savingFaq ? 'সেভ হচ্ছে...' : editingFaq ? 'আপডেট করুন' : 'FAQ যোগ করুন'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

interface AdminTeamAccessManagerProps {
  admins: AdminUserRecord[];
  currentUserEmail: string;
}

export function AdminTeamAccessManager({ admins, currentUserEmail }: AdminTeamAccessManagerProps) {
  const [newAdminEmail, setNewAdminEmail] = useState('');
  const [adminMsg, setAdminMsg] = useState<string | null>(null);
  const isPrimary = currentUserEmail.trim().toLowerCase() === PRIMARY_ADMIN_EMAIL;

  const handleAddAdmin = async (e: FormEvent) => {
    e.preventDefault();
    if (!newAdminEmail.trim()) return;
    await addAdminUser(newAdminEmail, currentUserEmail);
    setNewAdminEmail('');
    setAdminMsg('নতুন অ্যাডমিন ইমেইল যুক্ত করা হয়েছে।');
    setTimeout(() => setAdminMsg(null), 2500);
  };

  return (
    <div className="bg-surface-container-lowest rounded-2xl p-5 shadow-sm border border-outline-variant/30 flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-[17px] font-bold text-on-surface">
            অ্যাডমিন টিম ও অ্যাক্সেস কন্ট্রোল
          </h3>
          <p className="text-[12px] text-on-surface-variant">
            প্রাইমারি ওনার ({PRIMARY_ADMIN_EMAIL}) ছাড়াও সহকর্মী/এডিটরদের Gmail যুক্ত করতে পারবেন।
          </p>
        </div>
        <span className="px-2.5 py-1 rounded-lg bg-primary/10 text-primary text-[11px] font-bold">
          {isPrimary ? 'সুপার অ্যাডমিন সক্রিয়' : 'কো-অ্যাডমিন অ্যাক্সেস'}
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        <div className="px-3 py-1.5 rounded-lg bg-surface-container text-[12px] font-mono font-semibold text-on-surface flex items-center gap-1.5">
          <span className="material-symbols-outlined text-[15px] text-primary">verified_user</span>
          <span>{PRIMARY_ADMIN_EMAIL} (Owner)</span>
        </div>
        {admins.map((adm) => (
          <div
            key={adm.id}
            className="px-3 py-1.5 rounded-lg bg-surface-container-low text-[12px] font-mono text-on-surface flex items-center gap-2"
          >
            <span>{adm.email}</span>
            {isPrimary && (
              <button
                type="button"
                onClick={() => void removeAdminUser(adm.id)}
                className="text-error hover:opacity-75 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[15px]">close</span>
              </button>
            )}
          </div>
        ))}
      </div>

      {isPrimary && (
        <form onSubmit={handleAddAdmin} className="flex flex-wrap items-center gap-2 pt-1">
          <input
            type="email"
            required
            value={newAdminEmail}
            onChange={(e) => setNewAdminEmail(e.target.value)}
            placeholder="সহযোগীর Gmail ঠিকানা লিখুন..."
            className="flex-1 min-w-[220px] h-10 px-3 rounded-lg bg-surface-container-low text-[13px] outline-none"
          />
          <button
            type="submit"
            className="h-10 px-4 rounded-xl bg-inverse-surface text-inverse-on-surface text-[13px] font-semibold cursor-pointer"
          >
            অ্যাডমিন যুক্ত করুন
          </button>
        </form>
      )}

      {adminMsg && <p className="text-[12px] font-semibold text-primary">{adminMsg}</p>}
    </div>
  );
}

