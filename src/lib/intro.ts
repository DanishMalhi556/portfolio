// Shared state for the first-visit intro (preloader -> hero entrance).
//
// An inline script in <head> sets <html data-intro="play" | "skip"> before first paint, so the
// preloader never flashes for returning visitors. It only plays on desktop (≥1024px), once per
// session, and never under reduced motion.

export type IntroState = "pending" | "playing" | "done" | "skipped";

export const INTRO_KEY = "dm:intro";

export const introScript = `(function(){var d=document.documentElement;try{d.dataset.intro=sessionStorage.getItem("${INTRO_KEY}")||matchMedia("(prefers-reduced-motion: reduce), (max-width: 1023px)").matches?"skip":"play"}catch(e){d.dataset.intro="skip"}})();`;

let state: IntroState = "pending";
const listeners = new Set<() => void>();

export const introStore = {
  get: () => state,
  set(next: IntroState) {
    state = next;
    listeners.forEach((notify) => notify());
  },
  subscribe(notify: () => void) {
    listeners.add(notify);
    return () => {
      listeners.delete(notify);
    };
  },
};

export function introWillPlay() {
  return typeof document !== "undefined" && document.documentElement.dataset.intro === "play";
}
