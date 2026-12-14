import en from './en.json';
import gu from './gu.json';
import type { Language, TranslationDictionary } from './types';

export const LANG_STORAGE_KEY = 'sc_satshyam_lang';

export const dictionaries: Record<Language, TranslationDictionary> = {
  en: en as TranslationDictionary,
  gu: gu as TranslationDictionary,
};

export function getDictionary(lang: Language): TranslationDictionary {
  return dictionaries[lang] ?? dictionaries.en;
}

export function parseStoredLanguage(value: string | null | undefined): Language {
  return value === 'gu' ? 'gu' : 'en';
}

export function loadStoredLanguage(): Language {
  if (typeof window === 'undefined') {
    return 'en';
  }
  try {
    return parseStoredLanguage(window.localStorage.getItem(LANG_STORAGE_KEY));
  } catch {
    return 'en';
  }
}

export function saveStoredLanguage(lang: Language): void {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    window.localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
    // Ignore storage quota or private mode errors gracefully
  }
}
