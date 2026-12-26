"use client";

import { motion } from "framer-motion";
import { memo } from "react";
import { TransitionLink } from "@/components/ui/transition-link";
import type { Orientation } from "@/hooks/use-orientation";
import type { Project } from "@/types";
import styles from "./project-index.module.css";

const SWIFT = [0.76, 0, 0.24, 1] as const;

interface ProjectItemProps {
  project: Project;
  index: number;
  half: number;
  orientation: Orientation;
  /** Steps from the active project, 0 when this is it. */
  distance: number;
  revealed: boolean;
  onPoint: (index: number | null) => void;
  onFocus: (index: number) => void;
  onOpen: (index: number) => void;
}

const strength = (distance: number) => [1, 0.62, 0.5][distance] ?? 0.42;

export const ProjectItem = memo(function ProjectItem({
  project,
  index,
  half,
  orientation,
  distance,
  revealed,
  onPoint,
  onFocus,
  onOpen,
}: ProjectItemProps) {
  const active = distance === 0;
  const shared = {
    layout: "position" as const,
    layoutDependency: orientation,
    "data-reveal": true,
    initial: { opacity: 0 },
    animate: { opacity: revealed ? strength(distance) : 0 },
    transition: {
      opacity: { duration: 0.45, delay: revealed && !active ? 0.02 * (index % half) : 0 },
      layout: { duration: 1.05, delay: index * 0.014, ease: SWIFT },
    },
  };

  return (
    <li data-side={index < half ? "left" : "right"}>
      <TransitionLink
        href={`/projects/${project.slug}`}
        className={styles.item}
        aria-current={active ? "true" : undefined}
        aria-label={`${project.number}, ${project.title}, ${project.category}, ${project.year}`}
        style={{ "--i": index, "--row": index % half } as React.CSSProperties}
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") onPoint(index);
        }}
        onPointerLeave={() => onPoint(null)}
        onFocus={(event) => {
          if (event.currentTarget.matches(":focus-visible")) onFocus(index);
        }}
        onTravel={() => onOpen(index)}
      >
        <motion.span className={styles.number} {...shared}>
          {project.number}/
        </motion.span>
        <motion.span className={styles.name} data-active={active} {...shared}>
          {project.title}
        </motion.span>
      </TransitionLink>
    </li>
  );
});
