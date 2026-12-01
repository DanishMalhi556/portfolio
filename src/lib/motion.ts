// Motion constants with no GSAP import, safe for the initial bundle.
export const EASE = {
  reveal: "power3.out",
  overlay: "expo.inOut",
} as const;

export const MOTION_QUERY = {
  ok: "(prefers-reduced-motion: no-preference)",
  reduce: "(prefers-reduced-motion: reduce)",
} as const;
