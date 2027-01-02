import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** One string for both languages, or one for each. */
const text = z.union([z.string(), z.strictObject({ en: z.string(), ga: z.string() })]);

const date = z.string({ error: 'Put dates in quotes, such as "2024" or "2024-05".' })
  .regex(/^\d{4}(-\d{2}(-\d{2})?)?$/, 'Write dates as "2024", "2024-05", or "2024-05-17".');

const common = {
  id: z.string(),
  title: text,
  url: z.url().optional(),
  summary: text.optional(),
};

const details = z.array(text).optional();

/** Language code of a title, such as "ga", when it is not in English. */
const language = z.string().optional();

const cv = defineCollection({
  loader: file('src/data/cv.yaml'),
  schema: z.discriminatedUnion('section', [
    z.strictObject({
      ...common,
      section: z.literal('education'),
      institution: text,
      location: text.optional(),
      start: date.optional(),
      end: date,
      details,
    }),
    z.strictObject({
      ...common,
      section: z.literal('experience'),
      organization: text,
      location: text.optional(),
      start: date,
      end: date.optional(),
      details,
    }),
    z.strictObject({
      ...common,
      section: z.literal('publications'),
      authors: z.string(),
      year: date,
      type: z.enum(['article', 'book', 'chapter', 'proceedings', 'report', 'thesis']),
      venue: z.string(),
      volume: z.string().optional(),
      issue: z.string().optional(),
      pages: z.string().optional(),
      doi: z.string().optional(),
      status: z.enum(['accepted', 'in-press']).optional(),
      language,
    }),
    z.strictObject({
      ...common,
      section: z.literal('talks'),
      event: text,
      date,
      location: text.optional(),
      type: z.enum(['keynote', 'invited', 'paper', 'poster', 'panel', 'workshop']).optional(),
      authors: z.string().optional(),
      language,
    }),
    z.strictObject({
      ...common,
      section: z.literal('projects'),
      start: date,
      end: date.optional(),
      role: text.optional(),
      organization: text.optional(),
      details,
    }),
    z.strictObject({
      ...common,
      section: z.literal('links'),
      url: z.url(),
    }),
  ]),
});

const home = defineCollection({
  loader: glob({ pattern: '*.md', base: 'src/content/home' }),
  schema: z.strictObject({
    heading: z.string(),
    description: z.string(),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '{en,ga}/*.md', base: 'src/content/blog' }),
  schema: z.strictObject({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog, cv, home };
