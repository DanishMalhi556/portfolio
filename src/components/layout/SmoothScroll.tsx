"use client";

import { useEffect } from "react";
import type Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { lenisStore } from "@/hooks/useLenis";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function SmoothScroll() {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;

    let lenis: Lenis | null = null;
    let cancelled = false;
    const tick = (time: number) => lenis?.raf(time * 1000);

    // Same-page anchors: smooth scroll, then move focus so keyboard users land in the right place.
    const onClick = (e: MouseEvent) => {
      if (!lenis) return;
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!link) return;

      const id = decodeURIComponent(link.hash.slice(1));
      if (!id || id === "top") {
        e.preventDefault();
        lenis.scrollTo(0, { force: true });
        history.pushState(null, "", window.location.pathname);
        return;
      }

      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target, { force: true });
      history.pushState(null, "", `#${id}`);
      if (target.hasAttribute("tabindex")) target.focus({ preventScroll: true });
    };

    // Lenis isn't needed for first paint, so it loads after hydration.
    import("lenis").then(({ default: LenisClass }) => {
      if (cancelled) return;
      lenis = new LenisClass({ lerp: 0.1, autoRaf: false });
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      document.addEventListener("click", onClick);
      lenisStore.set(lenis);
      ScrollTrigger.refresh();
    });

    return () => {
      cancelled = true;
      document.removeEventListener("click", onClick);
      gsap.ticker.remove(tick);
      gsap.ticker.lagSmoothing(500, 33);
      lenis?.destroy();
      lenisStore.set(null);
    };
  }, [reduced]);

  return null;
}
