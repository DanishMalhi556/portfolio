"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { EASE, MOTION_QUERY, gsap, loadSplitText, useGSAP } from "@/lib/gsap";

type Props = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  id?: string;
  delay?: number;
};

/** Lines slide up out of a mask on mount (SplitText, loaded on demand). Plain text without motion. */
export function SplitReveal({ children, as: Tag = "div", className, id, delay = 0.2 }: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    (_ctx, contextSafe) => {
      const el = ref.current;
      if (!el || !contextSafe) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_QUERY.ok, () => {
        let alive = true;
        gsap.set(el, { opacity: 0 });
        const run = contextSafe((SplitText: Awaited<ReturnType<typeof loadSplitText>>) => {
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
        loadSplitText()
          .then((SplitText) => alive && run(SplitText))
          .catch(() => gsap.set(el, { opacity: 1 }));
        return () => {
          alive = false;
        };
      });
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} id={id} className={className}>
      {children}
    </Tag>
  );
}
