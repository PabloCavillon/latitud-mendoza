// Idioma y mensajes de WhatsApp. El idioma elegido en el nav define el texto
// que se precarga al abrir el chat con la agencia.
export type Lang = "es" | "en" | "pt";

export const LANG_TAG: Record<Lang, string> = { es: "es-AR", en: "en", pt: "pt-BR" };

export const WA_NUMBER = "5492612051316";

export type WaKind = "general" | "info" | "reserve";

const GENERAL: Record<Lang, string> = {
  es: "Hola Latitud Mendoza! Quiero consultar por un viaje.",
  en: "Hi Latitud Mendoza! I'd like to ask about a trip.",
  pt: "Olá Latitud Mendoza! Quero consultar sobre uma viagem.",
};

const INFO: Record<Lang, (topic: string) => string> = {
  es: (topic) => `Hola Latitud Mendoza! Quiero info de ${topic}. Fechas disponibles?`,
  en: (topic) => `Hi Latitud Mendoza! I'd like info about ${topic}. Available dates?`,
  pt: (topic) => `Olá Latitud Mendoza! Quero informações sobre ${topic}. Datas disponíveis?`,
};

const RESERVE: Record<Lang, (topic: string) => string> = {
  es: (topic) => `Hola Latitud Mendoza! Quiero reservar ${topic}. Info?`,
  en: (topic) => `Hi Latitud Mendoza! I'd like to book ${topic}. Info?`,
  pt: (topic) => `Olá Latitud Mendoza! Quero reservar ${topic}. Informações?`,
};

export function waMessage(lang: Lang, kind: WaKind = "info", topic = "") {
  if (kind === "general") return GENERAL[lang];
  if (kind === "reserve") return RESERVE[lang](topic);
  return INFO[lang](topic);
}

export function waHref(msg: string) {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
}
