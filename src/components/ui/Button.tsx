import type { AnchorHTMLAttributes, ReactNode } from "react";
import { TransitionLink } from "@/components/layout/TransitionLink";
import { cn, isExternal } from "@/lib/utils";

export type ButtonVariant = "filled" | "outline";

const base =
  "group relative isolate inline-flex h-12 items-center justify-center gap-3 overflow-hidden rounded-[2px] px-6 type-label transition-colors duration-300";

const variants: Record<ButtonVariant, string> = {
  filled: "bg-fg text-bg",
  outline: "border border-fg text-fg hover:text-bg",
};

const fills: Record<ButtonVariant, string> = {
  filled: "bg-accent",
  outline: "bg-fg",
};

export function buttonClass(variant: ButtonVariant, className?: string) {
  return cn(base, variants[variant], className);
}

/** Hover fill that wipes up from the bottom edge. */
export function ButtonFill({ variant }: { variant: ButtonVariant }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "absolute inset-0 -z-10 origin-bottom scale-y-0 transition-transform duration-500 ease-reveal group-hover:scale-y-100",
        fills[variant],
      )}
    />
  );
}

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  variant?: ButtonVariant;
  icon?: ReactNode;
};

export function ButtonLink({ href, variant = "filled", icon, className, children, ...rest }: LinkProps) {
  const content = (
    <>
      <ButtonFill variant={variant} />
      <span>{children}</span>
      {icon}
    </>
  );
  // Internal routes get the page-transition wipe.
  if (href.startsWith("/")) {
    return (
      <TransitionLink href={href} className={buttonClass(variant, className)} {...rest}>
        {content}
      </TransitionLink>
    );
  }
  return (
    <a
      href={href}
      className={buttonClass(variant, className)}
      {...(isExternal(href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...rest}
    >
      {content}
    </a>
  );
}
