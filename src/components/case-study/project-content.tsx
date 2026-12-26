import { SectionRenderer } from "@/components/case-study/section-renderer";
import type { ProjectSection } from "@/types";

function label(section: ProjectSection): string {
  if (section.title) return section.title;
  if (section.caption) return section.caption;
  if (section.type === "text") return section.credits ? "Credits" : "Notes";
  return section.images[0].alt;
}

/** The central column: seven of twelve on desktop, left of centre to clear the rail. */
export function ProjectContent({ sections }: { sections: ProjectSection[] }) {
  return (
    <div className="page-grid">
      {sections.map((section, index) => (
        <section
          key={section.id}
          data-section={section.id}
          aria-label={label(section)}
          style={{ marginTop: index === 0 ? 0 : section.layout?.gap === "tight" ? 8 : "clamp(5rem, 13vw, 14rem)" }}
          className="col-span-12 md:col-start-2 md:col-end-11 lg:col-start-3 lg:col-end-10"
        >
          <SectionRenderer section={section} opening={index === 0} />
        </section>
      ))}
    </div>
  );
}
