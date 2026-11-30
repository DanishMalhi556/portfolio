"use client";

import type { AnchorHTMLAttributes, FocusEvent, MouseEvent, PointerEvent } from "react";
import { usePathname, useRouter } from "next/navigation";
import { coverThen } from "@/lib/page-transition";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

/**
 * Internal link: client-side navigation behind the page-transition wipe, prefetching on hover/focus.
 * (A plain <a> + router instead of next/link keeps the home page under its JS budget.)
 * Same-page "#hash" links from other routes are rewritten to "/#hash".
 */
export function TransitionLink({ href, onClick, onPointerEnter, onFocus, ...props }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const to = href.startsWith("#") && pathname !== "/" ? `/${href}` : href;

  // Plain in-page anchors stay native so SmoothScroll can handle them.
  if (to.startsWith("#")) return <a href={to} onClick={onClick} {...props} />;

  const prefetch = () => router.prefetch(to);

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    // Modified clicks (new tab/window), target/download links and middle clicks (auxclick) stay native.
    const native = (props.target && props.target !== "_self") || props.download !== undefined;
    if (e.defaultPrevented || native || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)
      return;
    e.preventDefault();
    if (!coverThen(to, () => router.push(to))) router.push(to);
  };

  return (
    <a
      href={to}
      onClick={handleClick}
      onPointerEnter={(e: PointerEvent<HTMLAnchorElement>) => {
        onPointerEnter?.(e);
        prefetch();
      }}
      onFocus={(e: FocusEvent<HTMLAnchorElement>) => {
        onFocus?.(e);
        prefetch();
      }}
      {...props}
    />
  );
}
