/* eslint-disable @next/next/no-img-element -- plain img avoids a Next 16 dev hydration mismatch on the loading attribute */
import Image from "next/image";
import {
  ArrowDown,
  ArrowRight,
  AtSign,
  BadgeCheck,
  CalendarDays,
  ChevronDown,
  Check,
  CreditCard,
  MapPin,
  MessageCircle,
  Phone,
  Star,
  Sun,
  Ticket,
  Wine,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { PillNavbar } from "@/components/pill-navbar";
import { Reveal } from "@/components/reveal";
import { PostalesGallery } from "@/components/postales";

const IMG = {
  tasting:
    "/img/cava.jpg",
  table:
    "/img/bodega.jpg",
  valley:
    "/img/valle.jpg",
  closing:
    "/img/cabalgata.jpg",
};

const WA_NUM = "5492612051316";
const wa = (msg: string) => `https://wa.me/${WA_NUM}?text=${encodeURIComponent(msg)}`;
const WA_GENERAL = wa("Hola Latitud Mendoza! Quiero consultar por un viaje.");
const WA_GUARDIA = `https://wa.me/5492617607432?text=${encodeURIComponent("Hola Latitud Mendoza! Necesito ayuda, guardia en viaje.")}`;
const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Latitud+Mendoza+Av.+Espa%C3%B1a+808+Mendoza";
const IG_URL = "https://www.instagram.com/latitud_mendoza/";

function Stars({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex shrink-0 items-center gap-0.5 text-brand-gold ${className}`} aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="size-[18px]" fill="currentColor" strokeWidth={0} />
      ))}
    </span>
  );
}

function Includes({ items, dark = false }: { items: string[]; dark?: boolean }) {
  return (
    <ul className={`space-y-2.5 text-sm ${dark ? "text-teal-50/90" : "text-stone-700"}`}>
      {items.map((item) => (
        <li key={item} className="flex gap-2.5">
          <Check className={`mt-0.5 size-[18px] shrink-0 ${dark ? "text-brand-sand" : "text-brand-terracotta"}`} aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function SectionTitle({
  title,
  subtitle,
  light = false,
}: {
  title: string;
  subtitle?: string;
  light?: boolean;
}) {
  return (
    <Reveal className="mx-auto max-w-3xl text-center">
      <h2
        className={`text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-[2.75rem] ${light ? "text-white" : "text-slate-900"}`}
      >
        {title}
      </h2>
      <span
        aria-hidden="true"
        className={`mx-auto mt-4 block h-1 w-16 rounded-full ${light ? "bg-brand-sand" : "bg-brand-terracotta"}`}
      />
      {subtitle ? (
        <p
          className={`mx-auto mt-5 max-w-2xl text-base leading-relaxed sm:text-lg ${light ? "text-teal-50/90" : "text-stone-600"}`}
        >
          {subtitle}
        </p>
      ) : null}
    </Reveal>
  );
}

// Datos verificables: Google Maps (4,8 con 13 reseñas), flyers y cartel del local.
const STATS = [
  { value: "4,8 ★", label: "13 reseñas en Google" },
  { value: "24 hs", label: "Guardia en viaje" },
  { value: "3", label: "Cuotas sin interés" },
  { value: "$100.000", label: "Tour de vinos, desde" },
];

function MoreInfo({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  // En desktop se ve todo; en el celular el detalle queda plegado para acortar la tarjeta.
  return (
    <>
      <div className="hidden md:block">{children}</div>
      <details className="group/more md:hidden">
        <summary
          className={`flex min-h-11 cursor-pointer list-none items-center gap-1.5 text-sm font-semibold [&::-webkit-details-marker]:hidden ${dark ? "text-brand-sand" : "text-brand-terracotta"}`}
        >
          <span className="group-open/more:hidden">Ver detalles</span>
          <span className="hidden group-open/more:inline">Ocultar detalles</span>
          <ChevronDown className="size-4 transition-transform group-open/more:rotate-180" aria-hidden="true" />
        </summary>
        {children}
      </details>
    </>
  );
}

const WINES = [
  {
    img: IMG.table,
    alt: "Mesa de degustación con copas de vino en una bodega boutique",
    tag: "Bodega boutique",
    title: "Mendoza Boutique",
    text: "Bodegas boutique y artesanales, visita a una olivícola y almuerzo en bodega boutique. La experiencia completa, sin apuro y con todo resuelto.",
    includes: ["Visitas y degustaciones en bodegas", "Almuerzo en bodega boutique", "Transporte con conductor"],
    price: "$110.000",
    msg: "Hola Latitud Mendoza! Quiero info del tour Mendoza Boutique ($110.000 base 2). Fechas disponibles?",
  },
  {
    img: IMG.tasting,
    alt: "Degustación de vino tinto servido en copa en una cava artesanal",
    tag: "Bodega artesanal",
    title: "Mendoza Artesanal",
    text: "Lo esencial del vino mendocino: bodegas boutique y artesanales con almuerzo en bodega artesanal.",
    includes: ["Visitas, degustaciones y almuerzo", "Transporte con conductor"],
    price: "$100.000",
    msg: "Hola Latitud Mendoza! Quiero info del tour Mendoza Artesanal ($100.000 base 2). Fechas disponibles?",
  },
  {
    img: IMG.valley,
    alt: "Cordillera de los Andes y embalse frente a los viñedos del Valle de Uco",
    tag: "Alta montaña",
    title: "Valle de Uco",
    text: "Los viñedos de altura frente a la cordillera: bodega boutique, degustaciones con almuerzo incluido y vino libre en la bodega.",
    includes: ["Degustaciones con almuerzo en bodega boutique", "Transporte con conductor ida y vuelta"],
    price: "$160.000",
    msg: "Hola Latitud Mendoza! Quiero info del tour Valle de Uco ($160.000 base 2). Fechas disponibles?",
  },
];

// Reseñas tal como figuran en la ficha de Google Maps (texto recortado donde Google lo corta).
const REVIEWS = [
  {
    name: "Paulo Melgarejo",
    when: "hace 4 meses",
    fiveStars: true,
    text: "Unos genios, muy buena predisposición y aprovechamos el tiempo al máximo. Vinimos en febrero y tuvimos que volver en julio porque nos encantó el trato. Muy recomendable.",
  },
  {
    name: "Agostina Juárez",
    when: "hace 3 meses",
    fiveStars: false,
    text: "¡Excelente servicio! Noe y su equipo siempre nos hicieron sentir como en casa, segunda vez que contratamos sus servicios…",
  },
  {
    name: "Siluaimar Hernández",
    when: "hace 5 meses",
    fiveStars: true,
    text: "Muy feliz de haberlos conocido y contratar sus servicios, fue una experiencia única. Amabilidad y puntualidad fue lo primero, luego la tranquilidad en cada parada…",
  },
];

const FAQS = [
  {
    q: "¿Qué incluye un tour de vinos?",
    a: "Traslado con conductor, visitas y degustaciones en bodegas boutique y artesanales (y olivícola en la opción Boutique), más el almuerzo en bodega según la salida elegida. Los precios publicados son por pasajero en base doble: confirmamos disponibilidad y detalles al instante por WhatsApp.",
  },
  {
    q: "¿Desde dónde salimos?",
    a: "Desde Mendoza, con atención en persona en Av. España 808. Para los aéreos a Brasil hay salidas según fecha desde Buenos Aires, Rosario, Córdoba o Salta. Al consultar te confirmamos el punto exacto de encuentro de tu salida.",
  },
  {
    q: "¿Cómo pago? ¿Hay cuotas?",
    a: "Consultá la financiación de tu salida: el Norte Argentino 2027 se puede pagar en 3 cuotas sin interés con tarjetas bancarizadas, y en Brasil las cuotas varían por fecha y cupo aéreo. También tomamos efectivo y transferencia según la salida. Escribinos y te lo detallamos sin compromiso.",
  },
  {
    q: "¿Qué pasa si necesito ayuda durante el viaje?",
    a: "Tenemos guardia las 24 hs durante tu viaje al 261 760 7432, además de la coordinación permanente en cada salida. No viajás solo: viajás acompañado.",
  },
];

const POSTALES = [
  {
    img: IMG.table,
    alt: "Mesa de degustación en una bodega boutique de Mendoza",
    title: "Viñedos de Mendoza",
    label: "desde $100.000 · con almuerzo en bodega",
    msg: "Hola Latitud Mendoza! Quiero info de los tours de vino. Fechas disponibles?",
  },
  {
    img: IMG.tasting,
    alt: "Copa de vino tinto en una cava artesanal",
    title: "Bodegas artesanales",
    label: "desde $100.000 · base 2 pasajeros",
    msg: "Hola Latitud Mendoza! Quiero info del tour Mendoza Artesanal. Fechas disponibles?",
  },
  {
    img: IMG.valley,
    alt: "Cordillera de los Andes sobre el Valle de Uco",
    title: "Valle de Uco",
    label: "desde $160.000 · frente a la cordillera",
    msg: "Hola Latitud Mendoza! Quiero info del tour Valle de Uco. Fechas disponibles?",
  },
  {
    img: IMG.closing,
    alt: "Cabalgata al atardecer frente a la Cordillera de los Andes",
    title: "Modo Sunset",
    label: "Potrerillos · consultá próximas fechas",
    msg: "Hola Latitud Mendoza! Quiero info de Mendoza Modo Sunset en Potrerillos. Proximas fechas?",
  },
  {
    img: "/img/local.jpg",
    alt: "Local de Latitud Mendoza en Av. España 808",
    title: "Nuestro local",
    label: "Av. España 808 · pasá a visitarnos",
    msg: "Hola Latitud Mendoza! Quiero consultar por un viaje.",
  },
];

export default function Page() {
  return (
    <>
      <a
        href="#inicio"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-brand-terracotta focus:px-5 focus:py-2.5 focus:font-semibold focus:text-white"
      >
        Saltar al contenido
      </a>
      <PillNavbar />
      <div aria-hidden="true" className="scroll-progress fixed top-0 right-0 left-0 z-[60] h-[3px] origin-left bg-brand-terracotta" />

      <main id="inicio">
        {/* Hero a sangre, como la maqueta de Stitch: foto de viñedos con la cordillera,
            texto blanco sobre degradé y dos botones (arena + contorno). */}
        <section className="relative isolate flex min-h-[88svh] items-center overflow-hidden bg-stone-900 pt-[4.5rem]">
          <Image
            src="/img/hero.jpg"
            alt="Viñedos de Mendoza con la Cordillera de los Andes nevada de fondo"
            fill
            sizes="100vw"
            priority
            suppressHydrationWarning
            className="hero-media -z-10 object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-gradient-to-r from-black/70 via-black/35 to-black/5"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-black/45 to-transparent"
          />
          <div className="mx-auto w-full max-w-7xl px-5 py-20 sm:px-6 lg:py-28">
            <div className="max-w-2xl text-white">
              <h1 className="hero-up text-5xl leading-[1.02] font-bold tracking-tight text-balance drop-shadow-md sm:text-6xl lg:text-7xl">
                Tu mejor viaje es el próximo
              </h1>
              <p className="hero-up hero-up-1 mt-4 text-xl font-semibold text-brand-sand drop-shadow sm:text-2xl">
                Agencia de viajes en Mendoza · Av. España 808
              </p>
              <p className="hero-up hero-up-2 mt-5 max-w-xl text-base leading-relaxed text-stone-100 drop-shadow sm:text-lg">
                Viñedos con almuerzo en bodega, escapadas por Argentina y la playa 2027 que
                soñás, con coordinación permanente y guardia las 24 hs.
              </p>
              <div className="hero-up hero-up-3 mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <a
                  href="#vinos"
                  className={buttonVariants({
                    variant: "sand",
                    className: "h-13 rounded-full px-8 text-sm font-semibold shadow-lg max-sm:w-full",
                  })}
                >
                  <Wine className="size-[18px]" aria-hidden="true" />
                  Rutas del vino
                </a>
                <a
                  href="#salidas-2027"
                  className={buttonVariants({
                    variant: "outline",
                    className:
                      "h-13 rounded-full border-white/80 bg-black/15 px-8 text-sm font-semibold text-white backdrop-blur-sm hover:bg-white hover:text-brand-charcoal max-sm:w-full",
                  })}
                >
                  Salidas 2027
                  <ArrowDown className="size-[18px]" aria-hidden="true" />
                </a>
              </div>
              <a
                href="#opiniones"
                className="hero-up hero-up-3 mt-8 inline-flex max-w-full flex-wrap items-center gap-x-2.5 gap-y-1 text-sm font-semibold text-stone-100 drop-shadow transition-colors hover:text-brand-sand"
              >
                <Stars />
                <span className="tabular-nums">4,8 en Google · 13 reseñas</span>
                <span aria-hidden="true" className="text-white/50">·</span>
                <span>Tours de vino desde $100.000</span>
              </a>
            </div>
          </div>
        </section>

        {/* Cifras, como la franja de Stitch, con datos reales de la agencia */}
        <section aria-label="Lo que ofrecemos" className="border-b border-[#e9ddcd] bg-brand-sand-muted">
          <dl className="mx-auto grid max-w-7xl grid-cols-2 px-5 py-10 sm:px-6 lg:grid-cols-4 lg:py-12">
            {STATS.map((s, i) => (
              <div
                key={s.label}
                className={`flex flex-col-reverse items-center px-3 py-4 text-center ${i > 0 ? "lg:border-l lg:border-[#e2d2bd]" : ""} ${i % 2 === 1 ? "max-lg:border-l max-lg:border-[#e2d2bd]" : ""}`}
              >
                <dt className="mt-2 text-xs font-semibold tracking-[0.14em] text-stone-600 uppercase">{s.label}</dt>
                <dd className="text-3xl font-bold tracking-tight text-slate-900 tabular-nums sm:text-5xl">{s.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Vinos: grilla pareja de 3 tarjetas, como "Experiencias destacadas" de Stitch */}
        <section id="vinos" className="relative scroll-mt-24 overflow-hidden py-20 lg:py-28">
          <div className="relative mx-auto max-w-7xl px-5 sm:px-6">
            <SectionTitle
              title="Rutas del vino"
              subtitle="Un día entero entre bodegas boutique y artesanales, con degustaciones, almuerzo en bodega y traslado con conductor incluido. Precios por pasajero en base doble."
            />

            <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {WINES.map((w, i) => (
                <Reveal key={w.title} delay={i * 120}>
                  <Card className="group h-full gap-0 overflow-hidden rounded-2xl border-stone-200/80 bg-white py-0 shadow-sm transition-shadow duration-300 hover:shadow-xl">
                    <div className="relative h-56 overflow-hidden">
                      <Image
                        src={w.img}
                        alt={w.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        loading="lazy"
                        suppressHydrationWarning
                        className="zoom-child object-cover"
                      />
                      <Badge className="absolute bottom-3 left-4 h-auto rounded-full bg-brand-terracotta px-3 py-1 text-[11px] font-semibold tracking-wider text-white uppercase shadow-md hover:bg-brand-terracotta">
                        {w.tag}
                      </Badge>
                    </div>
                    <CardContent className="flex flex-1 flex-col p-6 sm:p-7">
                      <h3 className="text-xl font-semibold text-slate-900">{w.title}</h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-stone-600">{w.text}</p>
                      <div className="mt-4">
                        <Includes items={w.includes} />
                      </div>
                      <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-6">
                        <p className="leading-none">
                          <span className="mb-1.5 block text-xs font-semibold text-stone-500">
                            Por pasajero · base doble
                          </span>
                          <span className="text-2xl font-semibold text-slate-900 tabular-nums">{w.price}</span>
                        </p>
                        <a
                          href={wa(w.msg)}
                          target="_blank"
                          rel="noopener"
                          className={buttonVariants({
                            className:
                              "h-10 rounded-md bg-brand-terracotta px-4 text-xs font-semibold tracking-wider text-white uppercase hover:bg-brand-terracotta-dark",
                          })}
                        >
                          <MessageCircle className="size-4" aria-hidden="true" />
                          Consultar
                        </a>
                      </div>
                    </CardContent>
                  </Card>
                </Reveal>
              ))}
            </div>

            <Reveal className="mt-10 text-center">
              <p className="text-sm text-stone-600 sm:text-base">
                ¿Luján de Cuyo? También hacemos salidas a bodegas de Luján.{" "}
                <a
                  className="font-semibold text-brand-terracotta underline decoration-brand-sand underline-offset-4 hover:text-brand-terracotta-dark"
                  href={wa("Hola Latitud Mendoza! Quiero info de salidas a bodegas de Lujan de Cuyo.")}
                  target="_blank"
                  rel="noopener"
                >
                  Consultá fechas y tarifa
                </a>
              </p>
            </Reveal>
          </div>
        </section>

        {/* Temporada 2027 */}
        <section id="salidas-2027" className="scroll-mt-24 bg-brand-teal py-20 text-white lg:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-6">
            <SectionTitle
              light
              title="Temporada 2027: playa, norte y cuotas"
              subtitle="El viaje que querés, con las cuotas que necesitás. Salidas terrestres y aéreas con coordinación permanente y tarifas promo por tiempo limitado."
            />

            <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              <Reveal>
                <article className="relative flex h-full flex-col rounded-2xl border border-white/15 bg-brand-teal-dark p-7 sm:p-8">
                  <Badge className="absolute -top-3.5 left-7 h-auto rounded-md bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-900 shadow-md hover:bg-white">
                    Cupos limitados
                  </Badge>
                  <h3 className="mt-3 text-2xl font-semibold">Camboriú</h3>
                  <p className="mt-1.5 text-sm font-semibold text-teal-100/80">
                    Terrestre · Bus semicama · Media pensión
                  </p>
                  <p className="mt-6 leading-none">
                    <span className="mb-1.5 block text-xs font-semibold text-teal-100/70">
                      Desde · por persona base doble
                    </span>
                    <span className="text-4xl font-semibold tabular-nums">USD 850</span>
                  </p>
                  <p className="mt-4 text-sm text-teal-50/90 tabular-nums">
                    11 días / 7 noches · Salidas 12/01 · 09/02 · 16/03 · 13/04
                  </p>
                  <div className="mt-4 mb-8">
                    <MoreInfo dark>
                      <div className="pt-2 md:pt-2">
                        <Includes
                          dark
                          items={[
                            "Hotel Sagras, media pensión: desayuno y cena buffet libre",
                            "Excursiones a Bombinhas y barco pirata",
                            "Impuestos incluidos · espacio kids",
                          ]}
                        />
                        <p className="mt-5 text-xs leading-relaxed text-teal-100/70">
                          Butaca cama: +USD 130 ida y vuelta (según salida). Semicama: asiento reclinable amplio; base doble: precio por persona compartiendo habitación.
                        </p>
                      </div>
                    </MoreInfo>
                  </div>
                  <a
                    href={wa("Hola Latitud Mendoza! Quiero info de Camboriu 2027 (terrestre, desde USD 850). Me pasas detalles?")}
                    target="_blank"
                    rel="noopener"
                    className={buttonVariants({
                      variant: "sand",
                      className: "mt-auto h-12 rounded-full px-6 shadow-lg",
                    })}
                  >
                    <MessageCircle className="size-[18px]" aria-hidden="true" />
                    Consultar Camboriú
                  </a>
                </article>
              </Reveal>

              <Reveal delay={120}>
                <article className="relative flex h-full flex-col rounded-2xl border border-white/15 bg-brand-teal-dark p-7 sm:p-8">
                  <Badge className="absolute -top-3.5 left-7 h-auto rounded-md bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-900 shadow-md hover:bg-white">
                    Cupos confirmados
                  </Badge>
                  <h3 className="mt-3 text-2xl font-semibold">Brasil aéreo</h3>
                  <p className="mt-1.5 text-sm font-semibold text-teal-100/80">
                    Verano 2027 · aéreos con cuotas a consultar
                  </p>
                  <p className="mt-6 text-[1.35rem] leading-snug font-semibold">
                    Río de Janeiro
                    <br />
                    Salvador de Bahía · Recife
                  </p>
                  <div className="mt-4 mb-8">
                  <MoreInfo dark>
                  <ul className="space-y-2.5 pt-2 text-sm text-teal-50/90">
                    <li className="flex gap-2.5">
                      <MapPin className="mt-0.5 size-[18px] shrink-0 text-brand-sand" aria-hidden="true" />
                      <span>Río: salidas desde Buenos Aires, Rosario, Córdoba y Salta (ene–feb)</span>
                    </li>
                    <li className="flex gap-2.5">
                      <MapPin className="mt-0.5 size-[18px] shrink-0 text-brand-sand" aria-hidden="true" />
                      <span>Salvador de Bahía: desde Buenos Aires, 7 y 29/1</span>
                    </li>
                    <li className="flex gap-2.5">
                      <MapPin className="mt-0.5 size-[18px] shrink-0 text-brand-sand" aria-hidden="true" />
                      <span>Recife: desde Buenos Aires, 18/1 y 12/2</span>
                    </li>
                  </ul>
                  <p className="mt-5 text-xs leading-relaxed text-teal-100/70">
                    Salidas por ciudad y fecha según cupo aéreo. Consultá tarifas y cuotas vigentes.
                  </p>
                  </MoreInfo>
                  </div>
                  <a
                    href={wa("Hola Latitud Mendoza! Quiero info de Brasil 2027 aereo (Rio, Salvador o Recife). Tarifas y cuotas?")}
                    target="_blank"
                    rel="noopener"
                    className={buttonVariants({
                      variant: "sand",
                      className: "mt-auto h-12 rounded-full px-6 shadow-lg",
                    })}
                  >
                    <MessageCircle className="size-[18px]" aria-hidden="true" />
                    Consultar Brasil
                  </a>
                </article>
              </Reveal>

              <Reveal delay={240} className="md:col-span-2 lg:col-span-1">
                <article className="relative flex h-full flex-col rounded-2xl border border-white/15 bg-brand-teal-dark p-7 sm:p-8">
                  <Badge className="absolute -top-3.5 left-7 h-auto rounded-md bg-white px-3.5 py-1.5 text-xs font-semibold text-brand-teal shadow-md tabular-nums hover:bg-white">
                    Salida 22/03/2027
                  </Badge>
                  <h3 className="mt-3 text-2xl font-semibold">Norte Argentino</h3>
                  <p className="mt-1.5 text-sm font-semibold text-teal-100/80">
                    Semana Santa · 5 noches · Bus cama · Hoteles 3★
                  </p>
                  <p className="mt-6 leading-none">
                    <span className="mb-1.5 block text-xs font-semibold text-teal-100/70">
                      Desde · por pasajero base doble/triple
                    </span>
                    <span className="text-4xl font-semibold tabular-nums">$950.000</span>
                  </p>
                  <p className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-sand">
                    <CreditCard className="size-[18px] shrink-0" aria-hidden="true" />
                    3 cuotas sin interés con tarjetas bancarizadas
                  </p>
                  <div className="mt-4 mb-8">
                    <MoreInfo dark>
                      <div className="pt-2">
                        <Includes
                          dark
                          items={[
                            "4 noches en Salta + 1 en Cafayate, media pensión (base doble/triple según ocupación)",
                            "City tour Salta, Quebrada de Humahuaca, Cafayate y Tafí del Valle",
                            "Desayuno a bordo ida y vuelta",
                          ]}
                        />
                      </div>
                    </MoreInfo>
                  </div>
                  <a
                    href={wa("Hola Latitud Mendoza! Quiero info del Norte Argentino Semana Santa 2027 (desde $950.000). Me pasas detalles?")}
                    target="_blank"
                    rel="noopener"
                    className={buttonVariants({
                      variant: "sand",
                      className: "mt-auto h-12 rounded-full px-6 shadow-lg",
                    })}
                  >
                    <MessageCircle className="size-[18px]" aria-hidden="true" />
                    Consultar Norte
                  </a>
                </article>
              </Reveal>
            </div>

            <Reveal className="mx-auto mt-10 max-w-3xl text-center">
              <p className="text-xs leading-relaxed text-teal-100/80 sm:text-sm">
                Tarifas promo publicadas en nuestros flyers, por persona según base indicada.
                Cupos, fechas y financiación sujetos a disponibilidad: confirmalos por WhatsApp
                antes de viajar.
              </p>
            </Reveal>
          </div>
        </section>

        {/* Postales: galería pinneada en desktop / swipe en mobile (overdrive) */}
        <PostalesGallery posts={POSTALES.map((p) => ({ ...p, href: wa(p.msg) }))} />

        {/* Eventos */}
        <section id="eventos" className="scroll-mt-24 py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-6">
            <SectionTitle
              title="Salidas especiales que no te podés perder"
              subtitle="Cuando hay un plan distinto, armamos la salida: traslado, coordinación y, en el fútbol, la entrada asegurada antes de subir al micro."
            />

            <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
              <Reveal>
                <Card className="h-full gap-0 rounded-2xl border-stone-200/80 py-0 shadow-md transition-shadow duration-300 hover:shadow-xl">
                  <CardContent className="flex flex-col gap-5 p-7 min-[420px]:flex-row min-[420px]:gap-6 sm:p-9">
                    <div className="shrink-0 text-center">
                      <span className="flex h-24 w-24 flex-col items-center justify-center rounded-2xl bg-brand-terracotta text-white shadow-md sm:h-28 sm:w-28">
                        <Ticket className="mb-1.5 size-[18px] text-brand-sand" aria-hidden="true" />
                        <span className="text-2xl leading-none font-semibold tabular-nums sm:text-[1.7rem]">19/01</span>
                        <span className="mt-1.5 text-xs font-semibold text-white">2027</span>
                      </span>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-slate-900 sm:text-2xl">
                        River Plate vs Inter Miami CF
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-stone-600 sm:text-[15px]">
                        Un encuentro monumental en el Estadio Monumental. Salimos el 18/01 desde
                        Mendoza y volvemos con la entrada ya asegurada: pre-reserva abierta.
                      </p>
                      <a
                        href={wa("Hola Latitud Mendoza! Quiero pre-reservar para River vs Inter Miami (19/01/2027). Info?")}
                        target="_blank"
                        rel="noopener"
                        className={buttonVariants({
                          className:
                            "mt-5 h-11 rounded-full bg-brand-terracotta px-6 font-semibold text-white shadow-md hover:bg-brand-terracotta-dark",
                        })}
                      >
                        <CalendarDays className="size-[18px]" aria-hidden="true" />
                        Pre-reservar mi lugar
                      </a>
                    </div>
                  </CardContent>
                </Card>
              </Reveal>

              <Reveal delay={120}>
                <Card className="h-full gap-0 rounded-2xl border-stone-200/80 py-0 shadow-md transition-shadow duration-300 hover:shadow-xl">
                  <CardContent className="flex flex-col gap-5 p-7 min-[420px]:flex-row min-[420px]:gap-6 sm:p-9">
                    <div className="shrink-0 text-center">
                      <span className="flex h-24 w-24 flex-col items-center justify-center rounded-2xl border border-[#e9ddcd] bg-brand-sand-muted sm:h-28 sm:w-28">
                        <Sun className="size-8 text-brand-terracotta" aria-hidden="true" />
                        <span className="mt-2 text-xs font-semibold text-stone-600">Sunset</span>
                      </span>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-slate-900 sm:text-2xl">Mendoza Modo Sunset</h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-stone-600 sm:text-[15px]">
                        Potrerillos, con la cordillera de fondo. ¿Venís a ver a
                        Cattaneo en Mendoza? Música electrónica al atardecer. Consultá próximas fechas y puntos de salida.
                      </p>
                      <a
                        href={wa("Hola Latitud Mendoza! Quiero info de Mendoza Modo Sunset en Potrerillos. Proximas fechas?")}
                        target="_blank"
                        rel="noopener"
                        className={buttonVariants({
                          className:
                            "mt-5 h-11 rounded-full bg-brand-terracotta px-6 font-semibold text-white shadow-md hover:bg-brand-terracotta-dark",
                        })}
                      >
                        <Sun className="size-[18px]" aria-hidden="true" />
                        Consultar
                      </a>
                    </div>
                  </CardContent>
                </Card>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Opiniones */}
        <section id="opiniones" className="scroll-mt-24 border-y border-[#e9ddcd] bg-brand-sand-muted py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-6">
            <SectionTitle
              title="Lo que dicen quienes viajaron"
              subtitle="Reseñas reales de nuestro perfil de Google. Sin guion, sin actores: pasajeros que salieron, volvieron… y algunos volvieron dos veces."
            />

            <Reveal className="mx-auto mt-10 flex max-w-3xl flex-col items-center gap-5 text-center">
              <p className="flex items-center gap-3">
                <span className="text-5xl font-bold tracking-tight text-slate-900 tabular-nums">4,8</span>
                <span className="text-left">
                  <Stars />
                  <span className="mt-1 block text-sm font-semibold text-stone-600">13 reseñas en Google</span>
                </span>
              </p>
              <ul className="flex flex-wrap justify-center gap-2" aria-label="Lo que más destacan">
                {["Superaron expectativas", "Súper amables", "Puntuales", "Se adaptan a los cambios"].map((t) => (
                  <li key={t} className="rounded-full border border-[#e2d2bd] bg-white px-4 py-1.5 text-sm font-medium text-stone-700">
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
              {REVIEWS.map((r, i) => (
                <Reveal key={r.name} delay={i * 120}>
                  <Card className="h-full gap-0 rounded-2xl border-stone-200/80 bg-white py-0 shadow-sm">
                    <CardContent className="h-full p-7">
                      <figure className="flex h-full flex-col">
                        {r.fiveStars ? <Stars /> : <BadgeCheck className="size-5 text-brand-terracotta" aria-hidden="true" />}
                        <blockquote className="mt-4 mb-6 text-base leading-relaxed text-slate-800">“{r.text}”</blockquote>
                        <figcaption className="mt-auto border-t border-stone-200 pt-4 text-sm [text-wrap:pretty]">
                          <span className="font-semibold text-slate-900">{r.name}</span>
                          <span className="text-stone-600"> · Google · {r.when}</span>
                        </figcaption>
                      </figure>
                    </CardContent>
                  </Card>
                </Reveal>
              ))}
            </div>

            <Reveal className="mt-10 text-center">
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener"
                className={buttonVariants({
                  variant: "charcoal",
                  className: "h-12 rounded-full px-7 shadow-md",
                })}
              >
                <BadgeCheck className="size-[18px]" aria-hidden="true" />
                Ver nuestro perfil y reseñas en Google
              </a>
            </Reveal>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-24 py-16 lg:py-24">
          <div className="mx-auto max-w-5xl px-5 sm:px-6">
            <SectionTitle title="Preguntas frecuentes" />

            <Reveal className="mt-10">
              <Accordion defaultValue={["q1"]} className="w-full gap-4">
                {FAQS.map((faq, i) => (
                  <AccordionItem
                    key={faq.q}
                    value={`q${i + 1}`}
                    className="rounded-2xl border border-stone-200/80 bg-white px-6 shadow-sm sm:px-8"
                  >
                    <AccordionTrigger className="py-5 text-left text-base font-semibold text-slate-900 hover:no-underline sm:text-lg">
                      {faq.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-[15px]">
                      <p className="max-w-[55ch] pb-6 leading-relaxed text-stone-600">{faq.a}</p>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </Reveal>
          </div>
        </section>

        {/* Contacto */}
        <section id="contacto" className="scroll-mt-24 border-t border-stone-200/80 bg-white py-16 lg:py-24">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-6 lg:grid-cols-2">
            <Reveal>
              <div className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-stone-200/80 shadow-xl">
                <Image
                  src="/img/local.jpg"
                  alt="Local de Latitud Mendoza en Av. España 808, con su cartel de viajes y turismo"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  loading="lazy"
                  suppressHydrationWarning
                  className="zoom-child object-cover"
                />
              </div>
              <p className="mt-4 flex items-center gap-2 text-sm text-stone-500">
                <Sun className="size-[18px]" aria-hidden="true" />
                Nuestro local, tal como es. Pasá a planificar tu próximo viaje.
              </p>
            </Reveal>

            <Reveal delay={120}>
              <h2 className="text-3xl font-semibold tracking-tight text-balance text-slate-900 sm:text-4xl lg:text-[2.75rem]">
                Pasá, escribinos o llamanos
              </h2>
              <span aria-hidden="true" className="mt-4 block h-1 w-16 rounded-full bg-brand-terracotta" />
              <p className="mt-5 text-base leading-relaxed text-stone-600 sm:text-lg">
                Consultanos y planificá tu próxima aventura. Respondemos rápido, y durante tu
                viaje estamos las 24 hs.
              </p>

              <ul className="mt-9 space-y-6 text-base">
                <li className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#e9ddcd] bg-brand-sand-muted text-brand-terracotta">
                    <MapPin className="size-[18px]" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-semibold text-slate-900">Av. España 808, M5500 Mendoza</p>
                    <p className="mt-0.5 text-sm text-stone-600">
                      Lun a Vie 08:30–18:00 hs · Sáb 09:00–14:00 hs
                    </p>
                    <a
                      className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-terracotta hover:text-brand-terracotta-dark"
                      href={MAPS_URL}
                      target="_blank"
                      rel="noopener"
                    >
                      Cómo llegar <ArrowRight className="size-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#e9ddcd] bg-brand-sand-muted text-brand-terracotta">
                    <Phone className="size-[18px]" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-semibold text-slate-900 tabular-nums">
                      <a href="tel:+5492612051316" className="transition-colors hover:text-brand-terracotta">
                        261 205 1316
                      </a>{" "}
                      <span className="text-sm font-semibold text-stone-500">· Consultas y reservas</span>
                    </p>
                    <p className="mt-1 font-semibold text-slate-900 tabular-nums">
                      <a href="tel:+5492617607432" className="transition-colors hover:text-brand-terracotta">
                        261 760 7432
                      </a>{" "}
                      <span className="text-sm font-semibold text-stone-500">· Guardia 24 hs en viaje</span>
                    </p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#e9ddcd] bg-brand-sand-muted text-brand-terracotta">
                    <AtSign className="size-[18px]" aria-hidden="true" />
                  </span>
                  <div>
                    <a
                      className="font-semibold text-slate-900 transition-colors hover:text-brand-terracotta"
                      href={IG_URL}
                      target="_blank"
                      rel="noopener"
                    >
                      @latitud_mendoza
                    </a>
                    <p className="mt-0.5 text-sm text-stone-600">
                      Salidas, promos y postales de nuestros viajeros.
                    </p>
                  </div>
                </li>
              </ul>

              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href={WA_GENERAL}
                  target="_blank"
                  rel="noopener"
                  className={buttonVariants({
                    className:
                      "h-14 rounded-full bg-brand-terracotta px-8 font-semibold text-white shadow-lg hover:bg-brand-terracotta-dark",
                  })}
                >
                  <MessageCircle className="size-[18px]" aria-hidden="true" />
                  Consultar por WhatsApp
                </a>
                <a
                  href={IG_URL}
                  target="_blank"
                  rel="noopener"
                  className={buttonVariants({
                    variant: "outline",
                    className:
                      "h-14 rounded-full border-2 border-brand-charcoal px-8 font-semibold text-brand-charcoal hover:bg-brand-charcoal hover:text-white",
                  })}
                >
                  <AtSign className="size-[18px]" aria-hidden="true" />
                  Seguinos en Instagram
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Cierre */}
        <section className="relative overflow-hidden bg-stone-900 py-24 sm:py-32">
          <Image
            src={IMG.closing}
            alt="Cabalgata al atardecer frente a la Cordillera de los Andes"
            fill
            sizes="100vw"
            loading="lazy"
            suppressHydrationWarning
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-black/45" aria-hidden="true" />
          <Reveal className="relative mx-auto max-w-4xl px-5 text-center text-white sm:px-6">
            <h2 className="text-3xl font-semibold tracking-tight text-balance drop-shadow-md sm:text-5xl">
              Tu próximo viaje empieza con un mensaje
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-stone-100 drop-shadow sm:text-lg">
              Contanos a dónde querés ir y te devolvemos fechas, disponibilidad y la mejor
              opción de pago. Así de simple.
            </p>
            <a
              href={wa("Hola Latitud Mendoza! Quiero planificar mi proximo viaje.")}
              target="_blank"
              rel="noopener"
              className={buttonVariants({
                variant: "sand",
                className: "mt-9 h-14 rounded-full px-9 shadow-xl",
              })}
            >
              <MessageCircle className="size-[18px]" aria-hidden="true" />
              Consultar por WhatsApp
            </a>
          </Reveal>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#e9ddcd] bg-brand-sand-muted pt-16 pb-8 text-stone-700">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <div className="grid grid-cols-1 gap-10 border-b border-[#e2d2bd] pb-12 md:grid-cols-4">
            <div className="space-y-4">
              <div className="group flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-full bg-white p-1 ring-1 ring-stone-300">
                  <img src="/img/rosa-vientos.jpg" alt="" width={40} height={40} loading="lazy" suppressHydrationWarning className="compass-child h-full w-full object-contain" />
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
              <h3 className="mb-4 text-xs font-bold tracking-[0.14em] text-slate-900 uppercase">Experiencias</h3>
              <ul className="space-y-2.5 text-sm font-medium">
                <li><a className="inline-flex min-h-11 items-center transition-colors hover:text-brand-terracotta" href="#vinos">Tours de vino</a></li>
                <li><a className="inline-flex min-h-11 items-center transition-colors hover:text-brand-terracotta" href="#salidas-2027">Camboriú 2027</a></li>
                <li><a className="inline-flex min-h-11 items-center transition-colors hover:text-brand-terracotta" href="#salidas-2027">Brasil aéreo</a></li>
                <li><a className="inline-flex min-h-11 items-center transition-colors hover:text-brand-terracotta" href="#salidas-2027">Norte Argentino</a></li>
              </ul>
            </nav>

            <nav aria-label="Salidas especiales">
              <h3 className="mb-4 text-xs font-bold tracking-[0.14em] text-slate-900 uppercase">Salidas especiales</h3>
              <ul className="space-y-2.5 text-sm font-medium">
                <li><a className="inline-flex min-h-11 items-center transition-colors hover:text-brand-terracotta" href="#eventos">River vs Inter Miami</a></li>
                <li><a className="inline-flex min-h-11 items-center transition-colors hover:text-brand-terracotta" href="#eventos">Mendoza Modo Sunset</a></li>
                <li><a className="inline-flex min-h-11 items-center transition-colors hover:text-brand-terracotta" href="#opiniones">Opiniones de viajeros</a></li>
                <li><a className="inline-flex min-h-11 items-center transition-colors hover:text-brand-terracotta" href="#faq">Preguntas frecuentes</a></li>
              </ul>
            </nav>

            <div>
              <h3 className="mb-4 text-xs font-bold tracking-[0.14em] text-slate-900 uppercase">Contacto</h3>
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

      {/* WhatsApp flotante */}
      <a
        href={WA_GENERAL}
        target="_blank"
        rel="noopener"
        aria-label="Consultar por WhatsApp al 261 205 1316"
        className="fixed right-[max(1.25rem,env(safe-area-inset-right))] bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-xl transition-transform duration-200 active:scale-90"
      >
        <MessageCircle className="size-7" fill="currentColor" aria-hidden="true" />
      </a>
    </>
  );
}
