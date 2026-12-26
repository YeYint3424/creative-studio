import Image from "next/image";
import { SectionImage } from "@/components/case-study/section-image";
import { cn } from "@/lib/cn";
import type { ImageSection } from "@/types";

const HALF = "(min-width: 1024px) 30vw, (min-width: 768px) 38vw, 50vw";
const GRID = "grid grid-cols-7 gap-x-(--gap)";

export function FullWidthSection({ section, opening }: { section: ImageSection; opening: boolean }) {
  const { ratio, focus } = section.layout ?? {};
  return (
    <SectionImage
      image={section.images[0]}
      ratio={ratio}
      focus={focus}
      drift={!!ratio && !opening}
      opening={opening}
    />
  );
}

export function ScreenSection({ section }: { section: ImageSection }) {
  return (
    <SectionImage
      image={section.images[0]}
      ratio="auto"
      drift
      className="h-[calc(100svh-var(--bar)-3.5rem)] md:h-svh"
    />
  );
}

export function CenteredSection({ section }: { section: ImageSection }) {
  const { width, height } = section.images[0];
  const portrait = height > width;
  return (
    <figure className={cn("mx-auto", portrait ? "w-3/5 md:w-2/5" : "w-4/5 md:w-3/5")}>
      <SectionImage image={section.images[0]} sizes={HALF} />
      {section.caption && <figcaption className="label mt-3 text-mute">{section.caption}</figcaption>}
    </figure>
  );
}

export function MixedSection({ section }: { section: ImageSection }) {
  const right = section.layout?.align === "right";
  return (
    <div className={cn(GRID, "items-end gap-y-6")}>
      <SectionImage
        image={section.images[0]}
        sizes={HALF}
        className={cn("col-span-7 md:col-span-4 md:row-start-1", right && "md:col-start-4")}
      />
      <div
        className={cn(
          "col-span-7 md:col-span-3 md:row-start-1 md:self-stretch",
          "flex flex-col justify-between gap-8",
          right ? "md:col-start-1 md:pr-6" : "md:col-start-5 md:pl-3",
        )}
      >
        <h2 className="text-title text-balance">{section.title}</h2>
        {section.text?.map((paragraph) => (
          <p key={paragraph} className="max-w-[42ch] text-sm leading-normal text-mute">
            {paragraph}
          </p>
        ))}
      </div>
    </div>
  );
}

export function DoubleImageSection({ section }: { section: ImageSection }) {
  return (
    <div className={cn(GRID, "items-end")}>
      {section.images.map((image, index) => (
        <SectionImage
          key={image.src}
          image={image}
          sizes={HALF}
          delay={index * 0.1}
          className={index === 0 ? "col-span-4 md:col-span-3" : "col-span-3"}
        />
      ))}
    </div>
  );
}

export function AsymmetricSection({ section }: { section: ImageSection }) {
  const [large, small] = section.images;
  const right = section.layout?.align === "right";
  return (
    <div className={cn(GRID, "items-end pb-[8%]")}>
      <SectionImage
        image={large}
        className={cn("col-span-5 row-start-1", right && "col-start-3")}
      />
      <SectionImage
        image={small}
        sizes={HALF}
        delay={0.12}
        className={cn("col-span-2 row-start-1 translate-y-[28%]", right && "col-start-1")}
      />
    </div>
  );
}

export function ThreeColumnSection({ section }: { section: ImageSection }) {
  return (
    <div className="flex items-center justify-center gap-[7%] bg-well px-[9%] py-[11%] md:px-[14%]">
      {section.images.map((image, index) => (
        <SectionImage
          key={image.src}
          image={image}
          ratio="3 / 4.6"
          sizes={HALF}
          delay={index * 0.09}
          className="flex-1"
        />
      ))}
    </div>
  );
}

export function DarkSection({ section }: { section: ImageSection }) {
  return (
    <div className="relative flex aspect-4/5 items-center justify-center bg-ink text-paper md:aspect-video">
      <div data-sequence className="relative aspect-3/4 w-2/5 md:w-1/5">
        {section.images.map((image, index) => (
          <Image
            key={image.src}
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width: 768px) 14vw, 40vw"
            className={cn("object-cover", index > 0 && "invisible")}
          />
        ))}
      </div>
      {section.text?.map((line) => (
        <p key={line} className="label absolute bottom-3 left-3 max-w-[26ch]">
          {line}
        </p>
      ))}
    </div>
  );
}
