import type { Project } from "@/types";

/**
 * Pure geometry for the project index. No DOM, no React: give it projects and a
 * viewport and it says where every image belongs, in either orientation or
 * anywhere in between.
 */

interface Size {
  width: number;
  height: number;
}

interface Point {
  x: number;
  y: number;
}

/** Centre point, width and height, in viewport pixels. */
export interface Pose extends Point, Size {}

export interface Composition {
  count: number;
  /** Horizontal mode is the larger of the two, so images are laid out at that size and scaled down. */
  vertical: Size[];
  horizontal: Size[];
  verticalAxis: Axis;
  horizontalAxis: Axis;
  verticalOrigin: Point;
  horizontalOrigin: Point;
  viewport: Size;
  nudge: Point[];
}

/** Images butt against each other along an axis that loops forever. */
interface Axis {
  centres: number[];
  length: number;
}

export const COMPACT = 768;
const DOT = 8;

export const lerp = (from: number, to: number, amount: number) => from + (to - from) * amount;
export const modulo = (value: number, size: number) => ((value % size) + size) % size;

/** Shortest signed distance from one index to another on the loop. */
export function wrapDelta(delta: number, count: number): number {
  return modulo(delta + count / 2, count) - count / 2;
}

function previewSize(project: Project, viewport: Size): Size {
  const { width, height } = project.thumbnail;
  const ratio = width / height;
  const compact = viewport.width < COMPACT;
  let result: Size;
  if (ratio > 1.2) {
    const w = compact ? viewport.width * 0.47 : Math.min(viewport.width * 0.243, viewport.height * 0.6);
    result = { width: w, height: w / ratio };
  } else {
    const portion = ratio > 0.85 ? 0.31 : 0.385;
    const h = compact
      ? Math.min(viewport.height * portion * 0.72, (viewport.width * 0.4) / ratio)
      : Math.min(viewport.height * portion, (viewport.width * 0.2) / ratio);
    result = { width: h * ratio, height: h };
  }
  const { scale } = project.previewSize;
  return { width: result.width * scale, height: result.height * scale };
}

function buildAxis(lengths: number[]): Axis {
  let edge = 0;
  const centres = lengths.map((length) => {
    const centre = edge + length / 2;
    edge += length;
    return centre;
  });
  return { centres, length: edge };
}

export function compose(projects: Project[], viewport: Size): Composition {
  const compact = viewport.width < COMPACT;
  const growth = compact ? 1.72 : 1.92;
  const vertical = projects.map((project) => previewSize(project, viewport));
  const horizontal = vertical.map(({ width, height }) => ({
    width: width * growth,
    height: height * growth,
  }));
  return {
    count: projects.length,
    vertical,
    horizontal,
    verticalAxis: buildAxis(vertical.map((size) => size.height)),
    horizontalAxis: buildAxis(horizontal.map((size) => size.width)),
    verticalOrigin: { x: viewport.width * (compact ? 0.73 : 0.5), y: viewport.height * 0.5 },
    horizontalOrigin: { x: viewport.width * 0.5, y: viewport.height * (compact ? 0.44 : 0.465) },
    viewport,
    nudge: projects.map((project) => project.previewPosition),
  };
}

/** Coordinate of an unbounded, possibly fractional index along a looping axis. */
function locate(axis: Axis, index: number): number {
  const count = axis.centres.length;
  const at = (whole: number) =>
    axis.centres[modulo(whole, count)] + Math.floor(whole / count) * axis.length;
  const floor = Math.floor(index);
  return lerp(at(floor), at(floor + 1), index - floor);
}

/** Average distance between neighbours: how far to drag to move by one project. */
export function pitch(composition: Composition, orientation: "vertical" | "horizontal"): number {
  const axis = orientation === "vertical" ? composition.verticalAxis : composition.horizontalAxis;
  return axis.length / composition.count;
}

/** Point the strip is centred on, which is also where the marker rests. */
export function originAt(composition: Composition, mix: number): Point {
  const { verticalOrigin: v, horizontalOrigin: h } = composition;
  return { x: lerp(v.x, h.x, mix), y: lerp(v.y, h.y, mix) };
}

/**
 * Where one image sits.
 * @param slot     unbounded index of the image (its project index plus any whole loops)
 * @param position unbounded index at the centre of the strip
 * @param mix      0 vertical, 1 horizontal
 */
export function poseAt(composition: Composition, slot: number, position: number, mix: number): Pose {
  const index = modulo(slot, composition.count);
  const v = composition.vertical[index];
  const h = composition.horizontal[index];
  const { verticalAxis, horizontalAxis, verticalOrigin, horizontalOrigin } = composition;
  const nudge = composition.nudge[index];

  const vx = verticalOrigin.x + nudge.x * v.width;
  const vy = verticalOrigin.y + locate(verticalAxis, slot) - locate(verticalAxis, position);
  const hx = horizontalOrigin.x + locate(horizontalAxis, slot) - locate(horizontalAxis, position);
  const hy = horizontalOrigin.y + nudge.y * h.height;

  // Interpolating both axes together is what draws the diagonal staircase.
  return {
    x: lerp(vx, hx, mix),
    y: lerp(vy, hy, mix),
    width: lerp(v.width, h.width, mix),
    height: lerp(v.height, h.height, mix),
  };
}

/** Opening state: a row of dots, one per project, spreading from the centre. */
export function dotPose(composition: Composition, distance: number, index: number, spread: number): Pose {
  const { width, height } = composition.horizontal[index];
  const shrink = DOT / Math.max(width, height);
  const step = Math.min(32, (composition.viewport.width * 0.8) / composition.count);
  return {
    x: composition.viewport.width / 2 + (distance + 0.5) * step * spread,
    y: composition.viewport.height / 2,
    width: width * shrink,
    height: height * shrink,
  };
}

export function mixPose(from: Pose, to: Pose, amount: number): Pose {
  return {
    x: lerp(from.x, to.x, amount),
    y: lerp(from.y, to.y, amount),
    width: lerp(from.width, to.width, amount),
    height: lerp(from.height, to.height, amount),
  };
}
