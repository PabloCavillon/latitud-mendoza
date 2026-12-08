// Idiomas del sitio. Español vive en la raíz (/), inglés en /en y portugués en /pt,
// así cada idioma tiene su propia URL (mejor para Google y para compartir links).
export type Lang = "es" | "en" | "pt";

export const LANGS: Lang[] = ["es", "en", "pt"];
export const DEFAULT_LANG: Lang = "es";

export const LANG_TAG: Record<Lang, string> = { es: "es-AR", en: "en", pt: "pt-BR" };
export const OG_LOCALE: Record<Lang, string> = { es: "es_AR", en: "en_US", pt: "pt_BR" };

/** Nombre de cada idioma escrito en su propio idioma, como se muestra en el selector. */
export const LANG_NAME: Record<Lang, string> = { es: "Español", en: "English", pt: "Português" };

export function isLang(value: string | undefined): value is Lang {
  return value === "es" || value === "en" || value === "pt";
}

/** Idioma a partir de la URL: /en/... y /pt/... son inglés y portugués; el resto, español. */
export function langFromPath(pathname: string | null): Lang {
  const first = pathname?.split("/")[1];
  return first === "en" || first === "pt" ? first : DEFAULT_LANG;
}

/** Quita el prefijo de idioma de una ruta: /en/experiencias/x → /experiencias/x. */
export function stripLang(pathname: string): string {
  const rest = pathname.replace(/^\/(en|pt)(?=\/|$)/, "");
  return rest === "" ? "/" : rest;
}

/** Ruta en el idioma pedido: ("/experiencias/x", "pt") → "/pt/experiencias/x". */
export function localePath(lang: Lang, path = "/"): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (lang === DEFAULT_LANG) return clean;
  return clean === "/" ? `/${lang}` : `/${lang}${clean}`;
}

/** Link a una sección de la home en el idioma pedido: ("en", "#vinos") → "/en#vinos". */
export function homeAnchor(lang: Lang, hash: string): string {
  return `${localePath(lang, "/")}${hash}`;
}

// ---------- WhatsApp ----------

export const WA_NUMBER = "5492612051316";
export const WA_GUARDIA_NUMBER = "5492617607432";

export type WaKind = "general" | "info" | "reserve" | "guardia";

const GENERAL: Record<Lang, string> = {
  es: "¡Hola, Latitud Mendoza! Quiero consultar por un viaje.",
  en: "Hi, Latitud Mendoza! I'd like to ask about a trip.",
  pt: "Olá, Latitud Mendoza! Quero consultar sobre uma viagem.",
};

const GUARDIA: Record<Lang, string> = {
  es: "¡Hola, Latitud Mendoza! Estoy de viaje y necesito ayuda.",
  en: "Hi, Latitud Mendoza! I'm on a trip and need help.",
  pt: "Olá, Latitud Mendoza! Estou em viagem e preciso de ajuda.",
};

const INFO: Record<Lang, (topic: string) => string> = {
  es: (topic) => `¡Hola, Latitud Mendoza! Quiero info de ${topic}. ¿Qué fechas tienen disponibles?`,
  en: (topic) => `Hi, Latitud Mendoza! I'd like info about ${topic}. Which dates are available?`,
  pt: (topic) => `Olá, Latitud Mendoza! Quero informações sobre ${topic}. Quais datas estão disponíveis?`,
};

const RESERVE: Record<Lang, (topic: string) => string> = {
  es: (topic) => `¡Hola, Latitud Mendoza! Quiero pre-reservar ${topic}. ¿Me pasan la info?`,
  en: (topic) => `Hi, Latitud Mendoza! I'd like to pre-book ${topic}. Could you send me the details?`,
  pt: (topic) => `Olá, Latitud Mendoza! Quero fazer a pré-reserva de ${topic}. Podem me passar as informações?`,
};

export function waMessage(lang: Lang, kind: WaKind = "info", topic = "") {
  if (kind === "general") return GENERAL[lang];
  if (kind === "guardia") return GUARDIA[lang];
  if (kind === "reserve") return RESERVE[lang](topic);
  return INFO[lang](topic);
}

export function waHref(msg: string, number = WA_NUMBER) {
  return `https://wa.me/${number}?text=${encodeURIComponent(msg)}`;
}

// ---------- Precios ----------

/**
 * Precio con el formato de cada idioma. En español se usa "$" como en los flyers;
 * en inglés y portugués se aclara "ARS" para que nadie lo confunda con dólares.
 */
export function formatPrice(lang: Lang, amount: number, currency: "ARS" | "USD"): string {
  const sep = lang === "en" ? "," : ".";
  const n = Math.round(amount)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, sep);
  if (currency === "USD") return `USD ${n}`;
  return lang === "es" ? `$${n}` : `ARS ${n}`;
}
