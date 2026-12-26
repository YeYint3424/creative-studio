"use client";

import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { TransitionLink } from "@/components/ui/transition-link";
import type { ProjectNeighbour } from "@/components/case-study/case-study-layout";

/**
 * The project's part of the top bar: the way back to the previous project.
 * It darkens as the visitor pulls, and leaves once they start reading.
 */
export function CaseStudyHeader({
  previous,
  pull,
}: {
  previous: ProjectNeighbour;
  pull: MotionValue<number>;
}) {
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 90], [1, 0]);
  const visibility = useTransform(opacity, (value) => (value > 0.02 ? "visible" : "hidden"));
  const filled = useTransform(pull, (value) => `inset(0 ${100 - Math.max(0, -value) * 100}% 0 0)`);

  return (
    <motion.div
      style={{ opacity, visibility }}
      className="page-grid pointer-events-none absolute inset-x-0 top-(--bar) z-20 lg:fixed lg:top-0"
    >
      <TransitionLink
        href={`/projects/${previous.slug}`}
        direction={-1}
        aria-label={`Scroll up to previous project, ${previous.title}`}
        className="label pointer-events-auto relative col-span-12 w-max py-3.5 md:col-span-6 md:col-start-2 lg:col-span-4 lg:col-start-3"
      >
        <span className="text-mute">Scroll up to previous project</span>
        <motion.span aria-hidden className="absolute inset-y-3.5 left-0" style={{ clipPath: filled }}>
          Scroll up to previous project
        </motion.span>
      </TransitionLink>
    </motion.div>
  );
}
