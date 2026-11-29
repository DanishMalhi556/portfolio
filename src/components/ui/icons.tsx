import type { SocialLink } from "@/content/types";
import { brandIcons } from "@/lib/brand-icons";

// LinkedIn isn't in simple-icons (removed at the brand's request), so its "in" glyph is inlined.
const LINKEDIN =
  "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zm1.782 13.019H3.555V9h3.564v11.452z";

const PATHS: Record<SocialLink["icon"], string> = {
  github: brandIcons.github.path,
  linkedin: LINKEDIN,
  x: brandIcons.x.path,
  instagram: brandIcons.instagram.path,
};

export function BrandIcon({ name, className }: { name: SocialLink["icon"]; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d={PATHS[name]} />
    </svg>
  );
}
