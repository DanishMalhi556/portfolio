import { BlueprintGrid } from "@/components/ui/BlueprintGrid";
import { Section } from "@/components/ui/Section";
import { Tag } from "@/components/ui/Tag";
import { site } from "@/content/site";
import { getProject } from "@/lib/content";
import { isExternal, isTodo, pad } from "@/lib/utils";

// Phase 1 skeleton: every section renders its real content from site.ts with base typography.
// Each block is replaced by its animated section component in Phases 2–5.
export default function Home() {
  const { sections } = site;
  const featured = getProject(site.featured.slug);
  const contactLinks = [
    { label: site.email, href: `mailto:${site.email}` },
    ...site.socials,
    { label: site.cv.label, href: site.cv.href },
  ];

  return (
    <>
      <section
        aria-labelledby="hero-title"
        className="relative flex min-h-[calc(100svh-4rem)] flex-col justify-end overflow-hidden"
      >
        <BlueprintGrid />
        <div className="container-x relative pb-[clamp(40px,7vw,96px)]">
          <p className="type-label text-muted">{site.role}</p>
          <h1 id="hero-title" className="type-display mt-6 text-giant uppercase">
            {site.name}
          </h1>
          <div className="grid-12 mt-[clamp(24px,4vw,48px)] items-end gap-y-6">
            <p className="measure col-span-12 text-lead md:col-span-6">{site.hero.pitch}</p>
            <p className="type-label col-span-12 flex items-center gap-2 md:col-span-6 md:justify-self-end">
              <span className="size-2 rounded-full bg-live" aria-hidden="true" />
              {site.status.label}
            </p>
          </div>
        </div>
      </section>

      <Section meta={sections.about}>
        <div className="grid-12 gap-y-12">
          <p className="col-span-12 font-display text-statement font-semibold tracking-[-0.03em] lg:col-span-8">
            {site.about.statement}
          </p>
          <dl className="col-span-12 grid grid-cols-2 gap-x-6 gap-y-8 self-end lg:col-span-3 lg:col-start-10">
            {site.about.stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse gap-2 border-t border-line pt-3">
                <dt className="type-label text-muted">{stat.label}</dt>
                <dd className="type-display text-5xl">
                  {stat.value}
                  {stat.suffix}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      {featured && (
        <Section meta={sections.featured}>
          <p className="type-label">{site.featured.eyebrow}</p>
          <h3 className="type-display mt-4 text-section">{featured.title}</h3>
          <div className="grid-12 mt-[clamp(32px,5vw,64px)] gap-y-10">
            {[site.featured.problem, site.featured.solution].map((block) => (
              <div key={block.label} className="col-span-12 md:col-span-4">
                <p className="type-label text-muted">{block.label}</p>
                <p className="mt-3 text-lead">{block.text}</p>
              </div>
            ))}
            <div className="col-span-12 md:col-span-4">
              <p className="type-label text-muted">{site.featured.stackLabel}</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {featured.stack.map((item) => (
                  <li key={item}>
                    <Tag>{item}</Tag>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>
      )}

      <Section meta={sections.work}>
        <ol className="border-t border-line">
          {site.projects.map((project, i) => (
            <li key={project.slug} className="grid-12 items-baseline gap-y-2 border-b border-line py-6">
              <span className="type-label col-span-2 text-muted md:col-span-1">{pad(i + 1)}</span>
              <h3 className="type-display col-span-10 text-[clamp(1.75rem,1rem+3vw,4rem)] md:col-span-6">
                {project.title}
              </h3>
              <span className="type-label col-span-6 col-start-3 text-muted md:col-span-3 md:col-start-auto">
                {project.category}
              </span>
              <span className="type-label col-span-4 text-right text-muted md:col-span-2">
                {project.year}
              </span>
            </li>
          ))}
        </ol>
      </Section>

      <Section meta={sections.experience}>
        <ol>
          {site.experience.map((item) => (
            <li key={`${item.org}-${item.role}`} className="grid-12 gap-y-4 border-t border-line py-8">
              <div className="col-span-12 md:col-span-4">
                <p className="type-label text-muted">
                  {item.start} — {item.end}
                </p>
                <p className="type-label mt-1 text-muted">{item.location}</p>
              </div>
              <div className="col-span-12 md:col-span-8">
                <h3 className="font-display text-3xl font-bold tracking-[-0.03em]">
                  {item.role} <span className="text-muted">· {item.org}</span>
                </h3>
                <ul className="measure mt-4 space-y-2">
                  {item.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {item.tags.map((t) => (
                    <li key={t}>
                      <Tag>{t}</Tag>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section meta={sections.toolkit}>
        <h3 className="type-display text-section">{site.toolkit.title}</h3>
        <div className="mt-[clamp(32px,5vw,64px)] grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
          {site.toolkit.groups.map((group) => (
            <div key={group.group} className="border-t border-line pt-3">
              <h4 className="type-label text-muted">{group.group}</h4>
              <ul className="mt-4 space-y-1.5">
                {group.items.map((item) => (
                  <li key={item.name}>{item.name}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section meta={sections.contact}>
        <h3 className="type-display text-section uppercase">{site.cta.title}</h3>
        <p className="measure mt-6 text-lead">{site.contact.intro}</p>
        <p className="type-label mt-3 text-muted">{site.cta.availability}</p>
        <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
          {contactLinks.map((link) => (
            <li key={link.label} className="type-label">
              {isTodo(link.href) || isTodo(link.label) ? (
                <span className="text-muted">{link.label}</span>
              ) : (
                <a
                  href={link.href}
                  className="underline decoration-line underline-offset-4 transition-colors hover:decoration-fg"
                  {...(isExternal(link.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  {link.label}
                </a>
              )}
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
