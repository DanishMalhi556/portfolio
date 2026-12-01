"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { useGsap } from "@/hooks/useGsap";
import { EASE } from "@/lib/motion";
import { isCovered } from "@/lib/page-transition";

type Props = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  id?: string;
  delay?: number;
};

const motionOk = () => window.matchMedia("(prefers-reduced-motion: no-preference)").matches;

/**
 * Lines slide up out of a mask — only when arriving via a page transition (hidden under the overlay).
 * On a direct load the text is simply visible at first paint (no flash, no LCP delay).
 */
export function SplitReveal({ children, as: Tag = "div", className, id, delay = 0.2 }: Props) {
  const ref = useRef<HTMLElement>(null);

  useGsap(
    ({ gsap, loadSplitText }, ctx) => {
      const el = ref.current;
      if (!el) return;
      let alive = true;
      gsap.set(el, { opacity: 0 });
      loadSplitText()
        .then((SplitText) => {
          if (!alive) return;
          ctx.add(() => {
            gsap.set(el, { opacity: 1 });
            SplitText.create(el, {
              type: "lines",
              mask: "lines",
              aria: "none",
              autoSplit: true,
              onSplit: (self) =>
                gsap.from(self.lines, {
                  yPercent: 105,
                  duration: 1.1,
                  stagger: 0.08,
                  ease: EASE.reveal,
                  delay,
                }),
            });
          });
        })
        .catch(() => gsap.set(el, { opacity: 1 }));
      return () => {
        alive = false;
      };
    },
    [delay],
    { scope: ref, enabled: () => isCovered() && motionOk() },
  );

  return (
    <Tag ref={ref} id={id} className={className}>
      {children}
    </Tag>
  );
}
