import type { LoadType, MaterialId, TranslationDictionary } from '../i18n/types';

export type EstimatorTask = 'rcc' | 'masonry' | 'plaster' | 'roofing';

export interface EstimateItem {
  materialId: MaterialId;
  value: number;
  unitKey: 'brass' | 'bricks' | 'tiles';
}

export interface SiteEstimateResult {
  task: EstimatorTask;
  areaSqFt: number;
  recommendedLoad: LoadType;
  materials: MaterialId[];
  items: EstimateItem[];
}

export const ESTIMATOR_MIN_AREA = 50;
export const ESTIMATOR_MAX_AREA = 25000;
export const ESTIMATOR_PRESETS = [300, 600, 1000, 2000] as const;

export function clampEstimatorArea(raw: number): number {
  if (!Number.isFinite(raw)) {
    return 1000;
  }
  return Math.min(
    ESTIMATOR_MAX_AREA,
    Math.max(ESTIMATOR_MIN_AREA, Math.round(raw))
  );
}

function roundUpHalf(val: number): number {
  return Math.max(0.5, Math.ceil(val * 2) / 2);
}

function pickRecommendedLoad(
  areaSqFt: number,
  tractorThreshold: number,
  dumperThreshold: number,
  projectThreshold: number
): LoadType {
  if (areaSqFt >= projectThreshold) {
    return 'project';
  }
  if (areaSqFt >= dumperThreshold) {
    return 'dumper';
  }
  if (areaSqFt >= tractorThreshold) {
    return 'tractor';
  }
  return 'retail';
}

/**
 * Practical civil construction thumb-rule estimator for Surat sites
 * (1 Brass = 100 cubic feet, standard Gujarat carting measurement).
 */
export function calculateSiteEstimate(
  task: EstimatorTask,
  rawAreaSqFt: number
): SiteEstimateResult {
  const areaSqFt = clampEstimatorArea(rawAreaSqFt);

  switch (task) {
    case 'rcc': {
      // Standard 5-inch RCC slab (M20): ~0.18 brass sand & ~0.36 brass kapchi per 100 sq.ft.
      const sandBrass = roundUpHalf((areaSqFt / 100) * 0.18);
      const kapchiBrass = roundUpHalf((areaSqFt / 100) * 0.36);
      return {
        task,
        areaSqFt,
        recommendedLoad: pickRecommendedLoad(areaSqFt, 350, 900, 2200),
        materials: ['reti', 'kapchi'],
        items: [
          { materialId: 'reti', value: sandBrass, unitKey: 'brass' },
          { materialId: 'kapchi', value: kapchiBrass, unitKey: 'brass' },
        ],
      };
    }

    case 'masonry': {
      // 9-inch standard clay brick masonry: ~9.5 bricks/sq.ft. + ~0.22 brass sand per 100 sq.ft.
      const bricks = Math.ceil((areaSqFt * 9.5) / 100) * 100;
      const sandBrass = roundUpHalf((areaSqFt / 100) * 0.22);
      return {
        task,
        areaSqFt,
        recommendedLoad: pickRecommendedLoad(areaSqFt, 250, 800, 1800),
        materials: ['reti', 'eat'],
        items: [
          { materialId: 'eat', value: bricks, unitKey: 'bricks' },
          { materialId: 'reti', value: sandBrass, unitKey: 'brass' },
        ],
      };
    }

    case 'plaster': {
      // 15mm average plaster coat: ~0.075 brass screened river sand per 100 sq.ft.
      const sandBrass = roundUpHalf((areaSqFt / 100) * 0.075);
      return {
        task,
        areaSqFt,
        recommendedLoad: pickRecommendedLoad(areaSqFt, 600, 1500, 3500),
        materials: ['reti'],
        items: [{ materialId: 'reti', value: sandBrass, unitKey: 'brass' }],
      };
    }

    case 'roofing': {
      // Interlocking ceramic roofing tiles: ~1.45 tiles per sq.ft. incl. overlap/wastage
      const tiles = Math.ceil((areaSqFt * 1.45) / 25) * 25;
      return {
        task,
        areaSqFt,
        recommendedLoad: pickRecommendedLoad(areaSqFt, 400, 1000, 2500),
        materials: ['tiles'],
        items: [{ materialId: 'tiles', value: tiles, unitKey: 'tiles' }],
      };
    }
  }
}

export function formatEstimateNote(
  estimate: SiteEstimateResult,
  dict: TranslationDictionary
): string {
  const est = dict.estimator;
  const taskLabel = est.tasks[estimate.task].label;
  const parts = estimate.items.map((item) => {
    const matName = dict.materials.items[item.materialId].name;
    const unitLabel = est.units[item.unitKey];
    const formattedVal = item.value.toLocaleString('en-IN');
    return `${matName}: ~${formattedVal} ${unitLabel}`;
  });
  return `${taskLabel} (${estimate.areaSqFt.toLocaleString('en-IN')} ${est.areaUnitShort}) — ${parts.join(', ')}`;
}
