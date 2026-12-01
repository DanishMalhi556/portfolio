// Page-transition overlay state (CSS-driven, see [data-page-cover] in globals.css; no GSAP).
let overlay: HTMLElement | null = null;
let covered = false;
let safety: ReturnType<typeof setTimeout> | undefined;

const COVER_MS = 600;

export function registerOverlay(el: HTMLElement | null) {
  overlay = el;
}

/**
 * Wipes the overlay up, then calls `navigate`. Returns false (caller navigates normally) when there's
 * nothing to animate: reduced motion, no overlay, or already covered.
 */
export function coverThen(navigate: () => void) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!overlay || reduced || covered) return false;
  covered = true;
  overlay.dataset.state = "cover";
  setTimeout(navigate, COVER_MS);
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
  overlay.dataset.state = "reveal";
}
