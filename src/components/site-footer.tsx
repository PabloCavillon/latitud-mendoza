/* eslint-disable @next/next/no-img-element -- plain img avoids a Next 16 dev hydration mismatch on the loading attribute */
import { AtSign, MapPin, MessageCircle } from "lucide-react";
import Link from "next/link";
import { WaLink } from "@/components/wa-link";
import { IG_URL, MAPS_URL, WA_GENERAL, WA_GUARDIA } from "@/lib/contacto";

export function SiteFooter() {
  return (
    <>
      <footer className="border-t border-[#e9ddcd] bg-brand-sand-muted pt-16 pb-[max(2rem,env(safe-area-inset-bottom))] text-stone-700">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <div className="grid grid-cols-1 gap-10 border-b border-[#e2d2bd] pb-12 md:grid-cols-4">
            <div className="space-y-4">
              <div className="group flex items-center gap-3">
                <span className="compass-child flex h-11 w-11 items-center justify-center overflow-hidden rounded-full bg-white p-1 ring-1 ring-stone-300">
                  <img src="/img/rosa-vientos.jpg" alt="" width={40} height={40} loading="lazy" suppressHydrationWarning className="h-full w-full object-contain" />
                </span>
                <span className="leading-tight">
                  <span className="block text-base font-bold tracking-wide text-slate-900 uppercase">
                    Latitud Mendoza
                  </span>
                  <span className="block text-[11px] font-semibold tracking-[0.12em] text-brand-terracotta-dark uppercase">
                    Viajes y turismo
                  </span>
                </span>
              </div>
              <p className="text-sm leading-relaxed text-stone-600">
                Tu mejor viaje es el próximo.
                <br />
                Legajo Nº 19716.
              </p>
              <div className="flex items-center gap-3 pt-1">
                <a
                  aria-label="Instagram de Latitud Mendoza"
                  href={IG_URL}
                  target="_blank"
                  rel="noopener"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-stone-300 bg-white text-slate-800 transition-colors hover:border-brand-terracotta hover:bg-brand-terracotta hover:text-white"
                >
                  <AtSign className="size-[18px]" aria-hidden="true" />
                </a>
                <a
                  aria-label="WhatsApp de Latitud Mendoza"
                  href={WA_GENERAL}
                  target="_blank"
                  rel="noopener"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-stone-300 bg-white text-slate-800 transition-colors hover:border-brand-terracotta hover:bg-brand-terracotta hover:text-white"
                >
                  <MessageCircle className="size-[18px]" aria-hidden="true" />
                </a>
                <a
                  aria-label="Latitud Mendoza en Google Maps"
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-stone-300 bg-white text-slate-800 transition-colors hover:border-brand-terracotta hover:bg-brand-terracotta hover:text-white"
                >
                  <MapPin className="size-[18px]" aria-hidden="true" />
                </a>
              </div>
            </div>

            <nav aria-label="Experiencias">
              <h3 className="mb-4 text-sm font-semibold text-slate-900">Experiencias</h3>
              <ul className="space-y-2.5 text-sm font-medium">
                <li><Link className="inline-flex min-h-11 items-center transition-colors hover:text-brand-terracotta" href="/#vinos">Tours de vino</Link></li>
                <li><Link className="inline-flex min-h-11 items-center transition-colors hover:text-brand-terracotta" href="/#salidas-2027">Camboriú 2027</Link></li>
                <li><Link className="inline-flex min-h-11 items-center transition-colors hover:text-brand-terracotta" href="/#salidas-2027">Brasil aéreo</Link></li>
                <li><Link className="inline-flex min-h-11 items-center transition-colors hover:text-brand-terracotta" href="/#salidas-2027">Norte Argentino</Link></li>
              </ul>
            </nav>

            <nav aria-label="Salidas especiales">
              <h3 className="mb-4 text-sm font-semibold text-slate-900">Salidas especiales</h3>
              <ul className="space-y-2.5 text-sm font-medium">
                <li><Link className="inline-flex min-h-11 items-center transition-colors hover:text-brand-terracotta" href="/#eventos">River vs Inter Miami</Link></li>
                <li><Link className="inline-flex min-h-11 items-center transition-colors hover:text-brand-terracotta" href="/#eventos">Mendoza Modo Sunset</Link></li>
                <li><Link className="inline-flex min-h-11 items-center transition-colors hover:text-brand-terracotta" href="/#opiniones">Opiniones de viajeros</Link></li>
                <li><Link className="inline-flex min-h-11 items-center transition-colors hover:text-brand-terracotta" href="/#faq">Preguntas frecuentes</Link></li>
              </ul>
            </nav>

            <div>
              <h3 className="mb-4 text-sm font-semibold text-slate-900">Contacto</h3>
              <ul className="space-y-2.5 text-sm font-medium tabular-nums">
                <li>Av. España 808, M5500 Mendoza</li>
                <li>Lun a Vie 08:30–18:00 hs</li>
                <li>Sáb 09:00–14:00 hs</li>
                <li>
                  <a className="inline-flex min-h-11 items-center transition-colors hover:text-brand-terracotta" href={WA_GENERAL} target="_blank" rel="noopener">
                    261 205 1316
                  </a>
                </li>
                <li>
                  <a className="inline-flex min-h-11 items-center transition-colors hover:text-brand-terracotta" href={WA_GUARDIA} target="_blank" rel="noopener">
                    261 760 7432 · Guardia 24 hs
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-3 pt-8 text-xs text-stone-600 sm:flex-row">
            <p>© 2026 Latitud Mendoza, Viajes y turismo. Todos los derechos reservados.</p>
            <p>Precios y salidas sujetos a disponibilidad: confirmalos por WhatsApp.</p>
          </div>
        </div>
      </footer>

      <WaLink
        kind="general"
        ariaLabel="Consultar por WhatsApp"
        className="fixed right-[max(1.25rem,env(safe-area-inset-right))] bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-50 flex h-14 w-14 items-center justify-center rounded-full bg-brand-terracotta text-white shadow-xl transition-transform duration-200 hover:bg-brand-terracotta-dark active:scale-90"
      >
        <MessageCircle className="size-7" fill="currentColor" aria-hidden="true" />
      </WaLink>
    </>
  );
}
