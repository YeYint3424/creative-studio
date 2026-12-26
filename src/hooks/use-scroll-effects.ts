"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect } from "react";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

/**
 * Scroll-linked picture effects. GSAP owns the [data-drift] and
 * [data-sequence] elements; Framer Motion only touches the frames around them.
 */
export function useScrollEffects(content: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const element = content.current;
    if (!element) return;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      // Cropped pictures drift slightly inside their frame.
      element.querySelectorAll<HTMLElement>("[data-drift]").forEach((picture) => {
        gsap.fromTo(
          picture,
          { yPercent: -5, scale: 1.12 },
          {
            yPercent: 5,
            scale: 1.12,
            ease: "none",
            scrollTrigger: {
              trigger: picture.parentElement,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      });

      // Black sections flick through their pictures, twice over, as they pass.
      element.querySelectorAll<HTMLElement>("[data-sequence]").forEach((sequence) => {
        const pictures = [...sequence.children] as HTMLElement[];
        const show = (index: number) =>
          gsap.set(pictures, { autoAlpha: (position: number) => (position === index ? 1 : 0) });
        show(0);
        ScrollTrigger.create({
          trigger: sequence.closest("[data-section]"),
          start: "top 85%",
          end: "bottom 15%",
          onUpdate: ({ progress }) =>
            show(Math.min(pictures.length * 2 - 1, Math.floor(progress * pictures.length * 2)) % pictures.length),
        });
      });
    }, element);
    return () => media.revert();
  }, [content]);
}
