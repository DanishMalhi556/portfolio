"use client";

import { useRef } from "react";
import type { SectionMeta } from "@/content/types";
import { EASE, MOTION_QUERY, gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

export function SectionHeader({ meta, className }: { meta: SectionMeta; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_QUERY.ok, () => {
        const scrollTrigger = { trigger: ref.current, start: "top 88%", once: true };
        gsap.from("[data-rule]", { scaleX: 0, duration: 1.4, ease: EASE.overlay, scrollTrigger });
        gsap.from("[data-label]", { yPercent: 110, duration: 0.9, ease: EASE.reveal, scrollTrigger });
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={cn("flex flex-col gap-3", className)}>
      <h2 id={`${meta.id}-title`} className="overflow-hidden">
        <span data-label className="type-label block text-muted">
          {meta.index ? `${meta.index} — ${meta.label}` : meta.label}
        </span>
      </h2>
      <span data-rule className="block h-px w-full origin-left bg-line" />
    </div>
  );
}
