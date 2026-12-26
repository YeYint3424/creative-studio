import type { Metadata } from "next";
import { about } from "@/data/about";

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

const defaultImage = "/images/projects/ard/steel.jpg";

/** Title, description and matching Open Graph tags for one page. */
export function pageMetadata(
  title: string,
  description: string,
  path: string,
  image = defaultImage,
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: `${title} – ${about.name}`, description, url: path, images: [image], siteName: about.name },
    twitter: { card: "summary_large_image" },
  };
}
