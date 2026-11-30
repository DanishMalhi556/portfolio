"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { StatusDot } from "@/components/ui/StatusBadge";
import { site } from "@/content/site";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { ScrollTrigger } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import { InfoBar } from "./InfoBar";
import { ThemeToggle } from "./ThemeToggle";
import { TransitionLink } from "./TransitionLink";

const COMPACT_AFTER = 120;

// The overlay (and its motion code) loads on first hover/focus of the Menu button.
type MenuComponent = typeof import("./MenuOverlay").MenuOverlay;
const loadMenu = () => import("./MenuOverlay").then((mod) => mod.MenuOverlay);

export function Header() {
  const [open, setOpen] = useState(false);
  const [Menu, setMenu] = useState<MenuComponent | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const menuButton = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const st = ScrollTrigger.create({
      start: COMPACT_AFTER,
      end: "max",
      onToggle: (self) => setScrolled(self.isActive),
    });
    return () => st.kill();
  }, []);

  // Mobile: compact bar always. Desktop: only after scrolling past the info bar.
  const compactHidden = isDesktop && !scrolled && !open;

  return (
    <header>
      <InfoBar />

      <div
        data-scrolled={scrolled || open}
        inert={compactHidden}
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b border-line bg-bg transition-transform duration-500 ease-reveal",
          "lg:-translate-y-full lg:data-[scrolled=true]:translate-y-0",
        )}
      >
        <div className="container-x flex h-(--nav-h) items-center justify-between gap-4">
          <TransitionLink href="#top" aria-label={site.name} className="type-display text-xl">
            {site.shortName}
          </TransitionLink>

          {site.status.available && (
            <p className="type-label hidden items-center gap-2.5 sm:flex">
              <StatusDot />
              {site.status.label}
            </p>
          )}

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button
              ref={menuButton}
              type="button"
              onClick={() => {
                setOpen(true);
                if (!Menu) loadMenu().then((component) => setMenu(() => component));
              }}
              onPointerEnter={() => void loadMenu()}
              onFocus={() => void loadMenu()}
              aria-label={site.ui.openMenu}
              aria-expanded={open}
              aria-controls="site-menu"
              className="type-label h-10 rounded-[2px] border border-line px-4 transition-colors hover:border-fg"
            >
              {site.ui.menu}
            </button>
          </div>
        </div>
      </div>

      {Menu && <Menu open={open} onClose={close} returnFocusRef={menuButton} />}
    </header>
  );
}
