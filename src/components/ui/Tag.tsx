import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Tag({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "type-label inline-flex items-center rounded-full border border-line px-3 py-1 text-[0.6875rem]",
        className,
      )}
    >
      {children}
    </span>
  );
}
