import { Section } from "@/components/ui/Section";
import { Tag } from "@/components/ui/Tag";
import { site } from "@/content/site";

/** Experience timeline (§5.6): the line draws itself as you scroll (data-fx="timeline"). */
export function Experience() {
  return (
    <Section meta={site.sections.experience}>
      <ol data-fx="timeline" className="relative">
        <span aria-hidden="true" className="absolute top-2 bottom-0 left-[7px] w-px bg-line" />
        <span
          aria-hidden="true"
          data-fx-line
          className="absolute top-2 bottom-0 left-[7px] w-px origin-top bg-fg"
        />

        {site.experience.map((item) => (
          <li
            key={`${item.org}-${item.role}`}
            data-fx="fade"
            className="relative grid-12 gap-y-4 pb-[clamp(48px,6vw,80px)] pl-10 last:pb-0 md:pl-14"
          >
            <span
              aria-hidden="true"
              className="absolute top-1.5 left-0 size-[15px] rounded-full border border-fg bg-bg"
            />
            <div data-fx-item className="col-span-12 md:col-span-4">
              <p className="type-label">
                {item.start} — {item.end}
              </p>
              <p className="type-label mt-1 text-muted">{item.location}</p>
            </div>
            <div className="col-span-12 md:col-span-8">
              <h3
                data-fx-item
                className="font-display text-[clamp(1.75rem,1.2rem+1.6vw,2.75rem)] font-bold tracking-[-0.03em]"
              >
                {item.role} <span className="text-muted">· {item.org}</span>
              </h3>
              <ul data-fx-item className="measure mt-5 space-y-2">
                {item.bullets.map((b) => (
                  <li
                    key={b}
                    className="relative pl-5 before:absolute before:left-0 before:text-muted before:content-['—']"
                  >
                    {b}
                  </li>
                ))}
              </ul>
              <ul data-fx-item className="mt-5 flex flex-wrap gap-2">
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
  );
}
