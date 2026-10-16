// Re-shoot listing screenshots. Needs `theme.demoSwitcher: true` + a running `astro dev` on :4321.
//   node marketing/capture-screenshots.mjs marketing/screenshots [filename-regex]
// Capture Folio marketing screenshots via headless Chrome + CDP (no deps).
import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync, mkdtempSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';

const BASE = 'http://localhost:4321';
const OUT = process.argv[2];
const ONLY = process.argv[3] ? new RegExp(process.argv[3]) : null;
mkdirSync(OUT, { recursive: true });

const presets = ['ledger', 'quarterly', 'atelier'];
const modes = ['light', 'dark'];
const widths = { desktop: [1440, 900], mobile: [375, 812] };
const views = [
  ['01-home-cover', '/', null],
  ['02-home-selected-work', '/', '#work'],
  ['03-case-study-title', '/work/northfield-wealth-platform', null],
  ['04-case-study-before-after', '/work/northfield-wealth-platform', '[data-before-after]'],
  ['05-case-study-timeline', '/work/northfield-wealth-platform', '.tl'],
  ['06-case-study-system-diagram', '/work/atlas-operations-platform', '.sd'],
  ['07-contact', '/contact', null],
  ['08-kit', '/kit', null],
];

const profile = mkdtempSync(join(tmpdir(), 'folio-shots-'));
const chrome = spawn('google-chrome', ['--headless=new', '--remote-debugging-port=9333', `--user-data-dir=${profile}`, '--hide-scrollbars', '--no-first-run', '--force-color-profile=srgb', 'about:blank'], { stdio: 'ignore' });
await new Promise((r) => setTimeout(r, 1500));
const targets = await (await fetch('http://127.0.0.1:9333/json')).json();
const ws = new WebSocket(targets.find((t) => t.type === 'page').webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener('open', r));
let id = 0;
const pending = new Map();
const listeners = [];
ws.addEventListener('message', (e) => {
  const msg = JSON.parse(e.data);
  if (msg.id && pending.has(msg.id)) {
    const { res, rej } = pending.get(msg.id);
    pending.delete(msg.id);
    msg.error ? rej(new Error(JSON.stringify(msg.error))) : res(msg.result);
  } else if (msg.method) listeners.forEach((l) => l(msg));
});
const send = (method, params = {}) =>
  new Promise((res, rej) => {
    const i = ++id;
    pending.set(i, { res, rej });
    ws.send(JSON.stringify({ id: i, method, params }));
  });
const evaluate = async (expression) => (await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })).result.value;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const waitLoad = () => new Promise((r) => { const l = (m) => { if (m.method === 'Page.loadEventFired') { listeners.splice(listeners.indexOf(l), 1); r(); } }; listeners.push(l); });

await send('Page.enable');
await send('Runtime.enable');
let bootScript;

for (const preset of presets) for (const mode of modes) {
  if (bootScript) await send('Page.removeScriptToEvaluateOnNewDocument', { identifier: bootScript });
  bootScript = (await send('Page.addScriptToEvaluateOnNewDocument', {
    source: `try{localStorage.setItem('folio-preset','${preset}');localStorage.setItem('folio-theme','${mode}')}catch(e){}`,
  })).identifier;
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }, { name: 'prefers-color-scheme', value: mode }] });
  for (const [device, [w, h]] of Object.entries(widths)) {
    await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 2, mobile: device === 'mobile' });
    for (const [name, path, selector] of views) {
      const file = `${preset}-${mode}-${device}-${name}.png`;
      if (ONLY && !ONLY.test(file)) continue;
      const loaded = waitLoad();
      await send('Page.navigate', { url: BASE + path });
      await loaded;
      await evaluate(`(async()=>{
        const s=document.createElement('style');
        s.textContent='astro-dev-toolbar,.preset-switcher{display:none!important}'+(${JSON.stringify(/^0[456]-/.test(name))}?'[data-toc]{visibility:hidden!important}':'');
        document.head.append(s);
        // /kit labels the config preset server-side; show what that preset's own build prints.
        if (${JSON.stringify(path)} === '/kit') {
          const meta = ${JSON.stringify({ledger:['Ledger','Fraunces','Inter Tight','IBM Plex Mono'],quarterly:['Quarterly','Newsreader','IBM Plex Sans','IBM Plex Mono'],atelier:['Atelier','Cormorant Garamond','Manrope','JetBrains Mono']})}[${JSON.stringify(preset)}];
          const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
          while (walk.nextNode()) {
            const n = walk.currentNode;
            n.nodeValue = n.nodeValue.replace('Preset: Ledger', 'Preset: ' + meta[0])
              .replace('Fraunces for display, Inter Tight for text, IBM Plex Mono for meta.', meta[1] + ' for display, ' + meta[2] + ' for text, ' + meta[3] + ' for meta.');
          }
        }
        await document.fonts.ready;
      })()`);
      const state = await evaluate(`(async()=>{
        const d=document.documentElement;
        const sel=${JSON.stringify(selector)};
        let y=0;
        if(sel){
          const el=document.querySelector(sel);
          const target=el.closest('figure')||el;
          const header=document.querySelector('.site-header');
          const gap=${device === 'mobile' ? 16 : 40};
          y=target.getBoundingClientRect().top+scrollY-(header?header.offsetHeight:0)-gap;
          if(sel==='#work') y=target.getBoundingClientRect().top+scrollY-(header?header.offsetHeight:0)+${device === 'mobile' ? 24 : 40};
        }
        window.scrollTo(0,Math.max(0,y));
        // Load any lazy images now in view.
        await new Promise(r=>setTimeout(r,400));
        document.querySelectorAll('img').forEach(i=>{if(i.loading==='lazy'){const b=i.getBoundingClientRect();if(b.bottom>-200&&b.top<innerHeight+200)i.loading='eager'}});
        await Promise.all([...document.images].filter(i=>{const b=i.getBoundingClientRect();return b.bottom>0&&b.top<innerHeight}).map(i=>i.complete?0:new Promise(r=>{i.onload=i.onerror=r})));
        await document.fonts.ready;
        return {preset:d.dataset.preset,theme:d.dataset.theme,y:scrollY};
      })()`);
      await sleep(350);
      if (state.preset !== preset || state.theme !== mode) throw new Error(`${file}: got ${JSON.stringify(state)}`);
      const { data } = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
      writeFileSync(join(OUT, file), Buffer.from(data, 'base64'));
      console.log(file, state.y);
    }
  }
}
ws.close();
chrome.kill();
process.exit(0);
