# Folio — sales listing kit

Everything needed to list Folio on Contra and Upwork. Copy is ready to paste; swap in your
own name, demo URL and support email where you see `[brackets]`.

> `marketing/` is excluded from the buyer zip via `.gitattributes` (`export-ignore`), so
> nothing in here ships to customers.

---

## 1. Core copy

### Product title

**Folio — Editorial Portfolio Template for Astro**

Alternates, depending on character limits:

- *Folio: an annual-report portfolio template for Astro 7* (52 chars)
- *Folio — Premium Astro Portfolio for Consultants & Designers* (58 chars)
- *Folio Astro Template* (20 chars)

### Tagline

> A portfolio that reads like an annual report: numbered chapters, figures with
> captions and a single signal colour.

Short version (≤ 60 chars): **Your work, art-directed like an annual report.**

### Short description (150 words)

Folio is a portfolio template for independent professionals who are tired of looking like
everyone else. It's art-directed like an annual report: numbered chapters, running heads,
generous white space and one confident signal colour. Case studies read like a design
firm's book, not a blog.

Choose from three presets. *Ledger* pairs warm paper with vermilion, *Quarterly* uses
stone, navy and teal, and *Atelier* sets bone and charcoal against brass. Each comes in
light and dark modes. Write case studies in MDX with 16 built-in components: metrics,
charts, timelines, system diagrams, before/after sliders and more. You don't need to
import anything, and you don't need stock photos, because every project gets a
generative cover.

Built on Astro 7 and Tailwind CSS 4, Folio ships static HTML with no UI framework runtime,
plus generated Open Graph images, a sitemap and RSS. It deploys to Cloudflare Pages in
minutes. Edit one config file and it's yours.

### Long description (400 words)

**Most portfolio templates look like landing pages. Folio looks like a publication.**

Folio is a premium Astro template for consultants, designers, strategists, engineers and
writers: people whose work is about thinking, not just pixels. It borrows from annual
reports and design-firm case-study books. Numbered chapters, running heads, captioned
figures, hairline rules and one signal colour give your work the weight it deserves.

**Three presets, six looks.** *Ledger* is warm paper, ink and vermilion, set in Fraunces
and Inter Tight. *Quarterly* feels like a research publication, with stone, navy and a teal
data accent in Newsreader and IBM Plex Sans. *Atelier* is a diary cover in bone, charcoal
and brass, set in Cormorant Garamond and Manrope. Each has a considered light and dark
mode, and switching presets takes one line of config.

**Case studies that explain, not just show.** Write in MDX with 16 components you can use
without importing them: metric grids, key figures, bar and line charts, phased timelines,
three-tier system diagrams, flow steps, a draggable before/after slider, comparison tables,
pull quotes, galleries, callouts, chapter breaks and source notes. Every component follows
your theme in light and dark. You don't need screenshots on day one either: each project
gets a generative, book-cover-style graphic until you swap in real images.

**Made to be yours in an afternoon.** Your name, domain, email, socials, navigation,
home-page copy and theme all live in a single `site.config.ts` file. Page copy is plain
MDX. Services, testimonials, experience, clients and FAQs are tidy YAML files. A hidden
`/kit` page shows every colour, type size and component in your active theme while you
customise.

**Fast, accessible and found.** Folio outputs static HTML with a few kilobytes of vanilla
JavaScript and no UI framework runtime. Fonts are self-hosted with metric-matched fallbacks
and images are optimised at build time. Colour contrast meets WCAG AA in every theme.
Keyboard navigation works throughout, and all motion switches off for visitors who prefer
reduced motion. Open Graph images, favicons and the web manifest are generated from your
content. Sitemap, RSS, JSON-LD and canonical URLs come built in.

**Ready to ship.** It includes a provider-agnostic contact form (Formspree, Web3Forms, Basin
or a plain mailto fallback). Cloudflare Pages security and caching headers are already set
up, and a print stylesheet makes case studies print like a bound report. Five step-by-step
guides walk you from install to custom domain.

Fictional sample content shows a finished site. Replace it with your story and publish.

---

## 2. Features

- **Three art-directed presets**: Ledger (vermilion), Quarterly (teal and navy) and Atelier
  (brass), each with light and dark modes and a visitor toggle.
- **One-file setup**: identity, domain, contact, socials, navigation, home sections and
  theme all live in `src/site.config.ts`.
- **16 MDX case-study components**, available without imports: Callout, Figure, Columns,
  FlowSteps, SystemDiagram, MetricGrid, KeyFigure, BarChart, LineChart, Timeline,
  BeforeAfter, Comparison, PullQuote, Gallery, Chapter, Sources.
- **Generative project covers**: six patterns in three tones, all themed, so you need no
  stock photography.
- **Editorial case-study layout**: title page with project details, an "at a glance" figures
  strip, a sticky chapter index, reading progress and a next-case-study link.
- **Complete site**: Home, Work, case studies, Services, About, Journal, Contact, Colophon,
  404 and a `/kit` design-system reference.
- **Home page built from sections**: selected work, services, key figures, clients,
  testimonial, journal and call to action. You can reorder or hide any of them in config.
- **SEO built in**: a generated Open Graph image for every page, plus sitemap,
  `robots.txt`, RSS, JSON-LD, canonical URLs, a web manifest and a monogram favicon.
- **Contact form** that works with Formspree, Web3Forms, Basin or Getform, and falls back
  to mailto with no setup. It also has copy-to-clipboard email and an optional booking link.
- **Tasteful motion**: line-drawn diagrams, count-up figures and scroll reveals, all
  disabled automatically under `prefers-reduced-motion`.
- **Accessible**: WCAG AA contrast in every theme, a skip link, visible focus states and
  semantic landmarks.
- **Print stylesheet**: case studies print like a bound report.
- **Live availability and local time**: an open, limited or closed status pill and a
  live clock for your time zone.
- **Cloudflare Pages ready**: `_headers` (security and caching) and `_redirects` are
  included.

## 3. What's included

- Full Astro 7 source code: layouts, pages, components, styles and theme tokens
- 3 theme presets × light/dark (6 colour schemes) with 8 open-source typefaces
- 16 MDX case-study components
- 4 sample case studies, 3 journal posts and complete sample page copy (fictional client
  "Avery Lane")
- A case-study starter file (`_case-study.template.mdx`) with every section scaffolded
- YAML data files for services, process, experience, clients, testimonials, principles
  and FAQ
- A generative cover system, plus Open Graph image, favicon and touch-icon generators
- Cloudflare Pages `_headers` and `_redirects`
- 5 documentation guides: Customisation, Writing case studies, Theming, SEO & social, and
  Deploy to Cloudflare Pages
- A `/kit` design-system reference page
- A licence (personal or extended) and changelog
- [Support: email [support@yourdomain] with questions, response within 2 business days]
- Free 1.x updates

## 4. Tech specs

| | |
| --- | --- |
| Framework | **Astro 7** (static output) |
| Styling | **Tailwind CSS 4** (via `@tailwindcss/vite`) with CSS custom-property design tokens |
| Content | MDX case studies and journal posts, YAML data, type-safe content collections |
| JavaScript | **Zero framework JS.** No React, Vue or Svelte runtime; only a few KB of vanilla JS for motion and small interactions |
| Performance | **Lighthouse-friendly**: static HTML, self-hosted fonts with preloads and metric-matched fallbacks, responsive images optimised by `astro:assets`, CSS-first motion |
| Accessibility | WCAG AA contrast in all six schemes, keyboard navigable, reduced-motion aware |
| SEO | Per-page OG images (Satori + sharp), sitemap, RSS, JSON-LD, canonical URLs, robots.txt, web manifest |
| Fonts | Fraunces, Inter Tight, Newsreader, IBM Plex Sans, IBM Plex Mono, Cormorant Garamond, Manrope, JetBrains Mono (self-hosted via Fontsource, SIL OFL) |
| Hosting | Any static host. Cloudflare Pages config and guide included |
| Requirements | Node.js 22.22+ (24 recommended), pnpm |
| Browser support | Current versions of Chrome, Edge, Firefox and Safari |

## 5. Pricing

| Tier | Price | For | Includes |
| --- | --- | --- | --- |
| **Personal licence** | **$29** | Your own portfolio | One website for yourself or one client · full source · all presets · docs · 1.x updates |
| **Extended licence** | **$49** | Freelancers and studios building for clients | Unlimited client websites (one site per end client) · everything in Personal · priority email support |

Notes:

- **Launch offer**: $24 / $39 for the first two weeks or the first 25 sales, to collect early
  reviews.
- **LICENSE.md is still a draft.** Before selling, align its "Extended licence" wording with
  the table above (unlimited client sites versus one extra site) and have it reviewed.
- Neither licence permits reselling or redistributing the template itself.

## 6. Screenshots

96 PNGs at 2× pixel density in `marketing/screenshots/`. The naming pattern is
`{preset}-{mode}-{device}-{nn}-{view}.png`:

- Presets: `ledger`, `quarterly`, `atelier`
- Modes: `light`, `dark`
- Devices: `desktop` (1440 × 900 → 2880 × 1800 px), `mobile` (375 × 812 → 750 × 1624 px)
- Views: `01-home-cover`, `02-home-selected-work`, `03-case-study-title`,
  `04-case-study-before-after`, `05-case-study-timeline`, `06-case-study-system-diagram`,
  `07-contact`, `08-kit`

Suggested gallery order, so each image shows something new:

1. `ledger-light-desktop-01-home-cover.png`: hero/thumbnail
2. `ledger-dark-desktop-03-case-study-title.png`: case-study title page in dark
3. `quarterly-light-desktop-06-case-study-system-diagram.png`: components in another preset
4. `atelier-dark-desktop-01-home-cover.png`: third preset
5. `ledger-light-desktop-04-case-study-before-after.png`: interactive slider
6. `quarterly-dark-desktop-05-case-study-timeline.png`: timeline and line chart
7. `atelier-light-mobile-02-home-selected-work.png`: mobile
8. `ledger-light-desktop-08-kit.png`: the `/kit` reference (signals "easy to customise")

The component close-ups (04–06) hide the sticky chapter index so the figure is the
subject.

---

## 7. Contra listing (digital product)

Contra lets you sell a downloadable product directly. Paste each block into the matching
field.

**Product name**
Folio — Editorial Portfolio Template for Astro

**One-line summary**
A portfolio that reads like an annual report. Three presets, light and dark modes, 16 MDX
case-study components, built on Astro 7.

**Price**
$29 (Personal licence). Add a second product or variant for the $49 Extended licence if
your storefront supports it. Otherwise, link the extended version from the description.

**Cover image**
`ledger-light-desktop-01-home-cover.png`. Then add gallery images in the order from
section 6.

**Description**

> Most portfolio templates look like landing pages. **Folio looks like a publication.**
>
> It's built for independent consultants, designers, strategists and engineers, people
> whose work is about thinking. It's art-directed like an annual report: numbered
> chapters, running heads, figures with captions and one confident signal colour.
>
> **What you get**
> - 3 presets (Ledger, Quarterly, Atelier), each in light and dark mode
> - 16 MDX components for case studies: charts, timelines, system diagrams, before/after
>   sliders, metric grids, pull quotes and more. No imports needed.
> - Generative project covers, so you can launch before you have screenshots
> - Home, Work, case studies, Services, About, Journal, Contact, Colophon and 404 pages
> - Generated OG images, sitemap, RSS, JSON-LD and favicon
> - A contact form that works with Formspree, Web3Forms or Basin, or plain email
> - Cloudflare Pages config plus 5 step-by-step guides
>
> **Built right.** Astro 7 and Tailwind CSS 4. Static HTML, zero framework JavaScript,
> self-hosted fonts and optimised images, so it's fast, accessible and Lighthouse-friendly.
>
> **Yours in an afternoon.** Edit one config file, replace the sample case studies and
> deploy.
>
> **Licences:** Personal ($29), one website. Extended ($49), unlimited client websites.
> Includes free 1.x updates.
>
> Live demo: [demo URL]

**Tags / skills**
Astro, Tailwind CSS, Portfolio, Website Template, Web Design, Personal Branding,
Case Study, MDX

**Category**
Templates → Websites (or the closest equivalent)

**Delivery**
Instant download (zip produced by `pnpm package`).

**Contra profile post (optional teaser)**

> I made the portfolio I wanted for myself and turned it into a template. Folio is an
> Astro site art-directed like an annual report, with three presets, dark mode and 16
> case-study components. Static, fast, and editable from one config file.
> [link]

---

## 8. Upwork Project Catalog listing

Upwork's Project Catalog sells fixed-price **projects** (services) in three tiers, not bare
file downloads. Frame Folio as a delivered website, where the template is what makes it
fast and affordable. Check Upwork's current Project Catalog terms before you list.

**Project title** (Upwork titles start with "You will get…")
You will get a premium editorial portfolio website built with Astro

**Category**
Web, Mobile & Software Dev → Web Development → Website Customisation / Landing page (or the
closest current category)

**Search tags** (5)
Astro · Portfolio Website · Tailwind CSS · Personal Website · Website Template

**Tiers**

| | Starter | Standard | Advanced |
| --- | --- | --- | --- |
| Name | Template — Personal | Template — Extended | Done-for-you setup |
| Price | **$29** | **$49** | **$249** *(suggested)* |
| Delivery | 1 day | 1 day | 5 days |
| Revisions | 0 | 0 | 2 |
| What's included | Folio source (personal licence: one website), all 3 presets, docs, 1.x updates | Everything in Starter + extended licence for unlimited client websites + priority support | Extended licence + your name, copy, socials and up to 3 case studies loaded in, your preset and colour chosen, deployed to Cloudflare Pages on your domain |
| Source code | ✓ | ✓ | ✓ |
| Responsive design | ✓ | ✓ | ✓ |
| Content upload | — | — | ✓ |
| Deployment | — | — | ✓ |

**Project description**

> **A portfolio that reads like an annual report, not a landing page.**
>
> Folio is my editorial portfolio template for consultants, designers, strategists and
> engineers. Numbered chapters, captioned figures and one signal colour give your case
> studies the weight of a design firm's book.
>
> **You'll get:**
> - Full Astro 7 + Tailwind CSS 4 source code: static, fast and Lighthouse-friendly, with
>   zero framework JavaScript
> - 3 presets (Ledger, Quarterly, Atelier), each in light and dark mode
> - 16 MDX case-study components: charts, timelines, system diagrams, before/after
>   sliders, metrics and more
> - Generative project covers, generated OG images, sitemap, RSS and structured data
> - A contact form that works with Formspree, Web3Forms or Basin, or plain email
> - Cloudflare Pages config and 5 setup guides
>
> **Starter and Standard** deliver the template and licence. You customise it with one
> config file. **Advanced** is done for you: I load your content, tune the theme and deploy
> the site to your domain.

**Requirements from the buyer**
- Starter / Standard: none. Optionally, the email address for update notices.
- Advanced: your name, role and bio; logo or monogram preference; a preset choice (or
  "you pick"); copy and images for up to 3 case studies; social links; domain registrar
  access or DNS details; a form provider key if you want a hosted form (otherwise mailto).

**Steps (Advanced tier)**
1. Kick-off: you send content and choose a preset (day 1)
2. Build: content loaded, covers and theme tuned (days 2–3)
3. Review: you request changes (2 rounds)
4. Launch: deployed to Cloudflare Pages on your domain, with a hand-over note (day 5)

**FAQ**

- **Do I need to know how to code?** For Starter and Standard, basic comfort with
  editing text files and running `pnpm install` is enough, and the guides cover the rest.
  Choose Advanced if you'd rather not touch code.
- **Can I use it for clients?** Yes, with the Extended licence (Standard or Advanced).
- **Where can I host it?** Anywhere that serves static files. Cloudflare Pages is
  documented step by step, and Netlify, Vercel and GitHub Pages work too.
- **Can I change colours and fonts?** Yes. Each preset is a small token file, and the
  Theming guide shows how to create your own.
- **Is the sample content real?** No. "Avery Lane" and all clients, quotes and figures are
  fictional placeholders.

---

## 9. Pre-launch checklist

- [ ] Fix the case-study layout bug first (then re-shoot with `marketing/capture-screenshots.mjs`). At 1440 px, the sticky chapter index overlaps
      wide figures (BeforeAfter, Timeline, SystemDiagram). Buyers who open the demo will
      see it.
- [ ] Deploy a public demo with `theme.demoSwitcher: true` so visitors can try all three
      presets, and put the URL in both listings.
- [ ] Finalise `LICENSE.md` to match the pricing table and get it reviewed.
- [ ] Commit, then run `pnpm package` and check that the zip contains no `marketing/`
      folder.
- [ ] Fill in the `[support email]` and `[demo URL]` placeholders.
