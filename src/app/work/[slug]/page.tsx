import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { ClipReveal } from "@/components/ui/ClipReveal";
import { Gallery } from "@/components/ui/Gallery";
import { ArrowLeftIcon, ArrowUpRightIcon } from "@/components/ui/icons";
import { ProjectVisual } from "@/components/ui/ProjectVisual";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SplitReveal } from "@/components/ui/SplitReveal";
import { site } from "@/content/site";
import { caseStudyTitle, getNextProject, getProject } from "@/lib/content";
import { isTodo, pad } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return site.projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  const url = `/work/${project.slug}`;
  const title = caseStudyTitle(project);
  // The card image (and its alt) comes from ./opengraph-image; Twitter falls back to it.
  return {
    title: { absolute: title },
    description: project.summary,
    alternates: { canonical: url },
    openGraph: { type: "article", url, title, description: project.summary },
    twitter: { card: "summary_large_image", title, description: project.summary },
  };
}

function Meta({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <dt className="type-label text-muted">{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}

export default async function CaseStudyPage({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  const t = site.caseStudy;
  const index = site.projects.indexOf(project) + 1;
  const next = getNextProject(project.slug);
  const nextIndex = site.projects.indexOf(next) + 1;
  const links = [
    { label: t.live, href: project.links.live },
    { label: t.github, href: project.links.github },
  ].filter((link): link is { label: string; href: string } => !isTodo(link.href));

  const blocks = [
    {
      id: "problem",
      label: t.problem,
      body: <p className="font-display text-statement font-semibold tracking-[-0.03em]">{project.problem}</p>,
    },
    { id: "role", label: t.myRole, body: <p className="measure text-lead">{project.role}</p> },
    project.process.length > 0 && {
      id: "process",
      label: t.process,
      body: (
        <ol className="grid gap-x-8 gap-y-10 md:grid-cols-2">
          {project.process.map((step, i) => (
            <li key={step.title} className="border-t border-line pt-4">
              <p className="type-label text-muted">{pad(i + 1)}</p>
              <h3 className="mt-3 font-display text-2xl font-bold tracking-[-0.02em]">{step.title}</h3>
              <p className="mt-2 text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      ),
    },
    project.decisions.length > 0 && {
      id: "decisions",
      label: t.decisions,
      body: (
        <dl className="grid gap-x-8 gap-y-8 md:grid-cols-2">
          {project.decisions.map((d) => (
            <div key={d.title} className="border-t border-line pt-4">
              <dt className="font-display text-2xl font-bold tracking-[-0.02em]">{d.title}</dt>
              <dd className="mt-2 text-muted">{d.body}</dd>
            </div>
          ))}
        </dl>
      ),
    },
    {
      id: "results",
      label: t.results,
      body: (
        <ul className="measure space-y-4 text-lead">
          {project.results.map((r) => (
            <li key={r} className="border-t border-line pt-4">
              {r}
            </li>
          ))}
        </ul>
      ),
    },
  ].filter((block) => block !== false);

  return (
    <article className="pt-(--nav-h) lg:pt-0">
      <header className="container-x pt-[clamp(40px,7vw,104px)]">
        <a
          href="/#work"
          className="type-label link-underline inline-flex items-center gap-2 text-muted hover:text-fg"
        >
          <ArrowLeftIcon className="size-3.5" />
          {t.back}
        </a>
        <p className="type-label mt-10 text-muted">
          {pad(index)} — {project.category}
        </p>
        <SplitReveal as="h1" className="type-display mt-4 text-title wrap-anywhere">
          {project.title}
        </SplitReveal>
        <p className="measure mt-8 text-lead">{project.summary}</p>

        <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-line pt-6 md:grid-cols-4">
          <Meta label={t.role}>{project.role}</Meta>
          <Meta label={t.year}>{project.year}</Meta>
          <Meta label={t.stack}>{project.stack.join(", ")}</Meta>
          <Meta label={t.links}>
            {links.length ? (
              <ul className="flex flex-col gap-1">
                {links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-underline inline-flex items-center gap-1"
                    >
                      {link.label}
                      <ArrowUpRightIcon className="size-3.5" />
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              t.none
            )}
          </Meta>
        </dl>
      </header>

      <div className="container-x mt-[clamp(40px,6vw,88px)]">
        <ClipReveal className="aspect-[16/9]">
          <ProjectVisual
            project={project}
            index={index}
            kind="cover"
            sizes="(min-width: 1440px) 1344px, 100vw"
            preload
          />
        </ClipReveal>
      </div>

      {blocks.map((block, i) => (
        <section
          key={block.id}
          aria-labelledby={`${block.id}-title`}
          className="container-x pt-[clamp(56px,8vw,112px)]"
        >
          <SectionHeader meta={{ id: block.id, index: pad(i + 1), label: block.label }} />
          <div className="grid-12 mt-8">
            <div className="col-span-12 lg:col-span-9 lg:col-start-4">{block.body}</div>
          </div>
        </section>
      ))}

      {project.gallery.length > 0 && (
        <section aria-labelledby="gallery-title" className="pt-[clamp(56px,8vw,112px)]">
          <div className="container-x">
            <SectionHeader meta={{ id: "gallery", index: pad(blocks.length + 1), label: t.gallery }} />
          </div>
          <div className="mt-8">
            <Gallery>
              {project.gallery.map((img) => (
                <figure
                  key={img.src}
                  className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-surface lg:h-[66svh] lg:w-auto"
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(min-width: 1024px) 60vw, 100vw"
                    className="object-cover"
                  />
                </figure>
              ))}
            </Gallery>
          </div>
        </section>
      )}

      <a
        href={`/work/${next.slug}`}
        data-cursor="view"
        className="group mt-[clamp(72px,10vw,144px)] block border-t border-line"
      >
        <div className="container-x grid-12 items-end gap-y-8 py-[clamp(56px,9vw,128px)]">
          <div className="col-span-12 lg:col-span-7">
            <p className="type-label text-muted">{t.next}</p>
            <p className="type-display mt-4 text-section transition-transform duration-500 ease-reveal group-hover:translate-x-4">
              {next.title}
            </p>
            <p className="type-label mt-4 text-muted">{next.category}</p>
          </div>
          <div className="relative col-span-12 aspect-[4/3] overflow-hidden lg:col-span-4 lg:col-start-9">
            <div className="absolute inset-0 transition-transform duration-700 ease-reveal group-hover:scale-105">
              <ProjectVisual
                project={next}
                index={nextIndex}
                kind="preview"
                sizes="(min-width: 1024px) 30vw, 100vw"
              />
            </div>
          </div>
        </div>
      </a>
    </article>
  );
}
