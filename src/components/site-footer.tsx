"use client";
/* eslint-disable @next/next/no-img-element -- plain img avoids a Next 16 dev hydration mismatch on the loading attribute */
import { AtSign, MapPin, MessageCircle } from "lucide-react";
import { useLang } from "@/components/locale-provider";
import { WaLink } from "@/components/wa-link";
import { UI } from "@/content/ui";
import { IG_URL, MAPS_URL } from "@/lib/contacto";

export function SiteFooter() {
  const { lang } = useLang();
  const t = UI[lang].footer;
  return (
    <>
      <footer className="border-t border-[#e9ddcd] bg-brand-sand-muted pt-12 pb-[max(2rem,env(safe-area-inset-bottom))] text-stone-700">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          {/* Footer simple: marca, redes y dirección. Los links y teléfonos ya están en el nav y en Contacto. */}
          <div className="grid grid-cols-1 items-center justify-items-center gap-6 border-b border-[#e2d2bd] pb-10 text-center md:grid-cols-3 md:justify-items-stretch">
            <div className="flex flex-col items-center gap-3 md:items-start md:text-left">
            <div className="group flex items-center gap-3 text-left">
              <span className="compass-child flex h-11 w-11 items-center justify-center overflow-hidden rounded-full bg-white p-1 ring-1 ring-stone-300">
                <img src="/img/rosa-vientos.jpg" alt="" width={40} height={40} loading="lazy" suppressHydrationWarning className="h-full w-full object-contain" />
              </span>
              <span className="leading-tight">
                <span className="block text-base font-bold tracking-wide text-slate-900 uppercase">
                  Latitud Mendoza
                </span>
                <span className="block text-[11px] font-semibold tracking-[0.12em] text-brand-terracotta-dark uppercase">
                  {UI[lang].brandTagline}
                </span>
              </span>
            </div>
            <p className="text-sm leading-relaxed text-stone-600">
              {t.tagline}
              <br />
              {t.license}
            </p>
            </div>
            <div className="flex items-center justify-center gap-3 md:order-none">
              <a aria-label={t.igLabel} href={IG_URL} target="_blank" rel="noopener" className="flex h-11 w-11 items-center justify-center rounded-full border border-stone-300 bg-white text-slate-800 transition-colors hover:border-brand-terracotta hover:bg-brand-terracotta hover:text-white">
                <AtSign className="size-[18px]" aria-hidden="true" />
              </a>
              <WaLink kind="general" ariaLabel={t.waLabel} className="flex h-11 w-11 items-center justify-center rounded-full border border-stone-300 bg-white text-slate-800 transition-colors hover:border-brand-terracotta hover:bg-brand-terracotta hover:text-white">
                <MessageCircle className="size-[18px]" aria-hidden="true" />
              </WaLink>
              <a aria-label={t.mapsLabel} href={MAPS_URL} target="_blank" rel="noopener" className="flex h-11 w-11 items-center justify-center rounded-full border border-stone-300 bg-white text-slate-800 transition-colors hover:border-brand-terracotta hover:bg-brand-terracotta hover:text-white">
                <MapPin className="size-[18px]" aria-hidden="true" />
              </a>
            </div>
            <ul className="space-y-1 text-sm text-stone-600 tabular-nums md:text-right">
              <li>Av. España 808, M5500 Mendoza</li>
              <li>{t.weekdays}</li>
              <li>{t.saturday}</li>
            </ul>
          </div>

          <div className="flex flex-col items-center justify-center gap-x-6 gap-y-3 pt-8 text-center text-xs text-stone-600 sm:flex-row md:justify-between">
            <p>{t.rights}</p>
            <p>{t.disclaimer}</p>
          </div>
        </div>
      </footer>

      <WaLink
        kind="general"
        ariaLabel={t.floatingWa}
        className="fixed right-[max(1.25rem,env(safe-area-inset-right))] bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-50 flex h-14 w-14 items-center justify-center rounded-full bg-brand-terracotta text-white shadow-xl transition-transform duration-200 hover:bg-brand-terracotta-dark active:scale-90"
      >
        <MessageCircle className="size-7" fill="currentColor" aria-hidden="true" />
      </WaLink>
    </>
  );
}
