import { useState, type MouseEvent } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  MessageCircle,
  RotateCcw,
} from 'lucide-react';
import type {
  KapchiGradeId,
  LoadType,
  MaterialId,
  RetiGradeId,
  TranslationDictionary,
} from '../i18n/types';
import {
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  KAPCHI_GRADE_ORDER,
  LOAD_ORDER,
  MATERIAL_ORDER,
  RETI_GRADE_ORDER,
  validateInquiry,
  type InquiryFormState,
} from '../utils/inquiry';
import { RevealSection } from './RevealSection';

interface WhatsAppInquiryBuilderProps {
  dict: TranslationDictionary;
  formState: InquiryFormState;
  onToggleMaterial: (id: MaterialId) => void;
  onToggleRetiGrade: (grade: RetiGradeId) => void;
  onToggleKapchiGrade: (grade: KapchiGradeId) => void;
  onLoadTypeChange: (loadType: LoadType) => void;
  onAreaChange: (area: string) => void;
  onNotesChange: (notes: string) => void;
  onReset: () => void;
}

export function WhatsAppInquiryBuilder({
  dict,
  formState,
  onToggleMaterial,
  onToggleRetiGrade,
  onToggleKapchiGrade,
  onLoadTypeChange,
  onAreaChange,
  onNotesChange,
  onReset,
}: WhatsAppInquiryBuilderProps) {
  const [showErrors, setShowErrors] = useState(false);
  const [copied, setCopied] = useState(false);

  const q = dict.inquiry;
  const validation = validateInquiry(formState);
  const previewMessage = validation.isValid
    ? buildWhatsAppMessage(formState, dict)
    : '';
  const whatsappHref = validation.isValid
    ? buildWhatsAppUrl(previewMessage)
    : '#inquiry-errors';

  const handleSendClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!validation.isValid) {
      event.preventDefault();
      setShowErrors(true);
    } else {
      setShowErrors(false);
    }
  };

  const handleCopy = async () => {
    if (!validation.isValid) {
      setShowErrors(true);
      return;
    }
    try {
      await navigator.clipboard.writeText(previewMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  const handleResetClick = () => {
    setShowErrors(false);
    setCopied(false);
    onReset();
  };

  return (
    <RevealSection
      id="inquiry"
      className="border-b border-[var(--color-border)] bg-[var(--color-bg)] py-12 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-bold tracking-wide text-[var(--color-brand-red)]">
            {q.sectionKicker}
          </p>
          <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[var(--color-brand-black)] sm:text-3xl [text-wrap:balance]">
            {q.sectionTitle}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-text)] sm:text-base">
            {q.sectionSubtitle}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-start lg:gap-8">
          {/* Left 7 Cols: 16px-Radius Interactive Load & Area Estimator Card */}
          <div className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-[0_1px_2px_rgba(13,13,13,0.04)] sm:p-7 lg:col-span-7">
            {/* Validation Error Banner (Explicit icon + text, never hue-only) */}
            {showErrors && !validation.isValid && (
              <div
                id="inquiry-errors"
                role="alert"
                className="mb-6 rounded-[var(--radius-inner)] border border-[var(--color-brand-red)] bg-red-50 p-4 text-sm text-[var(--color-brand-black)]"
              >
                <div className="flex items-start gap-2.5">
                  <AlertCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-brand-red)]"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-bold text-[var(--color-brand-black)]">
                      {q.errors.heading}
                    </p>
                    <ul className="mt-1.5 list-disc pl-4 space-y-1 text-xs sm:text-sm">
                      {validation.errors.materials && (
                        <li>{q.errors.materialsRequired}</li>
                      )}
                      {validation.errors.deliveryArea && (
                        <li>{q.errors.areaRequired}</li>
                      )}
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {/* Step 1: Clean 2x2 Grid of 10px-Radius Material Selection Chips */}
            <fieldset>
              <legend className="text-xs font-extrabold tracking-wide text-[var(--color-brand-red)]">
                {q.stepMaterials}
              </legend>
              <p className="mt-1 text-xs text-neutral-600">
                {q.stepMaterialsHint}
              </p>

              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {MATERIAL_ORDER.map((id) => {
                  const item = dict.materials.items[id];
                  const selected = formState.materials.includes(id);

                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => onToggleMaterial(id)}
                      aria-pressed={selected}
                      className={`btn-mechanical flex min-h-[46px] items-center gap-2.5 rounded-[var(--radius-inner)] border px-3.5 py-2.5 text-left text-sm font-bold cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-black)] ${
                        selected
                          ? 'border-[var(--color-brand-black)] bg-[var(--color-brand-black)] text-white'
                          : 'border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text)] hover:border-[var(--color-brand-black)]'
                      }`}
                    >
                      <span
                        className={`shrink-0 ${
                          selected
                            ? 'text-[var(--color-brand-red)] font-extrabold'
                            : 'text-neutral-500'
                        }`}
                        aria-hidden="true"
                      >
                        {selected ? '✓' : '+'}
                      </span>
                      <span className="truncate">
                        {item.name} ({item.localName})
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Contextual Sub-Grade Selector Chips for Reti & Kapchi (8px radius) */}
              {formState.materials.includes('reti') && (
                <div
                  data-testid="reti-grade-selector"
                  className="mt-3.5 rounded-[var(--radius-inner)] border border-[var(--color-border)] bg-[var(--color-bg)] p-3.5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-1">
                    <span className="text-xs font-extrabold text-[var(--color-brand-black)]">
                      {q.retiGradePrompt}
                    </span>
                    <span className="text-[11px] font-medium text-neutral-600">
                      {q.gradeOptionalHint}
                    </span>
                  </div>
                  <div
                    role="group"
                    aria-label={q.retiGradePrompt}
                    className="mt-2.5 flex flex-wrap gap-2"
                  >
                    {RETI_GRADE_ORDER.map((gradeId) => {
                      const isGradeSelected =
                        formState.retiGrades.includes(gradeId);
                      return (
                        <button
                          key={gradeId}
                          type="button"
                          onClick={() => onToggleRetiGrade(gradeId)}
                          aria-pressed={isGradeSelected}
                          className={`btn-mechanical min-h-[36px] rounded-[var(--radius-btn)] border px-3 py-1.5 text-xs font-bold whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-black)] ${
                            isGradeSelected
                              ? 'border-[var(--color-brand-red)] bg-[var(--color-brand-red)] text-white'
                              : 'border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-brand-black)] hover:border-[var(--color-brand-black)]'
                          }`}
                        >
                          {q.retiGrades[gradeId].chip}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {formState.materials.includes('kapchi') && (
                <div
                  data-testid="kapchi-grade-selector"
                  className="mt-3 rounded-[var(--radius-inner)] border border-[var(--color-border)] bg-[var(--color-bg)] p-3.5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-1">
                    <span className="text-xs font-extrabold text-[var(--color-brand-black)]">
                      {q.kapchiGradePrompt}
                    </span>
                    <span className="text-[11px] font-medium text-neutral-600">
                      {q.gradeOptionalHint}
                    </span>
                  </div>
                  <div
                    role="group"
                    aria-label={q.kapchiGradePrompt}
                    className="mt-2.5 flex flex-wrap gap-2"
                  >
                    {KAPCHI_GRADE_ORDER.map((gradeId) => {
                      const isGradeSelected =
                        formState.kapchiGrades.includes(gradeId);
                      return (
                        <button
                          key={gradeId}
                          type="button"
                          onClick={() => onToggleKapchiGrade(gradeId)}
                          aria-pressed={isGradeSelected}
                          className={`btn-mechanical min-h-[36px] rounded-[var(--radius-btn)] border px-3 py-1.5 text-xs font-bold whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-black)] ${
                            isGradeSelected
                              ? 'border-[var(--color-brand-red)] bg-[var(--color-brand-red)] text-white'
                              : 'border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-brand-black)] hover:border-[var(--color-brand-black)]'
                          }`}
                        >
                          {q.kapchiGrades[gradeId].chip}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </fieldset>

            {/* Step 2: 4-Option Order Scale Selector (10px-Radius Inner Cards) */}
            <fieldset className="mt-6 border-t border-[var(--color-border)] pt-6">
              <legend className="text-xs font-extrabold tracking-wide text-[var(--color-brand-red)]">
                {q.stepLoadType}
              </legend>

              <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {LOAD_ORDER.map((loadId) => {
                  const loadMeta = q.loads[loadId];
                  const isActive = formState.loadType === loadId;
                  return (
                    <button
                      key={loadId}
                      type="button"
                      onClick={() => onLoadTypeChange(loadId)}
                      aria-pressed={isActive}
                      className={`btn-mechanical flex min-h-[68px] flex-col justify-between rounded-[var(--radius-inner)] border px-3 py-2.5 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-black)] ${
                        isActive
                          ? 'border-[var(--color-brand-red)] bg-[var(--color-brand-red)] text-white'
                          : 'border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-brand-black)] hover:border-[var(--color-brand-black)]'
                      }`}
                    >
                      <span className="text-xs font-extrabold leading-snug">
                        {loadMeta.label}
                      </span>
                      <span
                        className={`mt-1 text-[11px] leading-tight ${
                          isActive ? 'text-red-100' : 'text-neutral-600'
                        }`}
                      >
                        {loadMeta.hint}
                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* Step 3: Surat Delivery Area Input + Quick Zone Chips (10px Radius) */}
            <div className="mt-6 border-t border-[var(--color-border)] pt-6">
              <label
                htmlFor="surat-delivery-area"
                className="block text-xs font-extrabold tracking-wide text-[var(--color-brand-red)]"
              >
                {q.stepArea}
              </label>
              <input
                id="surat-delivery-area"
                type="text"
                value={formState.deliveryArea}
                onChange={(e) => onAreaChange(e.target.value)}
                placeholder={q.areaPlaceholder}
                aria-invalid={showErrors && validation.errors.deliveryArea}
                className={`mt-2.5 block w-full min-h-[46px] rounded-[var(--radius-inner)] border px-3.5 py-2.5 text-sm text-[var(--color-brand-black)] placeholder:text-neutral-500 focus:border-[var(--color-brand-black)] focus:bg-white focus:outline-none ${
                  showErrors && validation.errors.deliveryArea
                    ? 'border-[var(--color-brand-red)] bg-red-50/40 ring-1 ring-[var(--color-brand-red)]'
                    : 'border-[var(--color-border)] bg-[var(--color-bg)]'
                }`}
              />

              <div className="mt-3">
                <span className="block text-xs font-medium text-neutral-600 mb-2">
                  {q.areaQuickLabel}
                </span>
                <div className="flex flex-wrap gap-2">
                  {dict.areas.map((area) => {
                    const isCurrent =
                      formState.deliveryArea.trim().toLowerCase() ===
                      area.label.toLowerCase();
                    return (
                      <button
                        key={area.id}
                        type="button"
                        onClick={() => onAreaChange(area.label)}
                        className={`btn-mechanical min-h-[36px] rounded-[var(--radius-inner)] border px-3 py-1.5 text-xs font-bold whitespace-nowrap cursor-pointer ${
                          isCurrent
                            ? 'border-[var(--color-brand-red)] bg-[var(--color-brand-red)] text-white'
                            : 'border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-brand-black)] hover:border-[var(--color-brand-black)]'
                        }`}
                      >
                        {area.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Step 4: Optional Notes (10px Radius) */}
            <div className="mt-6 border-t border-[var(--color-border)] pt-6">
              <label
                htmlFor="inquiry-notes"
                className="block text-xs font-extrabold tracking-wide text-[var(--color-brand-black)]"
              >
                {q.stepNotes}
              </label>
              <input
                id="inquiry-notes"
                type="text"
                value={formState.notes}
                onChange={(e) => onNotesChange(e.target.value)}
                placeholder={q.notesPlaceholder}
                className="mt-2.5 block w-full min-h-[46px] rounded-[var(--radius-inner)] border border-[var(--color-border)] bg-[var(--color-bg)] px-3.5 py-2.5 text-sm text-[var(--color-brand-black)] placeholder:text-neutral-500 focus:border-[var(--color-brand-black)] focus:bg-white focus:outline-none"
              />
            </div>

            {/* Full-Width 12px-Radius WhatsApp Launch Button + Utility Actions */}
            <div className="mt-7 space-y-3 border-t border-[var(--color-border)] pt-6">
              <a
                href={whatsappHref}
                target={validation.isValid ? '_blank' : undefined}
                rel={validation.isValid ? 'noopener noreferrer' : undefined}
                onClick={handleSendClick}
                data-testid="whatsapp-submit-link"
                className="btn-mechanical flex w-full min-h-[50px] items-center justify-center gap-2 rounded-[var(--radius-btn)] bg-[var(--color-brand-red)] px-6 py-3 text-sm font-bold text-white hover:bg-[var(--color-brand-red-dark)] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-black)]"
              >
                <MessageCircle
                  className="h-4 w-4 shrink-0"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span>{q.submitCta}</span>
              </a>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="btn-mechanical inline-flex flex-1 min-h-[44px] items-center justify-center gap-2 rounded-[var(--radius-btn)] border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-2.5 text-xs font-bold text-[var(--color-brand-black)] hover:border-[var(--color-brand-black)] whitespace-nowrap cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check
                        className="h-4 w-4 text-[var(--color-brand-red)]"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <span>{q.copiedCta}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                      <span>{q.copyCta}</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleResetClick}
                  aria-label={q.resetCta}
                  className="btn-mechanical inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[var(--radius-btn)] border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2.5 text-xs font-bold text-neutral-700 hover:border-[var(--color-brand-black)] hover:text-[var(--color-brand-black)] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                  <span>{q.resetCta}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right 5 Cols: 16px-Radius Live WhatsApp Dispatch Preview Card */}
          <aside className="overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[0_1px_2px_rgba(13,13,13,0.04)] lg:col-span-5 lg:sticky lg:top-24">
            <div className="bg-[var(--color-brand-black)] px-5 py-4 text-white">
              <h3 className="text-sm font-bold text-white">{q.previewTitle}</h3>
              <p className="mt-0.5 text-xs text-neutral-300 tabular-nums">
                {q.previewRecipient}
              </p>
            </div>

            <div className="p-5 sm:p-6">
              {validation.isValid ? (
                <pre
                  data-testid="whatsapp-message-preview"
                  className="whitespace-pre-wrap break-words rounded-[var(--radius-inner)] border border-[var(--color-border)] bg-[var(--color-bg)] p-4 font-sans text-sm leading-relaxed text-[var(--color-brand-black)]"
                >
                  {previewMessage}
                </pre>
              ) : (
                <div
                  data-testid="whatsapp-preview-empty"
                  className="rounded-[var(--radius-inner)] border border-dashed border-neutral-400 bg-[var(--color-bg)] p-5 text-sm leading-relaxed text-neutral-600"
                >
                  {q.previewEmptyHint}
                </div>
              )}

              <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-neutral-600 tabular-nums">
                <span>wa.me/919979966877</span>
                <span aria-hidden="true">·</span>
                <span>{dict.meta.hoursShort}</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </RevealSection>
  );
}
