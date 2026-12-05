import { EASE, MOTION_QUERY, gsap } from "@/lib/gsap";
import { whenIdle } from "@/lib/schedule";

/**
 * Declarative below-the-fold scroll effects, applied to the current page's DOM:
 *   data-fx="fade"      children marked [data-fx-item] (or the element) fade up, staggered, once
 *   data-fx="timeline"  its [data-fx-line] draws (scaleY) with scroll
 *   data-fx="chars"     its [data-fx-char] rise and un-skew with scroll
 *   data-fx="rise"      its [data-fx-rise] slides up out of its mask with scroll
 *   data-fx="header"    section label rises and its rule draws in, once
 *   data-fx="scrub"     its [data-fx-word] brighten 0.15 → 1 one at a time, in order, with scroll
 *   data-fx="count"     its [data-fx-count] counts from 0 to data-value, once
 * Set up in one batch after idle so it never competes with hydration.
 * Nothing runs under reduced motion. Returns a cleanup.
 */
export function applyScrollEffects(root: ParentNode = document) {
  const mm = gsap.matchMedia();

  mm.add(MOTION_QUERY.ok, () => {
    root.querySelectorAll<HTMLElement>('[data-fx="header"]').forEach((el) => {
      const scrollTrigger = { trigger: el, start: "top 88%", once: true };
      gsap.from(el.querySelector("[data-fx-rule]"), {
        scaleX: 0,
        duration: 1.4,
        ease: EASE.overlay,
        scrollTrigger,
      });
      gsap.from(el.querySelector("[data-fx-label]"), {
        yPercent: 110,
        duration: 0.9,
        ease: EASE.reveal,
        scrollTrigger,
      });
    });

    // Strictly sequential: word n brightens over its own 1/N of the scroll range, in reading order.
    // The set() at the start dims every word as the paragraph's top enters the viewport, so a later
    // word is never brighter than an earlier one. Until the paragraph is first reached the text stays
    // fully opaque, so it isn't low-contrast at load (it stays dimmed off-screen after that, ready to
    // replay). Fully lit when the paragraph's centre reaches 40% of the viewport. Highlighted words
    // only differ in colour.
    root.querySelectorAll<HTMLElement>('[data-fx="scrub"]').forEach((el) => {
      const words = el.querySelectorAll("[data-fx-word]");
      gsap
        .timeline({
          scrollTrigger: { trigger: el, start: "top bottom", end: "center 40%", scrub: true },
        })
        .set(words, { opacity: 0.15, immediateRender: false }, 0)
        .fromTo(
          words,
          { opacity: 0.15 },
          { opacity: 1, duration: 1, stagger: 1, ease: "none", immediateRender: false },
          0,
        );
    });

    root.querySelectorAll<HTMLElement>('[data-fx="count"]').forEach((el) => {
      const out = el.querySelector<HTMLElement>("[data-fx-count]");
      if (!out) return;
      const target = Number(el.dataset.value);
      const suffix = el.dataset.suffix ?? "";
      const counter = { n: 0 };
      gsap.to(counter, {
        n: target,
        duration: 1.6,
        ease: "power2.out",
        scrollTrigger: {
          trigger: el,
          start: "top 92%",
          once: true,
          onEnter: () => {
            out.textContent = `0${suffix}`;
          },
        },
        onUpdate: () => {
          out.textContent = `${Math.round(counter.n)}${suffix}`;
        },
      });
    });

    root.querySelectorAll<HTMLElement>('[data-fx="fade"]').forEach((el) => {
      const items = el.querySelectorAll<HTMLElement>("[data-fx-item]");
      gsap.from(items.length ? items : el, {
        y: 40,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.06,
        scrollTrigger: { trigger: el, start: "top 85%", once: true },
      });
    });

    root.querySelectorAll<HTMLElement>('[data-fx="timeline"]').forEach((el) => {
      const line = el.querySelector("[data-fx-line]");
      if (!line) return;
      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          transformOrigin: "50% 0%",
          scrollTrigger: { trigger: el, start: "top 75%", end: "bottom 60%", scrub: true },
        },
      );
    });

    root.querySelectorAll<HTMLElement>('[data-fx="chars"]').forEach((el) => {
      gsap.from(el.querySelectorAll("[data-fx-char]"), {
        yPercent: 110,
        skewY: 12,
        opacity: 0,
        ease: "power2.out",
        stagger: 0.03,
        scrollTrigger: { trigger: el, start: "top 90%", end: "center 55%", scrub: 0.6 },
      });
    });

    root.querySelectorAll<HTMLElement>('[data-fx="rise"]').forEach((el) => {
      gsap.from(el.querySelectorAll("[data-fx-rise]"), {
        yPercent: 100,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top bottom", end: "bottom bottom", scrub: true },
      });
    });
  });

  return () => {
    mm.revert();
    // Restore final counts if the effect is torn down mid-animation.
    root.querySelectorAll<HTMLElement>('[data-fx="count"]').forEach((el) => {
      const out = el.querySelector<HTMLElement>("[data-fx-count]");
      if (out) out.textContent = `${el.dataset.value}${el.dataset.suffix ?? ""}`;
    });
  };
}

/**
 * Applies the effects one top-level section (or footer) at a time, each in its own idle slot, so
 * creating ~25 ScrollTriggers never becomes a single long task.
 */
export function applyScrollEffectsInChunks() {
  const roots = Array.from(document.querySelectorAll("main > section, main > div, main > article, footer"));
  const cleanups: (() => void)[] = [];
  let cancelNext = () => {};
  let i = 0;
  const step = () => {
    if (i >= roots.length) return;
    cleanups.push(applyScrollEffects(roots[i++]));
    cancelNext = whenIdle(step, 500);
  };
  step();
  return () => {
    cancelNext();
    cleanups.forEach((fn) => fn());
  };
}
