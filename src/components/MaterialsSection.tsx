import { useState } from 'react';
import { ArrowDownRight, ArrowRight, CheckSquare, Plus } from 'lucide-react';
import type { MaterialId, TranslationDictionary } from '../i18n/types';
import {
  filterMaterialsByCategory,
  type MaterialFilter,
} from '../utils/inquiry';
import { MaterialDiagram } from './MaterialDiagrams';
import { RevealSection } from './RevealSection';

interface MaterialsSectionProps {
  dict: TranslationDictionary;
  selectedMaterials: MaterialId[];
  onSelectMaterialAndScroll: (id: MaterialId, gradeId?: string) => void;
}

const BASE = import.meta.env.BASE_URL;

const MATERIAL_IMAGES: Record<MaterialId, string> = {
  reti: `${BASE}images/material_river_sand_1797233643908.webp`,
  eat: `${BASE}images/material_clay_bricks_1797233643175.webp`,
  kapchi: `${BASE}images/material_stone_kapchi_1797233645248.webp`,
  tiles: `${BASE}images/material_roofing_tiles_1797233642837.webp`,
};

const FILTER_OPTIONS: readonly MaterialFilter[] = [
  'all',
  'rcc',
  'masonry',
  'roofing',
] as const;

const DEFAULT_ACTIVE_GRADES: Partial<Record<MaterialId, string>> = {
  reti: 'plaster',
  eat: 'red-clay',
  kapchi: '20mm',
};

export function MaterialsSection({
  dict,
  selectedMaterials,
  onSelectMaterialAndScroll,
}: MaterialsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<MaterialFilter>('all');
  const [activeGrades, setActiveGrades] = useState<
    Partial<Record<MaterialId, string>>
  >(DEFAULT_ACTIVE_GRADES);
  const [failedImages, setFailedImages] = useState<
    Partial<Record<MaterialId, boolean>>
  >({});

  const visibleMaterialIds = filterMaterialsByCategory(activeFilter);

  const handleImageError = (id: MaterialId) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <RevealSection
      id="materials"
      className="border-b border-[var(--color-border)] bg-[var(--color-surface)] py-12 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Heading Row */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-wide text-[var(--color-brand-red)]">
              {dict.materials.sectionKicker}
            </p>
            <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[var(--color-brand-black)] sm:text-3xl [text-wrap:balance]">
              {dict.materials.sectionTitle}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-text)] sm:text-base">
              {dict.materials.sectionSubtitle}
            </p>
          </div>

          {selectedMaterials.length > 0 && (
            <div className="flex items-center justify-between gap-3 rounded-[var(--radius-btn)] border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-2.5 shrink-0">
              <span className="text-xs font-semibold text-[var(--color-brand-black)] tabular-nums">
                {dict.materials.selectedCountPrefix}{' '}
                <strong className="text-[var(--color-brand-red)]">
                  {selectedMaterials.length}
                </strong>{' '}
                {dict.materials.selectedCountSuffix}
              </span>
              <a
                href="#inquiry"
                className="btn-mechanical inline-flex items-center gap-1 rounded-[var(--radius-inner)] bg-[var(--color-brand-red)] px-3 py-1.5 text-xs font-bold text-white hover:bg-[var(--color-brand-red-dark)] whitespace-nowrap shrink-0"
              >
                <span>{dict.materials.goToInquiry}</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
              </a>
            </div>
          )}
        </div>

        {/* Interactive Construction Stage Filter Bar */}
        <div
          role="group"
          aria-label="Filter materials by construction stage"
          className="mt-6 flex flex-wrap items-center gap-2 pb-6"
        >
          {FILTER_OPTIONS.map((filterKey) => {
            const isActive = activeFilter === filterKey;
            return (
              <button
                key={filterKey}
                type="button"
                onClick={() => setActiveFilter(filterKey)}
                aria-pressed={isActive}
                className={`btn-mechanical min-h-[40px] rounded-[var(--radius-inner)] border px-4 py-2 text-xs font-bold whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-black)] ${
                  isActive
                    ? 'border-[var(--color-brand-black)] bg-[var(--color-brand-black)] text-white'
                    : 'border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-brand-black)] hover:border-[var(--color-brand-black)]'
                }`}
              >
                {dict.materials.filters[filterKey]}
              </button>
            );
          })}
        </div>

        {/* Uniform, easy-to-scan 2-column Material Catalog Grid */}
        <div
          data-testid="materials-bento-grid"
          className={`grid grid-cols-1 gap-7 sm:gap-8 ${
            visibleMaterialIds.length === 1 ? 'md:grid-cols-1 max-w-3xl' : 'md:grid-cols-2'
          }`}
        >
          {visibleMaterialIds.map((id) => {
            const item = dict.materials.items[id];
            const isSelected = selectedMaterials.includes(id);
            const useFallback = Boolean(failedImages[id]);
            const grades = item.grades;
            const activeGrade =
              grades && grades.length > 0
                ? grades.find((g) => g.id === activeGrades[id]) ?? grades[0]
                : undefined;

            return (
              <article
                key={id}
                data-testid={`material-card-${id}`}
                className={`flex flex-col justify-between overflow-hidden rounded-[var(--radius-card)] border bg-[var(--color-surface)] shadow-[0_1px_2px_rgba(13,13,13,0.04)] transition-colors duration-150 ${
                  isSelected
                    ? 'border-[var(--color-brand-red)] ring-1 ring-[var(--color-brand-red)]'
                    : 'border-[var(--color-border)] hover:border-[var(--color-brand-black)]'
                }`}
              >
                <div>
                  {/* 16:9 Daylight WebP Photography with explicit width/height & SVG fallback */}
                  <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[var(--color-border)] bg-[var(--color-bg)]">
                    {!useFallback ? (
                      <img
                        src={MATERIAL_IMAGES[id]}
                        alt={`${item.name} (${item.localName}) — ${item.gradeValue}`}
                        width={960}
                        height={717}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        onError={() => handleImageError(id)}
                        className="h-full w-full object-cover object-center"
                      />
                    ) : (
                      <MaterialDiagram id={id} />
                    )}

                    {/* Measured Contrast Scrim */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent px-5 pt-8 pb-3.5">
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-xs font-extrabold tracking-wide text-white tabular-nums">
                          <span className="text-[var(--color-brand-red)] mr-1.5">
                            {item.index}
                          </span>
                          {item.localName}
                        </span>
                        {isSelected && (
                          <span className="rounded-[var(--radius-badge)] bg-[var(--color-brand-red)] px-2.5 py-1 text-xs font-bold text-white">
                            ✓ {item.selectedCta}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-5 sm:p-6">
                    <h3 className="text-lg font-extrabold tracking-tight text-[var(--color-brand-black)] sm:text-xl">
                      {item.name}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-[var(--color-text)]">
                      {item.description}
                    </p>

                    {/* Expandable / Tabbed Indian & Gujarat Construction Grade Breakdown */}
                    {grades && grades.length > 0 && activeGrade ? (
                      <div className="mt-4">
                        {item.gradesHeading && (
                          <p className="text-[11px] font-bold tracking-wide text-neutral-600">
                            {item.gradesHeading}
                          </p>
                        )}
                        <div
                          role="tablist"
                          aria-label={`${item.name} grades`}
                          className="mt-2 flex flex-wrap gap-1.5"
                        >
                          {grades.map((grade) => {
                            const isGradeActive = grade.id === activeGrade.id;
                            return (
                              <button
                                key={grade.id}
                                type="button"
                                role="tab"
                                aria-selected={isGradeActive}
                                onClick={() =>
                                  setActiveGrades((prev) => ({
                                    ...prev,
                                    [id]: grade.id,
                                  }))
                                }
                                className={`btn-mechanical min-h-[34px] rounded-[var(--radius-btn)] border px-2.5 py-1 text-xs font-bold whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-black)] ${
                                  isGradeActive
                                    ? 'border-[var(--color-brand-red)] bg-[var(--color-brand-red)] text-white'
                                    : 'border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-brand-black)] hover:border-[var(--color-brand-black)]'
                                }`}
                              >
                                {grade.shortLabel}
                              </button>
                            );
                          })}
                        </div>

                        <div
                          role="tabpanel"
                          data-testid={`grade-detail-${id}`}
                          className="mt-3 rounded-[var(--radius-inner)] border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-3"
                        >
                          <p className="text-xs font-extrabold text-[var(--color-brand-black)] sm:text-sm">
                            {activeGrade.title}
                          </p>
                          <dl className="mt-2.5 divide-y divide-[var(--color-border)] border-t border-[var(--color-border)] text-xs">
                            <div className="py-2">
                              <dt className="font-bold text-neutral-600">
                                {item.gradeLabel}
                              </dt>
                              <dd className="mt-0.5 font-semibold text-[var(--color-brand-black)]">
                                {activeGrade.spec}
                              </dd>
                            </div>
                            <div className="pt-2">
                              <dt className="font-bold text-neutral-600">
                                {item.useCaseLabel}
                              </dt>
                              <dd className="mt-0.5 font-medium text-[var(--color-text)]">
                                {activeGrade.useCase}
                              </dd>
                            </div>
                          </dl>
                        </div>
                      </div>
                    ) : (
                      /* Single-level Spec Panel with hairline divider */
                      <dl className="mt-4 divide-y divide-[var(--color-border)] rounded-[var(--radius-inner)] border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-2 text-xs">
                        <div className="py-2">
                          <dt className="font-bold text-neutral-600">
                            {item.gradeLabel}
                          </dt>
                          <dd className="mt-0.5 font-semibold text-[var(--color-brand-black)]">
                            {item.gradeValue}
                          </dd>
                        </div>
                        <div className="py-2">
                          <dt className="font-bold text-neutral-600">
                            {item.useCaseLabel}
                          </dt>
                          <dd className="mt-0.5 font-medium text-[var(--color-text)]">
                            {item.useCaseValue}
                          </dd>
                        </div>
                      </dl>
                    )}
                  </div>
                </div>

                {/* One-Tap 8px-Radius Select for Quote Action Footer */}
                <div className="px-5 pb-5 sm:px-6 sm:pb-6">
                  <button
                    type="button"
                    onClick={() =>
                      onSelectMaterialAndScroll(id, activeGrade?.id)
                    }
                    aria-pressed={isSelected}
                    className={`btn-mechanical flex w-full min-h-[46px] items-center justify-center gap-2 rounded-[var(--radius-btn)] px-4 py-2.5 text-sm font-bold cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-black)] ${
                      isSelected
                        ? 'bg-[var(--color-brand-red)] text-white hover:bg-[var(--color-brand-red-dark)]'
                        : 'bg-[var(--color-brand-black)] text-white hover:bg-neutral-800'
                    }`}
                  >
                    {isSelected ? (
                      <>
                        <CheckSquare className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                        <span>{item.selectedCta}</span>
                      </>
                    ) : (
                      <>
                        <Plus className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                        <span>{item.selectCta}</span>
                        <ArrowDownRight className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </RevealSection>
  );
}
