"use client";

import { useRef } from "react";
import { MOTION_QUERY, gsap, useGSAP } from "@/lib/gsap";

type Props = {
  value: number;
  suffix?: string;
  className?: string;
};

/** Counts from 0 to `value` when scrolled into view. Server-rendered with the final value. */
export function CountUp({ value, suffix = "", className }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const final = `${value}${suffix}`;

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_QUERY.ok, () => {
        const counter = { n: 0 };
        el.textContent = `0${suffix}`;
        gsap.to(counter, {
          n: value,
          duration: 1.6,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
          onUpdate: () => {
            el.textContent = `${Math.round(counter.n)}${suffix}`;
          },
        });
        return () => {
          el.textContent = final;
        };
      });
    },
    { scope: ref },
  );

  return (
    <span className={className}>
      <span className="sr-only">{final}</span>
      <span ref={ref} aria-hidden="true">
        {final}
      </span>
    </span>
  );
}
