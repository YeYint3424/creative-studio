import { ImageReveal } from "@/components/animations/image-reveal";
import { TransitionLink } from "@/components/ui/transition-link";
import type { Project } from "@/types";

export function ProjectCard({
  project,
  sizes,
  preload,
}: {
  project: Project;
  sizes: string;
  preload?: boolean;
}) {
  const { thumbnail } = project;
  return (
    <TransitionLink
      href={`/projects/${project.slug}`}
      data-cursor="Open project"
      className="group block"
    >
      <div style={{ aspectRatio: thumbnail.width / thumbnail.height }}>
        <ImageReveal
          image={thumbnail}
          sizes={sizes}
          preload={preload}
          className="h-full"
          imageClassName="transition-transform duration-[1.2s] ease-swift group-hover:scale-[1.04]"
        />
      </div>
      <div className="mt-3 flex items-baseline justify-between gap-4">
        <h2 className="text-lead">
          <span className="bg-linear-to-r from-current to-current bg-[length:0_1px] bg-[0_100%] bg-no-repeat transition-[background-size] duration-700 ease-swift group-hover:bg-[length:100%_1px]">
            {project.title}
          </span>
        </h2>
        <span className="tabular-nums">{project.year}</span>
      </div>
      <p className="text-mute">{project.category}</p>
    </TransitionLink>
  );
}
