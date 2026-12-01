"use client";

import { useRef, type ReactNode } from "react";
import { useGsap } from "@/hooks/useGsap";
import { isCovered } from "@/lib/page-transition";
import { cn } from "@/lib/utils";

const motionOk = () => window.matchMedia("(prefers-reduced-motion: no-preference)").matches;

/**
 * Media that wipes up into view (clip-path) while easing from 1.2× scale. Runs only where hiding it
 * can't be seen: below the fold, or under the page-transition overlay. Static without motion.
 */
export function ClipReveal({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGsap(
    ({ gsap }) => {
      const el = ref.current;
      if (!el) return;
      const belowFold = el.getBoundingClientRect().top > window.innerHeight;
      if (!belowFold && !isCovered()) return;
      const scrollTrigger = { trigger: el, start: "top 90%", once: true };
      gsap.fromTo(
        el,
        { clipPath: "inset(100% 0% 0% 0%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: "expo.out", scrollTrigger },
      );
      gsap.fromTo(
        "[data-clip-inner]",
        { scale: 1.2 },
        { scale: 1, duration: 1.6, ease: "expo.out", scrollTrigger },
      );
    },
    [],
    { scope: ref, enabled: motionOk },
  );

  return (
    <div ref={ref} className={cn("relative overflow-hidden", className)}>
      <div data-clip-inner className="absolute inset-0">
        {children}
      </div>
    </div>
  );
}
