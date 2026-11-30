import { ArrowDownIcon } from "@/components/ui/icons";
import { Magnetic } from "@/components/ui/Magnetic";
import { StatusDot } from "@/components/ui/StatusBadge";
import { site } from "@/content/site";

/** "Let's work together" (§5.8): giant split characters that rise with scroll + a rotating magnetic button. */
export function BigCta() {
  const { cta } = site;
  const words = cta.title.toUpperCase().split(" ");
  const ring = `${cta.button} ✦ `.repeat(3).toUpperCase();

  return (
    <section
      aria-labelledby="cta-title"
      className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden py-24 text-center"
    >
      <h2
        id="cta-title"
        data-fx="chars"
        className="type-display container-x text-[clamp(3.5rem,1rem+11vw,13rem)] leading-[0.85]"
      >
        <span className="sr-only">{cta.title}</span>
        <span aria-hidden="true">
          {words.map((word, wi) => (
            <span key={wi}>
              <span className="inline-block overflow-hidden pb-[0.06em] align-bottom whitespace-nowrap">
                {Array.from(word).map((char, ci) => (
                  <span key={ci} data-fx-char className="inline-block origin-bottom-left">
                    {char}
                  </span>
                ))}
              </span>
              {wi < words.length - 1 && " "}
            </span>
          ))}
        </span>
      </h2>

      <div className="mt-[clamp(40px,6vw,72px)]">
        <Magnetic strength={0.35}>
          <a
            href={`#${site.sections.contact.id}`}
            aria-label={cta.button}
            className="group relative grid size-40 place-items-center rounded-full bg-fg text-bg transition-colors duration-500 hover:bg-accent"
          >
            <svg
              viewBox="0 0 160 160"
              aria-hidden="true"
              className="absolute inset-0 size-full animate-spin-slow"
            >
              <defs>
                <path id="cta-ring" d="M80,80 m-60,0 a60,60 0 1,1 120,0 a60,60 0 1,1 -120,0" />
              </defs>
              <text className="fill-current font-mono text-[12px] tracking-[0.08em]">
                <textPath href="#cta-ring" textLength="374" lengthAdjust="spacing">
                  {ring}
                </textPath>
              </text>
            </svg>
            <ArrowDownIcon className="size-6 transition-transform duration-500 ease-reveal group-hover:translate-y-1" />
          </a>
        </Magnetic>
      </div>

      <p className="type-label container-x mt-10 flex items-center justify-center gap-3">
        <StatusDot />
        {cta.availability}
      </p>
    </section>
  );
}
