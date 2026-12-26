"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useRef, useState } from "react";
import type { ImageAsset } from "@/types";

/** Starting layout: left and top as a percentage of the table, plus rotation. */
const SPOTS = [
  { left: 4, top: 12, rotate: -5 },
  { left: 23, top: 34, rotate: 3 },
  { left: 41, top: 6, rotate: -2 },
  { left: 57, top: 40, rotate: 6 },
  { left: 74, top: 9, rotate: -4 },
  { left: 13, top: 52, rotate: 8 },
];

export function PosterTable({ posters }: { posters: ImageAsset[] }) {
  const table = useRef<HTMLDivElement>(null);
  const [order, setOrder] = useState(() => posters.map((_, index) => index));

  const raise = (index: number) =>
    setOrder((current) => [...current.filter((item) => item !== index), index]);

  return (
    <div
      ref={table}
      className="relative isolate h-[clamp(30rem,62vw,62rem)] overflow-hidden bg-[#c4c4c2]"
    >
      {posters.map((poster, index) => {
        const spot = SPOTS[index % SPOTS.length];
        return (
          <motion.div
            key={poster.src}
            drag
            dragConstraints={table}
            dragElastic={0.12}
            dragTransition={{ power: 0.16, timeConstant: 180 }}
            onPointerDown={() => raise(index)}
            whileDrag={{ scale: 1.04 }}
            whileHover={{ rotate: spot.rotate * 0.4 }}
            initial={{ rotate: spot.rotate }}
            data-cursor="Drag"
            className="absolute aspect-[70/99] w-[36vw] cursor-grab touch-none shadow-[0_10px_18px_-10px_rgb(0_0_0/0.45)] active:cursor-grabbing md:w-[21vw]"
            style={{ left: `${spot.left}%`, top: `${spot.top}%`, zIndex: order.indexOf(index) }}
          >
            <Image
              src={poster.src}
              alt={poster.alt}
              fill
              draggable={false}
              sizes="(min-width: 768px) 21vw, 36vw"
              className="object-cover select-none"
            />
          </motion.div>
        );
      })}
    </div>
  );
}
