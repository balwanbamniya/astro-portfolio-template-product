# Theming

Folio's look is controlled by a small token system:

```
src/theme/presets.ts   → colours (light + dark) and fonts per preset
src/styles/tokens.css  → type scale, spacing, layout, radii, motion (shared)
src/styles/global.css  → maps tokens to Tailwind utilities + base styles
```

## Switching presets

```ts
// src/site.config.ts
theme: {
  preset: 'ledger',      // 'ledger' | 'quarterly' | 'atelier'
  defaultMode: 'system', // 'system' | 'light' | 'dark'
  allowToggle: true,     // show the light/dark button
  demoSwitcher: false,   // floating preset picker for public demos
},
```

Restart `pnpm dev` after changing the preset so the right fonts are loaded.

| Preset        | Feel                                                    | Type                                        |
| ------------- | ------------------------------------------------------- | ------------------------------------------- |
| **Ledger**    | Annual report — warm paper, ink, vermilion signal       | Fraunces · Inter Tight · IBM Plex Mono      |
| **Quarterly** | Research publication — stone, navy ink, teal data accent | Newsreader · IBM Plex Sans · IBM Plex Mono |
| **Atelier**   | Diary cover — bone and charcoal, brass foil             | Cormorant Garamond · Manrope · JetBrains Mono |

Only the active preset's fonts are shipped, self-hosted from your own domain via
Astro's Fonts API — no requests to Google.

## Dark mode

Visitors' choice is remembered (localStorage) and applied before the page paints, so
there's no flash. Without a stored choice, `defaultMode` decides (`system` follows the OS).

In your own components use the `dark:` variant: `class="bg-paper dark:bg-paper-3"`. In
most cases you won't need it — semantic colours switch automatically.

## Using colours

Always use the semantic utilities rather than hex values:

| Utility                         | Use for                                      |
| ------------------------------- | -------------------------------------------- |
| `bg-paper` / `bg-paper-2` / `bg-paper-3` | page, raised surfaces, insets       |
| `text-ink`                      | primary text                                 |
| `text-ink-muted`                | secondary text (AA contrast)                 |
| `text-ink-subtle`               | large decorative text only                   |
| `border-rule`                   | hairlines                                    |
| `text-accent` / `bg-accent`     | large type, marks, fills                     |
| `text-accent-text`              | small text & links in the accent (AA)        |
| `text-on-accent`                | text on an accent fill                       |
| `bg-chart-1…4`                  | data series                                  |

The same values are available as CSS variables: `var(--paper)`, `var(--accent)`…

## Typography roles

| Class          | Role                                         |
| -------------- | -------------------------------------------- |
| `.display-cover` | Home cover headline (`--step-7`)          |
| `.display`     | Big statements (`--step-6`)                  |
| `.title`       | Page titles (`--step-5`)                     |
| `.heading`     | Section headings (`--step-4`)                |
| `.subheading`  | Card and row titles (`--step-2`)             |
| `.lede`        | Intro paragraphs                             |
| `.kicker`      | Mono uppercase labels                        |
| `.folio`       | Mono running heads, captions, dates          |
| `.em-accent`   | Turns `<em>` inside into the accent italic   |

Fonts: `font-display`, `font-sans` (body), `font-mono`. Fluid sizes: `text-step--2` …
`text-step-7`.

## Layout

- `.page` — the centred page container with responsive side padding.
- `.grid-page` — the editorial grid: 4 columns on phones, 8 on tablets, 12 on desktop.
  Place children with Tailwind: `col-span-full lg:col-span-7`.
- `.section` / `.section-tight` — vertical rhythm between sections.
- `.breakout` / `.bleed` — inside long-form content, widen an element beyond the text
  column or to the full viewport.

## Create your own preset

1. In `src/theme/presets.ts`, copy one preset object and give it a new key, e.g. `studio`.
2. Adjust the `light` and `dark` palettes. Keep `inkMuted` and `accentText` at **4.5:1**
   contrast or better against `paper` (use any WCAG contrast checker).
3. Pick fonts from [Fontsource](https://fontsource.org), install them —
   `pnpm add @fontsource/space-grotesk` — and set `family`, `package` and `weights`.
4. Set `theme.preset: 'studio'` in `site.config.ts` and restart `pnpm dev`.

The OG images, favicon and web manifest pick up the new preset automatically.

## Motion

All motion is in `src/scripts/motion.ts` and `src/styles/global.css` (look for
`data-reveal` and `data-draw`). Add `data-reveal` to any element to fade it in on scroll
(`data-reveal="rise" | "fade" | "wipe"`, stagger with `style="--i:2"`). Add `data-draw` to an
SVG and `pathLength="1"` to its paths to draw them in. Motion is skipped entirely when the
visitor has *reduce motion* enabled, and content is always visible without JavaScript.
