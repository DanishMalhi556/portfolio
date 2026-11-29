"use client";

import { Fragment, useRef } from "react";
import { MOTION_QUERY, gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

const normalize = (word: string) => word.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");

type Props = {
  text: string;
  /** Words (case/punctuation-insensitive) to set in the accent colour. */
  highlights?: string[];
  className?: string;
};

/** Paragraph whose words brighten (0.15 → 1) as it scrolls through the viewport. Full opacity without motion. */
export function ScrubText({ text, highlights = [], className }: Props) {
  const ref = useRef<HTMLParagraphElement>(null);
  const marked = new Set(highlights.map(normalize));
  const words = text.split(/\s+/);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_QUERY.ok, () => {
        gsap.fromTo(
          "[data-word]",
          { opacity: 0.15 },
          {
            opacity: 1,
            ease: "none",
            stagger: 0.08,
            scrollTrigger: { trigger: ref.current, start: "top 82%", end: "bottom 50%", scrub: true },
          },
        );
      });
    },
    { scope: ref },
  );

  return (
    <p ref={ref} className={className}>
      {words.map((word, i) => (
        <Fragment key={i}>
          <span data-word className={cn(marked.has(normalize(word)) && "text-accent")}>
            {word}
          </span>
          {i < words.length - 1 && " "}
        </Fragment>
      ))}
    </p>
  );
}
