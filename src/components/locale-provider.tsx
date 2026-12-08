"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { LANG_TAG, langFromPath, type Lang } from "@/lib/i18n";

/**
 * El idioma sale de la URL (/, /en, /pt): no hace falta guardarlo en ningún lado y
 * cada idioma se puede compartir con su propio link. Este provider solo mantiene
 * el atributo lang del <html> al día cuando se navega entre idiomas.
 */
export function LocaleProvider({ children }: { children: ReactNode }) {
  const lang = useLang().lang;
  useEffect(() => {
    document.documentElement.lang = LANG_TAG[lang];
  }, [lang]);
  return <>{children}</>;
}

export function useLang(): { lang: Lang } {
  return { lang: langFromPath(usePathname()) };
}
