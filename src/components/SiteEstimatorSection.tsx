import { useState } from 'react';
import { ArrowDownRight, Calculator, Check } from 'lucide-react';
import type { TranslationDictionary } from '../i18n/types';
import {
  calculateSiteEstimate,
  clampEstimatorArea,
  ESTIMATOR_MAX_AREA,
  ESTIMATOR_MIN_AREA,
  ESTIMATOR_PRESETS,
  formatEstimateNote,
  type EstimatorTask,
  type SiteEstimateResult,
} from '../utils/estimator';
import { RevealSection } from './RevealSection';

interface SiteEstimatorSectionProps {
  dict: TranslationDictionary;
  onApplyEstimate: (estimate: SiteEstimateResult, note: string) => void;
}

const TASKS: readonly EstimatorTask[] = [
  'rcc',
  'masonry',
  'plaster',
  'roofing',
] as const;

export function SiteEstimatorSection({
  dict,
  onApplyEstimate,
}: SiteEstimatorSectionProps) {
  const [task, setTask] = useState<EstimatorTask>('rcc');
  const [areaSqFt, setAreaSqFt] = useState<number>(1000);
  const [applied, setApplied] = useState(false);

  const e = dict.estimator;
  const estimate = calculateSiteEstimate(task, areaSqFt);

  const handleAreaInput = (rawValue: string) => {
    const parsed = Number(rawValue);
    if (Number.isNaN(parsed)) {
      return;
    }
    setAreaSqFt(clampEstimatorArea(parsed));
    setApplied(false);
  };

  const handleTaskChange = (nextTask: EstimatorTask) => {
    setTask(nextTask);
    setApplied(false);
  };

  const handleApplyClick = () => {
    const note = formatEstimateNote(estimate, dict);
    onApplyEstimate(estimate, note);
    setApplied(true);
  };

  return (
    <RevealSection
      id="estimator"
      className="border-b border-[var(--color-border)] bg-[var(--color-surface)] py-12 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-bold tracking-wide text-[var(--color-brand-red)]">
            {e.sectionKicker}
          </p>
          <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[var(--color-brand-black)] sm:text-3xl [text-wrap:balance]">
            {e.sectionTitle}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-text)] sm:text-base">
            {e.sectionSubtitle}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-stretch lg:gap-8">
          {/* Left 7 Cols: 16px-Radius Work Type & Area Controls Card */}
          <div className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-[0_1px_2px_rgba(13,13,13,0.04)] sm:p-7 lg:col-span-7">
            <fieldset>
              <legend className="text-sm font-extrabold text-[var(--color-brand-black)]">
                {e.taskLabel}
              </legend>
              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {TASKS.map((t) => {
                  const isActive = task === t;
                  const meta = e.tasks[t];
                  return (
                    <button
                      key={t}
                      type="button"
                      onClick={() => handleTaskChange(t)}
                      aria-pressed={isActive}
                      className={`btn-mechanical flex min-h-[58px] flex-col justify-center rounded-[var(--radius-inner)] border px-4 py-3 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-red)] ${
                        isActive
                          ? 'border-[var(--color-brand-black)] bg-[var(--color-brand-black)] text-white'
                          : 'border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-brand-black)] hover:border-[var(--color-brand-black)]'
                      }`}
                    >
                      <span className="text-sm font-bold">{meta.label}</span>
                      <span
                        className={`mt-0.5 text-xs ${
                          isActive ? 'text-neutral-300' : 'text-neutral-600'
                        }`}
                      >
                        {meta.spec}
                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* Step 2: Area Input + Slider + Presets */}
            <div className="mt-6 border-t border-[var(--color-border)] pt-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor="estimator-area-input"
                  className="text-sm font-extrabold text-[var(--color-brand-black)]"
                >
                  {e.areaLabel}
                </label>
                <div className="flex items-center gap-2">
                  <input
                    id="estimator-area-input"
                    type="number"
                    min={ESTIMATOR_MIN_AREA}
                    max={ESTIMATOR_MAX_AREA}
                    step={50}
                    value={areaSqFt}
                    onChange={(ev) => handleAreaInput(ev.target.value)}
                    className="w-28 rounded-[var(--radius-inner)] border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-1.5 text-right text-sm font-extrabold text-[var(--color-brand-black)] tabular-nums focus:border-[var(--color-brand-black)] focus:bg-white focus:outline-none"
                  />
                  <span className="text-xs font-bold text-neutral-600">
                    {e.areaUnitShort}
                  </span>
                </div>
              </div>

              <input
                type="range"
                aria-label={e.areaLabel}
                min={ESTIMATOR_MIN_AREA}
                max={5000}
                step={50}
                value={Math.min(5000, areaSqFt)}
                onChange={(ev) => handleAreaInput(ev.target.value)}
                className="mt-4 h-2 w-full cursor-pointer accent-[var(--color-brand-red)]"
              />

              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="text-xs font-medium text-neutral-600 mr-1">
                  {e.presetsLabel}
                </span>
                {ESTIMATOR_PRESETS.map((preset) => {
                  const isSelected = areaSqFt === preset;
                  return (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => {
                        setAreaSqFt(preset);
                        setApplied(false);
                      }}
                      className={`btn-mechanical min-h-[36px] rounded-[var(--radius-inner)] border px-3 py-1 text-xs font-bold tabular-nums cursor-pointer ${
                        isSelected
                          ? 'border-[var(--color-brand-red)] bg-[var(--color-brand-red)] text-white'
                          : 'border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-brand-black)] hover:border-[var(--color-brand-black)]'
                      }`}
                    >
                      {preset.toLocaleString('en-IN')} {e.areaUnitShort}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right 5 Cols: 16px-Radius Dark Calculation Readout Card */}
          <div className="flex flex-col justify-between overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-brand-black)] bg-[var(--color-brand-black)] text-white shadow-[0_1px_2px_rgba(13,13,13,0.06)] lg:col-span-5">
            <div className="p-6">
              <div className="flex items-center justify-between gap-2 border-b border-neutral-800 pb-4">
                <h3 className="text-sm font-bold text-white">
                  {e.resultTitle}
                </h3>
                <Calculator
                  className="h-4 w-4 text-[var(--color-brand-red)] shrink-0"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </div>

              {/* Estimated Output Rows */}
              <div
                data-testid="estimator-results"
                className="mt-4 divide-y divide-neutral-800"
              >
                {estimate.items.map((item) => {
                  const mat = dict.materials.items[item.materialId];
                  return (
                    <div
                      key={item.materialId}
                      className="flex items-baseline justify-between gap-4 py-3.5"
                    >
                      <div>
                        <div className="text-sm font-bold text-white">
                          {mat.name}
                        </div>
                        <div className="text-xs text-neutral-400">
                          {mat.localName}
                        </div>
                      </div>
                      <div className="text-right tabular-nums">
                        <span className="text-2xl font-extrabold text-white">
                          ~{item.value.toLocaleString('en-IN')}
                        </span>
                        <span className="ml-1.5 text-xs font-bold text-[var(--color-brand-red)]">
                          {e.units[item.unitKey]}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Suggested Dispatch Mode */}
              <div className="mt-4 rounded-[var(--radius-inner)] border border-neutral-800 bg-neutral-950 px-4 py-3">
                <div className="text-xs text-neutral-400">
                  {e.recommendedLoadLabel}
                </div>
                <div className="mt-0.5 text-sm font-bold text-white">
                  {dict.inquiry.loads[estimate.recommendedLoad].label}
                </div>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-neutral-400">
                {e.disclaimer}
              </p>
            </div>

            <div className="border-t border-neutral-800 bg-neutral-950 p-5">
              <button
                type="button"
                onClick={handleApplyClick}
                data-testid="apply-estimate-btn"
                className="btn-mechanical flex w-full min-h-[48px] items-center justify-center gap-2 rounded-[var(--radius-btn)] bg-[var(--color-brand-red)] px-5 py-2.5 text-sm font-bold text-white hover:bg-[var(--color-brand-red-dark)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {applied ? (
                  <>
                    <Check className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    <span>{e.appliedNote}</span>
                  </>
                ) : (
                  <>
                    <span>{e.applyCta}</span>
                    <ArrowDownRight className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
