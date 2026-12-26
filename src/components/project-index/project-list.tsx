import { ProjectItem } from "@/components/project-index/project-item";
import type { Orientation } from "@/hooks/use-orientation";
import { wrapDelta } from "@/lib/composition";
import type { Project } from "@/types";
import styles from "./project-index.module.css";

interface ProjectListProps {
  projects: Project[];
  active: number;
  orientation: Orientation;
  revealed: boolean;
  onPoint: (index: number | null) => void;
  onFocus: (index: number) => void;
  onOpen: (index: number) => void;
}

export function ProjectList({ projects, active, orientation, ...item }: ProjectListProps) {
  const half = Math.ceil(projects.length / 2);
  return (
    <ul className={`${styles.list} label`} data-orientation={orientation}>
      {projects.map((project, index) => (
        <ProjectItem
          key={project.id}
          project={project}
          index={index}
          half={half}
          orientation={orientation}
          distance={Math.min(3, Math.abs(wrapDelta(index - active, projects.length)))}
          {...item}
        />
      ))}
    </ul>
  );
}
