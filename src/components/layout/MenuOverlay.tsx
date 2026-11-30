"use client";

import { useEffect, useRef, type RefObject } from "react";
import { AnimatePresence, LazyMotion, MotionConfig, domAnimation, m, type Variants } from "framer-motion";
import { BlueprintGrid } from "@/components/ui/BlueprintGrid";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { CvButton } from "@/components/ui/CvButton";
import { LiveClock } from "@/components/ui/LiveClock";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { site } from "@/content/site";
import { useLenis } from "@/hooks/useLenis";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { pad } from "@/lib/utils";
import { TransitionLink } from "./TransitionLink";

const EXPO: [number, number, number, number] = [0.87, 0, 0.13, 1];
const REVEAL: [number, number, number, number] = [0.215, 0.61, 0.355, 1];

const wipe: Variants = {
  hidden: { clipPath: "inset(0% 0% 100% 0%)" },
  shown: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 0.8, ease: EXPO } },
  exit: { clipPath: "inset(100% 0% 0% 0%)", transition: { duration: 0.7, ease: EXPO } },
};

const fade: Variants = {
  hidden: { opacity: 0 },
  shown: { opacity: 1, transition: { duration: 0.25 } },
  exit: { opacity: 0, transition: { duration: 0.2 } },
};

const charVariants = (delay: number): Variants => ({
  hidden: { y: "110%" },
  shown: { y: "0%", transition: { duration: 0.8, ease: REVEAL, delay } },
});

const footVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.6, ease: REVEAL, delay: 0.6 } },
};

function MenuLinkText({ label, index }: { label: string; index: number }) {
  return (
    <span className="relative block overflow-hidden pb-[0.04em]">
      <span className="sr-only">{label}</span>
      <span
        aria-hidden="true"
        className="flex transition-transform duration-500 ease-reveal group-hover:-translate-y-full group-focus-visible:-translate-y-full"
      >
        {Array.from(label).map((char, i) => (
          <m.span
            key={i}
            variants={charVariants(0.3 + index * 0.06 + i * 0.018)}
            className="inline-block whitespace-pre"
          >
            {char}
          </m.span>
        ))}
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-full block font-display-italic italic text-accent transition-transform duration-500 ease-reveal group-hover:-translate-y-full group-focus-visible:-translate-y-full"
      >
        {label}
      </span>
    </span>
  );
}

type Props = {
  open: boolean;
  onClose: () => void;
  returnFocusRef: RefObject<HTMLButtonElement | null>;
};

export function MenuOverlay({ open, onClose, returnFocusRef }: Props) {
  const panel = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const lenis = useLenis();
  const reduced = useReducedMotion();

  // Scroll lock, Esc to close, focus trap, focus return.
  useEffect(() => {
    if (!open) return;
    const returnTo = returnFocusRef.current;
    const html = document.documentElement;
    lenis?.stop();
    if (!lenis) html.style.overflow = "hidden";
    closeButton.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return onClose();
      if (e.key !== "Tab" || !panel.current) return;
      const items = panel.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener("keydown", onKey);

    return () => {
      document.removeEventListener("keydown", onKey);
      lenis?.start();
      html.style.overflow = "";
      returnTo?.focus({ preventScroll: true });
    };
  }, [open, lenis, onClose, returnFocusRef]);

  const onNavigate = () => {
    lenis?.start();
    document.documentElement.style.overflow = "";
    onClose();
  };

  // Framer Motion lives only in this lazily loaded chunk.
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <AnimatePresence>
          {open && (
            <m.div
              ref={panel}
              id="site-menu"
              role="dialog"
              aria-modal="true"
              aria-label={site.ui.menu}
              variants={reduced ? fade : wipe}
              initial="hidden"
              animate="shown"
              exit="exit"
              className="fixed inset-0 z-[60] flex flex-col bg-bg"
              data-lenis-prevent
            >
              <BlueprintGrid
                verticals={[0, 50, 100]}
                horizontals={["calc(var(--nav-h) + 1px)"]}
                marks={false}
              />

              <div className="border-b border-line">
                <div className="container-x flex h-(--nav-h) items-center justify-between">
                  <span className="type-display text-xl">{site.shortName}</span>
                  <button
                    ref={closeButton}
                    type="button"
                    onClick={onClose}
                    aria-label={site.ui.closeMenu}
                    className="type-label h-10 rounded-[2px] border border-line px-4 transition-colors hover:border-fg"
                  >
                    {site.ui.close}
                  </button>
                </div>
              </div>

              <nav
                aria-label={site.ui.primaryNav}
                className="container-x relative flex flex-1 flex-col justify-center"
              >
                <ol className="flex flex-col gap-[clamp(4px,1vw,12px)]">
                  {site.nav.map((item, i) => (
                    <li key={item.href}>
                      <TransitionLink
                        href={item.href}
                        onClick={onNavigate}
                        className="group flex items-baseline gap-[clamp(12px,2vw,32px)] outline-none"
                      >
                        <span className="type-label w-8 text-muted">{pad(i + 1)}</span>
                        <span className="type-display text-[clamp(3rem,1.6rem+7vw,8.5rem)] uppercase">
                          <MenuLinkText label={item.label} index={i} />
                        </span>
                      </TransitionLink>
                    </li>
                  ))}
                </ol>
              </nav>

              <m.div variants={footVariants} className="container-x relative pb-[clamp(20px,4vw,40px)]">
                <div className="grid gap-6 border-t border-line pt-6 md:grid-cols-[1fr_auto_auto] md:items-center md:gap-10">
                  <div className="max-w-sm">
                    <CopyEmail />
                  </div>
                  <SocialLinks />
                  <div className="type-label flex items-center gap-6">
                    <span>
                      {site.city} · <LiveClock />
                    </span>
                    <CvButton variant="inline" />
                  </div>
                </div>
              </m.div>
            </m.div>
          )}
        </AnimatePresence>
      </MotionConfig>
    </LazyMotion>
  );
}
