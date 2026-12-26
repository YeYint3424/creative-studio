"use client";

import { animate, useMotionValue, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  sectionPosition,
  sectionStart,
  sectionTarget,
  type PageMetrics,
} from "@/lib/section-scroll";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

/**
 * Follows the [data-section] elements inside `content`.
 * `active` changes when a section boundary is crossed; `position` is continuous
 * and drives the rail's frame.
 */
export function useActiveSection(content: React.RefObject<HTMLElement | null>, count: number) {
  const [active, setActive] = useState(0);
  const position = useMotionValue(0);
  const reduced = useReducedMotion();
  const travel = useRef<() => void>(undefined);
  const layout = useRef<{ metrics: PageMetrics; heights: number[] } | null>(null);

  useEffect(() => {
    const element = content.current;
    if (!element) return;
    const sections = [...element.querySelectorAll<HTMLElement>("[data-section]")];

    const measure = () => {
      const root = document.documentElement;
      const boxes = sections.map((section) => section.getBoundingClientRect());
      const metrics = {
        tops: boxes.map((box) => box.top + window.scrollY),
        viewport: root.clientHeight,
        max: root.scrollHeight - root.clientHeight,
      };
      layout.current = { metrics, heights: boxes.map((box) => box.height) };
      return metrics;
    };
    const follow = () => {
      if (layout.current) position.set(sectionPosition(window.scrollY, layout.current.metrics));
    };

    measure();
    follow();
    const triggers = sections.slice(1).map((_, offset) => {
      const index = offset + 1;
      return ScrollTrigger.create({
        start: () => sectionStart(index, layout.current?.metrics ?? measure()),
        end: "max",
        onEnter: () => setActive(index),
        onLeaveBack: () => setActive(index - 1),
      });
    });

    let frame = 0;
    const remeasure = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        measure();
        follow();
        ScrollTrigger.refresh();
      });
    };
    const observer = new ResizeObserver(remeasure);
    observer.observe(element);
    window.addEventListener("resize", remeasure);
    window.addEventListener("scroll", follow, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", follow);
      window.removeEventListener("resize", remeasure);
      triggers.forEach((trigger) => trigger.kill());
      travel.current?.();
    };
  }, [content, count, position]);

  const scrollTo = useCallback(
    (index: number) => {
      if (!layout.current) return;
      travel.current?.();
      const { heights, metrics } = layout.current;
      const target = sectionTarget(index, heights, metrics);
      const go = (top: number) => window.scrollTo({ top, behavior: "instant" });
      if (reduced) {
        go(target);
        return;
      }
      // The visitor's own scrolling always wins over ours.
      const release = () => {
        animation.stop();
        window.removeEventListener("wheel", release);
        window.removeEventListener("touchstart", release);
        travel.current = undefined;
      };
      const animation = animate(window.scrollY, target, {
        duration: 1,
        ease: [0.65, 0, 0.2, 1],
        onUpdate: go,
        onComplete: () => release(),
      });
      window.addEventListener("wheel", release, { passive: true });
      window.addEventListener("touchstart", release, { passive: true });
      travel.current = release;
    },
    [reduced],
  );

  return { active, position, scrollTo };
}
