"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useRef, useState } from "react";
import type { ImageAsset } from "@/types";

interface Frame {
  id: number;
  x: number;
  y: number;
  rotate: number;
}

const SPACING = 90;
const LIMIT = 9;

/** Drops a picture each time the pointer has travelled far enough. */
export function ImageTrail({ images }: { images: ImageAsset[] }) {
  const [frames, setFrames] = useState<Frame[]>([]);
  const last = useRef({ x: 0, y: 0, id: 0 });

  function drop(event: React.PointerEvent<HTMLDivElement>, force = false) {
    const box = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - box.left;
    const y = event.clientY - box.top;
    const dx = x - last.current.x;
    const dy = y - last.current.y;
    if (!force && Math.hypot(dx, dy) < SPACING) return;
    const id = last.current.id + 1;
    last.current = { x, y, id };
    const rotate = Math.max(-10, Math.min(10, dx / 12));
    setFrames((current) => [...current, { id, x, y, rotate }].slice(-LIMIT));
  }

  return (
    <div
      onPointerMove={(event) => drop(event)}
      onPointerDown={(event) => drop(event, true)}
      onPointerLeave={() => setFrames([])}
      className="relative flex h-[clamp(26rem,48vw,46rem)] touch-pan-y items-center justify-center overflow-hidden border-y border-ink select-none"
    >
      <p aria-hidden className="text-display font-medium">
        draw here
      </p>
      <AnimatePresence>
        {frames.map((frame) => {
          const image = images[frame.id % images.length];
          return (
            <motion.div
              key={frame.id}
              className="pointer-events-none absolute top-0 left-0 w-36 md:w-52"
              style={{ aspectRatio: image.width / image.height, x: frame.x, y: frame.y }}
              initial={{ scale: 0.4, rotate: 0, opacity: 1 }}
              animate={{ scale: 1, rotate: frame.rotate }}
              exit={{ scale: 0.7, opacity: 0, transition: { duration: 0.35 } }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="absolute inset-0 -translate-x-1/2 -translate-y-1/2">
                <Image src={image.src} alt="" fill sizes="208px" className="object-cover grayscale" />
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
