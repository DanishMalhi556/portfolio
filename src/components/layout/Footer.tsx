import { site } from "@/content/site";
import { activeSocials } from "@/lib/content";
import { TransitionLink } from "./TransitionLink";

/** Footer (§5.10): giant outlined name that rises into view, then credits and links. */
export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line">
      <div data-fx="rise" className="container-x overflow-hidden pt-[clamp(48px,8vw,112px)]">
        <svg data-fx-rise viewBox="0 0 1000 132" aria-hidden="true" className="block w-full">
          {/* Stroke painted under a page-coloured fill hides variable-font contour overlaps. */}
          <text
            x="0"
            y="118"
            textLength="1000"
            lengthAdjust="spacingAndGlyphs"
            fontSize="150"
            fontWeight="900"
            fill="var(--bg)"
            stroke="currentColor"
            strokeWidth="3"
            paintOrder="stroke"
            vectorEffect="non-scaling-stroke"
            className="font-display"
          >
            {site.name.toUpperCase()}
          </text>
        </svg>
      </div>

      <div className="container-x type-label flex flex-wrap items-center justify-between gap-x-8 gap-y-4 py-8">
        <p>
          © {year} · {site.footer.credit}
        </p>
        <ul className="flex flex-wrap gap-6">
          {activeSocials.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noopener noreferrer" className="link-underline">
                {s.label}
              </a>
            </li>
          ))}
          <li>
            <TransitionLink href={site.footer.notes.href} className="link-underline">
              {site.footer.notes.label}
            </TransitionLink>
          </li>
        </ul>
        {/* Plain anchor: SmoothScroll scrolls the current page to the top. */}
        <a href="#top" className="link-underline">
          {site.ui.backToTop}
        </a>
      </div>
    </footer>
  );
}
