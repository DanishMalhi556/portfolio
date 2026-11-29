"use client";

import dynamic from "next/dynamic";
import { useFinePointer, useReducedMotion } from "@/hooks/useReducedMotion";

const Cursor = dynamic(() => import("./Cursor").then((mod) => mod.Cursor), { ssr: false });

/** Only downloads the cursor code on fine-pointer devices with motion allowed. */
export function LazyCursor() {
  const fine = useFinePointer();
  const reduced = useReducedMotion();
  return fine && !reduced ? <Cursor /> : null;
}
