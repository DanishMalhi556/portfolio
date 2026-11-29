import { site } from "@/content/site";
import { activeSocials } from "@/lib/content";
import { cn } from "@/lib/utils";
import { BrandIcon } from "./icons";
import { Magnetic } from "./Magnetic";

/** Round social buttons. Any social whose URL is still a TODO_* placeholder is left out. */
export function SocialLinks({ className }: { className?: string }) {
  if (!activeSocials.length) return null;
  return (
    <ul aria-label={site.ui.socials} className={cn("flex flex-wrap gap-2", className)}>
      {activeSocials.map((s) => (
        <li key={s.label}>
          <Magnetic>
            <a
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="grid size-11 place-items-center rounded-full border border-line transition-colors duration-300 hover:border-fg hover:bg-fg hover:text-bg"
            >
              <BrandIcon name={s.icon} className="size-4" />
            </a>
          </Magnetic>
        </li>
      ))}
    </ul>
  );
}
