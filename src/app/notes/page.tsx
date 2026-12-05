import type { Metadata } from "next";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: site.notes.title,
  description: site.notes.description,
  alternates: { canonical: "/notes" },
};

// Placeholder until the MDX notes land (Phase 6).
export default function NotesPage() {
  return (
    <section className="container-x flex min-h-[70svh] flex-col justify-end pt-(--nav-h) pb-[clamp(48px,8vw,112px)]">
      <p className="type-label text-muted">{site.notes.description}</p>
      <h1 className="type-display mt-4 text-title wrap-anywhere">{site.notes.title}</h1>
      <p className="type-label mt-6">{site.notes.comingSoon}</p>
    </section>
  );
}
