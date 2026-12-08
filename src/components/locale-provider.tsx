"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { LANG_TAG, type Lang } from "@/lib/i18n";

type LangValue = { lang: Lang; setLang: (lang: Lang) => void };

const KEY = "lang";
const listeners = new Set<() => void>();

function subscribe(cb: () => void) {
  listeners.add(cb);
  window.addEventListener("storage", cb);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", cb);
  };
}

function getSnapshot(): Lang {
  const saved = localStorage.getItem(KEY);
  return saved === "en" || saved === "pt" ? saved : "es";
}

function getServerSnapshot(): Lang {
  return "es";
}

function setLangValue(lang: Lang) {
  localStorage.setItem(KEY, lang);
  listeners.forEach((cb) => cb());
}

const LangContext = createContext<LangValue>({ lang: "es", setLang: () => {} });

export function LocaleProvider({ children }: { children: ReactNode }) {
  // El idioma vive en localStorage como store externo: se lee sin setState en effects.
  const lang = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const setLang = useCallback((next: Lang) => setLangValue(next), []);

  useEffect(() => {
    document.documentElement.lang = LANG_TAG[lang];
  }, [lang]);

  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

export function useLang() {
  return useContext(LangContext);
}
