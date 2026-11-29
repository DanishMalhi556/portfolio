"use client";

import { useEffect, useState, type ComponentType } from "react";
import { useFinePointer, useReducedMotion } from "@/hooks/useReducedMotion";

/** Only downloads the cursor code on fine-pointer devices with motion allowed. */
export function LazyCursor() {
  const fine = useFinePointer();
  const reduced = useReducedMotion();
  const enabled = fine && !reduced;
  const [Cursor, setCursor] = useState<ComponentType | null>(null);

  useEffect(() => {
    if (!enabled) return;
    let alive = true;
    import("./Cursor").then((mod) => alive && setCursor(() => mod.Cursor));
    return () => {
      alive = false;
    };
  }, [enabled]);

  return enabled && Cursor ? <Cursor /> : null;
}
