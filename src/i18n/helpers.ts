import { ui } from './ui';

export type Lang = keyof typeof ui;

/** The page's language, from Astro.currentLocale. */
export const toLang = (locale: string | undefined): Lang => (locale === 'ga' ? 'ga' : 'en');

export const otherLang = (lang: Lang): Lang => (lang === 'en' ? 'ga' : 'en');

/** Reads a content field that has one string for both languages, or one for each. */
export const localize = (text: string | Record<Lang, string>, lang: Lang): string =>
  typeof text === 'string' ? text : text[lang];
