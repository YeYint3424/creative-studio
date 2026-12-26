"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/**
 * A small square that trails the pointer and opens into a label over anything
 * with data-cursor="…". The system cursor stays, so precision is never lost.
 */
export function CustomCursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { stiffness: 700, damping: 45, mass: 0.5 });
  const springY = useSpring(y, { stiffness: 700, damping: 45, mass: 0.5 });
  const pathname = usePathname();
  const [label, setLabel] = useState("");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const move = (event: PointerEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
      setVisible(true);
      const target = event.target instanceof Element ? event.target : null;
      setLabel(target?.closest<HTMLElement>("[data-cursor]")?.dataset.cursor ?? "");
    };
    const leave = () => setVisible(false);

    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [x, y]);

  // The index has its own marker, which the pointer picks up.
  if (pathname === "/") return null;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed top-0 left-0 z-80 hidden pointer-fine:block"
      style={{ x: springX, y: springY, opacity: visible ? 1 : 0 }}
    >
      <motion.span
        className="label absolute top-4 left-4 block overflow-hidden bg-ink whitespace-nowrap text-paper"
        initial={false}
        animate={
          label
            ? { height: 28, paddingInline: 9, paddingBlock: 7 }
            : { height: 8, paddingInline: 4, paddingBlock: 0 }
        }
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      >
        {label}
      </motion.span>
    </motion.div>
  );
}
