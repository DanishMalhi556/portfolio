"use client";

import { useEffect, useRef } from "react";
import { site } from "@/content/site";
import { useFinePointer, useReducedMotion } from "@/hooks/useReducedMotion";
import { gsap } from "@/lib/gsap";

type CursorState = "" | "link" | "label" | "hide";

const INTERACTIVE = "[data-cursor], a, button, [role='button'], label, input, textarea, select";
const LABELS: Record<string, string> = { view: site.ui.view, copy: site.ui.copy };

/**
 * 8px dot + 36px lerped ring, blended with `difference`. Grows over links, shows a label over
 * [data-cursor="view" | "copy"], hides over form fields. Fine pointers with motion allowed only.
 */
export function Cursor() {
  const fine = useFinePointer();
  const reduced = useReducedMotion();
  const enabled = fine && !reduced;

  const root = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = root.current;
    const d = dot.current;
    const r = ring.current;
    if (!enabled || !el || !d || !r) return;

    const html = document.documentElement;
    html.classList.add("has-cursor");
    gsap.set([d, r], { xPercent: -50, yPercent: -50 });

    const dotX = gsap.quickTo(d, "x", { duration: 0.12, ease: "power3.out" });
    const dotY = gsap.quickTo(d, "y", { duration: 0.12, ease: "power3.out" });
    const ringX = gsap.quickTo(r, "x", { duration: 0.5, ease: "power3.out" });
    const ringY = gsap.quickTo(r, "y", { duration: 0.5, ease: "power3.out" });

    let visible = false;
    const show = (on: boolean) => {
      if (visible === on) return;
      visible = on;
      gsap.to(el, { opacity: on ? 1 : 0, duration: 0.25, overwrite: true });
    };

    const setState = (state: CursorState, text = "") => {
      el.dataset.state = state;
      if (label.current) label.current.textContent = text;
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      if (!visible) {
        gsap.set([d, r], { x: e.clientX, y: e.clientY });
      }
      dotX(e.clientX);
      dotY(e.clientY);
      ringX(e.clientX);
      ringY(e.clientY);
      show(true);
    };

    const onOver = (e: PointerEvent) => {
      const target = (e.target as Element | null)?.closest?.(INTERACTIVE);
      if (!target) return setState("");
      const mode = target.getAttribute("data-cursor");
      if (mode === "hide" || target.matches("input, textarea, select")) return setState("hide");
      if (mode && LABELS[mode]) return setState("label", LABELS[mode]);
      setState("link");
    };

    const onLeave = () => show(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver);
    html.addEventListener("pointerleave", onLeave);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      html.removeEventListener("pointerleave", onLeave);
      html.classList.remove("has-cursor");
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={root}
      aria-hidden="true"
      data-state=""
      className="group/cursor pointer-events-none fixed inset-0 z-[9800] opacity-0 mix-blend-difference data-[state=label]:mix-blend-normal"
    >
      <div ref={ring} className="absolute top-0 left-0 grid size-9 place-items-center">
        <span className="absolute inset-0 rounded-full border border-white transition-[scale,opacity,background-color,border-color] duration-300 ease-reveal group-data-[state=hide]/cursor:scale-50 group-data-[state=hide]/cursor:opacity-0 group-data-[state=label]/cursor:scale-[2.4] group-data-[state=label]/cursor:border-fg group-data-[state=label]/cursor:bg-fg group-data-[state=link]/cursor:scale-150" />
        <span
          ref={label}
          className="type-label relative text-[0.625rem] text-bg opacity-0 transition-opacity duration-200 group-data-[state=label]/cursor:opacity-100"
        />
      </div>
      {/* GSAP moves the wrapper; the inner dot keeps its CSS scale states (GSAP resets `scale` on elements it transforms). */}
      <div ref={dot} className="absolute top-0 left-0 size-2">
        <span className="block size-full rounded-full bg-white transition-[scale,opacity] duration-200 group-data-[state=hide]/cursor:opacity-0 group-data-[state=label]/cursor:scale-0 group-data-[state=link]/cursor:scale-50" />
      </div>
    </div>
  );
}
