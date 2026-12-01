import { site } from "@/content/site";
import { getProject } from "@/lib/content";
import { ogContentType, ogSize, renderOg } from "@/lib/og";
import { pad } from "@/lib/utils";

export const alt = "Case study";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return site.projects.map(({ slug }) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  const index = project ? site.projects.indexOf(project) + 1 : 0;
  return renderOg({
    eyebrow: `${pad(index)} — ${project?.category ?? ""}`,
    title: project?.title ?? site.name,
    footer: `${site.name} · ${project?.year ?? ""}`,
    titleSize: (project?.title.length ?? 0) > 18 ? 96 : 132,
  });
}
