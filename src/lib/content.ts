import { site } from "@/content/site";
import type { Project } from "@/content/types";
import { isTodo } from "@/lib/utils";

/** Links and assets that are filled in (not TODO_* placeholders). */
export const available = {
  email: !isTodo(site.email),
  cv: !isTodo(site.cv.href),
};

export const activeSocials = site.socials.filter((s) => !isTodo(s.href));

export function getProject(slug: string) {
  return site.projects.find((p) => p.slug === slug);
}

export function getNextProject(slug: string) {
  const i = site.projects.findIndex((p) => p.slug === slug);
  return site.projects[(i + 1) % site.projects.length];
}

/** Page, Open Graph and Twitter title of a case study, also the alt text of its social card. */
export function caseStudyTitle(project: Project) {
  return `${project.title} — ${site.caseStudy.label} | ${site.name}`;
}
