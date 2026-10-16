import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { config } from '../site.config';
import { getJournal } from '../lib/content';

export const GET: APIRoute = async ({ site }) => {
  const posts = config.features.journal ? await getJournal() : [];
  return rss({
    title: `${config.identity.name} — Journal`,
    description: config.home.headings.journal.lede ?? config.site.description,
    site: site ?? config.site.url,
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.publishedAt,
      link: `/journal/${p.id}/`,
      categories: p.data.tags,
    })),
    customData: `<language>${config.site.locale}</language>`,
  });
};
