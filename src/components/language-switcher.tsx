"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Check, ChevronDown, Globe } from "lucide-react";
import { UI } from "@/content/ui";
import { LANG_NAME, LANG_TAG, LANGS, langFromPath, localePath, stripLang, type Lang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/** Misma página en otro idioma, conservando la sección (#hash) en la que está el usuario. */
function useTargets() {
  const pathname = usePathname() ?? "/";
  const lang = langFromPath(pathname);
  const base = stripLang(pathname);
  const hrefFor = (l: Lang) => localePath(l, base);
  const keepHash = (e: React.MouseEvent<HTMLAnchorElement>, l: Lang) => {
    if (l === lang || !window.location.hash) return;
    e.currentTarget.href = `${hrefFor(l)}${window.location.hash}`;
  };
  return { lang, hrefFor, keepHash };
}

/**
 * Selector de idioma del nav: un botón con el globo y el idioma actual que abre
 * un menú con los tres idiomas escritos en su propio idioma. Cierra con Escape,
 * con un clic afuera o al elegir.
 */
export function LanguageMenu({ className }: { className?: string }) {
  const { lang, hrefFor, keepHash } = useTargets();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();
  const t = UI[lang];

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    // Al abrir, el foco va a la opción del idioma actual.
    rootRef.current?.querySelector<HTMLAnchorElement>('[aria-current="true"]')?.focus();
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const onMenuKey = (e: React.KeyboardEvent<HTMLUListElement>) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    const items = Array.from(e.currentTarget.querySelectorAll<HTMLAnchorElement>("a"));
    const i = items.indexOf(document.activeElement as HTMLAnchorElement);
    const next = e.key === "ArrowDown" ? (i + 1) % items.length : (i - 1 + items.length) % items.length;
    items[next]?.focus();
  };

  return (
    <div ref={rootRef} className={cn("relative", className)}>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={`${t.changeLanguage}: ${LANG_NAME[lang]}`}
        className={cn(
          "flex h-11 items-center gap-1.5 rounded-full px-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-brand-sand-muted hover:text-brand-terracotta-dark",
          open && "bg-brand-sand-muted text-brand-terracotta-dark",
        )}
      >
        <Globe className="size-[18px]" aria-hidden="true" />
        <span className="uppercase tabular-nums">{lang}</span>
        <ChevronDown
          className={cn("size-3.5 opacity-70 motion-safe:transition-transform", open && "rotate-180")}
          aria-hidden="true"
        />
      </button>

      <div
        id={menuId}
        hidden={!open}
        className="absolute top-[calc(100%+0.6rem)] right-0 z-50 w-52 origin-top-right rounded-2xl border border-stone-200/80 bg-white p-1.5 shadow-[0_18px_48px_rgba(30,37,43,0.18)] motion-safe:animate-in motion-safe:fade-in-0 motion-safe:zoom-in-95"
      >
        <p className="px-3 pt-2 pb-1.5 text-[11px] font-semibold tracking-[0.12em] text-stone-500 uppercase">{t.language}</p>
        <ul onKeyDown={onMenuKey}>
          {LANGS.map((l) => (
            <li key={l}>
              <Link
                href={hrefFor(l)}
                scroll={false}
                hrefLang={LANG_TAG[l]}
                lang={LANG_TAG[l]}
                aria-current={l === lang ? "true" : undefined}
                onClick={(e) => {
                  keepHash(e, l);
                  setOpen(false);
                }}
                className={cn(
                  "flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-medium text-slate-800 transition-colors hover:bg-brand-sand-muted focus-visible:bg-brand-sand-muted",
                  l === lang && "text-brand-terracotta-dark",
                )}
              >
                <span className="flex h-7 w-9 items-center justify-center rounded-md bg-stone-100 text-[11px] font-bold tracking-wide text-stone-600 uppercase">
                  {l}
                </span>
                <span className="flex-1">{LANG_NAME[l]}</span>
                {l === lang ? <Check className="size-4 text-brand-terracotta" aria-hidden="true" /> : null}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** Versión para el menú del celular: control segmentado ES · EN · PT. */
export function LanguageSegmented({ className }: { className?: string }) {
  const { lang, hrefFor, keepHash } = useTargets();
  return (
    <div className={cn("grid grid-cols-3 gap-1 rounded-full bg-white p-1 ring-1 ring-stone-200", className)} role="group" aria-label={UI[lang].language}>
      {LANGS.map((l) => (
        <Link
          key={l}
          href={hrefFor(l)}
          scroll={false}
          hrefLang={LANG_TAG[l]}
          lang={LANG_TAG[l]}
          aria-current={l === lang ? "true" : undefined}
          aria-label={LANG_NAME[l]}
          onClick={(e) => keepHash(e, l)}
          className={cn(
            "flex h-10 items-center justify-center rounded-full text-sm font-semibold uppercase transition-colors",
            l === lang ? "bg-brand-terracotta text-white shadow-sm" : "text-slate-700 hover:bg-brand-sand-muted",
          )}
        >
          {l}
        </Link>
      ))}
    </div>
  );
}
