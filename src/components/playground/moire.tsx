"use client";

import { motion, useInView, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useEffect, useRef } from "react";

const RINGS = Array.from({ length: 58 }, (_, index) => 6 + index * 12);

function Rings() {
  return RINGS.map((radius) => <circle key={radius} r={radius} />);
}

/** Two ring sets. One is fixed; the other drifts, or follows the pointer. */
export function Moire() {
  const root = useRef<HTMLDivElement>(null);
  const inView = useInView(root);
  const reduced = useReducedMotion();
  const held = useRef(false);
  const x = useMotionValue(26);
  const y = useMotionValue(14);
  const springX = useSpring(x, { stiffness: 60, damping: 20 });
  const springY = useSpring(y, { stiffness: 60, damping: 20 });

  useEffect(() => {
    if (!inView || reduced) return;
    let frame = 0;
    const tick = (time: number) => {
      if (!held.current) {
        x.set(Math.cos(time / 1900) * 46);
        y.set(Math.sin(time / 1300) * 30);
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, reduced, x, y]);

  return (
    <div
      ref={root}
      role="img"
      aria-label="Two overlapping sets of concentric rings producing an interference pattern"
      onPointerMove={(event) => {
        const box = event.currentTarget.getBoundingClientRect();
        held.current = true;
        x.set(((event.clientX - box.left) / box.width - 0.5) * 220);
        y.set(((event.clientY - box.top) / box.height - 0.5) * 160);
      }}
      onPointerLeave={() => {
        held.current = false;
      }}
      className="h-full min-h-80 touch-pan-y overflow-hidden bg-ink"
    >
      <svg
        aria-hidden
        viewBox="-400 -300 800 600"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
        fill="none"
        strokeWidth={5.5}
      >
        <g className="stroke-paper">
          <Rings />
        </g>
        <motion.g className="stroke-ink" style={{ x: springX, y: springY }}>
          <Rings />
        </motion.g>
      </svg>
    </div>
  );
}
