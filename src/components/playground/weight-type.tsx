"use client";

import { useRef } from "react";

const MIN = 300;
const MAX = 800;
const LETTERS = Array.from("gravity");

/** Variable-font weight and height follow the distance to the pointer. */
export function WeightType() {
  const root = useRef<HTMLDivElement>(null);
  const frame = useRef(0);

  function pull(clientX: number | null) {
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const el = root.current;
      if (!el) return;
      const letters = Array.from(el.querySelectorAll<HTMLElement>("[data-letter]"));
      // Read every position before writing any style, to avoid layout thrash.
      const reach = el.clientWidth * 0.34;
      const pulls = letters.map((letter) => {
        if (clientX === null) return 0;
        const box = letter.getBoundingClientRect();
        const distance = Math.abs(clientX - (box.left + box.width / 2));
        return Math.max(0, 1 - distance / reach) ** 1.4;
      });
      letters.forEach((letter, index) => {
        letter.style.fontVariationSettings = `"wght" ${MIN + (MAX - MIN) * pulls[index]}`;
        letter.style.transform = `scaleY(${1 + pulls[index] * 0.55})`;
      });
    });
  }

  return (
    <div
      ref={root}
      role="img"
      aria-label="The word gravity"
      onPointerMove={(event) => pull(event.clientX)}
      onPointerDown={(event) => pull(event.clientX)}
      onPointerLeave={() => pull(null)}
      className="page-x flex h-[clamp(16rem,46vw,46rem)] touch-pan-y items-end justify-center overflow-hidden pb-[7vw] text-[27vw] leading-[0.8] tracking-[-0.05em] select-none"
    >
      {LETTERS.map((letter, index) => (
        <span
          key={index}
          data-letter
          aria-hidden
          className="inline-block origin-[50%_80%] transition-[font-variation-settings,transform] duration-300 ease-out"
          style={{ fontVariationSettings: `"wght" ${MIN}` }}
        >
          {letter}
        </span>
      ))}
    </div>
  );
}
