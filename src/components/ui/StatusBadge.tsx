import { site } from "@/content/site";
import { cn } from "@/lib/utils";

export function StatusDot({ className }: { className?: string }) {
  return (
    <span aria-hidden="true" className={cn("relative inline-flex size-2 shrink-0", className)}>
      <span className="absolute inset-0 animate-ping rounded-full bg-live opacity-60" />
      <span className="relative size-2 rounded-full bg-live" />
    </span>
  );
}

export function StatusBadge({
  label = site.status.label,
  className,
}: {
  label?: string;
  className?: string;
}) {
  if (!site.status.available) return null;
  return (
    <p
      className={cn(
        "type-label inline-flex items-center gap-2.5 rounded-full border border-line px-3.5 py-2",
        className,
      )}
    >
      <StatusDot />
      {label}
    </p>
  );
}
