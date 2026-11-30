import { gsap, ScrollTrigger } from "@/lib/gsap";
import { lenisStore } from "@/hooks/useLenis";

export type SequenceConfig = {
  dir: string;
  frames: number;
  ext: string;
  digits: number;
  /** Horizontal focal point (0–1) kept in view when the frame is cropped, e.g. on portrait screens. */
  focusX?: number;
};

const EAGER_FRAMES = 20;

type IdleWindow = Window & {
  requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
  cancelIdleCallback?: (id: number) => void;
};

/**
 * Scroll-scrubbed canvas sequence for a [data-seq] section (SRS §5.4).
 * Stays in the static layout unless the first frame loads; then switches the section to
 * data-mode="cinematic", streams the remaining frames and drives the canvas + text panels from scroll.
 * Returns a cleanup that restores the static layout.
 */
export function startSequence(section: HTMLElement, config: SequenceConfig) {
  const canvas = section.querySelector<HTMLCanvasElement>("[data-seq-canvas]");
  const ctx = canvas?.getContext("2d");
  if (!canvas || !ctx) return () => {};

  // Mobile gets every other frame.
  const step = window.matchMedia("(max-width: 767px)").matches ? 2 : 1;
  const indices: number[] = [];
  for (let i = 0; i < config.frames; i += step) indices.push(i);
  const images: (HTMLImageElement | null)[] = indices.map(() => null);
  const src = (i: number) => `${config.dir}/${String(i + 1).padStart(config.digits, "0")}.${config.ext}`;

  const win = window as IdleWindow;
  let disposed = false;
  let target = 0;
  let raf = 0;
  let idleId = 0;
  let timeline: gsap.core.Timeline | undefined;
  let resizeObserver: ResizeObserver | undefined;
  const cleanups: (() => void)[] = [];

  const load = (k: number) =>
    new Promise<boolean>((resolve) => {
      const img = new Image();
      img.decoding = "async";
      img.onload = () => {
        images[k] = img;
        if (k === target) requestDraw();
        resolve(true);
      };
      img.onerror = () => resolve(false);
      img.src = src(indices[k]);
    });

  const nearestLoaded = (k: number) => {
    for (let d = 0; d < images.length; d++) {
      if (images[k - d]) return images[k - d];
      if (images[k + d]) return images[k + d];
    }
    return null;
  };

  const draw = () => {
    raf = 0;
    const img = nearestLoaded(target);
    if (!img) return;
    const { width: cw, height: ch } = canvas;
    const scale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
    const w = img.naturalWidth * scale;
    const h = img.naturalHeight * scale;
    ctx.drawImage(img, (cw - w) * (config.focusX ?? 0.5), (ch - h) / 2, w, h);
  };

  function requestDraw() {
    if (!raf && !disposed) raf = requestAnimationFrame(draw);
  }

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    canvas.width = Math.max(1, Math.round(rect.width * dpr));
    canvas.height = Math.max(1, Math.round(rect.height * dpr));
    ctx.imageSmoothingQuality = "high";
    requestDraw();
  };

  // Load the rest in idle time, a few frames per callback.
  const loadIdle = (from: number) => {
    if (disposed || from >= indices.length) return;
    const next = () => {
      const batch = [];
      for (let k = from; k < Math.min(from + 6, indices.length); k++) batch.push(load(k));
      Promise.all(batch).then(() => loadIdle(from + 6));
    };
    idleId = win.requestIdleCallback
      ? win.requestIdleCallback(next, { timeout: 500 })
      : window.setTimeout(next, 50);
  };

  const panels = gsap.utils.toArray<HTMLElement>("[data-seq-panel]", section);
  const bar = section.querySelector<HTMLElement>("[data-seq-bar]");
  const stepLabel = section.querySelector<HTMLElement>("[data-seq-step]");

  const setup = () => {
    // The section grows by ~300vh here. If the viewport is already below it (a #hash link or a
    // mid-page reload), shift the scroll by the same amount so the visible content doesn't jump.
    const before = section.offsetHeight;
    const viewingBelow = window.scrollY + window.innerHeight / 2 > section.offsetTop + before;
    section.dataset.mode = "cinematic";
    if (viewingBelow) {
      const y = window.scrollY + section.offsetHeight - before;
      const lenis = lenisStore.get();
      if (lenis) {
        lenis.resize();
        lenis.scrollTo(y, { immediate: true, force: true });
      } else window.scrollTo(0, y);
    }
    resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    resize();

    const segment = 1 / panels.length;
    gsap.set(panels, { opacity: 0, y: 32 });
    gsap.set(panels[0], { opacity: 1, y: 0 });

    timeline = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: { trigger: section, start: "top top", end: "bottom bottom", scrub: 0.5 },
      onUpdate() {
        const p = this.progress();
        target = Math.round(p * (indices.length - 1));
        requestDraw();
        if (stepLabel) {
          const current = Math.min(panels.length, Math.floor(p * panels.length) + 1);
          stepLabel.textContent = String(current).padStart(2, "0");
        }
      },
    });
    timeline.to({}, { duration: 1 }, 0);
    if (bar) timeline.fromTo(bar, { scaleX: 0 }, { scaleX: 1, duration: 1 }, 0);
    panels.forEach((panel, i) => {
      const start = i * segment;
      if (i > 0) timeline!.to(panel, { opacity: 1, y: 0, duration: 0.05, ease: "power2.out" }, start);
      if (i < panels.length - 1)
        timeline!.to(
          panel,
          { opacity: 0, y: -32, duration: 0.05, ease: "power2.in" },
          start + segment - 0.06,
        );
    });

    // Keyboard/screen-reader users: focusing a panel scrolls to where it's shown.
    panels.forEach((panel, i) => {
      const onFocus = () => {
        const st = timeline?.scrollTrigger;
        if (!st) return;
        const y = st.start + (st.end - st.start) * (i + 0.5) * segment;
        const lenis = lenisStore.get();
        if (lenis) lenis.scrollTo(y, { immediate: true, force: true });
        else window.scrollTo(0, y);
      };
      panel.addEventListener("focusin", onFocus);
      cleanups.push(() => panel.removeEventListener("focusin", onFocus));
    });

    ScrollTrigger.refresh();
    for (let k = 1; k < Math.min(EAGER_FRAMES, indices.length); k++) load(k);
    loadIdle(EAGER_FRAMES);
  };

  load(0).then((ok) => {
    if (ok && !disposed) setup();
  });

  return () => {
    disposed = true;
    cancelAnimationFrame(raf);
    if (win.cancelIdleCallback) win.cancelIdleCallback(idleId);
    else clearTimeout(idleId);
    cleanups.forEach((fn) => fn());
    resizeObserver?.disconnect();
    timeline?.scrollTrigger?.kill();
    timeline?.kill();
    gsap.set([...panels, bar].filter(Boolean), { clearProps: "all" });
    delete section.dataset.mode;
    ScrollTrigger.refresh();
  };
}
