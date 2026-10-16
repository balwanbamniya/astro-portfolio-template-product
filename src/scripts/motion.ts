/**
 * Folio motion & small behaviours — one tiny module, no dependencies.
 *
 *  [data-reveal]      fade/rise/wipe in when scrolled into view
 *  [data-draw]        SVG line drawing (children with pathLength="1")
 *  [data-count]       count-up numbers, e.g. data-count="128" → "128"
 *  [data-clock]       live local time for data-tz
 *  [data-progress]    reading-progress hairline (scaleX)
 *  header state       .is-scrolled / .is-hidden-header on <html>
 *
 * Everything is skipped under prefers-reduced-motion (the boot script only
 * adds `.motion` to <html> when motion is allowed).
 */

const root = document.documentElement;
const motion = root.classList.contains('motion');

/* ── Reveal, draw and count-up ─────────────────────────────────────────── */
function countUp(el: HTMLElement) {
  const raw = el.dataset.count ?? el.textContent ?? '';
  const match = raw.match(/-?[\d,.]+/);
  if (!match) return;
  const target = parseFloat(match[0].replace(/,/g, ''));
  if (!isFinite(target)) return;
  const decimals = (match[0].split('.')[1] ?? '').length;
  const [prefix, suffix] = raw.split(match[0]);
  const start = performance.now();
  const duration = 1400;
  const tick = (now: number) => {
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - t, 4);
    const value = (target * eased).toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
    el.textContent = `${prefix}${value}${suffix}`;
    if (t < 1) requestAnimationFrame(tick);
    else el.textContent = raw;
  };
  requestAnimationFrame(tick);
}

// Tag drawable strokes with a class: Chrome doesn't re-style descendants matched
// by the case-sensitive SVG attribute selector [pathLength] when an ancestor's class changes.
document.querySelectorAll('[data-draw] [pathLength]').forEach((el) => el.classList.add('draw-line'));

const targets = document.querySelectorAll<HTMLElement>('[data-reveal], [data-draw], [data-count]');

if (motion && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        el.classList.add('is-in');
        if (el.dataset.count !== undefined) countUp(el);
        io.unobserve(el);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
  );
  targets.forEach((el) => io.observe(el));

  // Safety net: never leave content hidden if something goes wrong.
  window.addEventListener('load', () => {
    setTimeout(() => {
      document.querySelectorAll('[data-reveal]:not(.is-in)').forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < innerHeight && r.bottom > 0) el.classList.add('is-in');
      });
    }, 1200);
  });
} else {
  targets.forEach((el) => el.classList.add('is-in'));
}

/* ── Header state ──────────────────────────────────────────────────────── */
let lastY = scrollY;
let ticking = false;
const progress = document.querySelector<HTMLElement>('[data-progress]');
const article = document.querySelector<HTMLElement>('[data-article]');

function onScroll() {
  const y = scrollY;
  root.classList.toggle('is-scrolled', y > 8);
  root.classList.toggle('is-hidden-header', motion && y > 480 && y > lastY + 2);
  if (y < lastY - 2) root.classList.remove('is-hidden-header');
  lastY = y;

  if (progress && article) {
    const rect = article.getBoundingClientRect();
    const total = rect.height - innerHeight;
    const p = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0;
    progress.style.transform = `scaleX(${p})`;
  }
  ticking = false;
}
addEventListener(
  'scroll',
  () => {
    if (!ticking) {
      requestAnimationFrame(onScroll);
      ticking = true;
    }
  },
  { passive: true },
);
onScroll();

/* ── Clock ─────────────────────────────────────────────────────────────── */
document.querySelectorAll<HTMLElement>('[data-clock]').forEach((el) => {
  const tz = el.dataset.tz || undefined;
  let fmt: Intl.DateTimeFormat;
  try {
    fmt = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: tz });
  } catch {
    fmt = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit' });
  }
  const update = () => (el.textContent = fmt.format(new Date()));
  update();
  setInterval(update, 30_000);
});

/* ── TOC: highlight the current chapter ────────────────────────────────── */
const tocLinks = document.querySelectorAll<HTMLAnchorElement>('[data-toc] a[href^="#"]');
if (tocLinks.length && 'IntersectionObserver' in window) {
  const map = new Map<Element, HTMLAnchorElement>();
  tocLinks.forEach((a) => {
    const target = document.getElementById(decodeURIComponent(a.hash.slice(1)));
    if (target) map.set(target, a);
  });
  const spy = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        tocLinks.forEach((a) => a.removeAttribute('aria-current'));
        map.get(e.target)?.setAttribute('aria-current', 'true');
      }
    },
    { rootMargin: '-20% 0px -70% 0px' },
  );
  map.forEach((_, el) => spy.observe(el));
}
