import { ui } from './ui';

export type Lang = keyof typeof ui;

/** One string for both languages, or one for each. */
export type Text = string | Record<Lang, string>;

/** The page's language, from Astro.currentLocale. */
export const toLang = (locale: string | undefined): Lang => (locale === 'ga' ? 'ga' : 'en');

export const otherLang = (lang: Lang): Lang => (lang === 'en' ? 'ga' : 'en');

export const localize = (text: Text, lang: Lang): string =>
  typeof text === 'string' ? text : text[lang];

/**
 * The lang attribute for a field, or undefined if it matches the page.
 * Text with no translation counts as English unless the entry names a language.
 */
export const langAttribute = (text: Text, lang: Lang, language = 'en'): string | undefined =>
  typeof text === 'string' && language !== lang ? language : undefined;

/** Writes a post's date as "2024-05-17". */
export const toDateString = (date: Date): string => date.toISOString().slice(0, 10);

const dateLocales = { en: 'en-US', ga: 'ga-IE' };

/** Formats "2024", "2024-05", or "2024-05-17", showing only the parts given. */
export const formatDate = (date: string, lang: Lang): string => {
  const [, month, day] = date.split('-');
  return new Intl.DateTimeFormat(dateLocales[lang], {
    year: 'numeric',
    month: month && 'short',
    day: day && 'numeric',
    timeZone: 'UTC',
  } as Intl.DateTimeFormatOptions).format(new Date(date));
};
