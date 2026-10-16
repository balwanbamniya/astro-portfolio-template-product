# Writing case studies

Case studies live in `src/content/work/` as `.mdx` files — Markdown plus components.
Start by copying **`_case-study.template.mdx`** (files starting with `_` are ignored).

The filename becomes the URL: `northwind-redesign.mdx` → `/work/northwind-redesign`.

## Frontmatter

| Field          | Required | Notes                                                                 |
| -------------- | :------: | --------------------------------------------------------------------- |
| `title`        | ✓        | One specific sentence.                                                |
| `summary`      | ✓        | 1–2 sentences. Used on cards, in meta descriptions and OG images.     |
| `client`       | ✓        |                                                                       |
| `industry`     | ✓        |                                                                       |
| `disciplines`  | ✓        | List. Powers the filter on `/work`.                                   |
| `year`         | ✓        |                                                                       |
| `role`, `duration`, `team` |  | Shown in the details panel.                                     |
| `services`     |          | List of tags.                                                         |
| `metrics`      |          | Up to 4 `{ value, label, note }` — the "At a glance" strip.           |
| `cover`        |          | An image path **or** `{ pattern, tone, seed }` (see below).           |
| `coverAlt`     |          | Alt text for the cover.                                               |
| `links`        |          | `{ label, url }` — live site, press, etc.                             |
| `featured`     |          | Show on the home page.                                                |
| `order`        |          | Lower numbers first.                                                  |
| `draft`        |          | `true` = only visible in `pnpm dev`.                                  |
| `confidential` |          | Adds a note that names and figures are illustrative.                  |
| `seo`          |          | `{ title, description }` overrides.                                   |

### Covers

```yaml
cover: ./images/cover.jpg               # an image, relative to the .mdx file
cover: { pattern: bars, tone: accent, seed: 3 }   # a generative cover
```

Patterns: `arcs` · `grid` · `bars` · `rings` · `contours` · `stack`.
Tones: `ink` (dark plate) · `accent` (signal colour) · `paper` (light plate).
Change `seed` for a different variation. Preview them all at `/kit`.

## Writing

- The **first paragraph** is set larger, like a standfirst.
- Every `##` heading becomes a numbered chapter (`§ 01`) and appears in the sticky
  chapter list on wide screens.
- Visuals (`Figure`, charts, diagrams…) are numbered automatically (`Fig. 01`).
- Footnotes work: `A claim.[^1]` … `[^1]: The source.`

## Components

All components are available in every case study and journal post — **no imports**.
Most take `title` (a ruled label above, with the figure number), `caption` (below) and
`size` (`content` = text width, `wide` = breakout, `bleed` = edge to edge).

### Callout

```mdx
<Callout kind="decision" title="Ship the ledger view first">
Why you made the call, in two or three sentences.
</Callout>
```

`kind`: `note` · `decision` · `tradeoff` · `lesson` · `warning`.

### Figure

```mdx
import screen from './images/screen.png';

<Figure src={screen} alt="The new overview screen" caption="…" frame="browser" size="wide" />
<Figure alt="Mobile setup flow" file="src/content/work/x/setup.png" frame="phone" />
```

`frame`: `none` · `browser` · `phone` · `mat`. Without `src` you get a labelled
placeholder — handy while drafting.

### Columns

```mdx
<Columns cols={2}>
<div>

#### The brief
Text…

</div>
<div>

#### Constraints
Text…

</div>
</Columns>
```

Leave blank lines around Markdown inside `<div>`s.

### FlowSteps

```mdx
<FlowSteps title="Onboarding" highlight={2} steps={[
  'Invite',
  { label: 'Verify', detail: 'Automatic checks' },
  'Go live',
]} />
```

### SystemDiagram

```mdx
<SystemDiagram title="Architecture" tiers={[
  { label: 'Channels', nodes: [{ name: 'Web' }, { name: 'Mobile' }], edge: 'REST' },
  { label: 'Services', nodes: [{ name: 'Ledger', detail: 'Source of truth', accent: true }] },
]} caption="…" />
```

Works just as well for org charts, service maps or content models.

### MetricGrid

```mdx
<MetricGrid metrics={[
  { value: '38%', label: 'Faster onboarding', note: 'Median, 90 days' },
  { value: '2.4×', label: 'Weekly active teams' },
]} source="Product analytics" />
```

Numbers count up when scrolled into view.

### KeyFigure

```mdx
<KeyFigure value="£2.4m" label="Annual cost avoided" note="…" source="Finance team" />
```

### BarChart

```mdx
<BarChart title="Days to go live" unit="days" highlight={4} data={[
  { label: 'Before', value: 21 }, { label: 'Pilot', value: 11 },
  { label: 'Rollout', value: 8 },  { label: 'Today', value: 6 },
]} />
```

`orientation="horizontal"` for long labels. Short units (`%`, `k`) print on values;
longer ones print as "Values in …".

### LineChart

```mdx
<LineChart title="Weekly active clients" labels={['W1','W2','W3','W4']}
  series={[{ name: '2026', values: [18, 19, 23, 25] }, { name: '2025', values: [16, 17, 17, 18] }]}
  annotate={{ at: 2, text: 'Redesign ships' }} />
```

Up to four series, coloured with the theme's chart palette.

### Timeline

```mdx
<Timeline title="Engagement plan" total={12} units="Week" phases={[
  { label: 'Discovery', start: 1, end: 3, detail: 'Interviews, audit' },
  { label: 'Design', start: 4, end: 9, accent: true },
]} milestones={[{ at: 9, label: 'Beta' }]} />
```

### BeforeAfter

```mdx
import before from './images/before.png';
import after from './images/after.png';

<BeforeAfter before={{ src: before, alt: '…', label: '2025' }}
             after={{ src: after, alt: '…', label: '2026' }} mode="slider" />
```

`mode="split"` shows the two side by side. The slider is keyboard accessible.

### Comparison

```mdx
<Comparison title="Options considered" columns={['Rebuild', 'Extend', 'Buy']} highlight={2} rows={[
  { label: 'Time to launch', values: ['9 mo', '6 wk', '3 mo'] },
  { label: 'Keeps data layer', values: [false, true, false] },
]} />
```

`true` renders ●, `false` renders —.

### PullQuote

```mdx
<PullQuote cite="Priya Raman" role="CPO, Northfield">Our product finally looks like the company we're trying to be.</PullQuote>
```

### Gallery

```mdx
<Gallery columns={3} images={[{ src: img1, alt: '…', caption: '…' }, { alt: 'Placeholder' }]} />
```

### Chapter

A full-bleed divider between parts of a long case study:

```mdx
<Chapter part="II" kicker="Weeks 3–8" title="Designing the identity" />
```

### Sources

```mdx
<Sources items={[
  { label: 'Client interviews, n=18', note: 'March 2026' },
  { label: 'WCAG 2.2', url: 'https://www.w3.org/TR/WCAG22/' },
]} />
```

## Adding your own component

Create it in `src/components/mdx/`, then add it to the export in
`src/components/mdx/index.ts`. It becomes available in every MDX file.
