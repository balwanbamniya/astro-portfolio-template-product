# Customising Folio

Almost everything you'll want to change lives in three places:

| What                                   | Where                          |
| -------------------------------------- | ------------------------------ |
| Name, URL, email, socials, theme, home | `src/site.config.ts`           |
| Page copy (About, Services, Contact…)  | `src/content/pages/*.mdx`      |
| Lists (services, clients, FAQ…)        | `src/data/*.yaml`              |
| Case studies                           | `src/content/work/*.mdx`       |
| Journal posts                          | `src/content/journal/*.mdx`    |

You shouldn't need to touch components unless you want to change the design itself.

> After changing `site.url`, `theme.preset` or `theme.demoSwitcher`, **restart `pnpm dev`** —
> those values are read by `astro.config.mjs` when the server starts.

---

## 1. `src/site.config.ts`

Every field is typed and commented, so your editor will autocomplete and flag mistakes.

### identity

```ts
identity: {
  name: 'Avery Lane',                 // header, titles, OG images, JSON-LD, favicon initials
  role: 'Independent Product & Brand Consultant',
  tagline: 'Clear strategy and considered design…',
  location: 'Lisbon, Portugal — working worldwide',
  timezone: 'Europe/Lisbon',          // live local time in the footer
  availability: { status: 'open', label: 'Booking engagements from Q1' },
  portrait: '',                        // e.g. 'portrait.jpg' → src/assets/portrait.jpg
},
```

`availability.status` is `open` (green pulse), `limited` (amber) or `closed` (grey).

### site

- `url` — your production URL **without** a trailing slash. Used for canonical URLs,
  the sitemap, RSS and social images. Set this before you deploy.
- `titleTemplate` — `%s` is replaced with the page title.
- `edition` — the "Vol. 07 — 2026" masthead printed on the cover and in footers.
  Change it to anything: `{ volume: 'Portfolio', year: '2026' }`.

### contact

```ts
contact: {
  email: 'hello@example.com',
  bookingUrl: 'https://cal.com/you',   // leave '' to hide booking buttons
  form: {
    enabled: true,
    endpoint: '',                       // see "Contact form" below
    accessKey: '',                      // Web3Forms only
    projectTypes: ['Product strategy', '…'],
    budgets: ['Under $10k', '…'],       // [] hides the budget field
  },
},
```

### socials & nav

`socials` is a list of `{ key, label, url }`. Add or remove freely — they appear in the
footer, on the contact page and in JSON-LD `sameAs`.

`nav` controls the header and footer menus. The Journal link is hidden automatically when
`features.journal` is `false`.

### home

- `hero` — kicker, headline, intro paragraph and two buttons. Wrap a word in
  `*asterisks*` to set it in the accent italic: `'Making complex things feel *inevitable.*'`
- `sections` — the order of sections below the hero. Remove one to hide it:
  `['work', 'figures', 'services', 'clients', 'testimonial', 'journal', 'cta']`
- `headings` — kicker/title/lede for each section.
- `figures` — the "By the numbers" stats.

### features

- `journal` — turn the journal, its RSS feed and nav link on or off.
- `kit` — the `/kit` design-system reference page.

---

## 2. Page copy — `src/content/pages/`

Each fixed page has a small MDX file:

```mdx
---
title: About                      # <title> and OG image
description: …                    # meta description
kicker: About                     # small label above the heading
heading: Independent, *by design.*
lede: …
sections:
  experience: { kicker: Experience, title: 'Twelve years, *four rooms.*' }
---

The body (About and Colophon only) is regular Markdown.
```

## 3. Lists — `src/data/*.yaml`

| File                | Used on                       |
| ------------------- | ----------------------------- |
| `services.yaml`     | Home, Services                |
| `process.yaml`      | Services                      |
| `faq.yaml`          | Services                      |
| `experience.yaml`   | About                         |
| `principles.yaml`   | About                         |
| `clients.yaml`      | Home, About                   |
| `testimonials.yaml` | Home (`featured: true`)       |

Each entry needs a unique `id`. Use `order` to sort. Content is validated at build time —
if a required field is missing, the error message tells you which file and field.

## 4. Case studies & journal

See **[COMPONENTS.md](COMPONENTS.md)**. In short: copy
`src/content/work/_case-study.template.mdx`, rename it (the filename becomes the URL),
remove the leading underscore and set `draft: false` when it's ready.

- `draft: true` entries show in `pnpm dev` but never in the production build.
- `featured: true` puts a case study on the home page (the first one is shown large).
- `order` controls the order everywhere.

## 5. Images

Put images next to the MDX file (e.g. `src/content/work/my-project/cover.jpg`) or in
`src/assets/`, then reference them relatively:

```yaml
cover: ./my-project/cover.jpg
coverAlt: The redesigned dashboard on a laptop
```

```mdx
import screen from './my-project/screen.png';

<Figure src={screen} alt="…" caption="…" frame="browser" />
```

Astro optimises every image (responsive sizes, modern formats, lazy loading).

**Portrait:** add `src/assets/portrait.jpg` and set `identity.portrait: 'portrait.jpg'`.

## 6. Contact form

The form works out of the box by opening the visitor's email app (mailto). To receive
submissions directly, create a free form with any provider below and paste its endpoint
into `contact.form.endpoint`.

| Provider     | Endpoint looks like                              | Notes                                                    |
| ------------ | ------------------------------------------------ | -------------------------------------------------------- |
| Formspree    | `https://formspree.io/f/abcdwxyz`                | Works as-is.                                             |
| Web3Forms    | `https://api.web3forms.com/submit`               | Also set `accessKey` to your access key.                 |
| Basin        | `https://usebasin.com/f/abc123`                  | Works as-is.                                             |
| Getform      | `https://getform.io/f/abc123`                    | Works as-is.                                             |

The form sends `name`, `email`, `company`, `project_type`, `budget`, `message` and
`subject`, includes spam honeypots (`_gotcha`, `botcheck`), validates fields accessibly and
shows inline success/error messages. Set `form.enabled: false` to show only the email,
booking link and socials.

## 7. Removing things

- **A home section** — remove it from `home.sections`.
- **The journal** — `features.journal: false` (and you can delete `src/content/journal`).
- **The design kit page** — `features.kit: false`.
- **Budget field** — `contact.form.budgets: []`.
- **Booking buttons** — `contact.bookingUrl: ''`.
