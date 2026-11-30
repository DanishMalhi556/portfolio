"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { site } from "@/content/site";
import { lenisStore } from "@/hooks/useLenis";
import { ScrollTrigger } from "@/lib/gsap";
import { isCovered, registerOverlay, reveal } from "@/lib/page-transition";

/** Full-screen panel that wipes in before a route change and out once the new page has rendered. */
export function PageTransition() {
  const overlay = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const previous = useRef(pathname);

  useEffect(() => {
    registerOverlay(overlay.current);
    return () => registerOverlay(null);
  }, []);

  useEffect(() => {
    if (previous.current === pathname) return;
    previous.current = pathname;
    // New route rendered: jump to the top (or the #hash target), re-measure triggers, then reveal.
    const hashTarget = window.location.hash ? document.getElementById(window.location.hash.slice(1)) : null;
    const lenis = lenisStore.get();
    if (lenis) {
      lenis.resize(); // the new page has a different height; don't clamp to the old one
      lenis.scrollTo(hashTarget ?? 0, { immediate: true, force: true });
    } else if (hashTarget) hashTarget.scrollIntoView();
    else window.scrollTo(0, 0);

    const raf = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
      if (isCovered()) reveal();
    });
    return () => cancelAnimationFrame(raf);
  }, [pathname]);

  return (
    <div
      ref={overlay}
      aria-hidden="true"
      className="pointer-events-none invisible fixed inset-0 z-[8000] grid scale-y-0 place-items-center bg-fg text-bg"
    >
      <span className="type-display text-4xl">{site.shortName}</span>
    </div>
  );
}
