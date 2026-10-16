import { config } from '../site.config';

export const pad = (n: number, width = 2) => String(n).padStart(width, '0');

export const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]!.toUpperCase())
    .join('');

export const formatDate = (date: Date, style: 'long' | 'short' = 'long') =>
  date.toLocaleDateString(config.site.locale, style === 'long' ? { day: 'numeric', month: 'long', year: 'numeric' } : { month: 'short', year: 'numeric' });

export const slugify = (value: string) =>
  value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

const escapeHtml = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

/** Renders `*word*` as an accent italic. Everything else is escaped. */
export const inlineEm = (text: string) => escapeHtml(text).replace(/\*([^*]+)\*/g, '<em>$1</em>');

/** Strips the `*emphasis*` markers for plain-text contexts (meta, OG). */
export const plain = (text: string) => text.replace(/\*([^*]+)\*/g, '$1');

export const pageTitle = (title?: string) => (title ? config.site.titleTemplate.replace('%s', title) : config.identity.name);

export const absoluteUrl = (path: string) => new URL(path, config.site.url).toString();

/** Map a route to its generated OG image. */
export const ogImageFor = (pathname: string) => {
  const clean = pathname.replace(/^\/|\/$/g, '');
  return `/og/${clean || 'index'}.png`;
};
