import type { ReactNode } from "react";
import { CvButton } from "@/components/ui/CvButton";
import { LiveClock } from "@/components/ui/LiveClock";
import { StatusDot } from "@/components/ui/StatusBadge";
import { site } from "@/content/site";
import { activeSocials, available } from "@/lib/content";
import { ThemeToggle } from "./ThemeToggle";

/**
 * Every row is padded 4px top and bottom so links are at least 24px tall (WCAG 2.5.8 target size)
 * and touch rather than overlap. Text rows get the same padding to stay aligned across columns; the
 * list is pulled up 4px so the gap under the column label is unchanged.
 */
const row = "py-1";
/** Underline stays under the text, not at the bottom of the padded box. */
const rowLink = `link-underline block w-fit ${row} [background-origin:content-box]`;

function Column({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex min-w-0 flex-col gap-2">
      <p className="type-label text-muted">{label}</p>
      <div className="type-label -my-1 flex flex-col">{children}</div>
    </div>
  );
}

/** Desktop header: four labelled columns over a thin rule. Scrolls away with the page. */
export function InfoBar() {
  return (
    <div className="hidden border-b border-line lg:block">
      <div className="container-x grid h-(--infobar-h) grid-cols-[repeat(4,minmax(0,1fr))_auto] content-center items-start gap-x-(--gap-x)">
        <Column label={site.header.name}>
          <a href="/#top" className={rowLink}>
            {site.name}
          </a>
          <span className={row}>
            {site.city} · <LiveClock />
          </span>
        </Column>

        <Column label={site.header.status}>
          <span className={row}>{site.headline}</span>
          <span className={`flex items-center gap-2 ${row}`}>
            <StatusDot />
            {site.status.detail}
          </span>
        </Column>

        <Column label={site.header.siteMap}>
          <nav aria-label={site.ui.primaryNav}>
            <ul className="grid w-fit grid-cols-2 gap-x-6">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <a href={`/${item.href}`} className={rowLink}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </Column>

        <Column label={site.header.connect}>
          <ul className="grid w-fit grid-cols-2 gap-x-6">
            <li>
              <CvButton id="cv-infobar" variant="inline" className={available.cv ? rowLink : row} />
            </li>
            {activeSocials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className={rowLink}>
                  {s.label}
                </a>
              </li>
            ))}
            {available.email && (
              <li>
                <a href={`mailto:${site.email}`} className={rowLink}>
                  {site.ui.email}
                </a>
              </li>
            )}
          </ul>
        </Column>

        <ThemeToggle className="self-center" />
      </div>
    </div>
  );
}
