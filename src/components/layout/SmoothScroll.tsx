"use client";

import { useEffect } from "react";
import type Lenis from "lenis";
import { lenisStore } from "@/hooks/useLenis";
import { useFinePointer, useReducedMotion } from "@/hooks/useReducedMotion";
import { loadGsap } from "@/lib/gsap-loader";
import { whenIdle } from "@/lib/schedule";

/**
 * Lenis smooth scrolling for mouse/trackpad users, loaded with GSAP when the main thread is idle.
 * Touch devices keep native scrolling (Lenis doesn't smooth touch anyway) and never download it;
 * there, CSS scroll-behavior handles same-page anchors.
 */
export function SmoothScroll() {
  const reduced = useReducedMotion();
  const fine = useFinePointer();

  useEffect(() => {
    if (reduced || !fine) return;

    let lenis: Lenis | null = null;
    let cancelled = false;
    let removeTick = () => {};

    // Same-page #hash links (incl. "/#section" on the home page): smooth scroll, then move focus.
    const onClick = (e: MouseEvent) => {
      if (!lenis) return;
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest<HTMLAnchorElement>("a[href]");
      if (!link || (link.target && link.target !== "_self")) return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname !== window.location.pathname || !url.hash)
        return;

      const id = decodeURIComponent(url.hash.slice(1));
      e.preventDefault();
      if (id === "top") {
        lenis.scrollTo(0, { force: true });
        history.pushState(null, "", window.location.pathname);
        return;
      }
      const target = document.getElementById(id);
      if (!target) return;
      lenis.scrollTo(target, { force: true });
      history.pushState(null, "", `#${id}`);
      if (target.hasAttribute("tabindex")) target.focus({ preventScroll: true });
    };

    const cancelIdle = whenIdle(() => {
      Promise.all([import("lenis"), loadGsap()]).then(
        ([{ default: LenisClass }, { gsap, ScrollTrigger }]) => {
          if (cancelled) return;
          lenis = new LenisClass({ lerp: 0.1, autoRaf: false });
          lenis.on("scroll", ScrollTrigger.update);
          const tick = (time: number) => lenis?.raf(time * 1000);
          gsap.ticker.add(tick);
          gsap.ticker.lagSmoothing(0);
          removeTick = () => {
            gsap.ticker.remove(tick);
            gsap.ticker.lagSmoothing(500, 33);
          };
          document.addEventListener("click", onClick);
          lenisStore.set(lenis);
        },
      );
    });

    return () => {
      cancelled = true;
      cancelIdle();
      document.removeEventListener("click", onClick);
      removeTick();
      lenis?.destroy();
      lenisStore.set(null);
    };
  }, [reduced, fine]);

  return null;
}
