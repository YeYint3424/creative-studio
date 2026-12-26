"use client";

import { useState } from "react";
import type { ImageAsset } from "@/types";

const SLATS = 14;

/** A picture in vertical slats that slip apart around the pointer. */
export function Venetian({ image }: { image: ImageAsset }) {
  const [active, setActive] = useState<number | null>(null);

  function locate(event: React.PointerEvent<HTMLDivElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    const ratio = (event.clientX - box.left) / box.width;
    setActive(Math.min(SLATS - 1, Math.max(0, Math.floor(ratio * SLATS))));
  }

  return (
    <div
      role="img"
      aria-label={image.alt}
      onPointerMove={locate}
      onPointerDown={locate}
      onPointerLeave={() => setActive(null)}
      className="flex aspect-4/5 touch-pan-y overflow-hidden bg-ink"
    >
      {Array.from({ length: SLATS }, (_, index) => {
        const near = active === null ? 0 : Math.max(0, 1 - Math.abs(index - active) / 5);
        const shift = near * (index % 2 ? 26 : -26);
        return (
          <span key={index} className="relative h-full flex-1 overflow-hidden">
            <span
              className="absolute inset-x-0 -inset-y-[30%] grayscale transition-transform duration-700 ease-swift"
              style={{
                backgroundImage: `url(${image.src})`,
                backgroundSize: `${SLATS * 100}% auto`,
                backgroundPosition: `${(index / (SLATS - 1)) * 100}% 40%`,
                transform: `translateY(${shift}%)`,
                filter: `grayscale(1) contrast(1.2) invert(${near > 0.75 ? 1 : 0})`,
              }}
            />
          </span>
        );
      })}
    </div>
  );
}
