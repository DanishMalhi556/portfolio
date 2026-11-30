"use client";

import Image from "next/image";
import { useRef } from "react";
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
import { EASE, MOTION_QUERY, gsap, loadSplitText, useGSAP } from "@/lib/gsap";
import { introStore, introWillPlay } from "@/lib/intro";
import { whenIdle } from "@/lib/schedule";

const MOUSE_QUERY = `${MOTION_QUERY.ok} and (hover: hover) and (pointer: fine)`;
const MOUSE_RANGE = 12;

function Portrait() {
  const { src, alt, width, height } = site.hero.portrait;
  return (
    <div
      data-portrait-scroll
      className="absolute inset-x-0 bottom-0 z-10 flex h-[92%] justify-center lg:h-[80%] xl:h-[86%]"
    >
      <div data-portrait-mouse className="h-full">
        <div data-portrait-reveal className="h-full">
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            priority
            sizes="(min-width: 1024px) 36vw, 80vw"
            className="h-full w-auto max-w-none object-contain object-bottom"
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

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    (_context, contextSafe) => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();
      if (!contextSafe) return;

      // Parallax isn't needed for first paint: set it up when the main thread is idle.
      const setupParallax = contextSafe(() => {
        mm.add(MOTION_QUERY.ok, () => {
          const scrollTrigger = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
          gsap.to(q("[data-portrait-scroll]"), { yPercent: 10, ease: "none", scrollTrigger });
          gsap.to(q("[data-row='0']"), { xPercent: -5, ease: "none", scrollTrigger });
          gsap.to(q("[data-row='1']"), { xPercent: 5, ease: "none", scrollTrigger });
        });

        mm.add(MOUSE_QUERY, () => {
          const target = q("[data-portrait-mouse]")[0];
          if (!target) return;
          const xTo = gsap.quickTo(target, "x", { duration: 1.1, ease: "power3.out" });
          const yTo = gsap.quickTo(target, "y", { duration: 1.1, ease: "power3.out" });
          const move = (e: PointerEvent) => {
            xTo((e.clientX / window.innerWidth - 0.5) * 2 * MOUSE_RANGE);
            yTo((e.clientY / window.innerHeight - 0.5) * 2 * MOUSE_RANGE);
          };
          window.addEventListener("pointermove", move);
          return () => window.removeEventListener("pointermove", move);
        });
      });
      const cancelIdle = whenIdle(setupParallax);

      // Entrance only on the first visit, played as the preloader lifts. Returning visitors see it static.
      if (!introWillPlay()) return cancelIdle;

      const rows = q("[data-row]");
      const reveal = q("[data-portrait-reveal]");
      const items = q("[data-hero-item]");
      const pitch = q("[data-hero-pitch]");
      // Transform-only for the big elements: they stay painted under the preloader, so LCP is the first paint.
      gsap.set(rows, { yPercent: 60 });
      gsap.set(reveal, { yPercent: 18, scale: 0.92 });
      gsap.set([...items, ...pitch], { opacity: 0 });
      gsap.set(items, { y: 24 });

      // SplitText is fetched while the preloader runs, so it's ready when the entrance starts.
      const splitText = loadSplitText();
      let alive = true;

      const revealPitch = contextSafe((SplitText: Awaited<typeof splitText>, delay: number) => {
        gsap.set(pitch, { opacity: 1 });
        SplitText.create(pitch, {
          type: "lines",
          mask: "lines",
          aria: "none",
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.lines, { yPercent: 100, duration: 1, stagger: 0.08, ease: EASE.reveal, delay }),
        });
      });

      const play = contextSafe(() => {
        const start = performance.now();
        gsap
          .timeline({ defaults: { ease: EASE.reveal } })
          .to(rows, { yPercent: 0, duration: 1.3, stagger: 0.12, ease: "expo.out" }, 0)
          .to(reveal, { yPercent: 0, scale: 1, duration: 1.4, ease: "expo.out" }, 0.1)
          .to(items, { y: 0, opacity: 1, duration: 0.9, stagger: 0.07 }, 0.4);

        splitText
          .then((SplitText) => {
            if (alive) revealPitch(SplitText, Math.max(0, 0.45 - (performance.now() - start) / 1000));
          })
          .catch(() => {
            if (alive) gsap.to(pitch, { opacity: 1, duration: 0.6 });
          });
      });

      if (introStore.get() === "done") {
        play();
        return () => {
          alive = false;
          cancelIdle();
        };
      }
      const unsubscribe = introStore.subscribe(() => {
        if (introStore.get() !== "done") return;
        unsubscribe();
        play();
      });
      return () => {
        alive = false;
        unsubscribe();
        cancelIdle();
      };
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden pt-(--nav-h) lg:h-[calc(100svh-var(--infobar-h))] lg:min-h-[680px] lg:pt-0"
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
        <div className="absolute inset-x-0 top-1/2 z-0 -translate-y-1/2 text-giant lg:top-[9%] lg:translate-y-0">
          <div data-row="0">
            <Marquee items={site.hero.marquee[0]} direction={-1} />
          </div>
          <div data-row="1">
            <Marquee items={site.hero.marquee[1]} direction={1} outline />
          </div>
        </div>

        {available.portrait ? <Portrait /> : <Monogram />}

        <div className="absolute bottom-[clamp(28px,4vh,48px)] left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-3 lg:flex">
          <span data-hero-item className="type-label text-muted">
            {site.ui.scroll}
          </span>
          <span data-hero-item className="block h-12 w-px overflow-hidden bg-line">
            <span className="block h-full w-full animate-scroll-line bg-fg" />
          </span>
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
            <CvButton />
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
    </section>
  );
}
