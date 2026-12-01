"use client";

import { useEffect, useRef } from "react";
import { site } from "@/content/site";
import { useGsap } from "@/hooks/useGsap";
import { INTRO_KEY, introStore, introWillPlay } from "@/lib/intro";

/**
 * First-visit intro (≤ 1.8s): counter 000 → 100, name letters rise, then the panel lifts away.
 * Click or any key skips. Hidden by CSS unless <html data-intro="play"> was set before paint.
 */
export function Preloader() {
  const root = useRef<HTMLDivElement>(null);

  // No intro (mobile, reduced motion, returning visitor): never load GSAP for it.
  // Otherwise, never let the overlay outstay its welcome if GSAP fails to load.
  useEffect(() => {
    if (!introWillPlay()) {
      introStore.set("skipped");
      return;
    }
    const safety = setTimeout(() => {
      if (document.documentElement.dataset.intro !== "play") return;
      document.documentElement.dataset.intro = "done";
      introStore.set("done");
    }, 4000);
    return () => clearTimeout(safety);
  }, []);

  useGsap(
    ({ gsap }) => {
      const el = root.current;
      if (!el) return;
      introStore.set("playing");

      const counter = el.querySelector<HTMLElement>("[data-counter]");
      const count = { value: 0 };
      const finish = () => {
        document.documentElement.dataset.intro = "done";
        try {
          sessionStorage.setItem(INTRO_KEY, "1");
        } catch {}
      };

      const tl = gsap.timeline({ onComplete: finish });
      tl.to("[data-letter]", { y: 0, duration: 0.7, stagger: 0.035, ease: "power3.out" }, 0)
        .to(
          count,
          {
            value: 100,
            duration: 1.05,
            ease: "power2.inOut",
            onUpdate: () => {
              const text = String(Math.round(count.value)).padStart(3, "0");
              if (counter && counter.textContent !== text) counter.textContent = text;
            },
          },
          0,
        )
        .addLabel("exit", 1.1)
        .call(() => introStore.set("done"), [], "exit+=0.01")
        .to(el, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.7, ease: "expo.inOut" }, "exit");

      const skip = () => {
        if (tl.time() < tl.labels.exit) tl.seek("exit", false);
      };
      el.addEventListener("click", skip);
      window.addEventListener("keydown", skip);
      return () => {
        el.removeEventListener("click", skip);
        window.removeEventListener("keydown", skip);
      };
    },
    [],
    { scope: root, enabled: introWillPlay },
  );

  return (
    <div
      ref={root}
      data-preloader
      aria-hidden="true"
      className="fixed inset-0 z-[9000] flex cursor-pointer items-center justify-center bg-fg text-bg"
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
    >
      <p className="type-display flex overflow-hidden pb-[0.05em] text-[clamp(2.75rem,1rem+7vw,7.5rem)] uppercase">
        {Array.from(site.preloader.name).map((char, i) => (
          <span key={i} data-letter className="inline-block whitespace-pre">
            {char}
          </span>
        ))}
      </p>
      <p
        data-counter
        className="type-label absolute bottom-[clamp(16px,3vw,32px)] left-(--pad-x) tabular-nums"
      >
        000
      </p>
      <p className="type-label absolute right-(--pad-x) bottom-[clamp(16px,3vw,32px)] opacity-60">
        {site.preloader.skip}
      </p>
    </div>
  );
}
