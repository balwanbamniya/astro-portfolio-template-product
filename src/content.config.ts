import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Generative cover used when a case study has no image. See ProjectCover.astro. */
const generativeCover = z.object({
  pattern: z.enum(['arcs', 'grid', 'bars', 'rings', 'contours', 'stack']).default('arcs'),
  /** `accent` (signal colour), `ink` (dark plate) or `paper` (light plate). */
  tone: z.enum(['accent', 'ink', 'paper']).default('ink'),
  /** Seed for small, deterministic variations. */
  seed: z.number().int().default(1),
});

const work = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/work' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** One or two sentences — used on cards, in meta descriptions and OG images. */
      summary: z.string(),
      client: z.string(),
      industry: z.string(),
      /** Used for the filter on /work. */
      disciplines: z.array(z.string()).min(1),
      role: z.string().optional(),
      year: z.union([z.string(), z.number()]).transform(String),
      duration: z.string().optional(),
      team: z.string().optional(),
      services: z.array(z.string()).default([]),
      metrics: z
        .array(z.object({ value: z.string(), label: z.string(), note: z.string().optional() }))
        .default([]),
      /** Cover image (relative to the MDX file) or a generative cover spec. */
      cover: z.union([image(), generativeCover]).default({ pattern: 'arcs', tone: 'ink', seed: 1 }),
      coverAlt: z.string().default(''),
      links: z.array(z.object({ label: z.string(), url: z.url() })).default([]),
      featured: z.boolean().default(false),
      /** Lower numbers appear first. */
      order: z.number().default(100),
      /** Drafts are visible in `pnpm dev` only. */
      draft: z.boolean().default(false),
      /** Set when the client and figures are illustrative (sample content). */
      confidential: z.boolean().default(false),
      seo: z.object({ title: z.string().optional(), description: z.string().optional() }).default({}),
    }),
});

const journal = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/journal' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

/** Copy for fixed pages (about, services, contact, work, colophon). */
const pages = defineCollection({
  loader: glob({ pattern: '*.{md,mdx}', base: './src/content/pages' }),
  schema: z.object({
    /** Used in <title> and the OG image. */
    title: z.string(),
    description: z.string(),
    kicker: z.string(),
    /** The large page heading. `*word*` = accent italic. */
    heading: z.string(),
    lede: z.string().optional(),
    /** Sub-section headings used by the page, keyed by section. */
    sections: z.record(z.string(), z.object({ kicker: z.string(), title: z.string(), lede: z.string().optional() })).default({}),
  }),
});

/* ── Structured data (YAML in src/data) ──────────────────────────────────── */

const services = defineCollection({
  loader: file('src/data/services.yaml'),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    deliverables: z.array(z.string()),
    duration: z.string(),
    from: z.string().optional(),
    order: z.number().default(100),
  }),
});

const process = defineCollection({
  loader: file('src/data/process.yaml'),
  schema: z.object({ title: z.string(), summary: z.string(), duration: z.string().optional(), order: z.number() }),
});

const experience = defineCollection({
  loader: file('src/data/experience.yaml'),
  schema: z.object({
    role: z.string(),
    organisation: z.string(),
    period: z.string(),
    summary: z.string(),
    order: z.number(),
  }),
});

const clients = defineCollection({
  loader: file('src/data/clients.yaml'),
  schema: z.object({ name: z.string(), sector: z.string(), url: z.url().optional() }),
});

const testimonials = defineCollection({
  loader: file('src/data/testimonials.yaml'),
  schema: z.object({
    quote: z.string(),
    name: z.string(),
    title: z.string(),
    organisation: z.string(),
    featured: z.boolean().default(false),
  }),
});

const faq = defineCollection({
  loader: file('src/data/faq.yaml'),
  schema: z.object({ question: z.string(), answer: z.string(), order: z.number().default(100) }),
});

const principles = defineCollection({
  loader: file('src/data/principles.yaml'),
  schema: z.object({ title: z.string(), body: z.string(), order: z.number() }),
});

export const collections = { work, journal, pages, services, process, experience, clients, testimonials, faq, principles };
