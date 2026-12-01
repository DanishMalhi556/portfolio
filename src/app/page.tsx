import { Suspense } from "react";
import { About } from "@/components/sections/About";
import { BigCta } from "@/components/sections/BigCta";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { FeaturedProject } from "@/components/sections/FeaturedProject";
import { Hero } from "@/components/sections/Hero";
import { LogoMarquee, Toolkit } from "@/components/sections/Toolkit";
import { Work } from "@/components/sections/Work";
import { site } from "@/content/site";
import { activeSocials, available } from "@/lib/content";
import { getPortrait } from "@/lib/portrait";

/** schema.org Person for search engines (SRS §10). */
function personJsonLd() {
  const portrait = getPortrait();
  const education = site.experience.find((e) => e.kind === "education");
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: site.role,
    url: site.seo.url,
    ...(portrait && { image: `${site.seo.url}${portrait.src}` }),
    ...(available.email && { email: `mailto:${site.email}` }),
    address: { "@type": "PostalAddress", addressLocality: site.city, addressCountry: "PK" },
    ...(education && { alumniOf: { "@type": "CollegeOrUniversity", name: education.org } }),
    sameAs: activeSocials.map((s) => s.href),
    knowsAbout: site.toolkit.groups.flatMap((g) => g.items.map((i) => i.name)).slice(0, 12),
  };
}

// Each <Suspense> is a separate hydration unit, so React hydrates section by section in short tasks
// instead of one long one (nothing here suspends; it's purely a hydration boundary).
export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd()).replace(/</g, "\\u003c") }}
      />
      <Hero />
      <Suspense>
        <About />
      </Suspense>
      <Suspense>
        <FeaturedProject />
      </Suspense>
      <Suspense>
        <Work />
      </Suspense>
      <Suspense>
        <Experience />
        <Toolkit />
        <LogoMarquee />
      </Suspense>
      <Suspense>
        <BigCta />
        <Contact />
      </Suspense>
    </>
  );
}
