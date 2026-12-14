import {
  ArrowUpRight,
  Check,
  Clock,
  MapPin,
  Package,
  ShieldCheck,
  Star,
  Truck,
  User,
} from 'lucide-react';
import type { TranslationDictionary } from '../i18n/types';
import { RevealSection } from './RevealSection';

interface ProofAndSupplySectionProps {
  dict: TranslationDictionary;
  activeArea: string;
  onSelectDeliveryZone: (areaLabel: string) => void;
}

/**
 * Surat Delivery Coverage & Local Proof Bento Section:
 * Consolidates verified customer feedback (5.0★ Google / 4.0★ Justdial),
 * proprietor details (Dharmeshbhai Narsinhbhai Kacha), wholesale/retail supply modes,
 * and scannable interactive Surat delivery zone chips into cohesive 16px-radius Bento tiles.
 */
export function ProofAndSupplySection({
  dict,
  activeArea,
  onSelectDeliveryZone,
}: ProofAndSupplySectionProps) {
  const s = dict.supplyProof;
  const p = dict.process;

  return (
    <RevealSection
      id="supply"
      className="border-b border-[var(--color-border)] bg-[var(--color-bg)] py-12 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-bold tracking-wide text-[var(--color-brand-red)]">
            {s.sectionKicker}
          </p>
          <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[var(--color-brand-black)] sm:text-3xl [text-wrap:balance]">
            {s.sectionTitle}
          </h2>
        </div>

        {/* Row 1: Verified Customer Quote & Proprietor Bento + Wholesale/Retail Bento */}
        <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-stretch">
          {/* Left 7 cols: Verified Local Reputation & Quote Bento Card (#0D0D0D contrast) */}
          <div className="flex flex-col justify-between rounded-[var(--radius-card)] border border-[var(--color-brand-black)] bg-[var(--color-brand-black)] p-6 text-white shadow-[0_1px_2px_rgba(13,13,13,0.06)] sm:p-8 lg:col-span-7">
            <div>
              <p className="text-xs font-bold tracking-wide text-[var(--color-brand-red)]">
                {s.reputationKicker}
              </p>

              <blockquote className="mt-4">
                <div
                  className="flex items-center gap-1 text-[var(--color-brand-red)]"
                  aria-label="5 out of 5 stars"
                >
                  <Star className="h-4 w-4 fill-current" aria-hidden="true" />
                  <Star className="h-4 w-4 fill-current" aria-hidden="true" />
                  <Star className="h-4 w-4 fill-current" aria-hidden="true" />
                  <Star className="h-4 w-4 fill-current" aria-hidden="true" />
                  <Star className="h-4 w-4 fill-current" aria-hidden="true" />
                  <span className="ml-2 text-xs font-bold text-white tabular-nums">
                    {s.googleRatingValue} {s.googleRatingLabel}
                  </span>
                </div>

                <p className="mt-3 text-2xl font-extrabold tracking-tight text-white leading-snug sm:text-3xl [text-wrap:balance]">
                  {s.googleQuoteOriginal}
                </p>
                <p className="mt-1.5 text-sm font-medium text-neutral-300 sm:text-base">
                  {s.googleQuoteTranslation}
                </p>
                <footer className="mt-2.5 text-xs text-neutral-400">
                  — {s.googleQuoteAttribution}
                </footer>
              </blockquote>
            </div>

            {/* 3-Column Verified Proof & Rating Tiles (10px Inner Radius) */}
            <div className="mt-7 grid grid-cols-3 gap-2.5">
              <div className="rounded-[var(--radius-inner)] border border-neutral-800 bg-neutral-950 px-3.5 py-3">
                <div className="text-lg font-extrabold text-white tabular-nums sm:text-xl">
                  {s.googleRatingValue}
                </div>
                <div className="mt-0.5 text-[11px] font-medium text-neutral-400">
                  {s.googleRatingLabel}
                </div>
              </div>
              <div className="rounded-[var(--radius-inner)] border border-neutral-800 bg-neutral-950 px-3.5 py-3">
                <div className="text-lg font-extrabold text-white tabular-nums sm:text-xl">
                  {s.justdialRatingValue}
                </div>
                <div className="mt-0.5 text-[11px] font-medium text-neutral-400">
                  {s.justdialRatingLabel}
                </div>
              </div>
              <div className="rounded-[var(--radius-inner)] border border-neutral-800 bg-neutral-950 px-3.5 py-3">
                <div className="text-lg font-extrabold text-[var(--color-brand-red)] tabular-nums sm:text-xl">
                  {s.tenureValue}
                </div>
                <div className="mt-0.5 text-[11px] font-medium text-neutral-400">
                  {s.tenureLabel}
                </div>
              </div>
            </div>
          </div>

          {/* Right 5 cols: Proprietor & Operational Yard Specifications Card */}
          <div className="flex flex-col justify-between rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-[0_1px_2px_rgba(13,13,13,0.04)] sm:p-7 lg:col-span-5">
            <div>
              <h3 className="text-base font-extrabold tracking-tight text-[var(--color-brand-black)]">
                {s.specsTitle}
              </h3>
              <p className="mt-1 text-xs text-neutral-600">{s.justdialNote}</p>

              <dl className="mt-5 space-y-2.5 text-sm">
                <div className="flex items-center justify-between gap-3 rounded-[var(--radius-inner)] border border-[var(--color-border)] bg-[var(--color-bg)] px-3.5 py-2.5">
                  <dt className="flex items-center gap-2 text-xs font-semibold text-neutral-600 shrink-0">
                    <User className="h-3.5 w-3.5 text-[var(--color-brand-red)]" strokeWidth={1.75} aria-hidden="true" />
                    <span>{s.specProprietorLabel}</span>
                  </dt>
                  <dd className="text-right text-xs font-bold text-[var(--color-brand-black)] sm:text-sm">
                    {dict.meta.proprietorName}
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-3 rounded-[var(--radius-inner)] border border-[var(--color-border)] bg-[var(--color-bg)] px-3.5 py-2.5">
                  <dt className="flex items-center gap-2 text-xs font-semibold text-neutral-600 shrink-0">
                    <ShieldCheck className="h-3.5 w-3.5 text-[var(--color-brand-red)]" strokeWidth={1.75} aria-hidden="true" />
                    <span>{s.specExperienceLabel}</span>
                  </dt>
                  <dd className="text-right text-xs font-bold text-[var(--color-brand-black)] tabular-nums sm:text-sm">
                    {s.specExperienceValue}
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-3 rounded-[var(--radius-inner)] border border-[var(--color-border)] bg-[var(--color-bg)] px-3.5 py-2.5">
                  <dt className="flex items-center gap-2 text-xs font-semibold text-neutral-600 shrink-0">
                    <MapPin className="h-3.5 w-3.5 text-[var(--color-brand-red)]" strokeWidth={1.75} aria-hidden="true" />
                    <span>{s.specLandmarkLabel}</span>
                  </dt>
                  <dd className="text-right text-xs font-bold text-[var(--color-brand-black)] sm:text-sm">
                    {s.specLandmarkValue}
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-3 rounded-[var(--radius-inner)] border border-[var(--color-border)] bg-[var(--color-bg)] px-3.5 py-2.5">
                  <dt className="flex items-center gap-2 text-xs font-semibold text-neutral-600 shrink-0">
                    <Clock className="h-3.5 w-3.5 text-[var(--color-brand-red)]" strokeWidth={1.75} aria-hidden="true" />
                    <span>{s.specHoursLabel}</span>
                  </dt>
                  <dd className="text-right text-xs font-bold text-[var(--color-brand-black)] tabular-nums sm:text-sm">
                    {s.specHoursValue}
                  </dd>
                </div>
              </dl>
            </div>

            <p className="mt-4 text-xs font-medium text-neutral-500">
              {dict.meta.businessName} · {dict.meta.altName}
            </p>
          </div>
        </div>

        {/* Row 2: Wholesale Bulk + Retail Orders Bento Tiles */}
        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-[0_1px_2px_rgba(13,13,13,0.04)]">
            <div className="flex items-center justify-between gap-2 pb-4 border-b border-[var(--color-border)]">
              <span className="text-xs font-bold text-[var(--color-brand-red)]">
                {s.wholesaleTag}
              </span>
              <Truck className="h-5 w-5 text-[var(--color-brand-black)] shrink-0" strokeWidth={1.75} aria-hidden="true" />
            </div>
            <h3 className="mt-4 text-lg font-extrabold tracking-tight text-[var(--color-brand-black)]">
              {s.wholesaleTitle}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--color-text)]">
              {s.wholesaleDesc}
            </p>
            <ul className="mt-4 space-y-2 border-t border-[var(--color-border)] pt-4">
              {s.wholesalePoints.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--color-text)] sm:text-sm">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-brand-red)]" strokeWidth={1.75} aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-[0_1px_2px_rgba(13,13,13,0.04)]">
            <div className="flex items-center justify-between gap-2 pb-4 border-b border-[var(--color-border)]">
              <span className="text-xs font-bold text-neutral-600">
                {s.retailTag}
              </span>
              <Package className="h-5 w-5 text-[var(--color-brand-black)] shrink-0" strokeWidth={1.75} aria-hidden="true" />
            </div>
            <h3 className="mt-4 text-lg font-extrabold tracking-tight text-[var(--color-brand-black)]">
              {s.retailTitle}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--color-text)]">
              {s.retailDesc}
            </p>
            <ul className="mt-4 space-y-2 border-t border-[var(--color-border)] pt-4">
              {s.retailPoints.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--color-text)] sm:text-sm">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-brand-black)]" strokeWidth={1.75} aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Row 3: Scannable Surat Delivery Coverage Bento Card (16px card + 10px zone chips) */}
        <div className="mt-5 rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-[0_1px_2px_rgba(13,13,13,0.04)] sm:p-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <h3 className="flex items-center gap-2 text-sm font-extrabold text-[var(--color-brand-black)]">
              <MapPin className="h-4 w-4 text-[var(--color-brand-red)] shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span>{p.zonesLabel}</span>
            </h3>
            <span className="text-xs font-medium text-neutral-600">{p.zonesHint}</span>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {dict.areas.map((zone) => {
              const isSelected =
                activeArea.trim().toLowerCase() === zone.label.toLowerCase();
              return (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() => onSelectDeliveryZone(zone.label)}
                  className={`btn-mechanical flex min-h-[42px] items-center justify-between gap-2 rounded-[var(--radius-inner)] border px-3.5 py-2 text-left text-xs font-bold cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-black)] ${
                    isSelected
                      ? 'border-[var(--color-brand-red)] bg-[var(--color-brand-red)] text-white'
                      : 'border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-brand-black)] hover:border-[var(--color-brand-black)]'
                  }`}
                >
                  <span className="truncate">{zone.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
