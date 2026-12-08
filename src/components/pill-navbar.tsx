"use client";

// Patrón Pill Navbar adaptado desde 21st.dev (@shadcnui-blocks/navbar-04).
// La instalación por CLI desde 21st.dev requiere API key (21st.dev/mcp), así
// que el patrón está reescrito acá con Sheet de shadcn en vez de instalado.

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { Menu, MessageCircle } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useLang } from "@/components/locale-provider";
import { waHref, waMessage, type Lang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "#vinos", es: "Vinos", en: "Wines", pt: "Vinhos" },
  { href: "#salidas-2027", es: "Salidas 2027", en: "2027 trips", pt: "Viagens 2027" },
  { href: "#eventos", es: "Eventos", en: "Events", pt: "Eventos" },
  { href: "#opiniones", es: "Opiniones", en: "Reviews", pt: "Avaliações" },
  { href: "#contacto", es: "Contacto", en: "Contact", pt: "Contato" },
];

const UI = {
  es: { cta: "Consultar", sheetCta: "Consultar por WhatsApp", lang: "Idioma" },
  en: { cta: "Contact", sheetCta: "Chat on WhatsApp", lang: "Language" },
  pt: { cta: "Contato", sheetCta: "Falar no WhatsApp", lang: "Idioma" },
} satisfies Record<Lang, { cta: string; sheetCta: string; lang: string }>;

export function PillNavbar() {
  const [active, setActive] = useState<string>("");
  const { lang, setLang } = useLang();
  const pathname = usePathname();
  // En las páginas internas los links apuntan a las secciones de la home.
  const onHome = pathname === "/";
  const hrefFor = (hash: string) => (onHome ? hash : `/${hash}`);
  const copy = UI[lang];
  const waCta = waHref(waMessage(lang, "general"));

  // Scrollspy: marca la sección visible en el nav (desktop y sheet mobile).
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 },
    );
    LINKS.forEach((link) => {
      const el = document.getElementById(link.href.slice(1));
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-[max(0.75rem,env(safe-area-inset-top))] sm:px-5 sm:pt-[max(1.25rem,env(safe-area-inset-top))]">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-full border border-white/70 bg-white/90 p-1 shadow-[0_10px_36px_rgba(30,37,43,0.16)] backdrop-blur-md">
        <a href={onHome ? "#inicio" : "/"} className="group flex min-w-0 items-center gap-3 pl-2" aria-label="Latitud Mendoza, inicio">
          <span className="compass-child flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white p-1 ring-1 ring-stone-300">
            <Image src="/img/rosa-vientos.jpg" alt="" width={44} height={44} suppressHydrationWarning className="h-full w-full object-contain" priority />
          </span>
          <span className="min-w-0 leading-tight">
            <span className="block truncate text-sm font-semibold whitespace-nowrap text-slate-900 min-[420px]:text-base sm:text-lg">
              Latitud Mendoza
            </span>
            <span className="block truncate text-[11px] font-semibold whitespace-nowrap text-brand-terracotta-dark">
              Viajes y turismo
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-5 lg:flex xl:gap-7" aria-label="Principal">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={hrefFor(link.href)}
              aria-current={active === link.href.slice(1) ? "location" : undefined}
              className={cn(
                "rounded-full px-3 py-1.5 text-sm font-semibold transition-colors",
                active === link.href.slice(1)
                  ? "bg-brand-sand-muted text-brand-terracotta-dark"
                  : "text-slate-700 hover:text-brand-terracotta",
              )}
            >
              {link[lang]}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5">
          <label className="sr-only" htmlFor="lang-select">{copy.lang}</label>
          <select
            id="lang-select"
            value={lang}
            onChange={(e) => setLang(e.target.value as Lang)}
            className="h-11 rounded-full border border-transparent bg-brand-terracotta px-2 text-sm font-semibold text-white shadow-md transition-colors hover:bg-brand-terracotta-dark focus-visible:bg-brand-terracotta-dark sm:px-3"
          >
            <option value="es">ES</option>
            <option value="en">EN</option>
            <option value="pt">PT</option>
          </select>

          <Sheet>
            <SheetTrigger
              render={
                <Button variant="ghost" size="icon" className="size-11 rounded-full lg:hidden" aria-label="Abrir menú" />
              }
            >
              <Menu className="size-5" aria-hidden="true" />
            </SheetTrigger>
            <SheetContent side="right" className="w-[85vw] max-w-xs bg-brand-sand-muted p-0">
              <SheetHeader className="border-b border-stone-200 px-6 pt-6 pb-4">
                <SheetTitle className="text-lg font-semibold">
                  Latitud Mendoza
                </SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col px-3 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))]" aria-label="Menú móvil">
                {LINKS.map((link) => (
                  <SheetClose
                    key={link.href}
                    render={
                      <a
                        href={hrefFor(link.href)}
                        aria-current={active === link.href.slice(1) ? "location" : undefined}
                        className={cn(
                          "rounded-xl px-3 py-3.5 text-base font-semibold text-slate-800 transition-colors hover:bg-white",
                          active === link.href.slice(1) && "bg-white text-brand-terracotta-dark",
                        )}
                      />
                    }
                  >
                    {link[lang]}
                  </SheetClose>
                ))}
                <SheetClose
                  render={
                    <a
                      href={waCta}
                      target="_blank"
                      rel="noopener"
                      className={cn(
                        buttonVariants({
                          className:
                            "mt-4 h-12 w-full rounded-full bg-brand-terracotta font-semibold text-white hover:bg-brand-terracotta-dark",
                        }),
                      )}
                    />
                  }
                >
                  <MessageCircle className="size-[18px]" aria-hidden="true" />
                  {copy.sheetCta}
                </SheetClose>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
