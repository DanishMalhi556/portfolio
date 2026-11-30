import { gsap } from "@/lib/gsap";

const PREVIEW_QUERY =
  "(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

async function loadFlip() {
  const { Flip } = await import("gsap/Flip");
  gsap.registerPlugin(Flip);
  return Flip;
}

/** Tag filtering (animated with GSAP Flip) + cursor-following preview for a [data-work] block. */
export function enhanceWork(root: HTMLElement) {
  const buttons = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-filter]"));
  const items = Array.from(root.querySelectorAll<HTMLElement>("[data-work-item]"));
  const count = root.querySelector<HTMLElement>("[data-work-count]");
  const empty = root.querySelector<HTMLElement>("[data-work-empty]");
  const cleanups: (() => void)[] = [];
  let active = "All";

  // ---- Filters ----
  const apply = async (filter: string) => {
    if (filter === active) return;
    active = filter;
    buttons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.filter === filter)));

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const Flip = reduced ? null : await loadFlip();
    if (filter !== active) return; // a newer click won while Flip loaded
    const state = Flip?.getState(items);

    let visible = 0;
    items.forEach((item) => {
      const show = filter === "All" || (item.dataset.tags ?? "").split(" ").includes(filter);
      item.hidden = !show;
      if (show) visible++;
    });
    if (count) count.textContent = `${visible} ${visible === 1 ? count.dataset.one : count.dataset.other}`;
    if (empty) empty.hidden = visible > 0;

    Flip?.from(state!, {
      duration: 0.6,
      ease: "power3.inOut",
      absolute: true,
      onEnter: (els) => gsap.fromTo(els, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.5 }),
      onLeave: (els) => gsap.to(els, { opacity: 0, duration: 0.3 }),
    });
  };
  buttons.forEach((button) => {
    const onClick = () => apply(button.dataset.filter ?? "All");
    button.addEventListener("click", onClick);
    cleanups.push(() => button.removeEventListener("click", onClick));
  });

  // ---- Hover preview ----
  const preview = root.querySelector<HTMLElement>("[data-work-preview]");
  const mm = gsap.matchMedia();
  if (preview) {
    mm.add(PREVIEW_QUERY, () => {
      const links = Array.from(root.querySelectorAll<HTMLElement>("[data-preview]"));
      // One preview per project, cloned from the (mobile) card visuals that are already in the DOM.
      const previews = links.map((link) => {
        const holder = document.createElement("div");
        holder.className = "absolute inset-0 opacity-0";
        const visual = link.querySelector("[data-work-visual]")?.cloneNode(true) as HTMLElement | undefined;
        if (visual) {
          visual.className = "relative size-full";
          holder.append(visual);
        }
        preview.append(holder);
        return holder;
      });
      gsap.set(preview, { display: "block", xPercent: -50, yPercent: -50, clipPath: "inset(100% 0% 0% 0%)" });

      const xTo = gsap.quickTo(preview, "x", { duration: 0.6, ease: "power3.out" });
      const yTo = gsap.quickTo(preview, "y", { duration: 0.6, ease: "power3.out" });
      const rotateTo = gsap.quickTo(preview, "rotation", { duration: 0.8, ease: "power3.out" });
      let lastX = 0;

      const onMove = (e: PointerEvent) => {
        xTo(e.clientX);
        yTo(e.clientY);
        rotateTo(gsap.utils.clamp(-8, 8, (e.clientX - lastX) * 0.4));
        lastX = e.clientX;
      };
      const show = (index: number) => {
        previews.forEach((p, i) => gsap.set(p, { opacity: i === index ? 1 : 0 }));
        gsap.to(preview, {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 0.5,
          ease: "power3.out",
          overwrite: "auto",
        });
      };
      const hide = () =>
        gsap.to(preview, {
          clipPath: "inset(0% 0% 100% 0%)",
          duration: 0.4,
          ease: "power3.in",
          overwrite: "auto",
        });

      const listeners = links.map((link) => {
        const enter = (e: PointerEvent) => {
          lastX = e.clientX;
          gsap.set(preview, { x: e.clientX, y: e.clientY });
          show(Number(link.dataset.preview));
        };
        link.addEventListener("pointerenter", enter);
        link.addEventListener("pointerleave", hide);
        return () => {
          link.removeEventListener("pointerenter", enter);
          link.removeEventListener("pointerleave", hide);
        };
      });
      window.addEventListener("pointermove", onMove, { passive: true });

      return () => {
        listeners.forEach((off) => off());
        window.removeEventListener("pointermove", onMove);
        gsap.set(preview, { clearProps: "all" });
        preview.replaceChildren();
      };
    });
  }

  return () => {
    cleanups.forEach((fn) => fn());
    mm.revert();
  };
}
