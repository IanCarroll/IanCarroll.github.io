# ianmichaelcarroll.com

Personal website and CV for Ian Carroll, in English and Irish (Gaeilge).
A static site built with Astro and hosted on GitHub Pages.

- The maintainer is an experienced web developer.
- Development is on Windows. Commands and npm scripts must work there.

**This repository is public.** Never commit private contact details, unpublished work, credentials, or notes about other people. Files marked `draft: true` are still readable on GitHub.

## Review before commit

- Never run `git commit` or `git push` until I have reviewed the change and said to go ahead. Approval covers that one change only.
- When a change is ready: leave it uncommitted, tell me what changed and which pages to look at, and wait.
- A push to `main` publishes the live site.

### Branches

- Work on `dev`. Pushing it backs up the work and does not change the live site, but the repository is public, so pushed work can be read.
- To publish: push `dev`, switch to `main`, `git merge --ff-only dev`, push, then switch back to `dev`. Check that the deployment succeeded and the live pages load.

## Current state (January 2027)

The site is built and live. These are known and deliberate, so do not fix or remove them unless I ask:

- `TODO` placeholders are published: the home page introduction and descriptions, the contact links in `cv.yaml`, and the sample blog posts.
- Most Irish text is an unapproved draft marked `GA-REVIEW`, and is published that way.
- The CV shows only Education. The other sections say "In progress".

Update this section when any of it changes.

## Site structure

There are three kinds of page: home, CV, and blog. Each has its own template. The CV is a standalone page built from structured data, not a blog post or a Markdown page. Ask before adding another kind.

| Page | English | Irish |
|---|---|---|
| Home | `/` | `/ga/` |
| CV | `/cv/` | `/ga/cv/` |
| Blog list | `/blog/` | `/ga/blog/` |
| Blog post | `/blog/my-post/` | `/ga/blog/my-post/` |

Plus one bilingual `404.html`.

The home page is short: an introduction, a clear link to the CV, and the latest blog posts.

## Commands

- `npm run dev`: local preview
- `npm run build`: production build
- `npm run check`: type and content checks (`astro check`)
- `npm run ga-review`: lists Irish text waiting for human review (`git grep -n --untracked GA-REVIEW -- src || exit 0`)

## Stack rules

- Astro with static output. Node 22.23.4 or later, even-numbered versions only.
- Allowed packages: `astro`, `@astrojs/sitemap`, `@astrojs/check`, and `typescript`. Ask before adding any other.
- Check which TypeScript versions `@astrojs/check` accepts before installing. It can lag behind the latest release.
- No React, Vue, Tailwind, Sass, or CMS.
- No client-side JavaScript unless I agree to a specific use.
- Astro changes quickly. Check https://docs.astro.build before using an API from memory, especially content collections, i18n, and fonts.
- Built with Astro 7 and TypeScript 6. `@astrojs/check` did not accept TypeScript 7 when this was set up.
- `npm audit` reports warnings in `svgo`, which comes with Astro and only runs at build time. Never run `npm audit fix --force`: it downgrades Astro. Wait for an Astro update.
- Astro 7 drops line breaks between inline elements, as JSX does. Keep the elements on one line, or add `{' '}`.
- Markdown code highlighting is off, because it writes inline styles with fixed colours.

## Where things live

Keep content, structure, and styling apart.

- `src/data/cv.yaml`: the published CV entries, and the contact links shown in the footer and on the printed CV
- `src/data/cv-draft.yaml`: my full CV, on my computer only and ignored by Git. Never commit it, or copy from it into a tracked file unless I ask.
- `src/content.config.ts`: the fields allowed in the CV, blog posts, and home page
- `src/content/home/en.md` and `src/content/home/ga.md`: the home page introduction
- `src/content/blog/en/` and `src/content/blog/ga/`: posts in Markdown
- `src/i18n/ui.ts`: interface text (navigation, headings, labels)
- `src/i18n/helpers.ts`: language, translation, and date functions
- `src/posts.ts`: sorts posts, leaves out drafts, and finds translations
- `src/layouts/` and `src/components/`: HTML structure only. Each kind of page has one layout, which wraps `Base.astro`.
- `src/pages/` and `src/pages/ga/`: thin files that only call a layout. The layout gets the language from `Astro.currentLocale`.
- `src/styles/`: all CSS

Never put reader-facing text in a component, or styling in a content file.

## HTML

- Use the fewest elements that carry the meaning. Prefer `header`, `nav`, `main`, `article`, `section`, `time`, and lists over `div`.
- No wrapper elements, classes, IDs, `data-` attributes, or ARIA without a specific need. Use ARIA only where native HTML cannot do the job.
- Avoid inline styles, especially on main structural elements. The `<style>` that Astro's Fonts API adds to `<head>` is fine.
- In `<head>`, include only: charset, viewport, title, description, canonical URL, language alternates, icon, fonts, and stylesheet. Ask before adding anything else.

## CSS

- Plain CSS files, not `<style>` blocks in components. Astro's scoped styles add `data-astro-cid-` attributes to the HTML.
- `src/styles/index.css` imports everything in cascade layers: `tokens`, `base`, `components`, `print`. Use one file per component.
- All colours, fonts, type sizes, spacing, line lengths, and borders are custom properties in `tokens.css`. Other files use the variables, never raw values. Media and container query widths are the exception, because variables do not work there.
- Style plain elements first. Add a class only when an element selector is not enough, and name it for its purpose, not its look.
- Use Grid, Flexbox, `clamp()`, logical properties, native nesting, and `light-dark()`. Prefer fluid layouts to breakpoints.
- Use only features that are widely available in current browsers, or that fail harmlessly.
- Delete unused CSS.
- Set `build.inlineStylesheets` to `'never'`, so styles stay in a stylesheet file.

## Design

- Modern and confident: strong typography, generous space, one accent colour, and a clear hierarchy that is quick to scan.
- No stock-template look: no grids of identical cards, decorative gradients, icon clutter, or scroll effects.
- Light and dark modes both follow the visitor's system setting.
- Use Astro's built-in Fonts API, which self-hosts the files. At most two families. Any font must include á é í ó ú and Á É Í Ó Ú.
- The chosen look is "Reading room": Literata for text and headings, Schibsted Grotesk for navigation, dates, and labels, and a sea blue accent.
- On wide screens, dates and labels sit in a left margin column, and text sits in a column to its right. On phones, they go under the title.
- My name is in the header, as "Ian Carroll" in both languages, so the home page `h1` is a description instead.
- The CV page prints cleanly on US Letter: no navigation, no entries split across pages, and visible URLs for publications.

## Accessibility

- Meet WCAG 2.2 AA.
- Everything works by keyboard, with visible focus and a skip link.
- One `h1` per page, with no skipped heading levels.
- Check contrast in both light and dark modes.
- Pages work at 320px wide and at 200% zoom, with no sideways scrolling.
- Respect `prefers-reduced-motion` if anything moves.
- All images have ALT text

## Languages

- English is the default, with no prefix. Irish is under `/ga/`. The locale code is `ga`, never `ie`.
- Both versions of a page use the same path after the prefix, so Irish addresses use the English words.
- Every page sets `<html lang>`. Mark passages in the other language with `lang`.
- Build links with `getRelativeLocaleUrl()` from `astro:i18n`.
- Format dates with `Intl.DateTimeFormat`, using `en-US` or `ga-IE`, and always `timeZone: 'UTC'`. Without it, post dates can show a day early in US time zones.

### Language switcher

- It appears in the header of every page, styled as a button. In the HTML it is a link, because it goes to another page.
- The label is the other language's own name: "Gaeilge" on English pages, "English" on Irish pages. Add matching `lang` and `hreflang` attributes. No flags.
- It goes to the same page in the other language. If a post has no translation, it goes to the other language's blog list.
- Do not redirect visitors by browser language.

### Irish text

- I write or approve all Irish. Do not present Irish you wrote as finished.
- If you draft any Irish, put `GA-REVIEW` in a comment on that line, or in a post's frontmatter as `# GA-REVIEW`, and tell me.
- Never "correct" existing Irish. It may be deliberately dialectal (Connacht). Ask instead.
- Keep fadas exactly as written, and save files as UTF-8.

## Content

### Blog posts

- One Markdown file per language, with the same filename in both folders.
- A post may exist in only one language. The other language's list still shows it, labelled with its language and linking to the original.
- Leave drafts out of production builds.
- Sort by `pubDate`, newest first. Collections have no guaranteed order.

```yaml
---
title: "Post title"
description: "One sentence for lists and search results."
pubDate: 2027-01-15
draft: false
---
```

### CV

- Both CV pages are built from `src/data/cv.yaml`, loaded as a content collection with a schema.
- A field is either one string (the same in both languages) or `{ en: "...", ga: "..." }`.
- Keep titles of publications, talks, and institutions in their original language unless I supply an official translation.
- Never invent, infer, or embellish an entry, title, or degree. Use `TODO` where information is missing.
- `Cv.astro` sets the order of the sections. Within a section, entries sort newest first, with ongoing ones at the top. `order` overrides that, and sets the order in sections without dates.
- A section without entries is hidden, unless the `in-progress` entry in `cv.yaml` lists it. Entries replace the notice.
- A new section needs changes in `content.config.ts`, `ui.ts` (both languages), and `Cv.astro`.
- Publications follow APA order, and show the DOI or address in full so that it prints.
- On the Irish page, text with no translation is marked `lang="en"`. Set `language: ga` on titles and points that are in Irish.

## Hosting

- Deploy with Astro's official GitHub Action in `.github/workflows/deploy.yml`. Do not use Jekyll.
- The workflow runs `check`, then `build`. If either fails, nothing is published and the current site stays up.
- `site` in `astro.config.mjs` is `https://www.ianmichaelcarroll.com`. Never set `base`.
- The custom domain is set in GitHub under Settings > Pages. With an Actions deployment, GitHub ignores a `CNAME` file.
- `ianmcarroll.com` and `driancarroll.com` are forwarded to the main domain at the registrar. Nothing in this repository handles them.

## Before you ask me to review

1. `npm run check` and `npm run build` both pass.
2. Each changed page has been checked in both languages, in light and dark modes, at phone and desktop widths. If you cannot view it yourself, say so and tell me what to look at.
3. The switcher works from each changed page in both directions.
4. The built HTML in `dist/` has no leftover wrappers, classes, or attributes.
5. Changes to the CV or print styles have been checked as a PDF, using a CV long enough to fill several pages.
6. Your reply lists any `GA-REVIEW` or `TODO` items.
