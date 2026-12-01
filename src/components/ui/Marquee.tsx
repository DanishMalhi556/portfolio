"use client";

import { useRef } from "react";
import { useGsap } from "@/hooks/useGsap";
import { MOTION_QUERY } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { Star } from "./Star";

type Props = {
  items: string[];
  /** -1 scrolls left, 1 scrolls right. */
  direction?: -1 | 1;
  /** Base speed in px per second. */
  speed?: number;
  outline?: boolean;
  className?: string;
};

/**
 * Infinite marquee. Speed is boosted by scroll velocity, the loop pauses while off-screen,
 * and it renders static for reduced motion. Purely decorative (aria-hidden).
 */
export function Marquee({ items, direction = -1, speed = 70, outline = false, className }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  // The loop starts once the main thread is idle (GSAP loads then), keeping it off the load path.
  useGsap(
    ({ gsap, ScrollTrigger }) => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_QUERY.ok, () => {
        const el = track.current;
        const wrap = root.current;
        if (!el || !wrap) return;

        let copyWidth = el.scrollWidth / 2;
        let x = 0;
        let boost = 0;
        let rate = 1;
        let visible = true;

        const setX = gsap.quickSetter(el, "x", "px");
        const ro = new ResizeObserver(() => (copyWidth = el.scrollWidth / 2));
        ro.observe(el);
        const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting), {
          rootMargin: "120px",
        });
        io.observe(wrap);

        const st = ScrollTrigger.create({
          trigger: wrap,
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => (boost = Math.min(Math.abs(self.getVelocity()) / 250, 8)),
        });

        const tick = (_time: number, deltaMs: number) => {
          if (!visible || !copyWidth) return;
          rate += (1 + boost - rate) * 0.08;
          boost *= 0.9;
          x = gsap.utils.wrap(-copyWidth, 0, x + direction * speed * rate * (deltaMs / 1000));
          setX(x);
        };
        gsap.ticker.add(tick);

        return () => {
          gsap.ticker.remove(tick);
          ro.disconnect();
          io.disconnect();
          st.kill();
        };
      });
    },
    [direction, speed],
    { scope: root, when: "idle" },
  );

  return (
    <div ref={root} aria-hidden="true" className={cn("overflow-hidden", className)}>
      <div ref={track} className="flex w-max will-change-transform">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {items.map((item, i) => (
              <span key={i} className="flex items-center">
                <span
                  className={cn(
                    "type-display whitespace-nowrap px-[0.14em] uppercase",
                    outline && "text-outline",
                  )}
                >
                  {item}
                </span>
                <Star className="size-[0.3em] shrink-0 text-accent" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
