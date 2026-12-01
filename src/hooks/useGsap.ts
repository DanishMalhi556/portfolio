"use client";

import { useEffect, type DependencyList, type RefObject } from "react";
import { loadGsap, type GsapModule } from "@/lib/gsap-loader";
import { whenIdle } from "@/lib/schedule";

type Setup = (gsap: GsapModule, context: gsap.Context) => void | (() => void);

/**
 * Runs GSAP code after first paint: loads GSAP (now, or when idle), then calls `setup` inside a
 * gsap.context scoped to `scope`, reverting everything on unmount or when `deps` change.
 * Use `context.add(fn)` for animations created later (in callbacks) so they're reverted too.
 */
export function useGsap(
  setup: Setup,
  deps: DependencyList,
  {
    scope,
    when = "now",
    enabled,
  }: { scope?: RefObject<Element | null>; when?: "now" | "idle"; enabled?: () => boolean } = {},
) {
  useEffect(() => {
    // Checked in the effect (client only); when false, GSAP isn't even loaded.
    if (enabled && !enabled()) return;
    let ctx: gsap.Context | undefined;
    let cancelled = false;
    const start = () => {
      loadGsap().then((mod) => {
        if (cancelled) return;
        ctx = mod.gsap.context((self) => setup(mod, self), scope?.current ?? undefined);
      });
    };
    const cancelIdle = when === "idle" ? whenIdle(start) : (start(), () => {});
    return () => {
      cancelled = true;
      cancelIdle();
      ctx?.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
