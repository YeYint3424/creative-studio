import {
  AsymmetricSection,
  CenteredSection,
  DarkSection,
  DoubleImageSection,
  FullWidthSection,
  MixedSection,
  ScreenSection,
  ThreeColumnSection,
} from "@/components/case-study/image-sections";
import { TextSection } from "@/components/case-study/text-section";
import { VideoSection } from "@/components/case-study/video-section";
import type { ProjectSection } from "@/types";

/** Picks the layout for a section. Add a type here and in src/types to extend it. */
export function SectionRenderer({ section, opening }: { section: ProjectSection; opening: boolean }) {
  switch (section.type) {
    case "full-width":
      return <FullWidthSection section={section} opening={opening} />;
    case "screen":
      return <ScreenSection section={section} />;
    case "centered":
      return <CenteredSection section={section} />;
    case "mixed":
      return <MixedSection section={section} />;
    case "double":
      return <DoubleImageSection section={section} />;
    case "asymmetric":
      return <AsymmetricSection section={section} />;
    case "three-column":
      return <ThreeColumnSection section={section} />;
    case "dark":
      return <DarkSection section={section} />;
    case "video":
      return <VideoSection section={section} />;
    case "text":
      return <TextSection section={section} />;
  }
}
