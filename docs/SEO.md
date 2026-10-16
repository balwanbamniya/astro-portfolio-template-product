# SEO & social sharing

Everything here works automatically once `site.url` in `src/site.config.ts` is set to your
real domain.

## What's included

| Feature              | Where                                    |
| -------------------- | ---------------------------------------- |
| Title & description  | Every page (`titleTemplate` in config)   |
| Canonical URLs       | `src/components/layout/Seo.astro`        |
| Open Graph & Twitter | Same — with 1200×630 images              |
| Generated OG images  | `src/pages/og/[...slug].png.ts`          |
| JSON-LD              | Person + WebSite on every page; CreativeWork for case studies; BlogPosting for posts |
| Sitemap              | `/sitemap-index.xml` (`@astrojs/sitemap`) |
| robots.txt           | `src/pages/robots.txt.ts`                |
| RSS                  | `/rss.xml` for the journal               |
| Favicon & icons      | Generated from your initials and theme — `/favicon.svg`, `/apple-touch-icon.png`, `/icon-512.png` |
| Web manifest         | `/site.webmanifest`                      |

## Open Graph images

Every page, case study and journal post gets its own social card at build time — your
name, the page title and kicker, set in your theme's fonts and colours. Preview them in
dev:

- `http://localhost:4321/og/index.png`
- `http://localhost:4321/og/work/<slug>.png`
- `http://localhost:4321/og/journal/<slug>.png`

The card layout lives in `src/pages/og/[...slug].png.ts` (a small object tree rendered by
Satori). To use a custom image for one page instead, pass `image="/my-image.png"` to
`BaseLayout`.

If you add a **new page**, add it to `getStaticPaths` in that file so it gets a card —
otherwise link previews will point to a missing image.

## Excluded from search

`/kit` and `/404` are `noindex` and left out of the sitemap. Drafts are never built.

## Analytics (optional)

Set one of these in `site.config.ts` — scripts only load in production builds:

```ts
analytics: {
  cloudflareToken: 'abc123…',   // Cloudflare Web Analytics (privacy-friendly, free)
  plausibleDomain: '',          // or Plausible
},
```

On Cloudflare Pages you can also enable Web Analytics with one click in the dashboard
(no token needed) — see DEPLOY-CLOUDFLARE.md.

## Checklist before launch

- [ ] `site.url` is your real domain (no trailing slash)
- [ ] Sample content replaced; `confidential` flags removed where real
- [ ] Every case study has a specific `summary` (it's your meta description)
- [ ] Images have meaningful `alt` text
- [ ] Test a link preview with your social platform's sharing debugger
- [ ] Submit `https://yourdomain.com/sitemap-index.xml` in Google Search Console
