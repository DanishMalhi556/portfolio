import { gsap } from "@/lib/gsap";

// Page transition state shared by <PageTransition> (the overlay) and <TransitionLink> (the trigger).
let overlay: HTMLElement | null = null;
let covered = false;
let safety: ReturnType<typeof setTimeout> | undefined;

export function registerOverlay(el: HTMLElement | null) {
  overlay = el;
}

/**
 * Wipes the overlay up, then calls `navigate`. Returns false (caller should navigate normally) when
 * there's nothing to animate: reduced motion, no overlay, or a link to the current page.
 */
export function coverThen(href: string, navigate: () => void) {
  const target = new URL(href, window.location.href);
  const samePage = target.pathname === window.location.pathname;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!overlay || samePage || reduced || covered) return false;

  covered = true;
  gsap.set(overlay, { visibility: "visible" });
  gsap.fromTo(
    overlay,
    { scaleY: 0, transformOrigin: "50% 100%" },
    { scaleY: 1, duration: 0.6, ease: "expo.inOut", onComplete: navigate },
  );
  // Never leave the page covered if navigation stalls.
  safety = setTimeout(reveal, 5000);
  return true;
}

export function isCovered() {
  return covered;
}

/** Wipes the overlay away (called once the new route has rendered). */
export function reveal() {
  clearTimeout(safety);
  if (!overlay || !covered) return;
  covered = false;
  gsap.to(overlay, {
    scaleY: 0,
    transformOrigin: "50% 0%",
    duration: 0.7,
    ease: "expo.inOut",
    delay: 0.05,
    onComplete: () => {
      if (overlay) gsap.set(overlay, { visibility: "hidden" });
    },
  });
}
