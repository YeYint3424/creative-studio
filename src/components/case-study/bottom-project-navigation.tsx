"use client";

import { motion, useSpring, useTransform, type MotionValue } from "framer-motion";
import Image from "next/image";
import type { ProjectNeighbour } from "@/components/case-study/case-study-layout";
import { SECTION_SIZES } from "@/components/case-study/section-image";
import { TransitionLink } from "@/components/ui/transition-link";

/** Shown at 100%. Scrolling on fills the line; a full line opens the next project. */
export function BottomProjectNavigation({
  next,
  progress,
  pull,
}: {
  next: ProjectNeighbour;
  progress: MotionValue<number>;
  pull: MotionValue<number>;
}) {
  const opacity = useTransform(progress, [0.975, 1], [0, 1]);
  const filled = useSpring(useTransform(pull, (value) => Math.max(0, value)), {
    stiffness: 320,
    damping: 40,
  });

  return (
    <motion.div data-reveal style={{ opacity }} className="page-grid pt-[4.5rem] pb-[3.75rem]">
      <TransitionLink
        href={`/projects/${next.slug}`}
        aria-label={`Scroll down to next project, ${next.title}`}
        className="label col-span-12 flex items-center gap-6 py-3.5 md:col-start-2 md:col-end-11 lg:col-start-3 lg:col-end-10"
      >
        <span className="shrink-0 md:min-w-[26%]">Scroll down to next project</span>
        <span className="relative h-0.5 flex-1 bg-ink/15">
          <motion.span
            data-line
            className="absolute inset-0 origin-left bg-ink"
            style={{ scaleX: filled }}
          />
        </span>
      </TransitionLink>
      {/* Fetches the next opening picture early, so the transition never waits for it. */}
      <Image
        src={next.heroImage.src}
        alt=""
        width={16}
        height={9}
        sizes={SECTION_SIZES}
        className="pointer-events-none absolute size-px opacity-0"
      />
    </motion.div>
  );
}
