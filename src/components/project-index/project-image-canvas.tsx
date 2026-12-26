"use client";

import Image from "next/image";
import { memo } from "react";
import { TransitionLink } from "@/components/ui/transition-link";
import type { Project } from "@/types";

interface ProjectImageCanvasProps {
  projects: Project[];
  register: (index: number, element: HTMLAnchorElement | null) => void;
  onPoint: (index: number | null) => void;
  onOpen: (index: number) => void;
}

/**
 * The strip. It renders once; size and position are written to these elements
 * every frame by the index, so nothing here re-renders while things move.
 * The list carries the accessible links, so these are pointer-only.
 */
export const ProjectImageCanvas = memo(function ProjectImageCanvas({
  projects,
  register,
  onPoint,
  onOpen,
}: ProjectImageCanvasProps) {
  return (
    <div aria-hidden className="absolute inset-0 isolate overflow-hidden">
      {projects.map((project, index) => (
        <TransitionLink
          key={project.id}
          ref={(element) => register(index, element)}
          href={`/projects/${project.slug}`}
          tabIndex={-1}
          draggable={false}
          onPointerEnter={(event) => {
            if (event.pointerType === "mouse") onPoint(index);
          }}
          onPointerLeave={() => onPoint(null)}
          onTravel={() => onOpen(index)}
          className="group invisible absolute top-0 left-0 block origin-top-left overflow-hidden bg-ink will-change-transform select-none"
        >
          <Image
            src={project.thumbnail.src}
            alt=""
            fill
            draggable={false}
            loading="eager"
            fetchPriority={index < 2 ? "high" : "auto"}
            sizes="(min-width: 768px) 48vw, 82vw"
            className="object-cover transition-transform duration-1000 ease-swift pointer-fine:group-hover:scale-[1.03]"
          />
          <span data-ink className="absolute inset-0 bg-ink" />
        </TransitionLink>
      ))}
    </div>
  );
});
