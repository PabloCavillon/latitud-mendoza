import type { Metadata } from "next";
import { EXPERIENCIAS, getExperiencia } from "@/lib/experiencias";
import type { Lang } from "@/lib/i18n";
import { alternatesFor, ogLocales } from "@/lib/seo";

export function experienciaParams() {
  return EXPERIENCIAS.map((e) => ({ slug: e.slug }));
}

export function experienciaMetadata(slug: string, lang: Lang): Metadata {
  const exp = getExperiencia(slug);
  if (!exp) return {};
  const c = exp.copy[lang];
  const alternates = alternatesFor(lang, `/experiencias/${exp.slug}`);
  return {
    title: `${c.metaTitle} | Latitud Mendoza`,
    description: c.metaDescription,
    alternates,
    openGraph: {
      title: c.metaTitle,
      description: c.metaDescription,
      url: alternates?.canonical as string,
      type: "article",
      ...ogLocales(lang),
      images: [{ url: exp.img, alt: c.alt }],
    },
  };
}
