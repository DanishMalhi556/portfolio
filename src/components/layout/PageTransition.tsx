"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { site } from "@/content/site";
import { lenisStore } from "@/hooks/useLenis";
import { gsapIfLoaded } from "@/lib/gsap-loader";
import { coverThen, isCovered, registerOverlay, reveal } from "@/lib/page-transition";

/** Returns the internal URL an <a> click should route client-side, or null to leave it to the browser. */
function internalTarget(e: MouseEvent | PointerEvent | FocusEvent, checkModifiers: boolean) {
  const link = (e.target as Element | null)?.closest?.<HTMLAnchorElement>("a[href]");
  if (!link) return null;
  if ((link.target && link.target !== "_self") || link.hasAttribute("download")) return null;
  if (checkModifiers && e instanceof MouseEvent) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return null;
  }
  const url = new URL(link.href, window.location.href);
  if (url.origin !== window.location.origin) return null;
  return url;
}

/**
 * Site-wide link handling + the transition overlay. Every internal <a> (all server-rendered) gets
 * client-side navigation behind a wipe and is prefetched on hover/focus; modified/middle clicks,
 * target/download links and external links stay native. Same-page #hash links are left to
 * SmoothScroll (or the browser).
 */
export function PageTransition() {
  const overlay = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const pathname = usePathname();
  const previous = useRef(pathname);

  useEffect(() => {
    registerOverlay(overlay.current);
    const prefetched = new Set<string>();

    const onClick = (e: MouseEvent) => {
      const url = internalTarget(e, true);
      if (!url || url.pathname === window.location.pathname) return;
      e.preventDefault();
      const to = url.pathname + url.search + url.hash;
      if (!coverThen(() => router.push(to))) router.push(to);
    };
    const prefetch = (e: PointerEvent | FocusEvent) => {
      const url = internalTarget(e, false);
      if (!url || url.pathname === window.location.pathname || prefetched.has(url.pathname)) return;
      prefetched.add(url.pathname);
      router.prefetch(url.pathname);
    };

    document.addEventListener("click", onClick);
    document.addEventListener("pointerover", prefetch, { passive: true });
    document.addEventListener("focusin", prefetch);
    return () => {
      registerOverlay(null);
      document.removeEventListener("click", onClick);
      document.removeEventListener("pointerover", prefetch);
      document.removeEventListener("focusin", prefetch);
    };
  }, [router]);

  useEffect(() => {
    if (previous.current === pathname) return;
    previous.current = pathname;
    // New route rendered: jump to the top (or the #hash target), re-measure triggers, then reveal.
    const hashTarget = window.location.hash ? document.getElementById(window.location.hash.slice(1)) : null;
    const lenis = lenisStore.get();
    if (lenis) {
      lenis.resize(); // the new page has a different height; don't clamp to the old one
      lenis.scrollTo(hashTarget ?? 0, { immediate: true, force: true });
    } else if (hashTarget) {
      hashTarget.scrollIntoView({ behavior: "instant" });
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }

    const raf = requestAnimationFrame(() => {
      gsapIfLoaded()?.ScrollTrigger.refresh();
      if (isCovered()) reveal();
    });
    return () => cancelAnimationFrame(raf);
  }, [pathname]);

  return (
    <div
      ref={overlay}
      data-page-cover
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[8000] grid place-items-center bg-fg text-bg"
    >
      <span className="type-display text-4xl">{site.shortName}</span>
    </div>
  );
}
