import { config } from '../site.config';
import { presets } from '../theme/presets';
import { initials } from './utils';

/** Monogram favicon as SVG, generated from your name and the active preset. */
export function monogramSvg(size = 64, opts: { rounded?: boolean } = {}) {
  const p = presets[config.theme.preset];
  const letters = initials(config.identity.name);
  const r = opts.rounded === false ? 0 : size * 0.22;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="${(r / size) * 64}" fill="${p.light.ink}"/>
  <circle cx="32" cy="32" r="23" fill="none" stroke="${p.light.paper}" stroke-opacity=".35" stroke-width="1.2"/>
  <circle cx="49" cy="15" r="4" fill="${p.light.accent}"/>
  <text x="32" y="41" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-size="${letters.length > 1 ? 24 : 28}" fill="${p.light.paper}">${letters}</text>
</svg>`;
}
