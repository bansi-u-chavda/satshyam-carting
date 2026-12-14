import type { LoadType, MaterialId, TranslationDictionary } from '../i18n/types';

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
    return `${item.name} (${item.localName})`;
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
