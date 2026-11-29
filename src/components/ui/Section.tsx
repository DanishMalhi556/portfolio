import type { ReactNode } from "react";
import type { SectionMeta } from "@/content/types";
import { cn } from "@/lib/utils";
import { SectionHeader } from "./SectionHeader";

type Props = {
  meta: SectionMeta;
  children: ReactNode;
  className?: string;
};

export function Section({ meta, children, className }: Props) {
  return (
    <section
      id={meta.id}
      aria-labelledby={`${meta.id}-title`}
      tabIndex={-1}
      className={cn("container-x scroll-mt-24 py-[clamp(72px,10vw,160px)] outline-none", className)}
    >
      <SectionHeader meta={meta} />
      <div className="mt-[clamp(32px,5vw,64px)]">{children}</div>
    </section>
  );
}
