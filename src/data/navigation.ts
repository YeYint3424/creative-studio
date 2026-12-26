import type { NavigationItem, SocialLink } from "@/types";

export const navigation: NavigationItem[] = [
  { label: "About", href: "/about" },
  { label: "Shop", href: "/shop" },
  { label: "Playground", href: "/playground" },
  { label: "Contact", href: "/contact" },
];

/** The filterable picture archive, kept apart from the index on the home page. */
export const archive: NavigationItem = { label: "Annexes", href: "/projects" };

// Placeholder destinations: swap in real profile URLs.
export const socials: SocialLink[] = [
  { label: "Instagram", href: "https://www.instagram.com/" },
  { label: "Are.na", href: "https://www.are.na/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/" },
  { label: "Behance", href: "https://www.behance.net/" },
];
