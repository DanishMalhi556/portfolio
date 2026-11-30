"use client";

import { useRef, type ReactNode } from "react";
import { MOTION_QUERY, gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

/** Media that wipes up into view (clip-path) while easing from 1.2× scale. Static without motion. */
export function ClipReveal({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_QUERY.ok, () => {
        const scrollTrigger = { trigger: ref.current, start: "top 90%", once: true };
        gsap.fromTo(
          ref.current,
          { clipPath: "inset(100% 0% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: "expo.out", scrollTrigger },
        );
        gsap.fromTo(
          "[data-clip-inner]",
          { scale: 1.2 },
          { scale: 1, duration: 1.6, ease: "expo.out", scrollTrigger },
        );
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={cn("relative overflow-hidden", className)}>
      <div data-clip-inner className="absolute inset-0">
        {children}
      </div>
    </div>
  );
}
