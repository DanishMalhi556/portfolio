import { site } from "@/content/site";
import { caseStudyTitle, getProject } from "@/lib/content";
import { ogContentType, ogSize, renderOg } from "@/lib/og";
import { pad } from "@/lib/utils";

export function generateStaticParams() {
  return site.projects.map(({ slug }) => ({ slug }));
}

/** One card per case study, with the project in its alt text (a static `alt` export can't vary). */
export function generateImageMetadata({ params }: { params: { slug: string } }) {
  const project = getProject(params.slug);
  return [
    {
      id: "card",
      alt: project ? caseStudyTitle(project) : site.seo.title,
      size: ogSize,
      contentType: ogContentType,
    },
  ];
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  const index = project ? site.projects.indexOf(project) + 1 : 0;
  return renderOg({
    eyebrow: `${pad(index)} — ${site.caseStudy.label} · ${project?.category ?? ""}`,
    title: project?.title ?? site.name,
    footer: `${site.name} · ${project?.year ?? ""}`,
    titleSize: (project?.title.length ?? 0) > 18 ? 96 : 132,
  });
}
