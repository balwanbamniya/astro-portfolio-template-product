// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { config } from './src/site.config.ts';
import { fontFamiliesFor, fontVar, presetNames } from './src/theme/presets.ts';

// Only the active preset's fonts are bundled, unless the demo switcher is on.
const families = fontFamiliesFor(config.theme.demoSwitcher ? presetNames : [config.theme.preset]);

// https://astro.build/config
export default defineConfig({
  site: config.site.url,
  trailingSlash: 'ignore',
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => !/\/(kit|404)\/?$/.test(page),
    }),
  ],
  fonts: /** @type {any} */ (families).map((/** @type {any} */ f) => ({
    provider: fontProviders.npm(),
    name: f.family,
    cssVariable: fontVar(f.family),
    weights: f.weights,
    styles: f.italic ? ['normal', 'italic'] : ['normal'],
    subsets: ['latin'],
    fallbacks: [f.generic],
    options: { package: f.package },
  })),
  markdown: {
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark-dimmed' },
      defaultColor: false,
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
