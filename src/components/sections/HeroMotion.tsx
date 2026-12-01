"use client";

import { useRef } from "react";
import { useGsap } from "@/hooks/useGsap";
import { introStore, introWillPlay } from "@/lib/intro";
import { EASE, MOTION_QUERY } from "@/lib/motion";

const MOUSE_QUERY = `${MOTION_QUERY.ok} and (hover: hover) and (pointer: fine)`;
const MOUSE_RANGE = 12;

/** Motion for the server-rendered hero: desktop first-visit entrance + scroll/mouse parallax (idle). */
export function HeroMotion() {
  const marker = useRef<HTMLSpanElement>(null);
  const section = () => marker.current?.closest("section") ?? null;

  // Parallax isn't needed for first paint: set it up when the main thread is idle.
  useGsap(
    ({ gsap }) => {
      const root = section();
      if (!root) return;
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();

      mm.add(MOTION_QUERY.ok, () => {
        const scrollTrigger = { trigger: root, start: "top top", end: "bottom top", scrub: true };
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
    },
    [],
    { when: "idle" },
  );

  // Entrance: desktop first visit only, played as the preloader lifts. Everyone else sees the static hero.
  useGsap(
    ({ gsap, loadSplitText }, ctx) => {
      const root = section();
      // If GSAP arrived after the preloader already lifted, keep the hero static rather than flash it.
      if (!root || introStore.get() === "done") return;
      const q = gsap.utils.selector(root);
      const rows = q("[data-row]");
      const reveal = q("[data-portrait-reveal]");
      const items = q("[data-hero-item]");
      const pitch = q("[data-hero-pitch]");

      // Transform-only for the big elements: they stay painted under the preloader, so LCP is the first paint.
      gsap.set(rows, { yPercent: 60 });
      gsap.set(reveal, { yPercent: 18, scale: 0.92 });
      gsap.set([...items, ...pitch], { opacity: 0 });
      gsap.set(items, { y: 24 });

      const splitText = loadSplitText();
      let alive = true;

      const play = () =>
        ctx.add(() => {
          const start = performance.now();
          gsap
            .timeline({ defaults: { ease: EASE.reveal } })
            .to(rows, { yPercent: 0, duration: 1.3, stagger: 0.12, ease: "expo.out" }, 0)
            .to(reveal, { yPercent: 0, scale: 1, duration: 1.4, ease: "expo.out" }, 0.1)
            .to(items, { y: 0, opacity: 1, duration: 0.9, stagger: 0.07 }, 0.4);

          splitText
            .then((SplitText) => {
              if (!alive) return;
              const delay = Math.max(0, 0.45 - (performance.now() - start) / 1000);
              ctx.add(() => {
                gsap.set(pitch, { opacity: 1 });
                SplitText.create(pitch, {
                  type: "lines",
                  mask: "lines",
                  aria: "none",
                  autoSplit: true,
                  onSplit: (self) =>
                    gsap.from(self.lines, {
                      yPercent: 100,
                      duration: 1,
                      stagger: 0.08,
                      ease: EASE.reveal,
                      delay,
                    }),
                });
              });
            })
            .catch(() => {
              if (alive) ctx.add(() => gsap.to(pitch, { opacity: 1, duration: 0.6 }));
            });
        });

      const unsubscribe = introStore.subscribe(() => {
        if (introStore.get() !== "done") return;
        unsubscribe();
        play();
      });
      return () => {
        alive = false;
        unsubscribe();
      };
    },
    [],
    { enabled: introWillPlay },
  );

  return <span ref={marker} hidden />;
}
