"use client";

import { AnimatePresence, motion } from "framer-motion";
import type { Project } from "@/types";

interface ProjectCarouselProps {
  project: Project;
  total: number;
  revealed: boolean;
  onStep: (by: number) => void;
}

/** Previous and next, plus what the strip is currently showing. */
export function ProjectCarousel({ project, total, revealed, onStep }: ProjectCarouselProps) {
  const button = "pointer-events-auto h-11 px-2 uppercase transition-opacity hover:opacity-50";
  return (
    <motion.div
      data-reveal
      initial={{ opacity: 0 }}
      animate={{ opacity: revealed ? 1 : 0 }}
      transition={{ duration: 0.6, delay: 0.25 }}
      className="label page-x pointer-events-none absolute inset-x-0 bottom-0 flex flex-col text-[#fcfcfc] mix-blend-difference md:flex-row-reverse md:items-center md:justify-between"
    >
      <p className="flex gap-4">
        <span className="grid overflow-hidden">
          <AnimatePresence initial={false}>
            <motion.span
              key={project.id}
              className="[grid-area:1/1] md:text-right"
              initial={{ y: "100%" }}
              animate={{ y: "0%" }}
              exit={{ y: "-100%" }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              {project.category}, {project.year}
            </motion.span>
          </AnimatePresence>
        </span>
      </p>
      <div className="-ml-2 flex items-center">
        <button type="button" className={button} onClick={() => onStep(-1)}>
          Previous
        </button>
        <button type="button" className={button} onClick={() => onStep(1)}>
          Next
        </button>
        <span className="px-2 tabular-nums opacity-60">
          {project.number}/{total}
        </span>
      </div>
      <p className="sr-only" role="status">
        {project.title}
      </p>
    </motion.div>
  );
}
