# Folio — an editorial portfolio template for Astro

**Folio** is a premium portfolio template for independent professionals — consultants,
designers, strategists, engineers, writers — art-directed like an annual report or a
design firm's case-study book. Numbered chapters, running heads, figures with captions,
generous white space and a single signal colour.

It's fast (static HTML, a few KB of JavaScript, no UI framework), accessible (WCAG AA
colour contrast in every theme, keyboard-friendly, reduced-motion aware) and built so you
can make it yours by editing **one config file and a few Markdown/YAML files**.

## Highlights

- **Three theme presets** — *Ledger* (annual report), *Quarterly* (research publication),
  *Atelier* (diary cover) — each with light and dark modes, switchable with one line.
- **One settings file** — name, domain, email, socials, navigation, home-page copy and
  theme live in [`src/site.config.ts`](src/site.config.ts).
- **Case studies in MDX** with 16 ready-made components — metrics, charts, timelines,
  system diagrams, flows, before/after sliders, comparison tables, pull quotes and more —
  available in every case study **without imports**.
- **Generative covers** — no stock photos needed. Each project gets a book-cover-style
  graphic that follows your theme. Swap in real images whenever you like.
- **SEO built in** — generated Open Graph images for every page, sitemap, robots.txt,
  RSS, JSON-LD, canonical URLs, web manifest and favicon generated from your initials.
- **Contact form** that works with Formspree, Web3Forms, Basin and others — or falls back
  to email with no setup.
- **Tasteful motion** — line-drawn SVG diagrams, count-up figures, scroll reveals and
  page transitions, all disabled automatically for visitors who prefer reduced motion.
- **Print-ready** — case studies print like a bound report.
- **Cloudflare Pages ready** — security and caching headers included.

## Quick start

Requires Node.js 22.22+ (24 recommended) and pnpm.

```bash
pnpm install
pnpm dev
```

Open http://localhost:4321. Then:

1. Edit **`src/site.config.ts`** — your name, URL, email, socials and home-page copy.
2. Replace the sample case studies in **`src/content/work/`** (start from
   `_case-study.template.mdx`).
3. Edit page copy in **`src/content/pages/`** and lists (services, testimonials,
   experience, FAQ…) in **`src/data/`**.
4. Deploy — see **[docs/DEPLOY-CLOUDFLARE.md](docs/DEPLOY-CLOUDFLARE.md)**.

## Commands

| Command        | What it does                                         |
| -------------- | ---------------------------------------------------- |
| `pnpm dev`     | Start the local dev server at `localhost:4321`       |
| `pnpm build`   | Build the production site into `dist/`               |
| `pnpm preview` | Preview the production build locally                 |
| `pnpm check`   | Type-check the project and validate content          |

## Documentation

| Guide                                              | Covers                                                       |
| -------------------------------------------------- | ------------------------------------------------------------ |
| [Customisation](docs/CUSTOMIZATION.md)             | Config file, pages, data files, images, contact form, nav    |
| [Writing case studies](docs/COMPONENTS.md)         | Frontmatter, covers and all 16 MDX components with examples  |
| [Theming](docs/THEMING.md)                         | Presets, dark mode, fonts, tokens, creating your own preset  |
| [SEO & social](docs/SEO.md)                        | OG images, sitemap, RSS, structured data, analytics          |
| [Deploy to Cloudflare Pages](docs/DEPLOY-CLOUDFLARE.md) | Step-by-step deployment and custom domains            |

While you customise, visit **`/kit`** — a live reference of every colour, type size and
component in your active theme (hidden from search engines; turn off with `features.kit`).

## Project map

```
src/
├── site.config.ts        ← start here: everything personal
├── theme/presets.ts      ← colours & fonts for the three presets
├── content/
│   ├── work/             ← case studies (.mdx)
│   ├── journal/          ← journal posts (.mdx)
│   └── pages/            ← copy for About, Services, Work, Contact, Colophon
├── data/                 ← services, process, experience, clients, testimonials, FAQ (.yaml)
├── components/
│   ├── mdx/              ← the case-study component kit
│   ├── sections/         ← home-page sections
│   ├── layout/           ← header, footer, SEO, theme
│   └── ui/               ← buttons, covers, cards, form…
├── layouts/              ← Base, CaseStudy, Journal
├── pages/                ← routes (+ og/ images, rss, robots, manifest)
├── scripts/motion.ts     ← all motion & small behaviours (~3 KB)
└── styles/               ← tokens, global, prose, mdx, print
```

## Sample content

All names, clients, quotes and figures in the sample content are fictional and exist only
to demonstrate the template. Replace them before you publish.

## Support & licence

See [LICENSE.md](LICENSE.md) and [CHANGELOG.md](CHANGELOG.md).
