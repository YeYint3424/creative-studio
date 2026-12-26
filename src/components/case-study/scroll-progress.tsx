"use client";

import { motion, useMotionValueEvent, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";

/** How much of the page has been read, bottom left. */
export function ScrollProgress({ progress }: { progress: MotionValue<number> }) {
  const percent = useTransform(progress, (value) => Math.round(value * 100));
  const element = useRef<HTMLParagraphElement>(null);
  useMotionValueEvent(percent, "change", (value) => {
    element.current?.setAttribute("aria-valuenow", String(value));
  });
  const text = useTransform(percent, (value) => `${value} %`);
  return (
    <motion.p
      ref={element}
      role="progressbar"
      aria-label="Project read"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={0}
      className="label fixed bottom-[calc(1.35rem+env(safe-area-inset-bottom))] left-(--pad) z-20 tabular-nums md:bottom-3"
    >
      {text}
    </motion.p>
  );
}
