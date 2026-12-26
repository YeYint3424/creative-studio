import { products } from "@/data/products";
import { projects } from "@/data/projects";
import type { Product, Project } from "@/types";

/**
 * The only place pages read content from. To move to a CMS or API later,
 * make these functions async and fetch inside them; the pages stay the same.
 */
export function getProjects(): Project[] {
  return projects;
}

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

/** Neighbours wrap around, so there is always a previous and a next. */
export function getAdjacentProjects(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);
  const count = projects.length;
  return {
    previous: projects[(index - 1 + count) % count],
    next: projects[(index + 1) % count],
  };
}

export function getProducts(): Product[] {
  return products;
}

export function getProduct(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}
