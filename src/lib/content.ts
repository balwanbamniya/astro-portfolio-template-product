import { getCollection, getEntry, type CollectionEntry } from 'astro:content';

/**
 * Drafts never reach production routes, indexes, feeds or the sitemap, but are
 * previewable in `pnpm dev`. Files starting with `_` (like the
 * `_case-study.template.mdx` scaffold) are excluded by the loader pattern.
 */
export const isVisible = ({ data }: { data: { draft: boolean } }) => !data.draft || import.meta.env.DEV;

export async function getWork() {
  const entries = await getCollection('work', isVisible);
  return entries.sort(
    (a, b) => a.data.order - b.data.order || Number(b.data.year) - Number(a.data.year) || a.data.title.localeCompare(b.data.title),
  );
}

export async function getJournal() {
  const entries = await getCollection('journal', isVisible);
  return entries.sort((a, b) => b.data.publishedAt.valueOf() - a.data.publishedAt.valueOf());
}

/** Sorted YAML data collection by `order` where present. */
export async function getData<C extends 'services' | 'process' | 'experience' | 'faq' | 'principles'>(name: C) {
  const entries = (await getCollection(name)) as CollectionEntry<C>[];
  return entries.sort((a, b) => ((a.data as { order?: number }).order ?? 0) - ((b.data as { order?: number }).order ?? 0));
}

/** Approximate reading time from raw markdown. */
export function readingTime(body = ''): string {
  const words = body
    .replace(/```[\s\S]*?```/g, '')
    .replace(/<[^>]+>/g, '')
    .split(/\s+/)
    .filter(Boolean).length;
  return `${Math.max(1, Math.round(words / 230))} min read`;
}

export type WorkEntry = CollectionEntry<'work'>;
export type JournalEntry = CollectionEntry<'journal'>;

/** Copy for a fixed page from src/content/pages/<id>.mdx. */
export async function getPage(id: 'about' | 'services' | 'work' | 'contact' | 'colophon') {
  const entry = await getEntry('pages', id);
  if (!entry) throw new Error(`Missing src/content/pages/${id}.mdx`);
  const section = (key: string) => entry.data.sections[key] ?? { kicker: key, title: key };
  return { entry, ...entry.data, section };
}
