import { CountUp } from "@/components/ui/CountUp";
import { ScrubText } from "@/components/ui/ScrubText";
import { Section } from "@/components/ui/Section";
import { site } from "@/content/site";

export function About() {
  const { about } = site;

  return (
    <Section meta={site.sections.about}>
      <div className="grid-12 gap-y-14">
        <ScrubText
          text={about.statement}
          highlights={about.highlights}
          className="col-span-12 font-display text-statement font-semibold tracking-[-0.03em] lg:col-span-8"
        />

        <div className="col-span-12 flex flex-col justify-between gap-10 lg:col-span-3 lg:col-start-10">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-8">
            {about.stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse gap-2 border-t border-line pt-3">
                <dt className="type-label text-muted">{stat.label}</dt>
                <dd className="type-display text-5xl">
                  <CountUp value={stat.value} suffix={stat.suffix} />
                </dd>
              </div>
            ))}
          </dl>
          <a href={about.more.href} className="type-label link-underline w-fit">
            {about.more.label}
          </a>
        </div>
      </div>
    </Section>
  );
}
