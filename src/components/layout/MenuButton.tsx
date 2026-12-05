"use client";

import { useCallback, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { site } from "@/content/site";

// The overlay (and its motion code) loads on first hover/focus of the Menu button.
type MenuComponent = typeof import("./MenuOverlay").MenuOverlay;
const loadMenu = () => import("./MenuOverlay").then((mod) => mod.MenuOverlay);

/** Menu button + lazily loaded full-screen menu: one of the header's only client components. */
export function MenuButton() {
  const [open, setOpen] = useState(false);
  const [Menu, setMenu] = useState<MenuComponent | null>(null);
  const button = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => setOpen(false), []);

  return (
    <>
      <button
        ref={button}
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
      {/* Portalled to <body>: on desktop the compact bar is slid in with a CSS transform, and a
          transformed ancestor would turn the overlay's `position: fixed` into a 56px strip inside the bar. */}
      {Menu && createPortal(<Menu open={open} onClose={close} returnFocusRef={button} />, document.body)}
    </>
  );
}
