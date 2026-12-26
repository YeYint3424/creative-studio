"use client";

import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import type { Project } from "@/types";

const SWIFT = [0.22, 1, 0.36, 1] as const;

function Block({ order, className, children }: { order: number; className: string; children: React.ReactNode }) {
  return (
    <motion.div
      data-reveal
      className={className}
      initial={{ opacity: 0, y: 18, clipPath: "inset(0% 0% 100% 0%)" }}
      animate={{ opacity: 1, y: 0, clipPath: "inset(0% 0% -10% 0%)" }}
      transition={{ duration: 1, delay: 0.5 + order * 0.08, ease: SWIFT }}
    >
      {children}
    </motion.div>
  );
}

export function ProjectIntroduction({ project }: { project: Project }) {
  return (
    <header className="label page-grid min-h-[15.2rem] content-start gap-y-7 pt-[6.5rem] pb-10 lg:pt-[5.6rem]">
      <Block order={0} className="col-span-12 md:col-span-4 md:col-start-2 lg:col-span-2 lg:col-start-3">
        <h1 className="mb-4">{project.title}</h1>
        <p className="max-w-[44ch] leading-[1.15] text-mute normal-case">
          {project.description} {project.introduction}
        </p>
      </Block>
      <Block order={1} className="col-span-4 md:col-span-2 lg:col-span-2 lg:col-start-5">
        <p className="mb-4">{project.category}</p>
        <p className="text-mute">{project.year}</p>
      </Block>
      <Block order={2} className="col-span-4 md:col-span-2 lg:col-span-2 lg:col-start-7">
        <h2 className="mb-4">Roles</h2>
        <ul className="text-mute">
          {project.roles.map((role) => (
            <li key={role}>{role}</li>
          ))}
        </ul>
      </Block>
      <Block order={3} className="col-span-4 md:col-span-1 lg:col-start-9">
        <a
          href={project.externalLink}
          target="_blank"
          rel="noreferrer"
          className="-my-3 inline-flex items-center gap-2 py-3 underline underline-offset-[0.25em] transition-opacity hover:opacity-50"
        >
          Link
          <ArrowUpRight size={12} strokeWidth={1.75} aria-hidden />
          <span className="sr-only">to the {project.title} website, opens in a new tab</span>
        </a>
      </Block>
    </header>
  );
}
