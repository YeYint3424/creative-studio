"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { useRef } from "react";

const ROWS = [300, 380, 460, 560, 680, 800];

/** Rows slide against each other with scroll and lean with its speed. */
export function LeaningRows() {
  const root = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();
  const { scrollYProgress } = useScroll({ target: root, offset: ["start end", "end start"] });
  const velocity = useSpring(useVelocity(scrollY), { stiffness: 120, damping: 30 });
  const skewX = useTransform(velocity, [-2400, 2400], reduced ? [0, 0] : [26, -26]);
  const left = useTransform(scrollYProgress, [0, 1], reduced ? ["-10%", "-10%"] : ["0%", "-32%"]);
  const right = useTransform(scrollYProgress, [0, 1], reduced ? ["-10%", "-10%"] : ["-32%", "0%"]);

  return (
    <div
      ref={root}
      role="img"
      aria-label="The word slowly repeated in rows of increasing weight"
      className="overflow-hidden bg-ink py-[3vw] text-paper select-none"
    >
      {ROWS.map((weight, index) => (
        <motion.div
          key={weight}
          aria-hidden
          className="w-max text-[13vw] leading-[0.92] tracking-[-0.06em] whitespace-nowrap"
          style={{ x: index % 2 ? right : left, skewX, fontWeight: weight }}
        >
          {"slowly ".repeat(7)}
        </motion.div>
      ))}
    </div>
  );
}
