import { Suspense } from "react";
import { About } from "@/components/sections/About";
import { BigCta } from "@/components/sections/BigCta";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { FeaturedProject } from "@/components/sections/FeaturedProject";
import { Hero } from "@/components/sections/Hero";
import { LogoMarquee, Toolkit } from "@/components/sections/Toolkit";
import { Work } from "@/components/sections/Work";

// Each <Suspense> is a separate hydration unit, so React hydrates section by section in short tasks
// instead of one long one (nothing here suspends; it's purely a hydration boundary).
export default function Home() {
  return (
    <>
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
