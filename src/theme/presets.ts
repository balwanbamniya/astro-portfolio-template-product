/**
 * Theme presets — the single source of truth for colour and type.
 *
 * Each preset defines a light and a dark palette plus three font roles.
 * These values are turned into CSS custom properties at build time
 * (see `src/components/layout/ThemeStyles.astro`), mapped to Tailwind
 * utilities in `src/styles/global.css`, and reused by the OG image
 * generator — so a change here re-skins the site *and* its social cards.
 *
 * To create your own preset: copy one of the objects below, give it a new
 * key, add the key to `PresetName`, and set `theme.preset` in site.config.ts.
 * Fonts must be installed as `@fontsource/<package>` (see docs/THEMING.md).
 */

export interface Palette {
  /** Page background. */
  paper: string;
  /** Raised / alternate surface (cards, bands). */
  paper2: string;
  /** Inset surface (code, figure mats). */
  paper3: string;
  /** Primary text. */
  ink: string;
  /** Secondary text — meets WCAG AA on paper and paper2. */
  inkMuted: string;
  /** Tertiary text for large labels and decoration only. */
  inkSubtle: string;
  /** Hairline rules and borders. */
  rule: string;
  /** Signal colour for large type, marks and fills. */
  accent: string;
  /** Accent shade that meets AA for small text and links on paper. */
  accentText: string;
  /** Text colour on an accent fill. */
  onAccent: string;
  /** Selection / highlighter wash. */
  highlight: string;
  /** Four chart series, accent first. */
  chart: [string, string, string, string];
}

export interface FontRole {
  /** Family name as published by Fontsource. */
  family: string;
  /** npm package (installed in package.json). */
  package: string;
  weights: number[];
  italic?: boolean;
  /** Generic fallback stack. */
  fallback: string;
}

export interface Preset {
  label: string;
  description: string;
  light: Palette;
  dark: Palette;
  fonts: { display: FontRole; body: FontRole; mono: FontRole };
  /** Display tracking & weight — each serif wants different handling. */
  display: { weight: number; tracking: string; italicWeight: number };
}

export const presets = {
  ledger: {
    label: 'Ledger',
    description: 'Annual-report editorial. Warm paper, ink and a vermilion signal.',
    light: {
      paper: '#F3EEE4',
      paper2: '#EAE3D5',
      paper3: '#FAF7F1',
      ink: '#161513',
      inkMuted: '#58534B',
      inkSubtle: '#8C857A',
      rule: '#D3C9B7',
      accent: '#C9431A',
      accentText: '#B23A12',
      onAccent: '#FFF8F2',
      highlight: '#F7C9A9',
      chart: ['#C9431A', '#161513', '#9B8F7C', '#E8A47F'],
    },
    dark: {
      paper: '#12110F',
      paper2: '#1B1A17',
      paper3: '#0C0B0A',
      ink: '#EEE7D9',
      inkMuted: '#A9A193',
      inkSubtle: '#6F695F',
      rule: '#2F2C27',
      accent: '#F0663A',
      accentText: '#F58A63',
      onAccent: '#12110F',
      highlight: '#5A2513',
      chart: ['#F0663A', '#EEE7D9', '#8A8274', '#B3542F'],
    },
    fonts: {
      display: { family: 'Fraunces', package: '@fontsource/fraunces', weights: [300, 400, 500, 600], italic: true, fallback: 'Georgia, "Times New Roman", serif' },
      body: { family: 'Inter Tight', package: '@fontsource/inter-tight', weights: [400, 500, 600], fallback: 'ui-sans-serif, system-ui, sans-serif' },
      mono: { family: 'IBM Plex Mono', package: '@fontsource/ibm-plex-mono', weights: [400, 500], fallback: 'ui-monospace, "SF Mono", Menlo, monospace' },
    },
    display: { weight: 350, tracking: '-0.035em', italicWeight: 300 },
  },
  quarterly: {
    label: 'Quarterly',
    description: 'Research-publication cool. Stone, navy ink and a teal data accent.',
    light: {
      paper: '#EEF0EC',
      paper2: '#E2E6E0',
      paper3: '#F7F8F5',
      ink: '#0F1E3A',
      inkMuted: '#47546B',
      inkSubtle: '#7E8899',
      rule: '#C6CEC9',
      accent: '#0E7C7B',
      accentText: '#0A6766',
      onAccent: '#F2FBFA',
      highlight: '#BFE3DE',
      chart: ['#0E7C7B', '#0F1E3A', '#8C9AAE', '#6CC2B9'],
    },
    dark: {
      paper: '#0A1322',
      paper2: '#101C30',
      paper3: '#070E19',
      ink: '#E5EBF2',
      inkMuted: '#9CA9BD',
      inkSubtle: '#5E6B80',
      rule: '#1F2C43',
      accent: '#3FBFB4',
      accentText: '#5FD0C6',
      onAccent: '#06121C',
      highlight: '#123F44',
      chart: ['#3FBFB4', '#E5EBF2', '#6C7B93', '#2A7F86'],
    },
    fonts: {
      display: { family: 'Newsreader', package: '@fontsource/newsreader', weights: [300, 400, 500, 600], italic: true, fallback: 'Georgia, "Times New Roman", serif' },
      body: { family: 'IBM Plex Sans', package: '@fontsource/ibm-plex-sans', weights: [400, 500, 600], fallback: 'ui-sans-serif, system-ui, sans-serif' },
      mono: { family: 'IBM Plex Mono', package: '@fontsource/ibm-plex-mono', weights: [400, 500], fallback: 'ui-monospace, "SF Mono", Menlo, monospace' },
    },
    display: { weight: 400, tracking: '-0.03em', italicWeight: 400 },
  },
  atelier: {
    label: 'Atelier',
    description: 'Diary-cover luxe. Bone and charcoal with a brass foil accent.',
    light: {
      paper: '#EDE7DC',
      paper2: '#E3DACB',
      paper3: '#F6F2EB',
      ink: '#1D1B18',
      inkMuted: '#5A544B',
      inkSubtle: '#8F877A',
      rule: '#CFC4B1',
      accent: '#8A6630',
      accentText: '#735424',
      onAccent: '#FBF6EC',
      highlight: '#E7D3AE',
      chart: ['#8A6630', '#1D1B18', '#A79C89', '#CDAE78'],
    },
    dark: {
      paper: '#151413',
      paper2: '#1E1C1A',
      paper3: '#0E0D0C',
      ink: '#EAE2D4',
      inkMuted: '#ABA294',
      inkSubtle: '#6D665C',
      rule: '#302D29',
      accent: '#CBA66B',
      accentText: '#D8B983',
      onAccent: '#151413',
      highlight: '#4A3B22',
      chart: ['#CBA66B', '#EAE2D4', '#7D7569', '#8E6F3E'],
    },
    fonts: {
      display: { family: 'Cormorant Garamond', package: '@fontsource/cormorant-garamond', weights: [400, 500, 600], italic: true, fallback: 'Garamond, Georgia, serif' },
      body: { family: 'Manrope', package: '@fontsource/manrope', weights: [400, 500, 600], fallback: 'ui-sans-serif, system-ui, sans-serif' },
      mono: { family: 'JetBrains Mono', package: '@fontsource/jetbrains-mono', weights: [400, 500], fallback: 'ui-monospace, "SF Mono", Menlo, monospace' },
    },
    display: { weight: 500, tracking: '-0.02em', italicWeight: 500 },
  },
} satisfies Record<string, Preset>;

export type PresetName = keyof typeof presets;
export const presetNames = Object.keys(presets) as PresetName[];

/** CSS variable registered with Astro's Fonts API for a given family. */
export const fontVar = (family: string) => `--ff-${family.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

const paletteVars = (p: Palette) =>
  [
    `--paper:${p.paper}`,
    `--paper-2:${p.paper2}`,
    `--paper-3:${p.paper3}`,
    `--ink:${p.ink}`,
    `--ink-muted:${p.inkMuted}`,
    `--ink-subtle:${p.inkSubtle}`,
    `--rule:${p.rule}`,
    `--accent:${p.accent}`,
    `--accent-text:${p.accentText}`,
    `--on-accent:${p.onAccent}`,
    `--highlight:${p.highlight}`,
    ...p.chart.map((c, i) => `--chart-${i + 1}:${c}`),
  ].join(';');

/** Builds the CSS for one preset: fonts + light palette + dark palette. */
export function presetCss(name: PresetName): string {
  const p: Preset = presets[name];
  const font = (r: FontRole) => `var(${fontVar(r.family)}), ${r.fallback}`;
  const sel = `[data-preset="${name}"]`;
  return [
    `${sel}{--f-display:${font(p.fonts.display)};--f-body:${font(p.fonts.body)};--f-mono:${font(p.fonts.mono)};--display-weight:${p.display.weight};--display-tracking:${p.display.tracking};--display-italic-weight:${p.display.italicWeight};${paletteVars(p.light)};color-scheme:light}`,
    `${sel}[data-theme="dark"]{${paletteVars(p.dark)};color-scheme:dark}`,
  ].join('\n');
}

/** Unique font families used by the given presets — consumed by astro.config.mjs. */
const GENERIC = { display: 'serif', body: 'sans-serif', mono: 'monospace' } as const;

export function fontFamiliesFor(names: PresetName[]) {
  const seen = new Map<string, FontRole & { generic: string }>();
  for (const n of names) {
    for (const [key, role] of Object.entries(presets[n].fonts) as [keyof typeof GENERIC, FontRole][]) {
      const prev = seen.get(role.family);
      if (!prev) seen.set(role.family, { ...role, weights: [...role.weights], generic: GENERIC[key] });
      else {
        prev.weights = [...new Set([...prev.weights, ...role.weights])].sort();
        prev.italic = prev.italic || role.italic;
      }
    }
  }
  return [...seen.values()];
}
