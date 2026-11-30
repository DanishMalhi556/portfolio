"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { whenIdle } from "@/lib/schedule";

/** Loads the shared scroll-effects module after hydration and re-applies it on every route. */
export function ScrollEffects() {
  const pathname = usePathname();

  useEffect(() => {
    let cleanup: (() => void) | undefined;
    let cancelled = false;
    const cancelIdle = whenIdle(() =>
      import("@/lib/scroll-effects").then(({ applyScrollEffectsInChunks }) => {
        if (!cancelled) cleanup = applyScrollEffectsInChunks();
      }),
    );
    return () => {
      cancelled = true;
      cancelIdle();
      cleanup?.();
    };
  }, [pathname]);

  return null;
}
