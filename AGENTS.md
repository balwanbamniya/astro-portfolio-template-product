# AGENTS.md — working on a Folio site

Guidance for AI coding assistants (Claude Code, Cursor, Copilot…) editing this project.
`CLAUDE.md` is a symlink to this file.

## What this is

Folio is a static Astro 7 portfolio template styled like an annual report. Tailwind CSS 4
(Vite plugin, no config file), MDX case studies, no UI framework, ~3 KB of vanilla JS.

## Where things live

- `src/site.config.ts` — all personal details, nav, home-page copy, theme, features.
  **Edit this before touching components.**
- `src/theme/presets.ts` — colours (light/dark) and fonts per preset. Single source of
  truth: the CSS variables, OG images, favicon and manifest are generated from it.
- `src/styles/tokens.css` — type scale, spacing, layout, motion tokens.
- `src/styles/global.css` — `@theme inline` mapping to Tailwind utilities + component classes
  (`.page`, `.grid-page`, `.kicker`, `.folio`, `.title`, `.btn`…).
- `src/content/work|journal` — MDX entries; `src/content/pages` — fixed-page copy;
  `src/data/*.yaml` — lists. Schemas in `src/content.config.ts`.
- `src/components/mdx/` — case-study components, registered in `index.ts` and passed to
  `<Content components={mdxComponents} />` (no imports needed in MDX).

## Rules

- Use semantic colour utilities (`bg-paper`, `text-ink-muted`, `text-accent-text`,
  `border-rule`) — never hard-coded hex values in components.
- Small text in the accent colour must use `text-accent-text` (AA contrast);
  `text-accent` is for large type and marks.
- Put copy in config/content/data files, not in components.
- Respect motion conventions: `data-reveal`, `data-draw` + `pathLength="1"`, `data-count`.
  Content must remain visible without JS and under reduced motion.
- New indexable pages need an entry in `src/pages/og/[...slug].png.ts`.
- After changing `site.url`, `theme.preset` or `theme.demoSwitcher`, restart the dev server.

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

```
pnpm build
pnpm check      # type-check + content validation
```

## Docs

`docs/CUSTOMIZATION.md`, `docs/COMPONENTS.md`, `docs/THEMING.md`, `docs/SEO.md`,
`docs/DEPLOY-CLOUDFLARE.md`. Astro docs: https://docs.astro.build
