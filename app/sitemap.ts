import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: site.url, lastModified: now, changeFrequency: "monthly", priority: 1 },
    ...projects.map((p) => ({
      url: `${site.url}/homes/${p.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: p.latest ? 0.9 : 0.7,
      images: [`${site.url}${p.cover.src}`],
    })),
  ];
}
