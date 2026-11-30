"use client";

import { useEffect, useRef } from "react";
import { whenIdle } from "@/lib/schedule";

/** Loads the Work section's filter + preview behaviour once the page is interactive. */
export function WorkEnhancer() {
  const marker = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = marker.current?.closest<HTMLElement>("section")?.querySelector<HTMLElement>("[data-work]");
    if (!root) return;
    let cleanup: (() => void) | undefined;
    let cancelled = false;
    const cancelIdle = whenIdle(() =>
      import("@/lib/work-interactions").then(({ enhanceWork }) => {
        if (!cancelled) cleanup = enhanceWork(root);
      }),
    );
    return () => {
      cancelled = true;
      cancelIdle();
      cleanup?.();
    };
  }, []);

  return <span ref={marker} hidden />;
}
