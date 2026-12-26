"use client";

import { useMotionValue } from "framer-motion";
import { useEffect } from "react";

/** How far down the whole page we are, 0 to 1, without re-rendering anything. */
export function useScrollProgress() {
  const progress = useMotionValue(0);

  useEffect(() => {
    const update = () => {
      const root = document.documentElement;
      const max = root.scrollHeight - root.clientHeight;
      // Browsers can stop a fraction of a pixel short of the end.
      const done = max > 0 && window.scrollY >= max - 1;
      progress.set(done ? 1 : max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [progress]);

  return progress;
}
