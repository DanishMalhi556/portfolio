import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: site.seo.url, lastModified: now, changeFrequency: "monthly", priority: 1 },
    ...site.projects.map((p) => ({
      url: `${site.seo.url}/work/${p.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${site.seo.url}/notes`, lastModified: now, changeFrequency: "monthly", priority: 0.3 },
  ];
}
