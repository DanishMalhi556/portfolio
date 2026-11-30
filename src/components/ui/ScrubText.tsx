import { Fragment } from "react";
import { cn } from "@/lib/utils";

const normalize = (word: string) => word.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");

type Props = {
  text: string;
  /** Words (case/punctuation-insensitive) to set in the accent colour. */
  highlights?: string[];
  className?: string;
};

/** Paragraph whose words brighten as it scrolls through the viewport (deferred effect: data-fx="scrub"). */
export function ScrubText({ text, highlights = [], className }: Props) {
  const marked = new Set(highlights.map(normalize));
  const words = text.split(/\s+/);
  return (
    <p data-fx="scrub" className={className}>
      {words.map((word, i) => (
        <Fragment key={i}>
          <span data-fx-word className={cn(marked.has(normalize(word)) && "text-accent")}>
            {word}
          </span>
          {i < words.length - 1 && " "}
        </Fragment>
      ))}
    </p>
  );
}
