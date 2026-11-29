"use client";

import { useId } from "react";
import { Download } from "lucide-react";
import { site } from "@/content/site";
import { available } from "@/lib/content";
import { cn } from "@/lib/utils";
import { ButtonFill, buttonClass } from "./Button";
import { useToast } from "./Toast";

type Props = {
  variant?: "button" | "inline";
  label?: string;
  className?: string;
};

/** Downloads the CV, or — while the PDF is still a TODO_* placeholder — a disabled control with a "coming soon" tooltip. */
export function CvButton({ variant = "button", label, className }: Props) {
  const tipId = useId();
  const toast = useToast();
  const text = label ?? (variant === "button" ? site.cv.label : site.cv.short);
  const icon = <Download aria-hidden="true" className="size-3.5" strokeWidth={1.75} />;

  if (available.cv) {
    return variant === "button" ? (
      <a href={site.cv.href} download className={buttonClass("outline", className)}>
        <ButtonFill variant="outline" />
        <span>{text}</span>
        {icon}
      </a>
    ) : (
      <a href={site.cv.href} download className={cn("link-underline", className)}>
        {text} ↓
      </a>
    );
  }

  return (
    <span className={cn("group/cv relative inline-flex", variant === "button" && "w-full sm:w-auto")}>
      <button
        type="button"
        aria-disabled="true"
        aria-describedby={tipId}
        onClick={() => toast(site.cv.comingSoon)}
        className={cn(
          "cursor-not-allowed",
          variant === "button"
            ? "inline-flex h-12 w-full items-center justify-center gap-3 rounded-[2px] border border-line px-6 type-label text-muted sm:w-auto"
            : "text-muted [text-transform:inherit] [letter-spacing:inherit]",
          className,
        )}
      >
        <span>{variant === "button" ? text : `${text} ↓`}</span>
        {variant === "button" && icon}
      </button>
      <span
        role="tooltip"
        id={tipId}
        className="type-label pointer-events-none absolute bottom-[calc(100%+8px)] left-1/2 z-30 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-[2px] bg-fg px-2.5 py-1.5 text-[0.6875rem] text-bg opacity-0 transition duration-200 group-focus-within/cv:translate-y-0 group-focus-within/cv:opacity-100 group-hover/cv:translate-y-0 group-hover/cv:opacity-100"
      >
        {site.cv.comingSoon}
      </span>
    </span>
  );
}
