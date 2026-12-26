import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyLayout } from "@/components/case-study/case-study-layout";
import { ProjectContent } from "@/components/case-study/project-content";
import { ProjectIntroduction } from "@/components/case-study/project-introduction";
import { getAdjacentProjects, getProject, getProjects } from "@/lib/content";
import { pageMetadata } from "@/lib/site";
import type { Project } from "@/types";

export const dynamicParams = false;

export function generateStaticParams() {
  return getProjects().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  return pageMetadata(
    project.title,
    project.description,
    `/projects/${project.slug}`,
    project.heroImage.src,
  );
}

const neighbour = ({ slug, title, heroImage }: Project) => ({ slug, title, heroImage });

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  const { previous, next } = getAdjacentProjects(project.slug);

  return (
    <CaseStudyLayout
      key={project.slug}
      title={project.title}
      sections={project.sections}
      previous={neighbour(previous)}
      next={neighbour(next)}
      introduction={<ProjectIntroduction project={project} />}
    >
      <ProjectContent sections={project.sections} />
    </CaseStudyLayout>
  );
}
