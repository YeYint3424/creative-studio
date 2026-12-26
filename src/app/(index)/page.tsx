import type { Metadata } from "next";
import { ProjectIndex } from "@/components/project-index/project-index";
import { about } from "@/data/about";
import { getProjects } from "@/lib/content";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function IndexPage() {
  return (
    <>
      <h1 className="sr-only">
        {about.name}, {about.role}
      </h1>
      <ProjectIndex projects={getProjects()} />
    </>
  );
}
