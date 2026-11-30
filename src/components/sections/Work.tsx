import { TransitionLink } from "@/components/layout/TransitionLink";
import { ArrowUpRightIcon } from "@/components/ui/icons";
import { ProjectVisual } from "@/components/ui/ProjectVisual";
import { Section } from "@/components/ui/Section";
import { Tag } from "@/components/ui/Tag";
import { WorkEnhancer } from "@/components/ui/WorkEnhancer";
import { site } from "@/content/site";
import { pad } from "@/lib/utils";

/**
 * Selected work (SRS §5.5). Server-rendered list: editorial rows on desktop, cards on mobile.
 * <WorkEnhancer> lazily adds tag filtering (GSAP Flip) and the cursor-following preview.
 */
export function Work() {
  const { work, projects } = site;

  return (
    <Section meta={site.sections.work}>
      <div data-work>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div role="group" aria-label={work.filterLabel} className="flex flex-wrap gap-2">
            {work.filters.map((filter) => (
              <button
                key={filter}
                type="button"
                data-filter={filter}
                aria-pressed={filter === "All"}
                className="type-label rounded-full border border-line px-4 py-2 transition-colors duration-300 hover:border-fg aria-pressed:border-fg aria-pressed:bg-fg aria-pressed:text-bg"
              >
                {filter}
              </button>
            ))}
          </div>
          <p
            data-work-count
            data-one={work.count.one}
            data-other={work.count.other}
            aria-live="polite"
            className="type-label text-muted"
          >
            {projects.length} {work.count.other}
          </p>
        </div>

        <ul
          data-work-list
          className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:mt-12 lg:block lg:border-t lg:border-line lg:pointer-fine:[&:has(>li:hover)>li:not(:hover)]:opacity-35"
        >
          {projects.map((project, i) => (
            <li
              key={project.slug}
              data-work-item
              data-tags={project.tags.join(" ")}
              className="transition-opacity duration-500"
            >
              <TransitionLink
                href={`/work/${project.slug}`}
                data-cursor="view"
                data-preview={i}
                className="group block lg:grid lg:grid-cols-12 lg:items-baseline lg:gap-x-(--gap-x) lg:border-b lg:border-line lg:py-7"
              >
                <div className="relative mb-5 aspect-[4/3] overflow-hidden lg:hidden">
                  <ProjectVisual
                    project={project}
                    index={i + 1}
                    kind="preview"
                    sizes="(min-width: 640px) 50vw, 100vw"
                  />
                </div>
                <span className="type-label text-muted lg:col-span-1">{pad(i + 1)}</span>
                <h3 className="type-display mt-2 text-[clamp(2rem,1.2rem+3vw,4.5rem)] transition-transform duration-500 ease-reveal lg:col-span-6 lg:mt-0 lg:group-hover:translate-x-4">
                  {project.title}
                </h3>
                <span className="type-label mt-3 block text-muted lg:col-span-3 lg:mt-0">
                  {project.category}
                </span>
                <span className="type-label hidden text-muted lg:col-span-1 lg:block">{project.year}</span>
                <span className="hidden justify-self-end transition-transform duration-500 ease-reveal lg:col-span-1 lg:block lg:group-hover:translate-x-1 lg:group-hover:-translate-y-1">
                  <ArrowUpRightIcon className="size-6" />
                </span>
                <ul className="mt-4 flex flex-wrap gap-2 lg:hidden">
                  {project.tags.map((tag) => (
                    <li key={tag}>
                      <Tag>{tag}</Tag>
                    </li>
                  ))}
                </ul>
              </TransitionLink>
            </li>
          ))}
        </ul>

        <p data-work-empty hidden className="type-label py-12 text-muted">
          {work.empty}
        </p>

        {/* Cursor-following preview (desktop, fine pointer, motion OK). */}
        <div
          data-work-preview
          aria-hidden="true"
          className="pointer-events-none fixed top-0 left-0 z-40 hidden aspect-[4/3] w-[min(26vw,360px)] overflow-hidden"
        >
          {projects.map((project, i) => (
            <div key={project.slug} data-preview-item={i} className="absolute inset-0 opacity-0">
              <ProjectVisual project={project} index={i + 1} kind="preview" sizes="360px" />
            </div>
          ))}
        </div>
      </div>
      <WorkEnhancer />
    </Section>
  );
}
