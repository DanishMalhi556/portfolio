// Small helpers for deferring non-critical work off the load path.

type IdleWindow = Window & {
  requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
  cancelIdleCallback?: (id: number) => void;
};

/** Runs `cb` when the browser is idle (or after `timeout` ms). Returns a cancel function. */
export function whenIdle(cb: () => void, timeout = 2000) {
  const win = window as IdleWindow;
  if (win.requestIdleCallback) {
    const id = win.requestIdleCallback(cb, { timeout });
    return () => win.cancelIdleCallback?.(id);
  }
  const id = window.setTimeout(cb, 200);
  return () => window.clearTimeout(id);
}

/** Runs `cb` once `el` comes within `margin` of the viewport. Returns a cancel function. */
export function whenNear(el: Element, cb: () => void, margin = "100% 0px") {
  const io = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      cb();
    },
    { rootMargin: margin },
  );
  io.observe(el);
  return () => io.disconnect();
}
