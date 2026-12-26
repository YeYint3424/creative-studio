"use client";

import { motion, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { BottomProjectNavigation } from "@/components/case-study/bottom-project-navigation";
import { CaseStudyHeader } from "@/components/case-study/case-study-header";
import { ScrollProgress } from "@/components/case-study/scroll-progress";
import { ThumbnailNavigation } from "@/components/case-study/thumbnail-navigation";
import { TransitionLink } from "@/components/ui/transition-link";
import { useActiveSection } from "@/hooks/use-active-section";
import { useCart } from "@/hooks/use-cart";
import { useProjectNavigation } from "@/hooks/use-project-navigation";
import { useProjectTransition } from "@/hooks/use-project-transition";
import { useScrollEffects } from "@/hooks/use-scroll-effects";
import { useScrollProgress } from "@/hooks/use-scroll-progress";
import { cartStore } from "@/lib/cart-store";
import type { Project, ProjectSection } from "@/types";

export type ProjectNeighbour = Pick<Project, "slug" | "title" | "heroImage">;

interface CaseStudyLayoutProps {
  title: string;
  sections: ProjectSection[];
  previous: ProjectNeighbour;
  next: ProjectNeighbour;
  introduction: React.ReactNode;
  /** The sections themselves, rendered on the server. */
  children: React.ReactNode;
}

/** Everything fixed around a project, and the scroll state it shares. */
export function CaseStudyLayout({
  title,
  sections,
  previous,
  next,
  introduction,
  children,
}: CaseStudyLayoutProps) {
  const content = useRef<HTMLDivElement>(null);
  const { count } = useCart();
  const progress = useScrollProgress();
  const { active, position, scrollTo } = useActiveSection(content, sections.length);
  const { toNext, toPrevious, isBusy } = useProjectTransition(previous.slug, next.slug);
  const pull = useProjectNavigation({ onNext: toNext, onPrevious: toPrevious, isBusy });
  useScrollEffects(content);

  const shade = useSpring(useTransform(pull, (value) => Math.abs(value) * 0.36), {
    stiffness: 320,
    damping: 40,
  });
  const titleOpacity = useTransform(progress, [0.02, 0.06], [0, 1]);

  return (
    <article className="pb-[calc(3.75rem+env(safe-area-inset-bottom))] md:pb-0">
      {introduction}
      <div ref={content}>{children}</div>
      <BottomProjectNavigation next={next} progress={progress} pull={pull} />

      <CaseStudyHeader previous={previous} pull={pull} />
      <div
        aria-hidden
        className="fixed inset-x-0 bottom-0 z-10 h-[calc(3.5rem+env(safe-area-inset-bottom))] border-t border-line bg-paper md:hidden"
      />
      <motion.p
        aria-hidden
        style={{ opacity: titleOpacity }}
        className="label fixed bottom-8 left-(--pad) z-20 hidden lg:block"
      >
        {title}
      </motion.p>
      <ScrollProgress progress={progress} />
      <ThumbnailNavigation
        sections={sections}
        active={active}
        position={position}
        onSelect={scrollTo}
      />
      <div className="label fixed right-(--pad) bottom-0 z-20 hidden gap-5 md:flex">
        {count > 0 && (
          <button type="button" onClick={cartStore.open} className="py-3 uppercase tabular-nums">
            Cart {count}
          </button>
        )}
        <TransitionLink href="/contact" className="py-3 transition-opacity hover:opacity-50">
          Contact
        </TransitionLink>
      </div>
      <motion.div
        aria-hidden
        data-shade
        style={{ opacity: shade }}
        className="pointer-events-none fixed inset-0 z-30 bg-black"
      />
    </article>
  );
}
