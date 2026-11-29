"use client";

import { useId } from "react";
import { useTheme } from "next-themes";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

const RAYS = [0, 45, 90, 135, 180, 225, 270, 315];

// Pure CSS morph keyed off the `.dark` class, so server and client markup always match.
export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const maskId = `moon-${useId().replace(/[^\w-]/g, "")}`;

  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      aria-label={site.ui.themeToggle}
      className={cn(
        "grid size-10 place-items-center rounded-full border border-line text-fg transition-colors hover:border-fg",
        className,
      )}
    >
      <svg viewBox="0 0 24 24" className="size-[18px] overflow-visible" aria-hidden="true">
        <mask id={maskId}>
          <rect x="-4" y="-4" width="32" height="32" fill="white" />
          <circle
            cx="17"
            cy="7"
            r="7"
            fill="black"
            className="translate-x-[11px] -translate-y-[11px] transition-[translate] duration-500 ease-reveal dark:translate-x-0 dark:translate-y-0"
          />
        </mask>
        <circle
          cx="12"
          cy="12"
          r="9"
          fill="currentColor"
          mask={`url(#${maskId})`}
          className="origin-center scale-[0.5] transition-[scale] duration-500 ease-reveal dark:scale-100"
        />
        <g
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          className="origin-center transition-[scale,rotate,opacity] duration-500 ease-reveal dark:scale-50 dark:rotate-90 dark:opacity-0"
        >
          {RAYS.map((deg) => (
            <line key={deg} x1="12" y1="1.5" x2="12" y2="3.5" transform={`rotate(${deg} 12 12)`} />
          ))}
        </g>
      </svg>
    </button>
  );
}
