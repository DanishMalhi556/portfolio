import Image from "next/image";
import { BlueprintGrid } from "@/components/ui/BlueprintGrid";
import { ButtonLink } from "@/components/ui/Button";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { CvButton } from "@/components/ui/CvButton";
import { ArrowDownIcon } from "@/components/ui/icons";
import { Magnetic } from "@/components/ui/Magnetic";
import { Marquee } from "@/components/ui/Marquee";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { site } from "@/content/site";
import { available } from "@/lib/content";
import { getPortrait } from "@/lib/portrait";
import { HeroMotion } from "./HeroMotion";

type PortraitImage = NonNullable<ReturnType<typeof getPortrait>>;

/**
 * `sizes` for the portrait, mirroring the layout below. The image is height-driven (`h-full w-auto`),
 * so its width is aspect × box height, where the box is:
 *   < lg: 92% of the stage, which is max(48svh, 360px)
 *   lg:   80% of the hero (100svh − 112px info bar, min 440px), capped at 46rem (736px)
 *   xl:   86% of the same, same cap
 * On desktop the width is also capped to the gap between the hero's text blocks (see Portrait):
 *   lg: (container + gap) / 4 ≈ 25.5vw;  xl: container / 3, i.e. min(33.3vw, 480px) with a 1440px max.
 * Keep in step with the Tailwind classes on the hero <section>, the stage and the portrait wrapper.
 */
function portraitSizes(aspect: number) {
  const px = (n: number) => `${Math.round(n)}px`;
  const vh = (n: number) => `${Math.round(n * 10) / 10}vh`;
  const desktop = (share: number, cap: string) => {
    const k = aspect * share;
    return `min(max(${vh(k * 100)} - ${px(k * 112)}, ${px(k * 440)}), ${px(aspect * 736)}, ${cap})`;
  };
  return [
    `(min-width: 1280px) ${desktop(0.86, "33.3vw, 480px")}`,
    `(min-width: 1024px) ${desktop(0.8, "25.5vw")}`,
    `max(${vh(aspect * 0.92 * 48)}, ${px(aspect * 0.92 * 360)})`,
  ].join(", ");
}

/**
 * Cut-out portrait: the LCP element when present, so it's preloaded (high-priority <link> in <head>)
 * and served as AVIF/WebP at the width it renders. Only its bottom edge fades (see portrait-fade).
 * It sits above both marquee rows (z-10 over z-0), so the text always runs behind it.
 *
 * On desktop it never runs under the hero's text blocks: its width is capped to the free columns
 * between them (and it shrinks inside its box, anchored to the bottom).
 *   xl: both blocks span 4 of 12 columns. With --pad-x = 2 × --gap-x (true at every desktop width)
 *       the gap between them is exactly a third of the container, centred.
 *   lg: the left block spans 5 columns, so the gap is (container + gap) / 4, centred
 *       (container − 3 × gap) / 24 right of the middle; a left margin of twice that shifts it there
 *       (margin, not transform, because GSAP owns the transforms on these wrappers).
 */
function Portrait({ src, alt, width, height }: PortraitImage) {
  return (
    <div
      data-portrait-scroll
      className="absolute inset-x-0 bottom-0 z-10 flex h-[92%] justify-center lg:h-[80%] lg:max-h-[46rem] xl:h-[86%]"
    >
      <div
        data-portrait-mouse
        className="h-full lg:ml-[calc((min(100%,var(--max-w))-3*var(--gap-x))/12)] lg:max-w-[calc((min(100%,var(--max-w))+var(--gap-x))/4)] xl:ml-0 xl:max-w-[calc(min(100%,var(--max-w))/3)]"
      >
        <div data-portrait-reveal className="h-full">
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            preload
            fetchPriority="high"
            sizes={portraitSizes(width / height)}
            className="portrait-fade h-full w-auto max-w-none object-contain object-bottom lg:max-w-full"
          />
        </div>
      </div>
    </div>
  );
}

/** Fallback until a cut-out photo exists: outlined "DM", filled with the page colour so the marquee passes behind it. */
function Monogram() {
  return (
    <div
      data-portrait-scroll
      className="absolute inset-0 z-10 grid place-items-center lg:top-[4%] lg:bottom-[30%]"
    >
      <div data-portrait-mouse>
        <div data-portrait-reveal>
          <span
            aria-hidden="true"
            className="type-display text-outline block select-none text-[clamp(11rem,5rem+26vw,30rem)] leading-[0.8] font-black tracking-[-0.06em]"
          >
            {site.shortName}
          </span>
        </div>
      </div>
    </div>
  );
}

/**
 * Hero (§5.2). Server-rendered and fully visible from CSS alone at first paint; <HeroMotion> adds the
 * desktop first-visit entrance and parallax once GSAP has loaded.
 */
export function Hero() {
  const portrait = getPortrait();
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden pt-(--nav-h) lg:h-[calc(100svh-var(--infobar-h))] lg:min-h-[440px] lg:pt-0"
    >
      <BlueprintGrid
        className="lg:hidden"
        verticals={[0, 50, 100]}
        horizontals={["calc(var(--nav-h) + 6%)"]}
      />
      <BlueprintGrid
        className="hidden lg:block"
        verticals={[0, 33.333, 66.666, 100]}
        horizontals={["9%", "63%"]}
      />

      <div className="relative h-[48svh] min-h-[360px] lg:absolute lg:inset-0 lg:h-auto lg:min-h-0">
        {/* On short desktop windows the type shrinks with the viewport height, so both rows end above the
            text blocks (~290px of the hero, which starts 9% down): size ≈ (0.91 × hero − 290px) / 1.8,
            with hero = 100svh − 112px. Unchanged from 1440×900 up and on phones. */}
        <div className="absolute inset-x-0 top-1/2 z-0 -translate-y-1/2 text-giant lg:top-[9%] lg:translate-y-0 lg:text-[length:clamp(3.5rem,50.5svh_-_218px,var(--text-giant))]">
          <div data-row="0">
            <Marquee items={site.hero.marquee[0]} direction={-1} />
          </div>
          <div data-row="1">
            <Marquee items={site.hero.marquee[1]} direction={1} outline />
          </div>
        </div>

        {portrait ? <Portrait {...portrait} /> : <Monogram />}

        {/* Scroll cue in the bottom-right corner: in the page margin beside the email block, clear of
            the portrait, bottom-aligned with the text blocks. */}
        <div className="pointer-events-none absolute inset-x-0 bottom-[clamp(28px,4vh,48px)] z-20 hidden lg:block">
          <div className="container-x relative">
            <div className="absolute right-[calc(var(--pad-x)/2)] bottom-0 flex translate-x-1/2 flex-col items-center gap-3">
              <span data-hero-item className="type-label text-muted [writing-mode:vertical-rl]">
                {site.ui.scroll}
              </span>
              <span data-hero-item className="block h-12 w-px overflow-hidden bg-line">
                <span className="block h-full w-full animate-scroll-line bg-fg" />
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="container-x relative z-20 grid-12 items-end gap-y-8 pt-8 pb-12 lg:absolute lg:inset-x-0 lg:bottom-0 lg:pt-0 lg:pb-[clamp(28px,4vh,48px)]">
        <div className="col-span-12 lg:col-span-5 xl:col-span-4">
          <h1 id="hero-title" data-hero-item className="type-label flex flex-col gap-1">
            <span>{site.name}</span>
            <span className="text-muted">{site.role}</span>
          </h1>
          <p data-hero-pitch className="mt-4 max-w-[46ch] text-lead">
            {site.hero.pitch}
          </p>
          <div data-hero-item className="mt-7 flex flex-wrap items-center gap-3">
            <Magnetic>
              <ButtonLink href={site.hero.primaryCta.href} icon={<ArrowDownIcon className="size-3.5" />}>
                {site.hero.primaryCta.label}
              </ButtonLink>
            </Magnetic>
            <CvButton id="cv-hero" />
          </div>
        </div>

        <div className="col-span-12 flex flex-col items-start gap-4 lg:col-span-4 lg:col-start-9 lg:items-end">
          <div data-hero-item>
            <StatusBadge />
          </div>
          <div data-hero-item>
            <SocialLinks />
          </div>
          {available.email && (
            <div data-hero-item className="w-full lg:max-w-[340px]">
              <CopyEmail />
            </div>
          )}
        </div>
      </div>
      <HeroMotion />
    </section>
  );
}
