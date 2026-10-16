#!/usr/bin/env node
/**
 * Packages the template for sale: a clean zip of the committed source
 * (no node_modules, dist or .git) in ./release.
 *
 *   pnpm package
 *
 * Commit your changes first — only committed files are included.
 */
import { execSync } from 'node:child_process';
import { mkdirSync, readFileSync } from 'node:fs';

const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
const name = `folio-astro-portfolio-v${pkg.version}`;

const dirty = execSync('git status --porcelain').toString().trim();
if (dirty) console.warn('⚠  You have uncommitted changes — they will NOT be included in the zip.\n');

mkdirSync('release', { recursive: true });
execSync(`git archive --format=zip --prefix=${name}/ -o release/${name}.zip HEAD`, { stdio: 'inherit' });
console.log(`✓ release/${name}.zip`);
