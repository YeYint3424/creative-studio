import { ProjectGrid } from "@/components/projects/project-grid";
import { PageTitle } from "@/components/ui/page-title";
import { getProjects } from "@/lib/content";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "Annexes",
  "Every project with its pictures, filtered by kind of work.",
  "/projects",
);

export default function ProjectsPage() {
  return (
    <div className="pb-[clamp(6rem,12vw,12rem)]">
      <header className="page-x pt-24 pb-8 md:pt-28 md:pb-12">
        <PageTitle lines={["Annexes"]} />
      </header>
      <ProjectGrid projects={getProjects()} />
    </div>
  );
}
