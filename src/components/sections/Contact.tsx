import { ContactFormLoader } from "@/components/ui/ContactFormLoader";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { CvButton } from "@/components/ui/CvButton";
import { LiveClock } from "@/components/ui/LiveClock";
import { Section } from "@/components/ui/Section";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { site } from "@/content/site";

/** Contact (§5.9): details on the left, the form (loaded near the viewport) on the right. */
export function Contact() {
  const { contact } = site;
  return (
    <Section meta={site.sections.contact}>
      <div className="grid-12 gap-y-14">
        <div className="col-span-12 lg:col-span-5">
          <h3 className="type-display text-section">{contact.title}</h3>
          <p className="measure mt-6 text-lead">{contact.intro}</p>
          <div className="mt-10 max-w-sm">
            <CopyEmail />
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <SocialLinks />
            <CvButton id="cv-contact" />
          </div>
          <p className="type-label mt-10 text-muted">
            {site.ui.localTime} · {site.city} <LiveClock className="text-fg" />
          </p>
        </div>
        <div className="col-span-12 lg:col-span-6 lg:col-start-7">
          <ContactFormLoader />
        </div>
      </div>
    </Section>
  );
}
