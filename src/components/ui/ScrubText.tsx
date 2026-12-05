import { Fragment } from "react";
import { cn } from "@/lib/utils";

const normalize = (word: string) => word.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");

type Props = {
  text: string;
  /** Words or phrases (case/punctuation-insensitive), e.g. "AI" or "end to end", set in the accent colour. */
  highlights?: string[];
  className?: string;
};

/** Indices of the words covered by any highlight phrase (matched word-for-word, in order). */
function highlighted(words: string[], highlights: string[]) {
  const tokens = words.map(normalize);
  const marked = new Set<number>();
  for (const phrase of highlights) {
    const parts = phrase.split(/\s+/).map(normalize).filter(Boolean);
    if (!parts.length) continue;
    for (let i = 0; i + parts.length <= tokens.length; i++) {
      if (parts.every((part, j) => tokens[i + j] === part)) parts.forEach((_, j) => marked.add(i + j));
    }
  }
  return marked;
}

/** Paragraph whose words brighten as it scrolls through the viewport (deferred effect: data-fx="scrub"). */
export function ScrubText({ text, highlights = [], className }: Props) {
  const words = text.split(/\s+/);
  const marked = highlighted(words, highlights);
  return (
    <p data-fx="scrub" className={className}>
      {words.map((word, i) => (
        <Fragment key={i}>
          <span data-fx-word className={cn(marked.has(i) && "text-accent")}>
            {word}
          </span>
          {i < words.length - 1 && " "}
        </Fragment>
      ))}
    </p>
  );
}
