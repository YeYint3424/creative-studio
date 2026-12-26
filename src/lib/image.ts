import type { ImageAsset } from "@/types";

/** Shorthand for describing a file in /public/images with its real dimensions. */
export function image(
  path: string,
  width: number,
  height: number,
  alt: string,
): ImageAsset {
  return { src: `/images/${path}`, width, height, alt };
}
