"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { ProjectCard } from "@/components/projects/project-card";
import { FilterBar } from "@/components/ui/filter-bar";
import { cn } from "@/lib/cn";
import type { Project, ProjectCategory } from "@/types";

type Filter = "All" | ProjectCategory;

/** Column placements for the full grid, two cards to a row, never the same twice running. */
const PLACEMENTS = [
  { className: "md:col-span-5", sizes: "(min-width: 768px) 42vw, 100vw" },
  { className: "md:col-span-6 md:col-start-7 md:mt-[14vw]", sizes: "(min-width: 768px) 50vw, 100vw" },
  { className: "md:col-span-4 md:col-start-2", sizes: "(min-width: 768px) 34vw, 100vw" },
  { className: "md:col-span-7 md:col-start-6 md:mt-[10vw]", sizes: "(min-width: 768px) 58vw, 100vw" },
];

export function ProjectGrid({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>("All");
  const shown = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  const options = [
    { value: "All" as Filter, count: projects.length },
    ...[...new Set(projects.map((p) => p.category))].map((category) => ({
      value: category as Filter,
      count: projects.filter((p) => p.category === category).length,
    })),
  ];

  return (
    <>
      <div className="page-x pb-10 md:pb-16">
        <FilterBar label="Filter projects by category" options={options} value={filter} onChange={setFilter} />
      </div>
      <p className="sr-only" role="status">
        {shown.length} {shown.length === 1 ? "project" : "projects"} shown
      </p>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={filter}
          className="page-grid items-start gap-y-14 md:gap-y-[7vw]"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, transition: { duration: 0.2 } }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          {shown.map((project, index) => {
            const placement = PLACEMENTS[index % PLACEMENTS.length];
            return (
              <div key={project.id} className={cn("col-span-12", placement.className)}>
                <ProjectCard project={project} sizes={placement.sizes} preload={index === 0} />
              </div>
            );
          })}
        </motion.div>
      </AnimatePresence>
    </>
  );
}
