"use client";

import { useEffect, useRef, useState, type ComponentType } from "react";

/** Downloads the contact form only when the Contact section is within ~one screen of the viewport. */
export function ContactFormLoader() {
  const ref = useRef<HTMLDivElement>(null);
  const [Form, setForm] = useState<ComponentType | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let alive = true;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        import("./ContactForm").then((mod) => alive && setForm(() => mod.ContactForm));
      },
      { rootMargin: "100% 0px" },
    );
    io.observe(el);
    return () => {
      alive = false;
      io.disconnect();
    };
  }, []);

  return (
    <div ref={ref} className="min-h-[520px]">
      {Form ? (
        <Form />
      ) : (
        // Skeleton with the form's footprint, so nothing shifts when it arrives.
        <div aria-hidden="true" className="flex flex-col gap-12 pt-6">
          <div className="grid gap-8 md:grid-cols-2">
            <span className="h-px bg-line" />
            <span className="h-px bg-line" />
          </div>
          <span className="h-px bg-line" />
          <span className="mt-16 h-px bg-line" />
          <span className="mt-6 h-12 w-44 bg-surface" />
        </div>
      )}
    </div>
  );
}
