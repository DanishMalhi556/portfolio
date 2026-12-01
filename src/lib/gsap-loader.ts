// Loads GSAP on demand (after first paint). Safe to import anywhere.
export type GsapModule = typeof import("./gsap");

let promise: Promise<GsapModule> | null = null;
let loaded: GsapModule | null = null;

export function loadGsap() {
  return (promise ??= import("./gsap").then((mod) => (loaded = mod)));
}

/** The GSAP module if something already loaded it, without triggering a load. */
export function gsapIfLoaded() {
  return loaded;
}
