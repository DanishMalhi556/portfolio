import { site } from "@/content/site";
import { ThemeToggle } from "./ThemeToggle";

// Phase 1 shell. Replaced by the info bar + compact nav in Phase 2.
export function Header() {
  return (
    <header className="relative z-10 border-b border-line">
      <div className="container-x flex h-16 items-center justify-between">
        <a href="#top" className="type-label">
          {site.name}
        </a>
        <nav aria-label={site.header.siteMap} className="hidden md:block">
          <ul className="flex gap-8">
            {site.nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="type-label text-muted transition-colors hover:text-fg">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
