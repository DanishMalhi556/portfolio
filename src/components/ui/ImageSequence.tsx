"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import type { SequenceConfig } from "@/lib/image-sequence";
import { whenNear } from "@/lib/schedule";

type NetworkInfo = { saveData?: boolean; effectiveType?: string };

function isLowEnd() {
  const nav = navigator as Navigator & { connection?: NetworkInfo; deviceMemory?: number };
  return Boolean(
    nav.connection?.saveData ||
    /(^|-)2g$/.test(nav.connection?.effectiveType ?? "") ||
    (nav.deviceMemory !== undefined && nav.deviceMemory <= 2) ||
    (nav.hardwareConcurrency !== undefined && nav.hardwareConcurrency <= 2),
  );
}

/**
 * Upgrades the surrounding [data-seq] section to the scroll-scrubbed canvas. The engine is loaded on
 * demand; reduced motion, low-end devices and missing frames keep the static layout.
 */
export function ImageSequence(config: SequenceConfig) {
  const marker = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();
  const { dir, frames, ext, digits, focusX } = config;

  useEffect(() => {
    const section = marker.current?.closest<HTMLElement>("[data-seq]");
    if (!section || reduced || isLowEnd()) return;

    let cleanup: (() => void) | undefined;
    let cancelled = false;
    // Nothing (engine or frames) is fetched until the section is within ~half a screen.
    const cancelNear = whenNear(
      section,
      () =>
        import("@/lib/image-sequence").then(({ startSequence }) => {
          if (!cancelled) cleanup = startSequence(section, { dir, frames, ext, digits, focusX });
        }),
      "50% 0px",
    );
    return () => {
      cancelled = true;
      cancelNear();
      cleanup?.();
    };
  }, [reduced, dir, frames, ext, digits, focusX]);

  return <span ref={marker} hidden />;
}
