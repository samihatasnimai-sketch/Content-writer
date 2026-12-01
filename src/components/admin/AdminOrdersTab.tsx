import { useState, type FormEvent } from 'react';
import {
  createAdminOrder,
  removeAdminOrder,
  updateAdminOrder,
} from '../../lib/firestoreService';
import type {
  ClientOrderRecord,
  CurrencyCode,
  OrderStatus,
  ServicePackageRecord,
  ServiceTypeKey,
} from '../../types';

interface AdminOrdersTabProps {
  orders: ClientOrderRecord[];
  packages: ServicePackageRecord[];
  whatsappBase: string;
}

const STATUS_META: Record<OrderStatus, { label: string; badgeClass: string }> = {
  new: { label: 'নতুন', badgeClass: 'bg-secondary/15 text-secondary' },
  contacted: { label: 'যোগাযোগ হয়েছে', badgeClass: 'bg-amber-100 text-amber-800' },
  in_progress: { label: 'চলমান', badgeClass: 'bg-primary-container/20 text-on-primary-container' },
  completed: { label: 'সম্পন্ন', badgeClass: 'bg-primary text-on-primary' },
  cancelled: { label: 'বাতিল', badgeClass: 'bg-error-container text-on-error-container' },
};

const SERVICE_LABELS: Record<ServiceTypeKey, string> = {
  seo: 'SEO আর্টিকেল',
  'web-copy': 'ওয়েবসাইট কপি',
  social: 'সোশ্যাল মিডিয়া',
  technical: 'টেকনিক্যাল রাইটিং',
  other: 'কাস্টম / ইমেইল',
};

function formatOrderDate(ts: unknown): string {
  if (!ts || typeof ts !== 'object') return 'এইমাত্র';
  const maybe = ts as { toDate?: () => Date };
  if (typeof maybe.toDate === 'function') {
    const d = maybe.toDate();
    return d.toLocaleDateString('bn-BD', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });
  }
  return 'এইমাত্র';
}

export function AdminOrdersTab({ orders, packages, whatsappBase }: AdminOrdersTabProps) {
  const [statusFilter, setStatusFilter] = useState<'all' | OrderStatus>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [editingOrder, setEditingOrder] = useState<ClientOrderRecord | null>(null);
  const [showNewModal, setShowNewModal] = useState(false);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  // New Manual Order Form State
  const [newName, setNewName] = useState('');
  const [newContact, setNewContact] = useState('');
  const [newServiceKey, setNewServiceKey] = useState<ServiceTypeKey>('seo');
  const [newPackageTitle, setNewPackageTitle] = useState('');
  const [newQuotedPrice, setNewQuotedPrice] = useState('');
  const [newCurrency, setNewCurrency] = useState<CurrencyCode>('BDT');
  const [newDetails, setNewDetails] = useState('');
  const [newNotes, setNewNotes] = useState('');

  // Edit Order State
  const [editStatus, setEditStatus] = useState<OrderStatus>('new');
  const [editPrice, setEditPrice] = useState('');
  const [editCurrency, setEditCurrency] = useState<CurrencyCode>('BDT');
  const [editNotes, setEditNotes] = useState('');

  const filtered = orders.filter((ord) => {
    const matchesStatus = statusFilter === 'all' || ord.status === statusFilter;
    const q = searchTerm.trim().toLowerCase();
    const matchesSearch =
      !q ||
      ord.clientName.toLowerCase().includes(q) ||
      ord.clientContact.toLowerCase().includes(q) ||
      (ord.packageTitle || '').toLowerCase().includes(q) ||
      (ord.projectDetails || '').toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });

  const openEditModal = (order: ClientOrderRecord) => {
    setEditingOrder(order);
    setEditStatus(order.status);
    setEditPrice(order.quotedPrice || '');
    setEditCurrency(order.currency || 'BDT');
    setEditNotes(order.adminNotes || '');
  };

  const handleQuickStatusChange = async (order: ClientOrderRecord, nextStatus: OrderStatus) => {
    try {
      await updateAdminOrder(order, { status: nextStatus });
      setFeedback(`"${order.clientName}" এর স্ট্যাটাস আপডেট হয়েছে।`);
      setTimeout(() => setFeedback(null), 2500);
    } catch {
      setFeedback('স্ট্যাটাস আপডেট করতে সমস্যা হয়েছে।');
    }
  };

  const handleSaveEdit = async (e: FormEvent) => {
    e.preventDefault();
    if (!editingOrder) return;
    setSaving(true);
    try {
      await updateAdminOrder(editingOrder, {
        status: editStatus,
        quotedPrice: editPrice,
        currency: editCurrency,
        adminNotes: editNotes,
      });
      setEditingOrder(null);
      setFeedback('অর্ডার তথ্য সেভ হয়েছে।');
      setTimeout(() => setFeedback(null), 2500);
    } finally {
      setSaving(false);
    }
  };

  const handleCreateManualOrder = async (e: FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newContact.trim()) return;
    setSaving(true);
    try {
      await createAdminOrder({
        clientName: newName,
        clientContact: newContact,
        serviceKey: newServiceKey,
        packageTitle: newPackageTitle || undefined,
        quotedPrice: newQuotedPrice || undefined,
        currency: newCurrency,
        projectDetails: newDetails || undefined,
        status: 'in_progress',
        adminNotes: newNotes || undefined,
      });
      setNewName('');
      setNewContact('');
      setNewPackageTitle('');
      setNewQuotedPrice('');
      setNewDetails('');
      setNewNotes('');
      setShowNewModal(false);
      setFeedback('নতুন অর্ডার যোগ করা হয়েছে।');
      setTimeout(() => setFeedback(null), 2500);
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteOrder = async (id: string) => {
    await removeAdminOrder(id);
    setEditingOrder(null);
    setFeedback('অর্ডারটি ডিলিট করা হয়েছে।');
    setTimeout(() => setFeedback(null), 2500);
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Toolbar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[18px] text-tertiary">
            search
          </span>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="ক্লায়েন্টের নাম, নম্বর বা প্যাকেজ খুঁজুন..."
            className="w-full h-11 pl-10 pr-3 rounded-xl bg-surface-container-lowest border border-outline-variant/40 text-[13px] text-on-surface outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <button
          type="button"
          onClick={() => setShowNewModal(true)}
          className="h-11 px-4 rounded-xl bg-primary-container text-on-primary font-semibold text-[13px] flex items-center justify-center gap-1.5 shadow-sm hover:opacity-95 cursor-pointer whitespace-nowrap shrink-0"
        >
          <span className="material-symbols-outlined text-[18px]">add</span>
          <span>নতুন অর্ডার যোগ করুন</span>
        </button>
      </div>

      {/* Status Filter Strip */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        <button
          type="button"
          onClick={() => setStatusFilter('all')}
          className={`px-3.5 py-1.5 rounded-lg text-[12px] font-semibold whitespace-nowrap cursor-pointer transition-colors ${
            statusFilter === 'all'
              ? 'bg-inverse-surface text-inverse-on-surface'
              : 'bg-surface-container-high text-on-surface-variant hover:bg-surface-container-highest'
          }`}
        >
          সব ({orders.length})
        </button>
        {(Object.keys(STATUS_META) as OrderStatus[]).map((st) => {
          const count = orders.filter((o) => o.status === st).length;
          return (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`px-3.5 py-1.5 rounded-lg text-[12px] font-semibold whitespace-nowrap cursor-pointer transition-colors tabular-nums ${
                statusFilter === st
                  ? 'bg-inverse-surface text-inverse-on-surface'
                  : 'bg-surface-container-high text-on-surface-variant hover:bg-surface-container-highest'
              }`}
            >
              {STATUS_META[st].label} ({count})
            </button>
          );
        })}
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

      {/* Orders List / Empty State */}
      {filtered.length === 0 ? (
        <div className="bg-surface-container-lowest rounded-2xl p-8 text-center border border-outline-variant/30 flex flex-col items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-surface-container text-primary flex items-center justify-center">
            <span className="material-symbols-outlined text-[24px]">inbox</span>
          </div>
          <div>
            <h3 className="text-[16px] font-bold text-on-surface">কোনো অর্ডার বা ইনকোয়ারি পাওয়া যায়নি</h3>
            <p className="text-[13px] text-on-surface-variant mt-1">
              ভিজিটররা ফর্ম পূরণ করলে বা প্যাকেজ অর্ডার করলে এখানে লাইভ দেখা যাবে।
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowNewModal(true)}
            className="mt-1 h-10 px-4 rounded-xl bg-primary-container text-on-primary text-[13px] font-semibold cursor-pointer"
          >
            প্রথম অর্ডার যোগ করুন
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3">
          {filtered.map((ord) => {
            const meta = STATUS_META[ord.status] || STATUS_META.new;
            const cleanContact = ord.clientContact.replace(/[^0-9+]/g, '');
            const isPhone = cleanContact.length >= 8;

            return (
              <div
                key={ord.id}
                className="bg-surface-container-lowest rounded-2xl p-4 shadow-sm border border-outline-variant/25 flex flex-col gap-3"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="flex flex-col gap-0.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-[16px] font-bold text-on-surface">{ord.clientName}</h3>
                      <span
                        className={`px-2 py-0.5 rounded-md text-[11px] font-bold ${meta.badgeClass}`}
                      >
                        {meta.label}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 text-[12px] text-on-surface-variant">
                      <span className="font-mono">{ord.clientContact}</span>
                      <span aria-hidden="true">·</span>
                      <span>{ord.packageTitle || SERVICE_LABELS[ord.serviceKey]}</span>
                      {ord.tierLabel && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{ord.tierLabel}</span>
                        </>
                      )}
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{formatOrderDate(ord.createdAt)}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {ord.quotedPrice && (
                      <span className="px-2.5 py-1 rounded-lg bg-surface-container text-on-surface font-bold text-[13px] tabular-nums">
                        {ord.quotedPrice} {ord.currency || ''}
                      </span>
                    )}
                    <select
                      aria-label={`${ord.clientName} এর স্ট্যাটাস`}
                      value={ord.status}
                      onChange={(e) =>
                        void handleQuickStatusChange(ord, e.target.value as OrderStatus)
                      }
                      className="h-9 px-2.5 rounded-lg bg-surface-container-low border border-outline-variant/40 text-[12px] font-semibold text-on-surface cursor-pointer outline-none"
                    >
                      {(Object.keys(STATUS_META) as OrderStatus[]).map((st) => (
                        <option key={st} value={st}>
                          {STATUS_META[st].label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {ord.projectDetails && (
                  <p className="text-[13px] text-on-surface-variant bg-surface-container-low p-3 rounded-xl leading-relaxed">
                    {ord.projectDetails}
                  </p>
                )}

                {ord.adminNotes && (
                  <p className="text-[12px] text-secondary bg-secondary/5 p-2.5 rounded-lg">
                    <span className="font-bold">অ্যাডমিন নোট:</span> {ord.adminNotes}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-surface-container">
                  <div className="flex items-center gap-2">
                    <a
                      href={`${
                        isPhone
                          ? `https://wa.me/${cleanContact.replace(/^\+/, '')}`
                          : whatsappBase
                      }?text=${encodeURIComponent(
                        `হ্যালো ${ord.clientName}, WordCraft থেকে আপনার "${
                          ord.packageTitle || SERVICE_LABELS[ord.serviceKey]
                        }" রিকোয়েস্টের বিষয়ে যোগাযোগ করছি।`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="h-9 px-3 rounded-lg bg-primary-container/15 text-primary hover:bg-primary-container hover:text-on-primary text-[12px] font-semibold inline-flex items-center gap-1 transition-colors"
                    >
                      <span className="material-symbols-outlined text-[16px]">chat</span>
                      <span>WhatsApp</span>
                    </a>
                    {isPhone && (
                      <a
                        href={`tel:${cleanContact}`}
                        className="h-9 px-3 rounded-lg bg-surface-container-high text-secondary hover:bg-secondary hover:text-on-secondary text-[12px] font-semibold inline-flex items-center gap-1 transition-colors"
                      >
                        <span className="material-symbols-outlined text-[16px]">call</span>
                        <span>কল</span>
                      </a>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => openEditModal(ord)}
                    className="h-9 px-3 rounded-lg bg-surface-container-high hover:bg-surface-container-highest text-on-surface text-[12px] font-semibold inline-flex items-center gap-1 cursor-pointer transition-colors"
                  >
                    <span className="material-symbols-outlined text-[16px]">edit</span>
                    <span>বিস্তারিত ও নোট</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Edit Order Modal */}
      {editingOrder && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setEditingOrder(null);
          }}
          className="fixed inset-0 z-50 bg-on-surface/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
        >
          <form
            onSubmit={handleSaveEdit}
            className="bg-surface-container-lowest w-full max-w-lg rounded-t-3xl sm:rounded-2xl p-5 shadow-2xl flex flex-col gap-4 max-h-[85vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between pb-3 border-b border-surface-container">
              <div>
                <h3 className="text-[18px] font-bold text-on-surface">
                  অর্ডার আপডেট — {editingOrder.clientName}
                </h3>
                <span className="text-[12px] text-on-surface-variant font-mono">
                  {editingOrder.clientContact}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setEditingOrder(null)}
                className="w-9 h-9 rounded-full bg-surface-container-high flex items-center justify-center cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="flex flex-col gap-1">
                <label className="text-[12px] font-semibold text-on-surface">অর্ডার স্ট্যাটাস</label>
                <select
                  value={editStatus}
                  onChange={(e) => setEditStatus(e.target.value as OrderStatus)}
                  className="h-11 px-3 rounded-lg bg-surface-container-low text-[13px] text-on-surface outline-none focus:ring-2 focus:ring-primary"
                >
                  {(Object.keys(STATUS_META) as OrderStatus[]).map((st) => (
                    <option key={st} value={st}>
                      {STATUS_META[st].label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[12px] font-semibold text-on-surface">নির্ধারিত মূল্য</label>
                <div className="flex gap-1.5">
                  <input
                    type="text"
                    value={editPrice}
                    onChange={(e) => setEditPrice(e.target.value)}
                    placeholder="উদা: ৳৮,০০০"
                    className="flex-1 h-11 px-3 rounded-lg bg-surface-container-low text-[13px] text-on-surface outline-none focus:ring-2 focus:ring-primary"
                  />
                  <select
                    value={editCurrency}
                    onChange={(e) => setEditCurrency(e.target.value as CurrencyCode)}
                    className="h-11 px-2 rounded-lg bg-surface-container-low text-[12px] font-semibold text-on-surface outline-none"
                  >
                    <option value="BDT">BDT</option>
                    <option value="USD">USD</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[12px] font-semibold text-on-surface">অ্যাডমিন প্রাইভেট নোট</label>
              <textarea
                rows={3}
                value={editNotes}
                onChange={(e) => setEditNotes(e.target.value)}
                placeholder="পেমেন্ট স্ট্যাটাস, ডেডলাইন বা ক্লায়েন্ট ফিডব্যাক লিখুন..."
                className="w-full p-3 rounded-lg bg-surface-container-low text-[13px] text-on-surface outline-none focus:ring-2 focus:ring-primary resize-none"
              />
            </div>

            <div className="flex items-center justify-between gap-2 pt-2 border-t border-surface-container">
              <button
                type="button"
                onClick={() => void handleDeleteOrder(editingOrder.id)}
                className="h-10 px-3 rounded-xl bg-error-container text-on-error-container text-[13px] font-semibold cursor-pointer hover:opacity-90"
              >
                ডিলিট করুন
              </button>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setEditingOrder(null)}
                  className="h-10 px-4 rounded-xl bg-surface-container-high text-on-surface text-[13px] font-semibold cursor-pointer"
                >
                  বাতিল
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="h-10 px-5 rounded-xl bg-primary-container text-on-primary text-[13px] font-semibold cursor-pointer disabled:opacity-60"
                >
                  {saving ? 'সেভ হচ্ছে...' : 'সেভ করুন'}
                </button>
              </div>
            </div>
          </form>
        </div>
      )}

      {/* New Manual Order Modal */}
      {showNewModal && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowNewModal(false);
          }}
          className="fixed inset-0 z-50 bg-on-surface/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
        >
          <form
            onSubmit={handleCreateManualOrder}
            className="bg-surface-container-lowest w-full max-w-lg rounded-t-3xl sm:rounded-2xl p-5 shadow-2xl flex flex-col gap-3.5 max-h-[88vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between pb-3 border-b border-surface-container">
              <h3 className="text-[18px] font-bold text-on-surface">ম্যানুয়াল অর্ডার যোগ করুন</h3>
              <button
                type="button"
                onClick={() => setShowNewModal(false)}
                className="w-9 h-9 rounded-full bg-surface-container-high flex items-center justify-center cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="flex flex-col gap-1">
                <label className="text-[12px] font-semibold text-on-surface">ক্লায়েন্টের নাম *</label>
                <input
                  type="text"
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="নাম লিখুন"
                  className="h-11 px-3 rounded-lg bg-surface-container-low text-[13px] outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[12px] font-semibold text-on-surface">মোবাইল বা ইমেইল *</label>
                <input
                  type="text"
                  required
                  value={newContact}
                  onChange={(e) => setNewContact(e.target.value)}
                  placeholder="+88017..."
                  className="h-11 px-3 rounded-lg bg-surface-container-low text-[13px] outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="flex flex-col gap-1">
                <label className="text-[12px] font-semibold text-on-surface">সার্ভিস ক্যাটাগরি</label>
                <select
                  value={newServiceKey}
                  onChange={(e) => setNewServiceKey(e.target.value as ServiceTypeKey)}
                  className="h-11 px-3 rounded-lg bg-surface-container-low text-[13px] outline-none"
                >
                  <option value="seo">SEO আর্টিকেল</option>
                  <option value="web-copy">ওয়েবসাইট কপি</option>
                  <option value="social">সোশ্যাল মিডিয়া</option>
                  <option value="technical">টেকনিক্যাল রাইটিং</option>
                  <option value="other">কাস্টম প্যাকেজ</option>
                </select>
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[12px] font-semibold text-on-surface">প্যাকেজের নাম</label>
                <select
                  value={newPackageTitle}
                  onChange={(e) => setNewPackageTitle(e.target.value)}
                  className="h-11 px-3 rounded-lg bg-surface-container-low text-[13px] outline-none"
                >
                  <option value="">কাস্টম / সরাসরি অর্ডার</option>
                  {packages.map((p) => (
                    <option key={p.id} value={p.title}>
                      {p.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[12px] font-semibold text-on-surface">চুক্তিকৃত মূল্য</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newQuotedPrice}
                  onChange={(e) => setNewQuotedPrice(e.target.value)}
                  placeholder="উদা: ৳১২,০০০"
                  className="flex-1 h-11 px-3 rounded-lg bg-surface-container-low text-[13px] outline-none focus:ring-2 focus:ring-primary"
                />
                <select
                  value={newCurrency}
                  onChange={(e) => setNewCurrency(e.target.value as CurrencyCode)}
                  className="h-11 px-3 rounded-lg bg-surface-container-low text-[13px] font-semibold outline-none"
                >
                  <option value="BDT">BDT</option>
                  <option value="USD">USD</option>
                </select>
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[12px] font-semibold text-on-surface">প্রজেক্ট বিবরণ</label>
              <textarea
                rows={2}
                value={newDetails}
                onChange={(e) => setNewDetails(e.target.value)}
                placeholder="শব্দসংখ্যা, টপিক ও ডেডলাইন..."
                className="w-full p-3 rounded-lg bg-surface-container-low text-[13px] outline-none resize-none"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[12px] font-semibold text-on-surface">প্রাইভেট নোট</label>
              <input
                type="text"
                value={newNotes}
                onChange={(e) => setNewNotes(e.target.value)}
                placeholder="অগ্রিম পেমেন্ট বা বিশেষ তথ্য..."
                className="h-11 px-3 rounded-lg bg-surface-container-low text-[13px] outline-none"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-surface-container">
              <button
                type="button"
                onClick={() => setShowNewModal(false)}
                className="h-10 px-4 rounded-xl bg-surface-container-high text-[13px] font-semibold cursor-pointer"
              >
                বাতিল
              </button>
              <button
                type="submit"
                disabled={saving}
                className="h-10 px-5 rounded-xl bg-primary-container text-on-primary text-[13px] font-semibold cursor-pointer disabled:opacity-60"
              >
                {saving ? 'যোগ হচ্ছে...' : 'অর্ডার সেভ করুন'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
