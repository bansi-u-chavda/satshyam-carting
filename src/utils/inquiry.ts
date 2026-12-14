import type {
  KapchiGradeId,
  LoadType,
  MaterialId,
  RetiGradeId,
  TranslationDictionary,
} from '../i18n/types';

export const WHATSAPP_NUMBER = '919979966877';
export const PHONE_TEL_HREF = 'tel:+919979966877';
export const INSTAGRAM_URL = 'https://www.instagram.com/satshyam_carting/';
export const INSTAGRAM_HANDLE = '@satshyam_carting';
export const FACEBOOK_URL = 'https://www.facebook.com/sat.shyam.1/';
export const GOOGLE_MAPS_DIRECTIONS_URL =
  'https://www.google.com/maps/search/?api=1&query=Mashal+Circle,+Palanpur+Road,+Rander,+Surat,+Gujarat';
export const GOOGLE_MAPS_EMBED_URL =
  'https://www.google.com/maps?q=Mashal+Circle,+Palanpur+Road,+Rander,+Surat,+Gujarat&t=&z=15&ie=UTF8&iwloc=&output=embed';

export const MATERIAL_ORDER: readonly MaterialId[] = [
  'reti',
  'eat',
  'kapchi',
  'tiles',
] as const;

export const RETI_GRADE_ORDER: readonly RetiGradeId[] = [
  'plaster',
  'rcc',
  'msand',
  'filling',
  'advice',
] as const;

export const KAPCHI_GRADE_ORDER: readonly KapchiGradeId[] = [
  '6mm',
  '10mm',
  '20mm',
  '40mm',
  'dust',
  'advice',
] as const;

export type MaterialFilter = 'all' | 'rcc' | 'masonry' | 'roofing';

export const MATERIAL_CATEGORIES: Record<MaterialId, MaterialFilter[]> = {
  reti: ['rcc', 'masonry'],
  eat: ['masonry'],
  kapchi: ['rcc'],
  tiles: ['roofing'],
};

export function filterMaterialsByCategory(
  filter: MaterialFilter
): MaterialId[] {
  if (filter === 'all') {
    return [...MATERIAL_ORDER];
  }
  return MATERIAL_ORDER.filter((id) => MATERIAL_CATEGORIES[id].includes(filter));
}

export const LOAD_ORDER: readonly LoadType[] = [
  'tractor',
  'dumper',
  'project',
  'retail',
] as const;

export interface InquiryFormState {
  materials: MaterialId[];
  retiGrades: RetiGradeId[];
  kapchiGrades: KapchiGradeId[];
  loadType: LoadType;
  deliveryArea: string;
  notes: string;
}

export interface InquiryValidationResult {
  isValid: boolean;
  errors: {
    materials: boolean;
    deliveryArea: boolean;
  };
}

export function createInitialInquiryState(): InquiryFormState {
  return {
    materials: [],
    retiGrades: [],
    kapchiGrades: [],
    loadType: 'dumper',
    deliveryArea: '',
    notes: '',
  };
}

export function toggleMaterialSelection(
  current: MaterialId[],
  target: MaterialId
): MaterialId[] {
  const exists = current.includes(target);
  if (exists) {
    return current.filter((id) => id !== target);
  }
  // Keep deterministic catalog order in preview & WhatsApp message
  return MATERIAL_ORDER.filter((id) => id === target || current.includes(id));
}

/**
 * Toggles a sub-grade chip while keeping canonical grade order.
 * Selecting 'advice' clears specific grades; selecting any specific grade clears 'advice'.
 */
export function toggleSubGradeSelection<T extends string>(
  current: T[],
  target: T,
  order: readonly T[]
): T[] {
  if (target === 'advice') {
    return current.includes(target) ? [] : [target];
  }
  const withoutAdvice = current.filter((g) => g !== 'advice');
  if (withoutAdvice.includes(target)) {
    return withoutAdvice.filter((g) => g !== target);
  }
  return order.filter((g) => g === target || withoutAdvice.includes(g));
}

export function validateInquiry(
  state: InquiryFormState
): InquiryValidationResult {
  const materialsMissing = state.materials.length === 0;
  const areaMissing = state.deliveryArea.trim().length < 2;

  return {
    isValid: !materialsMissing && !areaMissing,
    errors: {
      materials: materialsMissing,
      deliveryArea: areaMissing,
    },
  };
}

export function buildWhatsAppMessage(
  state: InquiryFormState,
  dict: TranslationDictionary
): string {
  const tpl = dict.inquiry.whatsappTemplate;

  const selectedNames = state.materials.map((id) => {
    const item = dict.materials.items[id];
    const baseLabel = `${item.name} (${item.localName})`;

    if (id === 'reti' && state.retiGrades.length > 0) {
      const gradeLabels = state.retiGrades.map(
        (g) => dict.inquiry.retiGrades[g].messageLabel
      );
      return `${baseLabel} — ${gradeLabels.join(', ')}`;
    }

    if (id === 'kapchi' && state.kapchiGrades.length > 0) {
      const gradeLabels = state.kapchiGrades.map(
        (g) => dict.inquiry.kapchiGrades[g].messageLabel
      );
      return `${baseLabel} — ${gradeLabels.join(', ')}`;
    }

    return baseLabel;
  });

  const loadLabel = dict.inquiry.loads[state.loadType].label;
  const cleanArea = state.deliveryArea.trim();
  const cleanNotes = state.notes.trim();

  const lines: string[] = [
    tpl.greeting,
    `• ${tpl.materialsLabel}: ${selectedNames.join(', ')}`,
    `• ${tpl.loadTypeLabel}: ${loadLabel}`,
    `• ${tpl.areaLabel}: ${cleanArea}`,
  ];

  if (cleanNotes.length > 0) {
    lines.push(`• ${tpl.notesLabel}: ${cleanNotes}`);
  }

  lines.push('', tpl.closing);
  return lines.join('\n');
}

export function buildWhatsAppUrl(
  message: string,
  phoneNumber: string = WHATSAPP_NUMBER
): string {
  const trimmed = message.trim();
  const baseUrl = `https://wa.me/${phoneNumber}`;
  if (!trimmed) {
    return baseUrl;
  }
  return `${baseUrl}?text=${encodeURIComponent(trimmed)}`;
}
