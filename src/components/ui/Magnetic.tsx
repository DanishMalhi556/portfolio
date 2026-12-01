"use client";

import { useRef, type ReactNode } from "react";
import { useGsap } from "@/hooks/useGsap";
import { cn } from "@/lib/utils";

const QUERY = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

type Props = {
  children: ReactNode;
  strength?: number;
  className?: string;
};

/** Pulls its child toward the cursor while hovered, then springs back. Desktop + motion-OK only. */
export function Magnetic({ children, strength = 0.3, className }: Props) {
  const ref = useRef<HTMLSpanElement>(null);

  // GSAP is only loaded (when idle) on devices where the effect can run.
  useGsap(
    ({ gsap }) => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(QUERY, () => {
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          const cx = r.left + r.width / 2 - Number(gsap.getProperty(el, "x"));
          const cy = r.top + r.height / 2 - Number(gsap.getProperty(el, "y"));
          gsap.to(el, {
            x: (e.clientX - cx) * strength,
            y: (e.clientY - cy) * strength,
            duration: 0.5,
            ease: "power3.out",
            overwrite: true,
          });
        };
        const leave = () =>
          gsap.to(el, { x: 0, y: 0, duration: 1, ease: "elastic.out(1, 0.35)", overwrite: true });

        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", leave);
        return () => {
          el.removeEventListener("pointermove", move);
          el.removeEventListener("pointerleave", leave);
        };
      });
    },
    [strength],
    { scope: ref, when: "idle", enabled: () => window.matchMedia(QUERY).matches },
  );

  return (
    <span ref={ref} className={cn("inline-flex will-change-transform", className)}>
      {children}
    </span>
  );
}
