import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  AtSign,
  BadgeCheck,
  CalendarDays,
  ChevronDown,
  Check,
  CreditCard,
  Grape,
  MapPin,
  MessageCircle,
  Phone,
  Snowflake,
  Star,
  Sun,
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
import { SiteFooter } from "@/components/site-footer";
import { WaLink } from "@/components/wa-link";
import { SITE_URL } from "@/lib/site";
import { IG_URL, MAPS_URL } from "@/lib/contacto";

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
        className={`od-title text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-[2.75rem] ${light ? "text-white" : "text-slate-900"}`}
      >
        {title}
      </h2>
      <span
        aria-hidden="true"
        className={`od-rule mx-auto mt-4 block h-1 w-16 rounded-full ${light ? "bg-brand-sand" : "bg-brand-terracotta"}`}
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
    slug: "mendoza-boutique",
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
    slug: "mendoza-artesanal",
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
    slug: "valle-de-uco",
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

const TEMPORADAS = [
  {
    icon: Grape,
    title: "Vendimia y otoño · marzo a mayo",
    text: "Marzo es Vendimia y las bodegas abren sus puertas; después el otoño pinta los viñedos. La mejor época para recorrer bodegas con calma y almuerzo incluido.",
    cta: "Tours de vino",
    href: "#vinos",
  },
  {
    icon: Snowflake,
    title: "Invierno · junio a agosto",
    text: "La cordillera se cubre de nieve y los atardeceres en Potrerillos se vuelven otro plan. Abrigo, cabalgata y sunset con la montaña de fondo.",
    cta: "Salidas especiales",
    href: "#eventos",
  },
  {
    icon: Sun,
    title: "Primavera y verano · septiembre a febrero",
    text: "Vuelve el calor y las escapadas largas: Valle de Uco, playa en Camboriú y Brasil 2027. También Semana Santa para el Norte Argentino: reservá con tiempo.",
    cta: "Salidas 2027",
    href: "#salidas-2027",
  },
];

// Datos estructurados para buscadores: agencia local + preguntas frecuentes.
const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "TravelAgency",
      "@id": `${SITE_URL}/#agencia`,
      name: "Latitud Mendoza",
      url: SITE_URL,
      image: `${SITE_URL}/img/hero.jpg`,
      telephone: "+54 9 261 205 1316",
      priceRange: "$$",
      description:
        "Agencia de viajes en Mendoza: viajes nacionales e internacionales, excursiones, visitas guiadas, experiencias personalizadas, viajes privados y coordinación para equipos deportivos y delegaciones.",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Av. España 808",
        addressLocality: "Mendoza",
        postalCode: "M5500",
        addressCountry: "AR",
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "08:30",
          closes: "18:00",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: "Saturday",
          opens: "09:00",
          closes: "14:00",
        },
      ],
      sameAs: [IG_URL],
      areaServed: "Mendoza, Argentina",
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      })),
    },
  ],
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />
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
            <div className="hero-copy od-hero-copy max-w-2xl text-white">
              <h1 className="hero-up text-5xl leading-[1.02] font-semibold tracking-tight text-balance drop-shadow-md sm:text-6xl lg:text-7xl">
                Tu mejor viaje es el próximo
              </h1>
              <p className="hero-up hero-up-1 mt-4 text-xl font-semibold text-brand-sand drop-shadow sm:text-2xl">
                Agencia de viajes en Mendoza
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
                      "group/down h-13 rounded-full border-white/80 bg-black/15 px-8 text-sm font-semibold text-white backdrop-blur-sm hover:bg-white hover:text-brand-charcoal max-sm:w-full",
                  })}
                >
                  Salidas 2027
                  <ArrowDown className="size-[18px] motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover/down:translate-y-0.5" aria-hidden="true" />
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
          <dl className="od-stagger mx-auto grid max-w-7xl grid-cols-2 px-5 py-10 sm:px-6 lg:grid-cols-4 lg:py-12">
            {STATS.map((s, i) => (
              <div
                key={s.label}
                className={`od-lift flex flex-col-reverse items-center px-3 py-4 text-center ${i > 0 ? "lg:border-l lg:border-[#e2d2bd]" : ""} ${i % 2 === 1 ? "max-lg:border-l max-lg:border-[#e2d2bd]" : ""}`}
              >
                <dt className="mt-2 text-xs font-semibold text-stone-600">{s.label}</dt>
                <dd className="text-3xl font-semibold tracking-tight text-slate-900 tabular-nums sm:text-5xl">{s.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Vinos: grilla pareja de 3 tarjetas, como "Experiencias destacadas" de Stitch */}
        <section id="vinos" className="relative scroll-mt-24 overflow-clip py-20 lg:py-28">
          <div className="relative mx-auto max-w-7xl px-5 sm:px-6">
            <SectionTitle
              title="Rutas del vino"
              subtitle="Un día entero entre bodegas boutique y artesanales, con degustaciones, almuerzo en bodega y traslado con conductor incluido. Precios por pasajero en base doble."
            />

            <div className="od-stagger mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {WINES.map((w, i) => (
                <Reveal key={w.title} delay={i * 120} className="od-lift">
                  <Card className="group relative h-full gap-0 overflow-clip rounded-2xl border-stone-200/80 bg-white py-0 shadow-sm transition-shadow duration-300 hover:shadow-xl">
                    <div className="relative h-56 overflow-clip">
                      <Image
                        src={w.img}
                        alt={w.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        loading="lazy"
                        suppressHydrationWarning
                        className="od-media zoom-child object-cover"
                      />
                      <Badge className="absolute bottom-3 left-4 h-auto rounded-md bg-brand-terracotta px-3 py-1 text-[11px] font-semibold text-white shadow-md hover:bg-brand-terracotta">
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
                          <span className="mb-1.5 block text-xs font-semibold text-stone-600">
                            Por pasajero · base doble
                          </span>
                          <span className="text-2xl font-semibold text-slate-900 tabular-nums">{w.price}</span>
                        </p>
                        <WaLink
                          kind="info"
                          topic={w.title}
                          className={buttonVariants({
                            className:
                              "relative z-10 h-11 rounded-full bg-brand-terracotta px-5 text-sm font-semibold text-white hover:bg-brand-terracotta-dark",
                          })}
                        >
                          <MessageCircle className="size-4" aria-hidden="true" />
                          Consultar
                        </WaLink>
                      </div>
                    </CardContent>
                    <Link href={`/experiencias/${w.slug}`} className="absolute inset-0 z-0 rounded-2xl" aria-label={`Ver detalle de ${w.title}`} />
                  </Card>
                </Reveal>
              ))}
            </div>

            <Reveal className="mt-10 text-center">
              <p className="text-sm text-stone-600 sm:text-base">
                ¿Luján de Cuyo? También hacemos salidas a bodegas de Luján.{" "}
                <WaLink
                  kind="info"
                  topic="bodegas de Luján de Cuyo"
                  className="font-semibold text-brand-terracotta underline decoration-brand-sand underline-offset-4 hover:text-brand-terracotta-dark"
                >
                  Consultá fechas y tarifa
                </WaLink>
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

            <div className="od-stagger mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              <Reveal className="od-lift">
                <article className="relative flex h-full flex-col rounded-2xl border border-white/15 bg-brand-teal-dark p-7 sm:p-8">
                  <Badge className="absolute -top-3.5 left-7 z-10 h-auto rounded-md bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-900 shadow-md hover:bg-white">
                    Cupos limitados
                  </Badge>
                  <div className="relative -mx-7 -mt-7 mb-6 aspect-[16/10] overflow-hidden rounded-t-2xl sm:-mx-8 sm:-mt-8">
                    <Image src="/img/playa.webp" alt="Playa de Camboriú" fill sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw" loading="lazy" className="od-media object-cover" />
                  </div>
                  <h3 className="mt-3 text-2xl font-semibold">Camboriú</h3>
                  <p className="mt-1.5 text-sm font-semibold text-teal-100/90">
                    Terrestre · Bus semicama · Media pensión
                  </p>
                  <p className="mt-6 leading-none">
                    <span className="mb-1.5 block text-xs font-semibold text-teal-100/90">
                      Desde · por persona base doble
                    </span>
                    <span className="text-4xl font-semibold tabular-nums">USD 850</span>
                  </p>
                  <p className="mt-4 text-sm text-teal-50/90 tabular-nums">
                    11 días / 7 noches · Salidas 12/01 · 09/02 · 16/03 · 13/04
                  </p>
                  <div className="relative z-10 mt-4 mb-8">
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
                        <p className="mt-5 text-xs leading-relaxed text-teal-100/90">
                          Butaca cama: +USD 130 ida y vuelta (según salida). Semicama: asiento reclinable amplio; base doble: precio por persona compartiendo habitación.
                        </p>
                      </div>
                    </MoreInfo>
                  </div>
                  <WaLink
                    kind="info"
                    topic="Camboriú 2027"
                    className={buttonVariants({
                      variant: "sand",
                      className: "relative z-10 mt-auto h-12 rounded-full px-6 shadow-lg",
                    })}
                  >
                    <MessageCircle className="size-[18px]" aria-hidden="true" />
                    Consultar Camboriú
                  </WaLink>
                  <Link href="/experiencias/camboriu-2027" className="absolute inset-0 z-0 rounded-2xl" aria-label="Ver detalle de Camboriú 2027" />
                </article>
              </Reveal>

              <Reveal delay={120} className="od-lift">
                <article className="relative flex h-full flex-col rounded-2xl border border-white/15 bg-brand-teal-dark p-7 sm:p-8">
                  <Badge className="absolute -top-3.5 left-7 z-10 h-auto rounded-md bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-900 shadow-md hover:bg-white">
                    Cupos confirmados
                  </Badge>
                  <div className="relative -mx-7 -mt-7 mb-6 aspect-[16/10] overflow-hidden rounded-t-2xl sm:-mx-8 sm:-mt-8">
                    <Image src="/img/brasil-aereo.avif" alt="Vista aérea de la costa brasileña" fill sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw" loading="lazy" className="od-media object-cover" />
                  </div>
                  <h3 className="mt-3 text-2xl font-semibold">Brasil aéreo</h3>
                  <p className="mt-1.5 text-sm font-semibold text-teal-100/90">
                    Verano 2027 · aéreos con cuotas a consultar
                  </p>
                  <p className="mt-6 text-[1.35rem] leading-snug font-semibold">
                    Río de Janeiro
                    <br />
                    Salvador de Bahía · Recife
                  </p>
                  <div className="relative z-10 mt-4 mb-8">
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
                  <p className="mt-5 text-xs leading-relaxed text-teal-100/90">
                    Salidas por ciudad y fecha según cupo aéreo. Consultá tarifas y cuotas vigentes.
                  </p>
                  </MoreInfo>
                  </div>
                  <WaLink
                    kind="info"
                    topic="Brasil aéreo 2027"
                    className={buttonVariants({
                      variant: "sand",
                      className: "relative z-10 mt-auto h-12 rounded-full px-6 shadow-lg",
                    })}
                  >
                    <MessageCircle className="size-[18px]" aria-hidden="true" />
                    Consultar Brasil
                  </WaLink>
                  <Link href="/experiencias/brasil-aereo" className="absolute inset-0 z-0 rounded-2xl" aria-label="Ver detalle de Brasil aéreo 2027" />
                </article>
              </Reveal>

              <Reveal delay={240} className="od-lift md:col-span-2 lg:col-span-1">
                <article className="relative flex h-full flex-col rounded-2xl border border-white/15 bg-brand-teal-dark p-7 sm:p-8">
                  <Badge className="absolute -top-3.5 left-7 z-10 h-auto rounded-md bg-white px-3.5 py-1.5 text-xs font-semibold text-brand-teal shadow-md tabular-nums hover:bg-white">
                    Salida 22/03/2027
                  </Badge>
                  <div className="relative -mx-7 -mt-7 mb-6 aspect-[16/10] overflow-hidden rounded-t-2xl sm:-mx-8 sm:-mt-8">
                    <Image src="/img/norte.jpg" alt="Quebrada del norte argentino" fill sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw" loading="lazy" className="od-media object-cover" />
                  </div>
                  <h3 className="mt-3 text-2xl font-semibold">Norte Argentino</h3>
                  <p className="mt-1.5 text-sm font-semibold text-teal-100/90">
                    Semana Santa · 5 noches · Bus cama · Hoteles 3★
                  </p>
                  <p className="mt-6 leading-none">
                    <span className="mb-1.5 block text-xs font-semibold text-teal-100/90">
                      Desde · por pasajero base doble/triple
                    </span>
                    <span className="text-4xl font-semibold tabular-nums">$950.000</span>
                  </p>
                  <p className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-sand">
                    <CreditCard className="size-[18px] shrink-0" aria-hidden="true" />
                    3 cuotas sin interés con tarjetas bancarizadas
                  </p>
                  <div className="relative z-10 mt-4 mb-8">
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
                  <WaLink
                    kind="info"
                    topic="Norte Argentino · Semana Santa 2027"
                    className={buttonVariants({
                      variant: "sand",
                      className: "relative z-10 mt-auto h-12 rounded-full px-6 shadow-lg",
                    })}
                  >
                    <MessageCircle className="size-[18px]" aria-hidden="true" />
                    Consultar Norte
                  </WaLink>
                  <Link href="/experiencias/norte-argentino" className="absolute inset-0 z-0 rounded-2xl" aria-label="Ver detalle de Norte Argentino" />
                </article>
              </Reveal>
            </div>

            <Reveal className="mx-auto mt-10 max-w-3xl text-center">
              <p className="text-xs leading-relaxed text-teal-100/90 sm:text-sm">
                Tarifas promo publicadas en nuestros flyers, por persona según base indicada.
                Cupos, fechas y financiación sujetos a disponibilidad: confirmalos por WhatsApp
                antes de viajar.
              </p>
            </Reveal>
          </div>
        </section>

        {/* Temporadas: contenido propio que responde búsquedas por época del año */}
        <section id="temporadas" aria-label="Qué hacer en Mendoza según la temporada" className="scroll-mt-24 py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-6">
            <SectionTitle
              title="Qué hacer en Mendoza en cada temporada"
              subtitle="Mendoza cambia con las estaciones. Te contamos qué conviene en cada época y qué salidas tenemos armadas para esos días."
            />

            <div className="od-stagger mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
              {TEMPORADAS.map((t, i) => {
                const Icon = t.icon;
                return (
                  <Reveal key={t.title} delay={i * 120} className="od-lift">
                    <article className="group flex h-full flex-col rounded-2xl border border-stone-200/80 bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-xl sm:p-7">
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-sand-muted text-brand-terracotta">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <h3 className="mt-5 text-xl font-semibold text-balance text-slate-900">{t.title}</h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-stone-600">{t.text}</p>
                      <a
                        href={t.href}
                        className="group/cta mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-brand-terracotta hover:text-brand-terracotta-dark"
                      >
                        {t.cta} <ArrowRight className="size-4 motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover/cta:translate-x-0.5" aria-hidden="true" />
                      </a>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* Eventos */}
        <section id="eventos" className="scroll-mt-24 py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-6">
            <SectionTitle
              title="Salidas especiales que no te podés perder"
              subtitle="Cuando hay un plan distinto, armamos la salida: traslado, coordinación y, en el fútbol, la entrada asegurada antes de subir al micro."
            />

            <div className="od-stagger mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
              <Reveal className="od-lift">
                <Card className="h-full gap-0 rounded-2xl border-stone-200/80 py-0 shadow-md transition-shadow duration-300 hover:shadow-xl">
                  <CardContent className="flex flex-col gap-5 p-7 min-[420px]:flex-row min-[420px]:gap-6 sm:p-9">
                    <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl shadow-md sm:h-28 sm:w-28">
                      <Image src="/img/estadio.webp" alt="Estadio de fútbol con hinchada" fill sizes="112px" loading="lazy" className="object-cover" />
                      <span className="absolute inset-x-0 bottom-0 bg-black/65 px-1.5 py-1 text-center text-[11px] font-semibold text-white tabular-nums">
                        19/01 · 2027
                      </span>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-slate-900 sm:text-2xl">
                        <Link href="/experiencias/river-inter-miami" className="transition-colors hover:text-brand-terracotta">
                          River Plate vs Inter Miami CF
                        </Link>
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-stone-600 sm:text-[15px]">
                        Un encuentro monumental en el Estadio Monumental. Salimos el 18/01 desde
                        Mendoza y volvemos con la entrada ya asegurada: pre-reserva abierta.
                      </p>
                      <WaLink
                        kind="reserve"
                        topic="River vs Inter Miami (19/01/2027)"
                        className={buttonVariants({
                          className:
                            "mt-5 h-11 rounded-full bg-brand-terracotta px-6 font-semibold text-white shadow-md hover:bg-brand-terracotta-dark",
                        })}
                      >
                        <CalendarDays className="size-[18px]" aria-hidden="true" />
                        Pre-reservar mi lugar
                      </WaLink>
                    </div>
                  </CardContent>
                </Card>
              </Reveal>

              <Reveal delay={120} className="od-lift">
                <Card className="h-full gap-0 rounded-2xl border-stone-200/80 py-0 shadow-md transition-shadow duration-300 hover:shadow-xl">
                  <CardContent className="flex flex-col gap-5 p-7 min-[420px]:flex-row min-[420px]:gap-6 sm:p-9">
                    <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl shadow-md sm:h-28 sm:w-28">
                      <Image src="/img/sunset.png" alt="Atardecer en Potrerillos" fill sizes="112px" loading="lazy" className="object-cover" />
                      <span className="absolute inset-x-0 bottom-0 bg-black/65 px-1.5 py-1 text-center text-[11px] font-semibold text-white">
                        Sunset
                      </span>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-slate-900 sm:text-2xl">
                        <Link href="/experiencias/modo-sunset" className="transition-colors hover:text-brand-terracotta">
                          Mendoza Modo Sunset
                        </Link>
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-stone-600 sm:text-[15px]">
                        Potrerillos, con la cordillera de fondo. ¿Venís a ver a
                        Cattaneo en Mendoza? Música electrónica al atardecer. Consultá próximas fechas y puntos de salida.
                      </p>
                      <WaLink
                        kind="info"
                        topic="Mendoza Modo Sunset en Potrerillos"
                        className={buttonVariants({
                          className:
                            "mt-5 h-11 rounded-full bg-brand-terracotta px-6 font-semibold text-white shadow-md hover:bg-brand-terracotta-dark",
                        })}
                      >
                        <Sun className="size-[18px]" aria-hidden="true" />
                        Consultar
                      </WaLink>
                    </div>
                  </CardContent>
                </Card>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Quiénes somos */}
        <section id="nosotros" className="scroll-mt-24 py-16 lg:py-24">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 sm:px-6 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start">
            <Reveal className="od-lift">
              <p className="text-xs font-semibold text-brand-terracotta">Quiénes somos</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance text-slate-900 sm:text-4xl lg:text-[2.75rem]">
                Agencia de viajes en Mendoza, con atención de verdad
              </h2>
              <span aria-hidden="true" className="mt-4 block h-1 w-16 rounded-full bg-brand-terracotta" />
              <p className="mt-6 max-w-[55ch] text-base leading-relaxed text-stone-600 sm:text-lg">
                Somos Latitud Mendoza, una agencia dedicada a crear experiencias únicas en Argentina y el mundo.
                Organizamos viajes nacionales e internacionales, excursiones, visitas guiadas y experiencias
                personalizadas para viajeros individuales, familias, grupos y empresas.
              </p>
              <p className="mt-4 max-w-[55ch] text-base leading-relaxed text-stone-600 sm:text-lg">
                Nos especializamos en viajes privados y en la coordinación integral de viajes para equipos
                deportivos y delegaciones, gestionando transporte, alojamiento y actividades. Nuestro compromiso
                es brindarte atención personalizada, asesoramiento profesional y soluciones a medida para que
                disfrutes cada destino con tranquilidad y seguridad.
              </p>
            </Reveal>

            <Reveal delay={120} className="od-lift">
              <Card className="gap-0 rounded-2xl border-stone-200/80 bg-brand-sand-muted py-0 shadow-sm">
                <CardContent className="p-7">
                  <h3 className="text-lg font-semibold text-slate-900">Qué organizamos</h3>
                  <ul className="mt-5 space-y-3 text-sm text-stone-700">
                    {[
                      "Viajes nacionales e internacionales",
                      "Excursiones y visitas guiadas",
                      "Experiencias personalizadas y viajes privados",
                      "Coordinación para equipos deportivos y delegaciones",
                    ].map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <Check className="mt-0.5 size-[18px] shrink-0 text-brand-terracotta" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </Reveal>
          </div>
        </section>

        {/* Opiniones */}
        <section id="opiniones" className="scroll-mt-24 border-y border-[#e9ddcd] bg-brand-sand-muted py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-6">
            <SectionTitle
              title="Lo que dicen quienes viajaron"
              subtitle="Reseñas reales de nuestro perfil de Google. Sin guion, sin actores: pasajeros que salieron, volvieron… y algunos volvieron dos veces."
            />

            <Reveal className="od-lift mx-auto mt-10 flex max-w-3xl flex-col items-center gap-5 text-center">
              <p className="flex items-center gap-3">
                <span className="text-5xl font-semibold tracking-tight text-slate-900 tabular-nums">4,8</span>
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

            <div className="od-stagger mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
              {REVIEWS.map((r, i) => (
                <Reveal key={r.name} delay={i * 120} className="od-lift">
                  <Card className="h-full gap-0 rounded-2xl border-stone-200/80 bg-white py-0 shadow-sm">
                    <CardContent className="h-full p-7">
                      <figure className="flex h-full flex-col">
                        {r.fiveStars ? <Stars /> : <BadgeCheck className="size-5 text-brand-terracotta" aria-hidden="true" />}
                        <blockquote className="mt-4 mb-6 text-base leading-relaxed text-slate-800 [text-wrap:pretty]">“{r.text}”</blockquote>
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

            <Reveal className="od-lift mt-10 text-center">
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener"
                className={buttonVariants({
                  variant: "charcoal",
                  className:
                    "h-12 rounded-full px-7 shadow-md max-sm:h-auto max-sm:whitespace-normal max-sm:py-3 max-sm:text-center",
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

            <Reveal className="od-lift mt-10">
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
            <Reveal className="od-lift">
              <div className="group relative aspect-[4/3] overflow-clip rounded-2xl border border-stone-200/80 shadow-xl">
                <Image
                  src="/img/local.jpg"
                  alt="Local de Latitud Mendoza en Av. España 808, con su cartel de viajes y turismo"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  loading="lazy"
                  suppressHydrationWarning
                  className="od-unveil zoom-child object-cover"
                />
              </div>
              <p className="mt-4 flex items-center gap-2 text-sm text-stone-600">
                <Sun className="size-[18px]" aria-hidden="true" />
                Nuestro local, tal como es. Pasá a planificar tu próximo viaje.
              </p>
            </Reveal>

            <Reveal delay={120} className="od-lift">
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
                      className="group/link mt-1.5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-terracotta hover:text-brand-terracotta-dark"
                      href={MAPS_URL}
                      target="_blank"
                      rel="noopener"
                    >
                      Cómo llegar <ArrowRight className="size-3.5 motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover/link:translate-x-0.5" aria-hidden="true" />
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
                      <span className="text-sm font-semibold text-stone-600">· Consultas y reservas</span>
                    </p>
                    <p className="mt-1 font-semibold text-slate-900 tabular-nums">
                      <a href="tel:+5492617607432" className="transition-colors hover:text-brand-terracotta">
                        261 760 7432
                      </a>{" "}
                      <span className="text-sm font-semibold text-stone-600">· Guardia 24 hs en viaje</span>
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
                <WaLink
                  kind="general"
                  className={buttonVariants({
                    className:
                      "h-14 rounded-full bg-brand-terracotta px-8 font-semibold text-white shadow-lg hover:bg-brand-terracotta-dark",
                  })}
                >
                  <MessageCircle className="size-[18px]" aria-hidden="true" />
                  Consultar por WhatsApp
                </WaLink>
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
        <section className="relative overflow-clip bg-stone-900 py-24 sm:py-32">
          <Image
            src={IMG.closing}
            alt="Cabalgata al atardecer frente a la Cordillera de los Andes"
            fill
            sizes="100vw"
            loading="lazy"
            suppressHydrationWarning
            className="od-kenburns closing-media object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-black/45" aria-hidden="true" />
          <Reveal className="od-lift relative mx-auto max-w-4xl px-5 text-center text-white sm:px-6">
            <h2 className="text-3xl font-semibold tracking-tight text-balance drop-shadow-md sm:text-5xl">
              Tu próximo viaje empieza con un mensaje
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-stone-100 drop-shadow sm:text-lg">
              Contanos a dónde querés ir y te devolvemos fechas, disponibilidad y la mejor
              opción de pago. Así de simple.
            </p>
            <WaLink
              kind="general"
              className={buttonVariants({
                variant: "sand",
                className: "mt-9 h-14 rounded-full px-9 shadow-xl",
              })}
            >
              <MessageCircle className="size-[18px]" aria-hidden="true" />
              Consultar por WhatsApp
            </WaLink>
          </Reveal>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
