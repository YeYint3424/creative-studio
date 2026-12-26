/**
 * Maths that keeps the page and its thumbnail rail in step. No DOM.
 *
 * The section under the "reading line" is the active one. The line sits in the
 * middle of the window, except near either end of the page, where it slides to
 * the edge. That way the first and last sections can always be reached, however
 * short they are.
 */
export interface PageMetrics {
  /** Top of each section, measured from the top of the document. */
  tops: number[];
  viewport: number;
  /** Furthest the page can scroll. */
  max: number;
}

const clamp = (value: number, low: number, high: number) => Math.min(high, Math.max(low, value));

export function readingLine(scroll: number, { viewport, max }: PageMetrics): number {
  if (max <= viewport) return max > 0 ? (scroll / max) * (max + viewport) : 0;
  const half = viewport / 2;
  return scroll + Math.min(scroll, half) + Math.max(0, half - (max - scroll));
}

/** Inverse of readingLine: where to scroll to put the line on a given spot. */
export function scrollForLine(line: number, { viewport, max }: PageMetrics): number {
  if (max <= viewport) return clamp((line / (max + viewport)) * max, 0, max);
  if (line < viewport) return Math.max(0, line / 2);
  if (line > max) return Math.min(max, (line + max - viewport) / 2);
  return line - viewport / 2;
}

/** The introduction counts towards the first section; the footer towards the last. */
const edges = ({ tops, viewport, max }: PageMetrics) => [0, ...tops.slice(1), max + viewport];

/** Reading position in sections: 2.5 is halfway through the third. */
export function sectionPosition(scroll: number, metrics: PageMetrics): number {
  const line = readingLine(scroll, metrics);
  const bounds = edges(metrics);
  const last = metrics.tops.length - 1;
  let index = 0;
  while (index < last && line >= bounds[index + 1]) index += 1;
  return index + clamp((line - bounds[index]) / (bounds[index + 1] - bounds[index]), 0, 1);
}

export function sectionStart(index: number, metrics: PageMetrics): number {
  return scrollForLine(edges(metrics)[index], metrics);
}

/** Where clicking a thumbnail should land: the middle of its section. */
export function sectionTarget(index: number, heights: number[], metrics: PageMetrics): number {
  if (index === 0) return 0;
  if (index === metrics.tops.length - 1) return Math.min(metrics.max, metrics.tops[index]);
  const bounds = edges(metrics);
  const middle = metrics.tops[index] + heights[index] / 2;
  // Tall sections start at the top of the window instead.
  const line = heights[index] > metrics.viewport ? metrics.tops[index] + metrics.viewport / 2 : middle;
  return scrollForLine(clamp(line, bounds[index] + 1, bounds[index + 1] - 1), metrics);
}
