import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';

export default defineConfig({
  site: 'https://www.ianmichaelcarroll.com',
  trailingSlash: 'always',
  build: { inlineStylesheets: 'never' },
  // Duplicate page addresses or CV entry ids stop the build.
  prerenderConflictBehavior: 'error',
  // The highlighter writes inline styles with its own fixed colours.
  markdown: { syntaxHighlight: false },
  i18n: {
    locales: ['en', 'ga'],
    defaultLocale: 'en',
  },
  integrations: [
    sitemap({ i18n: { defaultLocale: 'en', locales: { en: 'en', ga: 'ga' } } }),
  ],
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Literata',
      cssVariable: '--font-literata',
      weights: ['400 700'],
      styles: ['normal', 'italic'],
      subsets: ['latin', 'latin-ext'],
      fallbacks: ['Georgia', 'serif'],
    },
    {
      provider: fontProviders.google(),
      name: 'Schibsted Grotesk',
      cssVariable: '--font-schibsted-grotesk',
      weights: ['400 700'],
      styles: ['normal'],
      subsets: ['latin', 'latin-ext'],
      fallbacks: ['Arial', 'sans-serif'],
    },
  ],
});
