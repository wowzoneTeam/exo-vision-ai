import enTranslations from '@/i18n/en.json';
import arTranslations from '@/i18n/ar.json';

export type Language = 'en' | 'ar';

const translations = {
  en: enTranslations,
  ar: arTranslations,
};

export function getTranslations(lang: Language) {
  return translations[lang];
}

export function isRTL(lang: Language): boolean {
  return lang === 'ar';
}
