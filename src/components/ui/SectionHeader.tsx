import type { SectionMeta } from "@/content/types";
import { cn } from "@/lib/utils";

/** Mono "01 — Label" + full-width rule. The reveal is applied by the deferred scroll effects (data-fx="header"). */
export function SectionHeader({ meta, className }: { meta: SectionMeta; className?: string }) {
  return (
    <div data-fx="header" className={cn("flex flex-col gap-3", className)}>
      <h2 id={`${meta.id}-title`} className="overflow-hidden">
        <span data-fx-label className="type-label block text-muted">
          {meta.index ? `${meta.index} — ${meta.label}` : meta.label}
        </span>
      </h2>
      <span data-fx-rule className="block h-px w-full origin-left bg-line" />
    </div>
  );
}
