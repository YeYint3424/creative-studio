"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { cn } from "@/lib/cn";
import type { ImageAsset } from "@/types";

interface ImageRevealProps {
  image: ImageAsset;
  sizes: string;
  className?: string;
  imageClassName?: string;
  /** Above-the-fold images: load early and reveal with CSS. */
  preload?: boolean;
  parallax?: boolean;
}

/** Image that wipes in from below when it enters the viewport. Size it with className. */
export function ImageReveal({
  image,
  sizes,
  className,
  imageClassName,
  preload = false,
  parallax = false,
}: ImageRevealProps) {
  const picture = (
    <Image
      src={image.src}
      alt={image.alt}
      fill
      sizes={sizes}
      preload={preload}
      fetchPriority={preload ? "high" : undefined}
      className={cn("object-cover", imageClassName)}
    />
  );
  const content = parallax ? <Parallax>{picture}</Parallax> : picture;

  if (preload) {
    return (
      <div className={cn("relative overflow-hidden", className)}>
        <div className="absolute inset-0 animate-unveil overflow-hidden">{content}</div>
      </div>
    );
  }

  return (
    <motion.div
      className={cn("relative overflow-hidden", className)}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.12 }}
    >
      <motion.div
        data-reveal
        className="absolute inset-0 overflow-hidden"
        variants={{
          hidden: { clipPath: "inset(100% 0% 0% 0%)" },
          shown: { clipPath: "inset(0% 0% 0% 0%)" },
        }}
        transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
      >
        {content}
      </motion.div>
    </motion.div>
  );
}

function Parallax({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduced ? ["0%", "0%"] : ["-6%", "6%"]);
  return (
    <div ref={ref} className="absolute inset-0">
      <motion.div className="absolute inset-x-0 -inset-y-[8%]" style={{ y }}>
        {children}
      </motion.div>
    </div>
  );
}
