import Image from "next/image";
import { cn } from "@/lib/cn";
import type { ImageAsset, ProjectSection } from "@/types";

interface ThumbnailItemProps {
  section: ProjectSection;
  index: number;
  active: boolean;
  onSelect: (index: number) => void;
}

export function ThumbnailItem({ section, index, active, onSelect }: ThumbnailItemProps) {
  const name = section.title ?? section.caption ?? section.id;
  return (
    <button
      type="button"
      onClick={() => onSelect(index)}
      aria-label={`Section ${index + 1}, ${name}`}
      aria-current={active ? "true" : undefined}
      className={cn(
        "relative block h-(--h) w-(--w) shrink-0 overflow-hidden transition-opacity duration-300 hover:opacity-100",
        active ? "opacity-100" : "opacity-55",
      )}
    >
      <Miniature section={section} />
    </button>
  );
}

/** The section's own layout, redrawn at thumbnail size from the same pictures. */
function Miniature({ section }: { section: ProjectSection }) {
  switch (section.type) {
    case "text":
      return (
        <span className="flex size-full flex-col justify-center gap-[3px] bg-well px-[18%]">
          <span className="h-[2px] w-1/2 bg-ink" />
          <span className="h-px bg-ink/50" />
          <span className="h-px bg-ink/50" />
          <span className="h-px w-2/3 bg-ink/50" />
        </span>
      );
    case "double":
      return (
        <span className="flex size-full gap-[4%]">
          {section.images.map((image) => (
            <Picture key={image.src} image={image} className="flex-1" />
          ))}
        </span>
      );
    case "three-column":
      return (
        <span className="flex size-full items-center justify-center gap-[6%] bg-well px-[12%]">
          {section.images.map((image) => (
            <Picture key={image.src} image={image} className="h-[62%] flex-1" />
          ))}
        </span>
      );
    case "asymmetric": {
      const right = section.layout?.align === "right";
      return (
        <span className={cn("flex size-full gap-[4%]", right && "flex-row-reverse")}>
          <Picture image={section.images[0]} className="w-3/5" />
          <Picture image={section.images[1]} className="mt-auto h-3/5 flex-1" />
        </span>
      );
    }
    case "mixed":
      return (
        <span
          className={cn(
            "flex size-full items-center gap-[8%] bg-well",
            section.layout?.align === "right" && "flex-row-reverse",
          )}
        >
          <Picture image={section.thumbnail} className="h-full w-[55%]" />
          <span className="flex flex-1 flex-col gap-[3px] pr-[8%] pl-[2%]">
            <span className="h-[2px] w-3/4 bg-ink" />
            <span className="h-px bg-ink/50" />
            <span className="h-px w-2/3 bg-ink/50" />
          </span>
        </span>
      );
    case "dark":
      return (
        <span className="flex size-full items-center justify-center bg-ink">
          <Picture image={section.thumbnail} className="h-1/2 w-1/4" />
        </span>
      );
    case "centered":
      return (
        <span className="flex size-full items-center justify-center bg-well">
          <Picture image={section.thumbnail} className="h-3/4 w-3/5" />
        </span>
      );
    default:
      return <Picture image={section.thumbnail} className="size-full" />;
  }
}

function Picture({ image, className }: { image: ImageAsset; className: string }) {
  return (
    <span className={cn("relative block overflow-hidden", className)}>
      <Image src={image.src} alt="" fill sizes="96px" className="object-cover" />
    </span>
  );
}
