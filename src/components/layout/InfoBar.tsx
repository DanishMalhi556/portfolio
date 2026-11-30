import type { ReactNode } from "react";
import { CvButton } from "@/components/ui/CvButton";
import { LiveClock } from "@/components/ui/LiveClock";
import { StatusDot } from "@/components/ui/StatusBadge";
import { site } from "@/content/site";
import { activeSocials, available } from "@/lib/content";
import { ThemeToggle } from "./ThemeToggle";
import { TransitionLink } from "./TransitionLink";

function Column({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex min-w-0 flex-col gap-2">
      <p className="type-label text-muted">{label}</p>
      <div className="type-label flex flex-col gap-1">{children}</div>
    </div>
  );
}

/** Desktop header: four labelled columns over a thin rule. Scrolls away with the page. */
export function InfoBar() {
  return (
    <div className="hidden border-b border-line lg:block">
      <div className="container-x grid h-(--infobar-h) grid-cols-[repeat(4,minmax(0,1fr))_auto] content-center items-start gap-x-(--gap-x)">
        <Column label={site.header.name}>
          <TransitionLink href="#top" className="link-underline w-fit">
            {site.name}
          </TransitionLink>
          <span>
            {site.city} · <LiveClock />
          </span>
        </Column>

        <Column label={site.header.status}>
          <span>{site.headline}</span>
          <span className="flex items-center gap-2">
            <StatusDot />
            {site.status.detail}
          </span>
        </Column>

        <Column label={site.header.siteMap}>
          <nav aria-label={site.ui.primaryNav}>
            <ul className="grid w-fit grid-cols-2 gap-x-6 gap-y-1">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <TransitionLink href={item.href} className="link-underline">
                    {item.label}
                  </TransitionLink>
                </li>
              ))}
            </ul>
          </nav>
        </Column>

        <Column label={site.header.connect}>
          <ul className="grid w-fit grid-cols-2 gap-x-6 gap-y-1">
            <li>
              <CvButton variant="inline" />
            </li>
            {activeSocials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="link-underline">
                  {s.label}
                </a>
              </li>
            ))}
            {available.email && (
              <li>
                <a href={`mailto:${site.email}`} className="link-underline">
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
