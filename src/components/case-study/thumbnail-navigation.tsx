"use client";

import { motion, useReducedMotion, useSpring, useTransform, type MotionValue } from "framer-motion";
import { useEffect, useRef } from "react";
import { ThumbnailItem } from "@/components/case-study/thumbnail-item";
import type { ProjectSection } from "@/types";
import styles from "./case-study.module.css";

interface ThumbnailNavigationProps {
  sections: ProjectSection[];
  active: number;
  /** Continuous reading position, in sections. */
  position: MotionValue<number>;
  onSelect: (index: number) => void;
}

/**
 * A miniature of the whole project. The frame is two thumbnails tall, like a
 * window onto the page, and always contains the active section.
 */
export function ThumbnailNavigation({ sections, active, position, onSelect }: ThumbnailNavigationProps) {
  const rail = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const goal = useTransform(position, (value) =>
    Math.min(Math.max(0, sections.length - 2), Math.max(0, value - 1)),
  );
  const eased = useSpring(goal, { stiffness: 260, damping: 36, mass: 0.6 });

  // Bring the active thumbnail into view when the rail is longer than the window.
  useEffect(() => {
    const element = rail.current;
    const item = element?.querySelectorAll<HTMLElement>("button")[active];
    if (!element || !item) return;
    const reveal = (behavior: ScrollBehavior) =>
      element.scrollTo({
        top: item.offsetTop + item.offsetHeight / 2 - element.clientHeight / 2,
        left: item.offsetLeft + item.offsetWidth / 2 - element.clientWidth / 2,
        behavior,
      });
    reveal(reduced ? "instant" : "smooth");
    const onResize = () => reveal("instant");
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [active, reduced]);

  return (
    <nav ref={rail} data-rail aria-label="Project sections" className={styles.rail}>
      <motion.div
        data-reveal
        className={styles.track}
        initial={{ opacity: 0, filter: "blur(8px)" }}
        animate={{ opacity: 1, filter: "blur(0px)" }}
        transition={{ duration: 0.9, delay: 0.75, ease: "easeOut" }}
      >
        {sections.map((section, index) => (
          <ThumbnailItem
            key={section.id}
            section={section}
            index={index}
            active={index === active}
            onSelect={onSelect}
          />
        ))}
        <motion.span
          aria-hidden
          data-frame
          className={styles.frame}
          style={{ "--at": reduced ? goal : eased } as React.CSSProperties}
        />
      </motion.div>
    </nav>
  );
}
