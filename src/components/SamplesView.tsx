import { useEffect, useState } from 'react';
import { SAMPLE_CATEGORIES } from '../data/content';
import type {
  FrontendOptionsData,
  PortfolioSampleRecord,
  SampleCategory,
  SiteSettingsData,
  TestimonialRecord,
} from '../types';
import { ResilientImage } from './ResilientImage';

interface SamplesViewProps {
  samples: PortfolioSampleRecord[];
  testimonials: TestimonialRecord[];
  siteSettings: SiteSettingsData;
  frontendOptions: FrontendOptionsData;
  initialCategory?: SampleCategory;
}

export function SamplesView({
  samples,
  testimonials,
  siteSettings,
  frontendOptions,
  initialCategory = 'all',
}: SamplesViewProps) {
  const [activeCategory, setActiveCategory] = useState<SampleCategory>(initialCategory);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [activeModalSample, setActiveModalSample] = useState<PortfolioSampleRecord | null>(null);

  useEffect(() => {
    setActiveCategory(initialCategory);
  }, [initialCategory]);

  useEffect(() => {
    if (!activeModalSample) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveModalSample(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeModalSample]);

  const filteredSamples =
    activeCategory === 'all'
      ? samples
      : samples.filter((item) => item.category === activeCategory);

  const sampleReviews = testimonials.filter((t) => t.placement === 'samples');

  const toggleExcerpt = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="flex flex-col w-full gap-6">
      {/* Top Intro & Live Proof Header Banner */}
      <section className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-primary-container/15 text-on-primary-container text-[11px] font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-primary-container" />
            <span>{frontendOptions.samplesBadge}</span>
          </span>
          <span className="text-[11px] font-semibold text-tertiary">
            {frontendOptions.samplesUpdateTag}
          </span>
        </div>
        <h1 className="text-[26px] md:text-[32px] font-bold text-on-surface tracking-tight leading-snug">
          {frontendOptions.samplesPageTitle}
        </h1>
        <p className="text-[14px] md:text-[15px] text-on-surface-variant leading-relaxed max-w-2xl">
          {frontendOptions.samplesPageSubtitle}
        </p>
      </section>

      {/* Category Filter Buttons */}
      <section className="w-full overflow-x-auto no-scrollbar">
        <div
          role="group"
          aria-label="স্যাম্পল ক্যাটাগরি ফিল্টার"
          className="flex items-center gap-2 min-w-max pb-1"
        >
          {SAMPLE_CATEGORIES.map((cat) => {
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-[13px] font-semibold transition-all duration-200 flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                  isSelected
                    ? 'bg-inverse-surface text-inverse-on-surface shadow-sm'
                    : 'bg-surface-container-high text-on-surface-variant hover:bg-surface-container-highest'
                }`}
              >
                <span className="material-symbols-outlined text-[16px]">{cat.icon}</span>
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Proven Results Metric Highlight Dossier */}
      {frontendOptions.showSamplesDossier !== false && (
        <section className="bg-gradient-to-br from-inverse-surface to-on-surface rounded-2xl p-5 md:p-6 text-inverse-on-surface shadow-xl relative overflow-hidden">
          <div className="absolute -right-10 -bottom-10 w-44 h-44 rounded-full bg-primary-container/10 pointer-events-none" />
          <div className="absolute right-12 top-4 w-16 h-16 rounded-full bg-secondary-container/15 pointer-events-none" />

          <div className="flex items-center justify-between pb-4 mb-4 border-b border-outline/20 relative z-10">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-primary-container text-on-primary-container flex items-center justify-center shadow-md shrink-0">
                <span className="material-symbols-outlined text-[20px]">verified</span>
              </div>
              <div>
                <span className="text-[11px] uppercase tracking-wider text-primary-fixed-dim font-bold block">
                  {frontendOptions.dossierKicker}
                </span>
                <span className="text-[18px] font-bold text-on-tertiary">
                  {frontendOptions.dossierTitle}
                </span>
              </div>
            </div>
            {frontendOptions.dossierTag && (
              <span className="px-2.5 py-1 rounded-md bg-surface-container-lowest/10 text-on-tertiary text-[11px] font-semibold">
                {frontendOptions.dossierTag}
              </span>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3 relative z-10">
            <div className="bg-surface-container-lowest/5 backdrop-blur-md rounded-xl p-3.5 border border-outline/15">
              <div className="flex items-center gap-1.5 text-primary-fixed-dim mb-1">
                <span className="material-symbols-outlined text-[16px]">trending_up</span>
                <span className="text-[11px] uppercase font-bold tracking-tight">
                  {frontendOptions.dossierStat1Label}
                </span>
              </div>
              <div className="text-[30px] md:text-[32px] font-extrabold text-inverse-on-surface tracking-tight leading-none tabular-nums">
                {frontendOptions.dossierStat1Value}
              </div>
              <p className="text-[12px] text-tertiary-fixed mt-1.5 line-clamp-2">
                {frontendOptions.dossierStat1Desc}
              </p>
            </div>

            <div className="bg-surface-container-lowest/5 backdrop-blur-md rounded-xl p-3.5 border border-outline/15">
              <div className="flex items-center gap-1.5 text-secondary-fixed-dim mb-1">
                <span className="material-symbols-outlined text-[16px]">rocket_launch</span>
                <span className="text-[11px] uppercase font-bold tracking-tight">
                  {frontendOptions.dossierStat2Label}
                </span>
              </div>
              <div className="text-[30px] md:text-[32px] font-extrabold text-inverse-on-surface tracking-tight leading-none tabular-nums">
                {frontendOptions.dossierStat2Value}
              </div>
              <p className="text-[12px] text-tertiary-fixed mt-1.5 line-clamp-2">
                {frontendOptions.dossierStat2Desc}
              </p>
            </div>
          </div>

          <div className="mt-4 pt-2 flex flex-wrap items-center justify-between gap-2 text-[12px] text-tertiary-fixed relative z-10">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-primary-container" />
              {frontendOptions.dossierFooterLeft}
            </span>
            <span className="text-[11px] font-bold text-primary-fixed-dim flex items-center gap-0.5">
              {frontendOptions.dossierFooterRight}
              <span className="material-symbols-outlined text-[14px]">check</span>
            </span>
          </div>
        </section>
      )}

      {/* Portfolio Sample Cards Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {filteredSamples.map((sample) => {
          const isExpanded = !!expandedIds[sample.id];
          return (
            <article
              key={sample.id}
              className="bg-surface-container-lowest rounded-2xl p-4 md:p-5 shadow-sm border border-outline-variant/30 flex flex-col justify-between"
            >
              <div>
                <div className="relative w-full h-44 md:h-48 rounded-xl overflow-hidden mb-3.5 bg-surface-container">
                  <ResilientImage
                    src={sample.imageUrl}
                    alt={sample.title}
                    className="w-full h-full object-cover"
                    fallbackIcon={sample.nicheIcon || 'article'}
                    fallbackLabel={sample.nicheLabel}
                    fallbackClassName="w-full h-full bg-surface-container text-primary"
                  />
                  <div className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full bg-inverse-surface/85 backdrop-blur-md text-inverse-on-surface text-[11px] font-semibold flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px] text-primary-fixed">
                      {sample.nicheIcon || 'article'}
                    </span>
                    <span>{sample.nicheLabel}</span>
                  </div>
                  {sample.cornerBadge && (
                    <div className="absolute bottom-2.5 right-2.5 px-2.5 py-0.5 rounded-md text-[11px] font-bold shadow-sm bg-primary-container text-on-primary-container">
                      {sample.cornerBadge}
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  {sample.typeLabel && (
                    <span className="text-[11px] uppercase tracking-wider font-bold text-secondary">
                      {sample.typeLabel}
                    </span>
                  )}
                  {sample.clientOrigin && (
                    <>
                      <span className="w-1 h-1 rounded-full bg-outline-variant" />
                      <span className="text-[12px] text-on-surface-variant">
                        {sample.clientOrigin}
                      </span>
                    </>
                  )}
                </div>

                <h2 className="text-[20px] font-bold text-on-surface tracking-tight mb-2">
                  {sample.title}
                </h2>
                <p className="text-[14px] text-on-surface-variant leading-relaxed mb-3.5">
                  {sample.description}
                </p>
              </div>

              <div>
                <div className="bg-surface-container-low rounded-xl p-3 flex items-center justify-between gap-2 mb-3.5">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[20px] text-primary">
                      conversion_path
                    </span>
                    <span className="text-[12px] font-semibold text-on-surface">
                      {sample.resultLabel}
                    </span>
                  </div>
                  <span className="text-[12px] font-bold bg-primary-container/20 text-on-primary-container px-2.5 py-1 rounded-lg tabular-nums">
                    {sample.resultSummary}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2.5 pt-2.5 border-t border-surface-container">
                  <button
                    type="button"
                    onClick={() => setActiveModalSample(sample)}
                    className="w-full py-2.5 px-3 rounded-xl bg-surface-container-high hover:bg-surface-container-highest text-secondary font-semibold text-[13px] flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span className="material-symbols-outlined text-[18px]">preview</span>
                    <span>লাইভ প্রিভিউ দেখুন</span>
                  </button>
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() => toggleExcerpt(sample.id)}
                    className="w-full py-2.5 px-3 rounded-xl bg-inverse-surface text-inverse-on-surface font-semibold text-[13px] flex items-center justify-center gap-1.5 shadow-sm hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap"
                  >
                    <span className="material-symbols-outlined text-[18px]">article</span>
                    <span>কপি এক্সসার্প্ট</span>
                  </button>
                </div>

                {isExpanded && sample.excerptBody && (
                  <div className="mt-3 pt-3 border-t border-surface-container-high text-[13px] text-on-surface bg-surface-container-low p-3.5 rounded-xl">
                    <p className="font-bold text-on-surface mb-1.5 flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-[16px] text-primary">
                        format_quote
                      </span>
                      <span>{sample.excerptTitle || 'কনটেন্ট এক্সসার্প্ট:'}</span>
                    </p>
                    <p className="italic text-on-surface-variant leading-relaxed whitespace-pre-line">
                      {sample.excerptBody}
                    </p>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </section>

      {/* Client Feedback Snapshot Carousel / Grid */}
      {sampleReviews.length > 0 && (
        <section className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-primary-container" />
              <h2 className="text-[20px] font-bold text-on-surface">ক্লায়েন্ট ফিডব্যাক ও রিভিউ</h2>
            </div>
            <div className="flex items-center gap-1 text-primary-container text-[13px] font-bold tabular-nums">
              <span
                className="material-symbols-outlined text-[18px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                star
              </span>
              <span>৫.০ / ৫.০</span>
            </div>
          </div>

          <div className="flex md:grid md:grid-cols-3 gap-3.5 overflow-x-auto md:overflow-visible no-scrollbar pb-1">
            {sampleReviews.map((rev, idx) => (
              <div
                key={rev.id}
                className="min-w-[280px] max-w-[280px] md:min-w-0 md:max-w-none bg-surface-container-lowest p-4 rounded-2xl shadow-sm border border-outline-variant/30 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex text-amber-500" aria-label="৫ স্টার">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <span
                          key={i}
                          className="material-symbols-outlined text-[16px]"
                          style={{ fontVariationSettings: "'FILL' 1" }}
                        >
                          star
                        </span>
                      ))}
                    </div>
                    {rev.badgeText && (
                      <span className="px-2 py-0.5 rounded text-[10px] bg-primary-container/15 text-on-primary-container font-bold">
                        {rev.badgeText}
                      </span>
                    )}
                  </div>
                  <p className="text-[13px] text-on-surface-variant italic leading-relaxed mb-3">
                    {rev.quote}
                  </p>
                </div>
                <div className="flex items-center gap-2.5 pt-2.5 border-t border-surface-container">
                  <div
                    className={`w-8 h-8 rounded-full font-bold text-xs flex items-center justify-center shrink-0 ${
                      idx % 2 === 0
                        ? 'bg-secondary-container text-on-secondary'
                        : 'bg-primary-container text-on-primary'
                    }`}
                  >
                    {rev.name.slice(0, 2)}
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-[13px] text-on-surface font-bold truncate">
                      {rev.name}
                    </span>
                    <span className="text-[12px] text-tertiary truncate">{rev.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Quick CTA Box */}
      <section className="bg-surface-container-low rounded-2xl p-5 border border-outline-variant/40 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary-container text-on-primary flex items-center justify-center shrink-0 shadow-md">
            <span className="material-symbols-outlined text-[24px]">contact_support</span>
          </div>
          <div>
            <h3 className="text-[18px] font-bold text-on-surface">
              {frontendOptions.samplesCtaTitle}
            </h3>
            <p className="text-[14px] text-on-surface-variant mt-0.5 leading-relaxed">
              {frontendOptions.samplesCtaDesc}
            </p>
          </div>
        </div>

        <div className="flex flex-col items-stretch md:items-end gap-1.5 shrink-0">
          <a
            href={`${siteSettings.whatsappBase}?text=${encodeURIComponent(
              frontendOptions.whatsappDefaultGreeting ||
                'Hello! I would like to see relevant writing samples for my industry.'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="h-12 px-5 rounded-xl bg-primary-container hover:opacity-95 text-on-primary font-semibold text-[13px] flex items-center justify-center gap-2 shadow-md transition-all whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-[20px]">chat</span>
            <span>{frontendOptions.samplesCtaBtn}</span>
          </a>
          <div className="flex items-center justify-center gap-1.5 text-tertiary text-[12px]">
            <span className="w-2 h-2 rounded-full bg-primary-container" />
            <span>{frontendOptions.samplesCtaReplyNote}</span>
          </div>
        </div>
      </section>

      {/* Interactive Live Preview Modal */}
      {activeModalSample && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="sample-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveModalSample(null);
          }}
          className="fixed inset-0 z-50 bg-on-surface/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
        >
          <div className="bg-surface-container-lowest w-full max-w-lg rounded-t-3xl sm:rounded-2xl p-5 shadow-2xl max-h-[85vh] flex flex-col">
            <div className="flex items-center justify-between pb-3 border-b border-surface-container">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[22px] text-primary">
                  preview
                </span>
                <h3 id="sample-modal-title" className="text-[18px] text-on-surface font-bold">
                  {activeModalSample.modalTitle || activeModalSample.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="বন্ধ করুন"
                onClick={() => setActiveModalSample(null)}
                className="w-9 h-9 rounded-full bg-surface-container-high text-on-surface flex items-center justify-center hover:bg-surface-container-highest cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            </div>

            <div className="overflow-y-auto py-4 flex flex-col gap-3 text-[14px] text-on-surface-variant">
              <div className="p-4 rounded-xl bg-surface-container-low border border-outline-variant/30 flex flex-col gap-2.5">
                {activeModalSample.modalKicker && (
                  <span className="text-[11px] uppercase font-bold tracking-wider text-primary">
                    {activeModalSample.modalKicker}
                  </span>
                )}
                <p className="text-[14px] text-on-surface-variant leading-relaxed whitespace-pre-line">
                  {activeModalSample.modalBody || activeModalSample.description}
                </p>
              </div>

              {activeModalSample.modalFooterNote && (
                <p className="text-[13px] text-on-surface-variant leading-relaxed">
                  {activeModalSample.modalFooterNote}
                </p>
              )}
            </div>

            <div className="pt-3 border-t border-surface-container flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setActiveModalSample(null)}
                className="px-4 py-2.5 rounded-xl bg-surface-container-high text-on-surface font-semibold text-[13px] cursor-pointer hover:bg-surface-container-highest transition-colors"
              >
                বন্ধ করুন
              </button>
              <a
                href={`${siteSettings.whatsappBase}?text=${encodeURIComponent(
                  `হ্যালো! আমি "${activeModalSample.title}" স্যাম্পলের মতো কনটেন্ট নিয়ে কথা বলতে চাই।`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-xl bg-primary-container text-on-primary font-semibold text-[13px] flex items-center gap-1.5 hover:opacity-95 transition-opacity"
              >
                <span className="material-symbols-outlined text-[16px]">chat</span>
                <span>এই বিষয়ে কথা বলুন</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
