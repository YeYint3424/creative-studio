"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { cn } from "@/lib/cn";
import type { ImageAsset } from "@/types";

export const SECTION_SIZES = "(min-width: 1024px) 58vw, (min-width: 768px) 75vw, 100vw";

interface SectionImageProps {
  image: ImageAsset;
  /** CSS aspect ratio. Without one the image keeps its own. */
  ratio?: string;
  focus?: string;
  /** Let the picture move inside its frame. Only for crops, never for finished artwork. */
  drift?: boolean;
  /** The opening picture loads first and waits for the page transition. */
  opening?: boolean;
  sizes?: string;
  delay?: number;
  className?: string;
}

export function SectionImage({
  image,
  ratio,
  focus,
  drift = false,
  opening = false,
  sizes = SECTION_SIZES,
  delay = 0,
  className,
}: SectionImageProps) {
  const shown = { opacity: 1, y: 0, clipPath: "inset(0% 0% 0% 0%)" };
  return (
    <motion.div
      data-reveal
      className={cn("relative overflow-hidden bg-well", className)}
      style={{ aspectRatio: ratio ?? `${image.width} / ${image.height}` }}
      initial={opening ? { opacity: 0, y: 46 } : { opacity: 0, y: 36, clipPath: "inset(14% 0% 0% 0%)" }}
      {...(opening
        ? { animate: { opacity: 1, y: 0 } }
        : { whileInView: shown, viewport: { once: true, margin: "0px 0px -6% 0px" } })}
      transition={{ duration: opening ? 1.25 : 1.05, delay: opening ? 0.3 : delay, ease: [0.22, 1, 0.36, 1] }}
    >
      <div data-drift={drift || undefined} className="absolute inset-0">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          preload={opening}
          fetchPriority={opening ? "high" : undefined}
          className="object-cover"
          style={{ objectPosition: focus }}
        />
      </div>
    </motion.div>
  );
}
