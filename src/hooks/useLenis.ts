"use client";

import { useSyncExternalStore } from "react";
import type Lenis from "lenis";

let current: Lenis | null = null;
const listeners = new Set<() => void>();

export const lenisStore = {
  get: () => current,
  set(next: Lenis | null) {
    current = next;
    listeners.forEach((notify) => notify());
  },
  subscribe(notify: () => void) {
    listeners.add(notify);
    return () => {
      listeners.delete(notify);
    };
  },
};

/** The active Lenis instance, or null when smooth scroll is off (reduced motion / SSR). */
export function useLenis() {
  return useSyncExternalStore(lenisStore.subscribe, lenisStore.get, () => null);
}
