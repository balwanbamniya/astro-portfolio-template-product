import type { APIRoute } from 'astro';
import { config } from '../site.config';
import { presets } from '../theme/presets';

export const GET: APIRoute = () => {
  const p = presets[config.theme.preset].light;
  const manifest = {
    name: config.identity.name,
    short_name: config.identity.name.split(' ')[0],
    description: config.site.description,
    start_url: '/',
    display: 'standalone',
    background_color: p.paper,
    theme_color: p.paper,
    icons: [
      { src: '/favicon.svg', sizes: 'any', type: 'image/svg+xml' },
      { src: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  };
  return new Response(JSON.stringify(manifest, null, 2), { headers: { 'Content-Type': 'application/manifest+json' } });
};
