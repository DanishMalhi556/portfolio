import Image from "next/image";
import type { Project } from "@/content/types";
import { publicAssetExists } from "@/lib/assets";
import { cn, pad } from "@/lib/utils";
import { Star } from "./Star";

/** Typographic stand-in until a project has real images: blueprint lines, outlined index, title. */
export function ProjectArt({
  project,
  index,
  className,
}: {
  project: Project;
  index: number;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn("@container relative isolate size-full overflow-hidden bg-surface", className)}
    >
      <span className="dash-v absolute inset-y-0 left-1/3" />
      <span className="dash-v absolute inset-y-0 left-2/3" />
      <span className="dash-h absolute inset-x-0 top-1/4" />
      <span className="type-label absolute top-[6cqw] left-[6cqw] text-[max(10px,2.6cqw)] text-muted">
        {project.category}
      </span>
      <Star className="absolute top-[6cqw] right-[6cqw] size-[5cqw] text-accent" />
      <span
        className="type-display text-outline absolute -right-[2cqw] -bottom-[9cqw] text-[52cqw] leading-none"
        style={{ color: "var(--surface)" }}
      >
        {pad(index)}
      </span>
      <span className="type-display absolute bottom-[6cqw] left-[6cqw] max-w-[60%] text-[max(18px,7cqw)] leading-[0.95]">
        {project.title}
      </span>
    </div>
  );
}

type Props = {
  project: Project;
  index: number;
  kind: "cover" | "preview";
  sizes: string;
  priority?: boolean;
  className?: string;
};

/** The project's cover/preview image if it exists in /public, otherwise <ProjectArt>. Fills its parent. */
export function ProjectVisual({ project, index, kind, sizes, priority, className }: Props) {
  const image = project[kind];
  if (!publicAssetExists(image.src))
    return <ProjectArt project={project} index={index} className={className} />;
  return (
    <Image
      src={image.src}
      alt={image.alt}
      fill
      sizes={sizes}
      priority={priority}
      className={cn("object-cover", className)}
    />
  );
}
