"use client";

import { useRef, type ReactNode } from "react";
import { useGsap } from "@/hooks/useGsap";

/** Horizontal gallery pinned and scrubbed by vertical scroll on desktop; a plain stack elsewhere. */
export function Gallery({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGsap(
    ({ gsap }) => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const el = track.current;
        if (!el) return;
        const distance = () => Math.max(0, el.scrollWidth - window.innerWidth);
        gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });
      });
    },
    [],
    { scope: root, when: "idle" },
  );

  return (
    <div ref={root} className="overflow-hidden lg:flex lg:h-svh lg:items-center">
      <div
        ref={track}
        className="container-x flex flex-col gap-6 lg:w-max lg:max-w-none lg:flex-row lg:gap-8 lg:pr-[var(--pad-x)]"
      >
        {children}
      </div>
    </div>
  );
}
