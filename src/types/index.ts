export interface ImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export type ProjectCategory =
  | "Brand Identity"
  | "Creative Direction"
  | "Art Direction"
  | "Digital Experience"
  | "Portfolio Design"
  | "Branding"
  | "Photography"
  | "Editorial Design"
  | "Web Design";

/**
 * Nudge from the centre line of the strip, as a fraction of the image's own
 * size. `x` applies in vertical mode, `y` in horizontal mode.
 */
export interface PreviewPosition {
  x: number;
  y: number;
}

/** Multiplier on the default preview size; the image keeps its proportions. */
export interface PreviewSize {
  scale: number;
}

export interface Credit {
  role: string;
  name: string;
}

/** How a section sits in the column. Everything has a sensible default. */
export interface SectionLayout {
  /** Distance from the section above: "tight" is a hairline, "loose" a long pause. */
  gap?: "tight" | "loose";
  /** CSS aspect ratio. Without one, an image keeps its own proportions. */
  ratio?: string;
  /** What to keep in view when the ratio crops the image, as a CSS object-position. */
  focus?: string;
  /** Which side carries the weight in asymmetric and mixed sections. */
  align?: "left" | "right";
}

interface SectionBase {
  /** Unique within its project. */
  id: string;
  title?: string;
  text?: string[];
  caption?: string;
  credits?: Credit[];
  layout?: SectionLayout;
}

/**
 * full-width   one image across the column
 * screen       one image as tall as the window
 * centered     one image with air around it
 * mixed        one image beside a title and text
 * double       two images side by side
 * asymmetric   a large image and a small one, out of step
 * three-column three images on a tinted field
 * dark         black field; its images change as it scrolls past
 */
export interface ImageSection extends SectionBase {
  type:
    | "full-width"
    | "screen"
    | "centered"
    | "mixed"
    | "double"
    | "asymmetric"
    | "three-column"
    | "dark";
  images: ImageAsset[];
  /** Stands for the section in the rail. Sections with several images show them all. */
  thumbnail: ImageAsset;
}

export interface VideoSection extends SectionBase {
  type: "video";
  /** The first image is the poster. */
  images: ImageAsset[];
  thumbnail: ImageAsset;
  video: string;
}

/** Its thumbnail is drawn as lines of text. */
export interface TextSection extends SectionBase {
  type: "text";
}

export type ProjectSection = ImageSection | VideoSection | TextSection;

export interface Project {
  id: string;
  slug: string;
  /** Position in the index, as printed: "01" to "12". */
  number: string;
  title: string;
  category: ProjectCategory;
  year: string;
  /** One line, used in lists and metadata. */
  description: string;
  /** Opening paragraph on the project page. */
  introduction: string;
  /** What the studio did. */
  roles: string[];
  externalLink: string;
  /** The image shown in the index. */
  thumbnail: ImageAsset;
  /** Opens the project page. Keep it the same picture as the thumbnail, so the index leads into it. */
  heroImage: ImageAsset;
  /** Everything after the introduction, in order. */
  sections: ProjectSection[];
  featured: boolean;
  previewPosition: PreviewPosition;
  previewSize: PreviewSize;
}

export type ProductCategory = "Prints" | "Paper" | "Objects" | "Wear";

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  /** Price in euro cents, so totals never touch floating point. */
  price: number;
  description: string;
  details: string[];
  images: ImageAsset[];
}

export interface CartLine {
  slug: string;
  quantity: number;
}

export type ExperimentKind =
  | "weight"
  | "trail"
  | "table"
  | "moire"
  | "strips"
  | "rows";

export interface Experiment {
  id: string;
  kind: ExperimentKind;
  title: string;
  instruction: string;
  note: string;
}

export interface NavigationItem {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface ExperienceEntry {
  period: string;
  role: string;
  place: string;
}

export interface Service {
  name: string;
  description: string;
}

export interface About {
  name: string;
  role: string;
  location: string;
  timeZone: string;
  email: string;
  phone: string;
  availability: string;
  headline: string;
  introduction: string;
  statement: string;
  biography: string[];
  philosophy: { title: string; text: string }[];
  skills: string[];
  services: Service[];
  experience: ExperienceEntry[];
  portrait: ImageAsset;
  deskImage: ImageAsset;
}

export interface ContactValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}
