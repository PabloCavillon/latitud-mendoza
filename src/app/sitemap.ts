import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { EXPERIENCIAS } from "@/lib/experiencias";
import { LANGS, LANG_TAG, localePath } from "@/lib/i18n";

// Cada página aparece en los tres idiomas, con sus alternativas (hreflang).
function entries(path: string, priority: number, changeFrequency: "weekly" | "monthly"): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(LANGS.map((l) => [LANG_TAG[l], `${SITE_URL}${localePath(l, path)}`]));
  return LANGS.map((l) => ({
    url: `${SITE_URL}${localePath(l, path)}`,
    lastModified: new Date(),
    changeFrequency,
    priority,
    alternates: { languages },
  }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...entries("/", 1, "weekly"),
    ...EXPERIENCIAS.flatMap((e) => entries(`/experiencias/${e.slug}`, 0.8, "monthly")),
  ];
}
