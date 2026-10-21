/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  FOLIO — site configuration
 * ─────────────────────────────────────────────────────────────────────────────
 *  This is the one file you need to edit to make the template yours.
 *  Everything personal (name, domain, email, socials, copy on the home page)
 *  lives here. Long-form content lives in `src/content/` (case studies and
 *  journal posts) and `src/data/` (services, testimonials, experience…).
 *
 *  After editing, restart `pnpm dev` if the change touches `site.url`,
 *  `theme.preset` or fonts — those are read by `astro.config.mjs`.
 * ─────────────────────────────────────────────────────────────────────────────
 */
import type { PresetName } from './theme/presets';

export type SocialKey =
  | 'linkedin'
  | 'github'
  | 'dribbble'
  | 'behance'
  | 'x'
  | 'instagram'
  | 'youtube'
  | 'contra'
  | 'upwork'
  | 'mastodon'
  | 'bluesky'
  | 'email'
  | 'website';

export type HomeSection =
  | 'work'
  | 'services'
  | 'figures'
  | 'clients'
  | 'testimonial'
  | 'journal'
  | 'cta';

export interface SiteConfig {
  identity: {
    /** Your full name — used in the header monogram, titles, OG images and JSON-LD. */
    name: string;
    /** Short professional title shown under your name. */
    role: string;
    /** One-line positioning statement. */
    tagline: string;
    location: string;
    /** IANA timezone, used for the live local-time readout in the footer. */
    timezone: string;
    availability: {
      /** `open` shows a green pulse, `limited` amber, `closed` muted. */
      status: 'open' | 'limited' | 'closed';
      label: string;
    };
    /** Optional — appears on the About page. Path relative to `src/assets/`. Leave empty for a monogram plate. */
    portrait?: string;
  };
  site: {
    /** Production URL, no trailing slash. Used for canonical URLs, sitemap, RSS and OG. */
    url: string;
    /** BCP-47 language tag for <html lang>. */
    locale: string;
    /** `%s` is replaced by the page title. */
    titleTemplate: string;
    description: string;
    /** "Issue" metadata printed on the cover like a publication masthead. */
    edition: { volume: string; year: string };
  };
  contact: {
    email: string;
    /** Calendly / Cal.com / SavvyCal link. Leave empty to hide the booking button. */
    bookingUrl?: string;
    form: {
      enabled: boolean;
      /**
       * Where the form POSTs. Works with any provider that accepts a standard
       * form POST and returns JSON: Formspree, Web3Forms, Basin, Getform…
       * Leave empty to fall back to a mailto: link. See docs/CUSTOMIZATION.md.
       */
      endpoint: string;
      /** Only for Web3Forms: your public access key. */
      accessKey?: string;
      /** Engagement options shown in the "Project type" select. */
      projectTypes: string[];
      /** Budget ranges shown in the "Budget" select. Empty array hides the field. */
      budgets: string[];
    };
  };
  socials: Array<{ key: SocialKey; label: string; url: string }>;
  nav: Array<{ label: string; href: string }>;
  theme: {
    /** `ledger` (annual report), `quarterly` (research publication) or `atelier` (diary cover). */
    preset: PresetName;
    /** Initial colour mode before the visitor chooses. */
    defaultMode: 'system' | 'light' | 'dark';
    /** Show the light/dark toggle in the header. */
    allowToggle: boolean;
    /**
     * Shows a floating preset switcher and loads all three presets' fonts.
     * Meant for a public demo of the template — keep `false` on your real site.
     */
    demoSwitcher: boolean;
  };
  home: {
    hero: {
      kicker: string;
      /** Use `*asterisks*` to set a word in the accent italic. */
      headline: string;
      intro: string;
      primaryCta: { label: string; href: string };
      secondaryCta: { label: string; href: string };
    };
    /** Sections rendered below the hero, in this order. Remove an entry to hide it. */
    sections: HomeSection[];
    /** Heading copy for each home section. `*word*` = accent italic. */
    headings: Record<Exclude<HomeSection, 'cta'>, { kicker: string; title: string; lede?: string }>;
    /** The booking band (`cta` section). */
    cta: { text: string };
    figures: Array<{ value: string; label: string; note?: string }>;
  };
  seo: {
    /** Your X/Twitter handle without the @, or empty. */
    twitter?: string;
    /** Topics for JSON-LD `knowsAbout`. */
    knowsAbout: string[];
  };
  analytics: {
    /** Cloudflare Web Analytics beacon token (Dashboard → Analytics → Web Analytics). */
    cloudflareToken?: string;
    /** Plausible domain, e.g. `example.com`. */
    plausibleDomain?: string;
  };
  features: {
    journal: boolean;
    /** The /kit design-system reference page (noindex). Handy while customising. */
    kit: boolean;
  };
}

export const config: SiteConfig = {
  identity: {
    name: 'Avery Lane',
    role: 'Independent Product & Brand Consultant',
    tagline: 'Clear strategy and considered design for organisations that care about the details.',
    location: 'Lisbon, Portugal — working worldwide',
    timezone: 'Europe/Lisbon',
    availability: {
      status: 'open',
      label: 'Booking engagements from Q1',
    },
    portrait: '',
  },
  site: {
    url: 'https://astro-folio.pages.dev',
    locale: 'en',
    titleTemplate: '%s — Avery Lane',
    description:
      'Avery Lane is an independent consultant helping teams turn complex problems into clear products, brands and systems.',
    edition: { volume: 'Vol. 07', year: '2026' },
  },
  contact: {
    email: 'hello@balwanbamniya.xyz',
    bookingUrl: 'https://cal.com/',
    form: {
      enabled: true,
      endpoint: 'https://api.web3forms.com/submit',
      accessKey: '047ffa7b-02bd-42a7-bf3f-94d3b477e525',
      projectTypes: ['Product strategy', 'Design system', 'Brand identity', 'Research & discovery', 'Something else'],
      budgets: ['Under $10k', '$10k – $25k', '$25k – $50k', '$50k +', 'Not sure yet'],
    },
  },
  socials: [
    { key: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/' },
    { key: 'dribbble', label: 'Dribbble', url: 'https://dribbble.com/' },
    { key: 'contra', label: 'Contra', url: 'https://contra.com/' },
    { key: 'github', label: 'GitHub', url: 'https://github.com/' },
  ],
  nav: [
    { label: 'Work', href: '/work' },
    { label: 'Services', href: '/services' },
    { label: 'About', href: '/about' },
    { label: 'Journal', href: '/journal' },
    { label: 'Contact', href: '/contact' },
  ],
  theme: {
    preset: 'ledger',
    defaultMode: 'system',
    allowToggle: true,
    demoSwitcher: true,
  },
  home: {
    hero: {
      kicker: 'Selected work & practice',
      headline: 'Making complex things feel *inevitable.*',
      intro:
        'I partner with founders, product leaders and in-house teams to shape strategy, design systems and brands — from the first workshop to the final hand-off.',
      primaryCta: { label: 'Read the case studies', href: '/work' },
      secondaryCta: { label: 'Start a project', href: '/contact' },
    },
    sections: ['work', 'figures', 'services', 'clients', 'testimonial', 'journal', 'cta'],
    headings: {
      work: {
        kicker: 'Selected work',
        title: 'Case studies in *clarity.*',
        lede: 'A short selection of recent engagements — each written up with context, decisions and outcomes.',
      },
      figures: { kicker: 'By the numbers', title: 'A practice built on *repeat work.*' },
      services: {
        kicker: 'Services',
        title: 'Ways we can *work together.*',
        lede: 'Defined engagements with clear outcomes — or a flexible retainer when you need senior judgement on tap.',
      },
      clients: { kicker: 'Clients & collaborators', title: 'In good *company.*' },
      testimonial: { kicker: 'In their words', title: '' },
      journal: {
        kicker: 'Journal',
        title: 'Notes from the *studio.*',
        lede: 'Occasional essays on strategy, systems and the craft of making things clear.',
      },
    },
    cta: {
      text: "An intro call is free, unhurried and comes with honest advice — even if it's “don't hire me yet”.",
    },
    figures: [
      { value: '12+', label: 'Years in practice', note: 'Agency, in-house and independent' },
      { value: '60+', label: 'Engagements delivered', note: 'Across 9 industries' },
      { value: '4.9/5', label: 'Average client rating', note: 'From post-project reviews' },
      { value: '70%', label: 'Repeat or referred clients', note: 'Rolling three-year average' },
    ],
  },
  seo: {
    twitter: '',
    knowsAbout: ['Product strategy', 'Design systems', 'Brand identity', 'User research', 'Service design'],
  },
  analytics: {
    cloudflareToken: '',
    plausibleDomain: '',
  },
  features: {
    journal: true,
    kit: true,
  },
};

export default config;
