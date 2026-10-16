/**
 * Generated Open Graph images (1200×630) for every page, case study and
 * journal post. Rendered at build time with Satori (layout → SVG with text
 * as paths, so no system fonts are needed) and rasterised with sharp.
 *
 * Colours and fonts follow the active preset in src/theme/presets.ts.
 * Preview locally at /og/index.png, /og/work/<slug>.png, etc.
 */
import type { APIRoute, GetStaticPaths } from 'astro';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import satori from 'satori';
import sharp from 'sharp';
import { config } from '../../site.config';
import { presets } from '../../theme/presets';
import { getJournal, getPage, getWork } from '../../lib/content';
import { initials, plain } from '../../lib/utils';

type Card = {
  kicker: string;
  title: string;
  meta?: string;
};

export const getStaticPaths = (async () => {
  const cards: Array<{ params: { slug: string }; props: Card }> = [];
  const add = (slug: string, card: Card) => cards.push({ params: { slug }, props: card });

  add('index', { kicker: config.identity.role, title: plain(config.home.hero.headline), meta: config.identity.tagline });

  for (const id of ['work', 'services', 'about', 'contact', 'colophon'] as const) {
    const p = await getPage(id);
    add(id, { kicker: p.kicker, title: plain(p.heading), meta: p.lede });
  }

  for (const [i, w] of (await getWork()).entries()) {
    add(`work/${w.id}`, { kicker: `Case study ${String(i + 1).padStart(2, '0')} · ${w.data.client}`, title: w.data.title, meta: `${w.data.industry} · ${w.data.year}` });
  }

  if (config.features.journal) {
    const h = config.home.headings.journal;
    add('journal', { kicker: h.kicker, title: plain(h.title), meta: h.lede });
    for (const p of await getJournal()) {
      add(`journal/${p.id}`, { kicker: `Journal · ${p.data.publishedAt.getFullYear()}`, title: p.data.title, meta: p.data.description });
    }
  }
  return cards;
}) satisfies GetStaticPaths;

// ── Fonts ────────────────────────────────────────────────────────────────────
const preset = presets[config.theme.preset];
const palette = preset.light;

async function loadFont(pkg: string, weight: number, style: 'normal' | 'italic' = 'normal') {
  const name = pkg.split('/')[1]!;
  const file = join(process.cwd(), 'node_modules', pkg, 'files', `${name}-latin-${weight}-${style}.woff`);
  return readFile(file);
}

let fontsPromise: Promise<Parameters<typeof satori>[1]['fonts']> | undefined;
const nearest = (weights: number[], target: number) => weights.reduce((a, b) => (Math.abs(b - target) < Math.abs(a - target) ? b : a));
const getFonts = () =>
  (fontsPromise ??= (async () => {
    const { display, body, mono } = preset.fonts;
    const dw = nearest(display.weights, preset.display.weight);
    return [
      { name: 'Display', data: await loadFont(display.package, dw), weight: 400 as const, style: 'normal' as const },
      { name: 'Body', data: await loadFont(body.package, nearest(body.weights, 500)), weight: 500 as const, style: 'normal' as const },
      { name: 'Mono', data: await loadFont(mono.package, nearest(mono.weights, 500)), weight: 500 as const, style: 'normal' as const },
    ];
  })());

// ── Layout helpers (Satori takes React-like element objects) ─────────────────
type El = { type: string; props: Record<string, unknown> & { style?: Record<string, unknown>; children?: unknown } };
const h = (type: string, style: Record<string, unknown>, children?: unknown): El => ({ type, props: { style: { display: 'flex', ...style }, children } });

const truncate = (s = '', n: number) => (s.length > n ? `${s.slice(0, n - 1).trimEnd()}…` : s);

function card({ kicker, title, meta }: Card): El {
  const size = title.length > 70 ? 54 : title.length > 44 ? 64 : 78;
  const host = new URL(config.site.url).hostname.replace(/^www\./, '');
  const rings = Array.from({ length: 8 }, (_, i) => 70 + i * 52);

  return h(
    'div',
    { width: '100%', height: '100%', background: palette.paper, color: palette.ink, fontFamily: 'Body', position: 'relative' },
    [
      // Ornament
      h('div', { position: 'absolute', right: -300, bottom: -300, width: 900, height: 900 }, [
        ...rings.map((r, i) =>
          h('div', {
            position: 'absolute',
            left: 450 - r,
            top: 450 - r,
            width: r * 2,
            height: r * 2,
            borderRadius: 9999,
            border: `${i === 3 ? 3 : 1.5}px solid ${i === 3 ? palette.accent : palette.rule}`,
          }),
        ),
        h('div', { position: 'absolute', left: 440, top: 440, width: 20, height: 20, borderRadius: 9999, background: palette.accent }),
      ]),
      // Content column
      h('div', { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, padding: '56px 64px', flexDirection: 'column', justifyContent: 'space-between' }, [
        // Masthead
        h('div', { alignItems: 'center', justifyContent: 'space-between', borderBottom: `1.5px solid ${palette.ink}`, paddingBottom: 18 }, [
          h('div', { alignItems: 'center', gap: 16 }, [
            h('div', { width: 46, height: 46, borderRadius: 9999, border: `1.5px solid ${palette.ink}`, alignItems: 'center', justifyContent: 'center', fontFamily: 'Display', fontSize: 20 }, initials(config.identity.name)),
            h('div', { fontSize: 22, fontWeight: 500 }, config.identity.name),
          ]),
          h('div', { fontFamily: 'Mono', fontSize: 15, letterSpacing: 2, color: palette.inkMuted, textTransform: 'uppercase' }, `${config.site.edition.volume} / ${config.site.edition.year}`),
        ]),
        // Title block
        h('div', { flexDirection: 'column', maxWidth: 900 }, [
          h('div', { fontFamily: 'Mono', fontSize: 17, letterSpacing: 3, color: palette.accentText, textTransform: 'uppercase', marginBottom: 26, alignItems: 'center', gap: 16 }, [
            h('div', { width: 44, height: 2, background: palette.accent }),
            truncate(kicker, 60),
          ]),
          h('div', { fontFamily: 'Display', fontSize: size, lineHeight: 1.04, letterSpacing: -2 }, truncate(title, 110)),
          ...(meta ? [h('div', { fontSize: 24, lineHeight: 1.4, color: palette.inkMuted, marginTop: 26, maxWidth: 760 }, truncate(meta, 120))] : []),
        ]),
        // Running foot
        h('div', { justifyContent: 'space-between', fontFamily: 'Mono', fontSize: 15, color: palette.inkMuted, letterSpacing: 1 }, [h('div', {}, host), h('div', {}, 'p. 01')]),
      ]),
    ],
  );
}

export const GET: APIRoute = async ({ props }) => {
  const svg = await satori(card(props as Card) as never, { width: 1200, height: 630, fonts: await getFonts() });
  const png = await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();
  return new Response(new Uint8Array(png), {
    headers: { 'Content-Type': 'image/png', 'Cache-Control': 'public, max-age=31536000, immutable' },
  });
};
