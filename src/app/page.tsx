import { About } from "@/components/sections/About";
import { FeaturedProject } from "@/components/sections/FeaturedProject";
import { Hero } from "@/components/sections/Hero";
import { Work } from "@/components/sections/Work";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { CvButton } from "@/components/ui/CvButton";
import { Section } from "@/components/ui/Section";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { Tag } from "@/components/ui/Tag";
import { site } from "@/content/site";

// Hero → Work are final. Experience, Toolkit and Contact are Phase 1 skeletons, replaced in Phase 5.
export default function Home() {
  const { sections } = site;

  return (
    <>
      <Hero />

      <About />
      <FeaturedProject />

      <Work />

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
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <CvButton />
          <SocialLinks />
        </div>
        <div className="mt-6 max-w-sm">
          <CopyEmail />
        </div>
      </Section>
    </>
  );
}
