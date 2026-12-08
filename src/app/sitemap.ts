import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { EXPERIENCIAS } from "@/lib/experiencias";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    ...EXPERIENCIAS.map((e) => ({
      url: `${SITE_URL}/experiencias/${e.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
