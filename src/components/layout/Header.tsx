import { StatusDot } from "@/components/ui/StatusBadge";
import { site } from "@/content/site";
import { InfoBar } from "./InfoBar";
import { MenuButton } from "./MenuButton";
import { ThemeToggle } from "./ThemeToggle";

/**
 * Server-rendered header. Client islands: the live clock (in the info bar), theme toggle and menu.
 * The compact bar is always shown on mobile; on desktop a CSS scroll-driven animation slides it in
 * after ~120px of scroll (see [data-compact-nav] in globals.css), so no JS watches scrolling.
 */
export function Header() {
  return (
    <header>
      <InfoBar />

      <div data-compact-nav className="fixed inset-x-0 top-0 z-50 border-b border-line bg-bg">
        <div className="container-x flex h-(--nav-h) items-center justify-between gap-4">
          <a href="/#top" aria-label={site.name} className="type-display text-xl">
            {site.shortName}
          </a>

          {site.status.available && (
            <p className="type-label hidden items-center gap-2.5 sm:flex">
              <StatusDot />
              {site.status.label}
            </p>
          )}

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <MenuButton />
          </div>
        </div>
      </div>
    </header>
  );
}
