import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowLeftIcon } from "@/components/ui/icons";
import { Magnetic } from "@/components/ui/Magnetic";
import { Marquee } from "@/components/ui/Marquee";
import { site } from "@/content/site";

export const metadata: Metadata = { title: site.notFound.title };

/** 404 in the site's visual language: giant marquee rows + a magnetic way home. */
export default function NotFound() {
  const { notFound } = site;
  return (
    <section
      aria-labelledby="not-found-title"
      className="relative flex min-h-[85svh] flex-col justify-center overflow-hidden pt-(--nav-h) pb-[clamp(48px,8vw,112px)]"
    >
      <h1 id="not-found-title" className="sr-only">
        {notFound.title} — {notFound.message}
      </h1>
      <div className="text-giant">
        <Marquee items={notFound.marquee} direction={-1} />
        <Marquee items={notFound.marquee} direction={1} outline />
      </div>
      <div className="container-x mt-[clamp(32px,5vw,64px)] flex flex-wrap items-center justify-between gap-6">
        <p className="type-label text-muted">{notFound.message}</p>
        <Magnetic>
          <ButtonLink href="/" icon={<ArrowLeftIcon className="size-3.5" />}>
            {notFound.back}
          </ButtonLink>
        </Magnetic>
      </div>
    </section>
  );
}
