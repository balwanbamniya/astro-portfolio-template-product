/**
 * The MDX case-study kit. These components are passed to every case study
 * and journal post automatically — no imports needed in your .mdx files.
 * Full reference with copy-paste examples: docs/COMPONENTS.md
 */
import BarChart from './BarChart.astro';
import BeforeAfter from './BeforeAfter.astro';
import Callout from './Callout.astro';
import Chapter from './Chapter.astro';
import Columns from './Columns.astro';
import Comparison from './Comparison.astro';
import Figure from './Figure.astro';
import FlowSteps from './FlowSteps.astro';
import Gallery from './Gallery.astro';
import KeyFigure from './KeyFigure.astro';
import LineChart from './LineChart.astro';
import MetricGrid from './MetricGrid.astro';
import PullQuote from './PullQuote.astro';
import Sources from './Sources.astro';
import SystemDiagram from './SystemDiagram.astro';
import Table from './Table.astro';
import Timeline from './Timeline.astro';

export const mdxComponents = {
  BarChart,
  BeforeAfter,
  Callout,
  Chapter,
  Columns,
  Comparison,
  Figure,
  FlowSteps,
  Gallery,
  KeyFigure,
  LineChart,
  MetricGrid,
  PullQuote,
  Sources,
  SystemDiagram,
  Timeline,
  // Markdown element overrides
  table: Table,
};
