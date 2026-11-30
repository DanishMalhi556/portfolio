import type { CSSProperties } from "react";
import { Section } from "@/components/ui/Section";
import { site } from "@/content/site";
import * as icons from "@/lib/brand-icons";
import type { BrandIcon } from "@/lib/brand-icons";

// Server-only: icon paths are rendered into the HTML, so none of this ships as client JS.

const getIcon = (slug?: string) =>
  slug
    ? ((icons as Record<string, unknown>)[`si${slug[0].toUpperCase()}${slug.slice(1)}`] as
        BrandIcon | undefined)
    : undefined;

const luminance = (hex: string) => {
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a: number, b: number) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
const BG = { light: luminance("fbfaf5"), dark: luminance("0b0c10") };

/** Brand colour on hover, unless it would vanish against the background (e.g. black logos in dark mode). */
function hoverColours(hex?: string): CSSProperties {
  if (!hex) return {};
  const l = luminance(hex);
  return {
    "--brand-light": contrast(l, BG.light) >= 2 ? `#${hex}` : "var(--fg)",
    "--brand-dark": contrast(l, BG.dark) >= 2 ? `#${hex}` : "var(--fg)",
  } as CSSProperties;
}

const initials = (name: string) =>
  name.length <= 3
    ? name
    : name.includes(" ")
      ? name
          .split(" ")
          .map((w) => w[0])
          .join("")
      : name.replace(/[^A-Z]/g, "");

/** "Tools I build with" (§5.7): monochrome logos that colour in on hover; names always visible (no hover-only info). */
export function Toolkit() {
  return (
    <Section meta={site.sections.toolkit}>
      <h3 className="type-display text-section">{site.toolkit.title}</h3>
      <div className="mt-[clamp(32px,5vw,64px)] flex flex-col gap-10">
        {site.toolkit.groups.map((group) => (
          <div key={group.group} data-fx="fade" className="grid-12 gap-y-4 border-t border-line pt-5">
            <h4 className="type-label col-span-12 text-muted md:col-span-3">{group.group}</h4>
            <ul className="col-span-12 grid grid-cols-3 gap-2 sm:grid-cols-4 md:col-span-9 lg:grid-cols-6">
              {group.items.map((item) => {
                const icon = getIcon(item.icon);
                return (
                  <li
                    key={item.name}
                    data-fx-item
                    style={hoverColours(icon?.hex)}
                    className="group flex flex-col items-center gap-3 border border-line px-2 py-5 transition-colors duration-300 hover:border-fg"
                  >
                    {icon ? (
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                        className="size-8 text-muted transition-colors duration-300 group-hover:text-(--brand-light) dark:group-hover:text-(--brand-dark)"
                      >
                        <path d={icon.path} />
                      </svg>
                    ) : (
                      <span
                        aria-hidden="true"
                        className="grid size-8 place-items-center font-mono text-sm font-medium text-muted transition-colors group-hover:text-fg"
                      >
                        {initials(item.name)}
                      </span>
                    )}
                    <span className="type-label text-center text-[0.625rem]">{item.name}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}

/** Slim infinite logo strip used as a divider (CSS animation; static under reduced motion). */
export function LogoMarquee() {
  const logos = site.toolkit.groups
    .flatMap((g) => g.items)
    .flatMap((item) => getIcon(item.icon) ?? [])
    .slice(0, 12);
  return (
    <div aria-hidden="true" className="overflow-hidden border-y border-line py-6">
      <div className="flex w-max animate-marquee">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center gap-16 pr-16">
            {logos.map((icon) => (
              <svg key={icon.slug} viewBox="0 0 24 24" fill="currentColor" className="size-7 text-muted">
                <path d={icon.path} />
              </svg>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
