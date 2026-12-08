import type { Metadata } from "next";
import { LANGS, LANG_TAG, OG_LOCALE, localePath, type Lang } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";

/** URL canónica y alternativas por idioma (hreflang) de una ruta. */
export function alternatesFor(lang: Lang, path: string): Metadata["alternates"] {
  const languages: Record<string, string> = {};
  for (const l of LANGS) languages[LANG_TAG[l]] = `${SITE_URL}${localePath(l, path)}`;
  languages["x-default"] = `${SITE_URL}${localePath("es", path)}`;
  return { canonical: `${SITE_URL}${localePath(lang, path)}`, languages };
}

export function ogLocales(lang: Lang) {
  return {
    locale: OG_LOCALE[lang],
    alternateLocale: LANGS.filter((l) => l !== lang).map((l) => OG_LOCALE[l]),
  };
}
