import { site } from "@/content/site";

export function getProject(slug: string) {
  return site.projects.find((p) => p.slug === slug);
}

export function getNextProject(slug: string) {
  const i = site.projects.findIndex((p) => p.slug === slug);
  return site.projects[(i + 1) % site.projects.length];
}
