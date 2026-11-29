import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { ImageSequence } from "@/components/ui/ImageSequence";
import { Tag } from "@/components/ui/Tag";
import { site } from "@/content/site";
import { getProject } from "@/lib/content";
import { pad } from "@/lib/utils";

/**
 * SpaceAR showcase (SRS §5.4). Server-rendered as a static layout (poster + text); <ImageSequence>
 * upgrades it to a pinned, scroll-scrubbed canvas with text panels when motion and frames allow.
 * Always dark, like a screening room, regardless of theme.
 */
export function FeaturedProject() {
  const project = getProject(site.featured.slug);
  if (!project) return null;

  const { featured } = site;
  const seq = featured.sequence;
  const poster = `${seq.dir}/${String(seq.frames).padStart(seq.digits, "0")}.${seq.ext}`;
  const PANELS = 5;

  return (
    <section
      id={site.sections.featured.id}
      aria-labelledby="featured-title"
      data-seq
      className="dark relative bg-bg text-fg"
    >
      <div data-seq-stage className="relative">
        <p data-seq-label className="type-label container-x relative z-10 py-8 text-muted">
          {site.sections.featured.label}
        </p>

        <div data-seq-media className="relative aspect-video w-full overflow-hidden">
          <Image
            data-seq-poster
            src={poster}
            alt={seq.alt}
            width={seq.width}
            height={seq.height}
            sizes="100vw"
            className="size-full object-cover"
            style={{ objectPosition: `${seq.focusX * 100}% 50%` }}
          />
          <canvas data-seq-canvas aria-hidden="true" className="absolute inset-0 hidden size-full" />
          {/* Legibility scrim behind the text panels (cinematic mode only). */}
          <div
            data-seq-scrim
            aria-hidden="true"
            className="absolute inset-0 hidden bg-linear-to-t from-bg/90 via-bg/50 via-40% to-transparent to-75% md:bg-linear-to-r md:from-bg/85 md:via-bg/35 md:via-45% md:to-70%"
          />
        </div>

        <div
          data-seq-panels
          className="container-x relative z-10 grid-12 gap-y-12 py-[clamp(48px,8vw,120px)]"
        >
          <div data-seq-panel className="col-span-12">
            <p className="type-label">{featured.eyebrow}</p>
            <h2 id="featured-title" className="type-display mt-4 text-section">
              {project.title}
            </h2>
          </div>

          {[featured.problem, featured.solution].map((block) => (
            <div key={block.label} data-seq-panel className="col-span-12 md:col-span-6 lg:col-span-4">
              <p className="type-label text-muted">{block.label}</p>
              <p className="mt-4 font-display text-statement font-semibold tracking-[-0.03em]">
                {block.text}
              </p>
            </div>
          ))}

          <div data-seq-panel className="col-span-12 lg:col-span-4">
            <p className="type-label text-muted">{featured.stackLabel}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((item) => (
                <li key={item}>
                  <Tag className="text-[0.75rem]">{item}</Tag>
                </li>
              ))}
            </ul>
          </div>

          <div data-seq-panel className="col-span-12">
            <p className="measure text-lead">{project.summary}</p>
            <ButtonLink href={`/work/${project.slug}`} className="mt-8">
              {featured.cta}
            </ButtonLink>
          </div>
        </div>

        <div data-seq-progress aria-hidden="true" className="hidden">
          <div className="container-x flex items-center gap-5">
            <span className="type-label">
              {featured.steps} <span data-seq-step>01</span> / {pad(PANELS)}
            </span>
            <span className="h-px flex-1 bg-line">
              <span data-seq-bar className="block h-full origin-left scale-x-0 bg-fg" />
            </span>
          </div>
        </div>
      </div>

      <ImageSequence
        dir={seq.dir}
        frames={seq.frames}
        ext={seq.ext}
        digits={seq.digits}
        focusX={seq.focusX}
      />
    </section>
  );
}
