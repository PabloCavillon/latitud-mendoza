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
import { CinematicHero } from "@/components/cinematic-hero";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { WaLink } from "@/components/wa-link";
import { SITE_URL } from "@/lib/site";
import { IG_URL, MAPS_URL } from "@/lib/contacto";
import { HOME } from "@/content/home";
import { formatPrice, localePath, type Lang } from "@/lib/i18n";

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

function MoreInfo({
  children,
  dark = false,
  more,
  less,
}: {
  children: React.ReactNode;
  dark?: boolean;
  more: string;
  less: string;
}) {
  // En desktop se ve todo; en el celular el detalle queda plegado para acortar la tarjeta.
  return (
    <>
      <div className="hidden md:block">{children}</div>
      <details className="group/more md:hidden">
        <summary
          className={`flex min-h-11 cursor-pointer list-none items-center gap-1.5 text-sm font-semibold [&::-webkit-details-marker]:hidden ${dark ? "text-brand-sand" : "text-brand-terracotta"}`}
        >
          <span className="group-open/more:hidden">{more}</span>
          <span className="hidden group-open/more:inline">{less}</span>
          <ChevronDown className="size-4 transition-transform group-open/more:rotate-180" aria-hidden="true" />
        </summary>
        {children}
      </details>
    </>
  );
}

const WINES = [
  { key: "boutique", img: IMG.table, slug: "mendoza-boutique", title: "Mendoza Boutique", price: 110000 },
  { key: "artesanal", img: IMG.tasting, slug: "mendoza-artesanal", title: "Mendoza Artesanal", price: 100000 },
  { key: "uco", img: IMG.valley, slug: "valle-de-uco", title: "Valle de Uco", price: 160000 },
] as const;

const SEASON_ICONS = [Grape, Snowflake, Sun];

const UCO_TITLE: Record<Lang, string> = { es: "Valle de Uco", en: "Uco Valley", pt: "Vale de Uco" };

export function HomePage({ lang }: { lang: Lang }) {
  const t = HOME[lang];
  const price = (n: number, cur: "ARS" | "USD" = "ARS") => formatPrice(lang, n, cur);
  const detail = (slug: string) => localePath(lang, `/experiencias/${slug}`);
  const seeDetail = (name: string) => t.seeDetailOf.replace("{name}", name);
  const pageUrl = `${SITE_URL}${localePath(lang, "/") === "/" ? "" : localePath(lang, "/")}`;

  // Datos estructurados para buscadores: agencia local + preguntas frecuentes.
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TravelAgency",
        "@id": `${SITE_URL}/#agencia`,
        name: "Latitud Mendoza",
        url: pageUrl,
        image: `${SITE_URL}/img/hero.jpg`,
        telephone: "+54 9 261 205 1316",
        priceRange: "$$",
        description: t.agencyDescription,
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
          { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "09:00", closes: "14:00" },
        ],
        sameAs: [IG_URL],
        areaServed: "Mendoza, Argentina",
      },
      {
        "@type": "FAQPage",
        inLanguage: lang,
        mainEntity: t.faq.items.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: { "@type": "Answer", text: faq.a },
        })),
      },
    ],
  };


  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <a
        href="#inicio"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-brand-terracotta focus:px-5 focus:py-2.5 focus:font-semibold focus:text-white"
      >
        {t.skip}
      </a>
      <PillNavbar />
      <div aria-hidden="true" className="scroll-progress fixed top-0 right-0 left-0 z-[60] h-[3px] origin-left bg-brand-terracotta" />

      <main id="inicio">
        {/* Hero cinematográfico: la imagen avanza con el scroll y el texto cambia
            por capítulo. Listo para cambiar las fotos por un video en frames (lib/cinema.ts). */}
        <CinematicHero
          alt={t.hero.alt}
          scrollCue={t.cinema.scrollCue}
          chapters={t.cinema.chapters}
          intro={
            <div className="max-w-2xl text-white">
              <h1 className="hero-up text-5xl leading-[1.02] font-semibold tracking-tight text-balance drop-shadow-md sm:text-6xl lg:text-7xl">
                {t.hero.title}
              </h1>
              <p className="hero-up hero-up-1 mt-4 text-xl font-semibold text-brand-sand drop-shadow sm:text-2xl">
                {t.hero.kicker}
              </p>
              <p className="hero-up hero-up-2 mt-5 max-w-xl text-base leading-relaxed text-stone-100 drop-shadow sm:text-lg">
                {t.hero.lead}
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
                  {t.hero.ctaWine}
                </a>
                <a
                  href="#salidas-2027"
                  className={buttonVariants({
                    variant: "outline",
                    className:
                      "group/down h-13 rounded-full border-white/80 bg-black/15 px-8 text-sm font-semibold text-white backdrop-blur-sm hover:bg-white hover:text-brand-charcoal max-sm:w-full",
                  })}
                >
                  {t.hero.cta2027}
                  <ArrowDown className="size-[18px] motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover/down:translate-y-0.5" aria-hidden="true" />
                </a>
              </div>
              <a
                href="#opiniones"
                className="hero-up hero-up-3 mt-8 inline-flex max-w-full flex-wrap items-center gap-x-2.5 gap-y-1 text-sm font-semibold text-stone-100 drop-shadow transition-colors hover:text-brand-sand"
              >
                <Stars />
                <span className="tabular-nums">{t.hero.proofRating}</span>
                <span aria-hidden="true" className="text-white/50">·</span>
                <span>{t.hero.proofFrom.replace("{price}", price(100000))}</span>
              </a>
            </div>
          }
        />

        {/* Cifras, como la franja de Stitch, con datos reales de la agencia */}
        <section aria-label={t.statsLabel} className="border-b border-[#e9ddcd] bg-brand-sand-muted">
          <dl className="od-stagger mx-auto grid max-w-7xl grid-cols-2 px-5 py-10 sm:px-6 lg:grid-cols-4 lg:py-12">
            {[
              { value: lang === "en" ? "4.8 ★" : "4,8 ★", label: t.stats.rating },
              { value: t.stats.guardValue, label: t.stats.guard },
              { value: "3", label: t.stats.installments },
              { value: price(100000), label: t.stats.wineFrom },
            ].map((s, i) => (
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
              title={t.wines.title}
              subtitle={t.wines.subtitle}
            />

            <div className="od-stagger mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {WINES.map((w, i) => {
                const c = t.wines.cards[w.key];
                const title = w.key === "uco" ? UCO_TITLE[lang] : w.title;
                return (
                <Reveal key={w.key} delay={i * 120} className="od-lift">
                  <Card className="group relative h-full gap-0 overflow-clip rounded-2xl border-stone-200/80 bg-white py-0 shadow-sm transition-shadow duration-300 hover:shadow-xl">
                    <div className="relative h-56 overflow-clip">
                      <Image
                        src={w.img}
                        alt={c.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        loading="lazy"
                        suppressHydrationWarning
                        className="od-media zoom-child object-cover"
                      />
                      <Badge className="absolute bottom-3 left-4 h-auto rounded-md bg-brand-terracotta px-3 py-1 text-[11px] font-semibold text-white shadow-md hover:bg-brand-terracotta">
                        {c.tag}
                      </Badge>
                    </div>
                    <CardContent className="flex flex-1 flex-col p-6 sm:p-7">
                      <h3 className="text-xl font-semibold text-slate-900 sm:text-2xl">{title}</h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-stone-600">{c.text}</p>
                      <div className="mt-4">
                        <Includes items={c.includes} />
                      </div>
                      <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-6">
                        <p className="leading-none">
                          <span className="mb-1.5 block text-xs font-semibold text-stone-600">
                            {t.perPersonDouble}
                          </span>
                          <span className="text-2xl font-semibold text-slate-900 tabular-nums">{price(w.price)}</span>
                        </p>
                        <WaLink
                          kind="info"
                          topic={title}
                          className={buttonVariants({
                            className:
                              "relative z-10 h-11 rounded-full bg-brand-terracotta px-5 text-sm font-semibold text-white hover:bg-brand-terracotta-dark",
                          })}
                        >
                          <MessageCircle className="size-4" aria-hidden="true" />
                          {t.consult}
                        </WaLink>
                      </div>
                    </CardContent>
                    <Link href={detail(w.slug)} className="absolute inset-0 z-0 rounded-2xl" aria-label={seeDetail(title)} />
                  </Card>
                </Reveal>
                );
              })}
            </div>

            <Reveal className="mt-10 text-center">
              <p className="text-sm text-stone-600 sm:text-base">
                {t.wines.lujanText}{" "}
                <WaLink
                  kind="info"
                  topic={t.wines.lujanTopic}
                  className="font-semibold text-brand-terracotta underline decoration-brand-sand underline-offset-4 hover:text-brand-terracotta-dark"
                >
                  {t.wines.lujanCta}
                </WaLink>
              </p>
            </Reveal>
          </div>
        </section>

        {/* Temporada 2027 */}
        <section id="salidas-2027" className="od-curtain scroll-mt-24 bg-brand-teal py-20 text-white lg:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-6">
            <SectionTitle
              light
              title={t.season2027.title}
              subtitle={t.season2027.subtitle}
            />

            <div className="od-stagger mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              <Reveal className="od-lift">
                <article className="relative flex h-full flex-col rounded-2xl border border-white/15 bg-brand-teal-dark p-7 sm:p-8">
                  <Badge className="absolute -top-3.5 left-7 z-10 h-auto rounded-md bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-900 shadow-md hover:bg-white">
                    {t.season2027.camboriu.badge}
                  </Badge>
                  <div className="relative -mx-7 -mt-7 mb-6 aspect-[16/10] overflow-hidden rounded-t-2xl sm:-mx-8 sm:-mt-8">
                    <Image src="/img/playa.webp" alt={t.season2027.camboriu.alt} fill sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw" loading="lazy" className="od-media object-cover" />
                  </div>
                  <h3 className="mt-3 text-xl font-semibold sm:text-2xl">Camboriú</h3>
                  <p className="mt-1.5 text-sm font-semibold text-teal-100/90">
                    {t.season2027.camboriu.meta}
                  </p>
                  <p className="mt-6 leading-none">
                    <span className="mb-1.5 block text-xs font-semibold text-teal-100/90">
                      {t.season2027.fromPerPersonDouble}
                    </span>
                    <span className="text-4xl font-semibold tabular-nums">{price(850, "USD")}</span>
                  </p>
                  <p className="mt-4 text-sm text-teal-50/90 tabular-nums">
                    {t.season2027.camboriu.dates}
                  </p>
                  <div className="relative z-10 mt-4 mb-8">
                    <MoreInfo dark more={t.moreDetails} less={t.lessDetails}>
                      <div className="pt-2 md:pt-2">
                        <Includes
                          dark
                          items={t.season2027.camboriu.includes}
                        />
                        <p className="mt-5 text-xs leading-relaxed text-teal-100/90">
                          {t.season2027.camboriu.note}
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
                    {t.season2027.camboriu.cta}
                  </WaLink>
                  <Link href={detail("camboriu-2027")} className="absolute inset-0 z-0 rounded-2xl" aria-label={seeDetail("Camboriú 2027")} />
                </article>
              </Reveal>

              <Reveal delay={120} className="od-lift">
                <article className="relative flex h-full flex-col rounded-2xl border border-white/15 bg-brand-teal-dark p-7 sm:p-8">
                  <Badge className="absolute -top-3.5 left-7 z-10 h-auto rounded-md bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-900 shadow-md hover:bg-white">
                    {t.season2027.brasil.badge}
                  </Badge>
                  <div className="relative -mx-7 -mt-7 mb-6 aspect-[16/10] overflow-hidden rounded-t-2xl sm:-mx-8 sm:-mt-8">
                    <Image src="/img/brasil-aereo.avif" alt={t.season2027.brasil.alt} fill sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw" loading="lazy" className="od-media object-cover" />
                  </div>
                  <h3 className="mt-3 text-xl font-semibold sm:text-2xl">{t.season2027.brasil.title}</h3>
                  <p className="mt-1.5 text-sm font-semibold text-teal-100/90">
                    {t.season2027.brasil.meta}
                  </p>
                  <p className="mt-6 text-[1.35rem] leading-snug font-semibold">
                    Río de Janeiro
                    <br />
                    {lang === "en" ? "Salvador da Bahia · Recife" : lang === "pt" ? "Salvador · Recife" : "Salvador de Bahía · Recife"}
                  </p>
                  <div className="relative z-10 mt-4 mb-8">
                  <MoreInfo dark more={t.moreDetails} less={t.lessDetails}>
                  <ul className="space-y-2.5 pt-2 text-sm text-teal-50/90">
                    {t.season2027.brasil.routes.map((r) => (
                      <li key={r} className="flex gap-2.5">
                        <MapPin className="mt-0.5 size-[18px] shrink-0 text-brand-sand" aria-hidden="true" />
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-5 text-xs leading-relaxed text-teal-100/90">
                    {t.season2027.brasil.note}
                  </p>
                  </MoreInfo>
                  </div>
                  <WaLink
                    kind="info"
                    topic={`${t.season2027.brasil.title} 2027`}
                    className={buttonVariants({
                      variant: "sand",
                      className: "relative z-10 mt-auto h-12 rounded-full px-6 shadow-lg",
                    })}
                  >
                    <MessageCircle className="size-[18px]" aria-hidden="true" />
                    {t.season2027.brasil.cta}
                  </WaLink>
                  <Link href={detail("brasil-aereo")} className="absolute inset-0 z-0 rounded-2xl" aria-label={seeDetail(`${t.season2027.brasil.title} 2027`)} />
                </article>
              </Reveal>

              <Reveal delay={240} className="od-lift md:col-span-2 lg:col-span-1">
                <article className="relative flex h-full flex-col rounded-2xl border border-white/15 bg-brand-teal-dark p-7 sm:p-8">
                  <Badge className="absolute -top-3.5 left-7 z-10 h-auto rounded-md bg-white px-3.5 py-1.5 text-xs font-semibold text-brand-teal shadow-md tabular-nums hover:bg-white">
                    {t.season2027.norte.badge}
                  </Badge>
                  <div className="relative -mx-7 -mt-7 mb-6 aspect-[16/10] overflow-hidden rounded-t-2xl sm:-mx-8 sm:-mt-8">
                    <Image src="/img/norte.jpg" alt={t.season2027.norte.alt} fill sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw" loading="lazy" className="od-media object-cover" />
                  </div>
                  <h3 className="mt-3 text-xl font-semibold sm:text-2xl">{t.season2027.norte.title}</h3>
                  <p className="mt-1.5 text-sm font-semibold text-teal-100/90">
                    {t.season2027.norte.meta}
                  </p>
                  <p className="mt-6 leading-none">
                    <span className="mb-1.5 block text-xs font-semibold text-teal-100/90">
                      {t.season2027.fromPerPersonDoubleTriple}
                    </span>
                    <span className="text-4xl font-semibold tabular-nums">{price(950000)}</span>
                  </p>
                  <p className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-sand">
                    <CreditCard className="size-[18px] shrink-0" aria-hidden="true" />
                    {t.season2027.norte.installments}
                  </p>
                  <div className="relative z-10 mt-4 mb-8">
                    <MoreInfo dark more={t.moreDetails} less={t.lessDetails}>
                      <div className="pt-2">
                        <Includes
                          dark
                          items={t.season2027.norte.includes}
                        />
                      </div>
                    </MoreInfo>
                  </div>
                  <WaLink
                    kind="info"
                    topic={t.season2027.norte.topic}
                    className={buttonVariants({
                      variant: "sand",
                      className: "relative z-10 mt-auto h-12 rounded-full px-6 shadow-lg",
                    })}
                  >
                    <MessageCircle className="size-[18px]" aria-hidden="true" />
                    {t.season2027.norte.cta}
                  </WaLink>
                  <Link href={detail("norte-argentino")} className="absolute inset-0 z-0 rounded-2xl" aria-label={seeDetail(t.season2027.norte.title)} />
                </article>
              </Reveal>
            </div>

            <Reveal className="mx-auto mt-10 max-w-3xl text-center">
              <p className="text-xs leading-relaxed text-teal-100/90 sm:text-sm">
                {t.season2027.disclaimer}
              </p>
            </Reveal>
          </div>
        </section>

        {/* Temporadas: contenido propio que responde búsquedas por época del año */}
        <section id="temporadas" aria-label={t.seasons.label} className="scroll-mt-24 py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-6">
            <SectionTitle
              title={t.seasons.title}
              subtitle={t.seasons.subtitle}
            />

            <div className="od-stagger mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
              {t.seasons.items.map((season, i) => {
                const Icon = SEASON_ICONS[i];
                return (
                  <Reveal key={season.title} delay={i * 120} className="od-lift">
                    <article className="group flex h-full flex-col rounded-2xl border border-stone-200/80 bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-xl sm:p-7">
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-sand-muted text-brand-terracotta">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <h3 className="mt-5 text-xl font-semibold text-balance text-slate-900 sm:text-2xl">{season.title}</h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-stone-600">{season.text}</p>
                      <a
                        href={season.href}
                        className="group/cta mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-brand-terracotta hover:text-brand-terracotta-dark"
                      >
                        {season.cta} <ArrowRight className="size-4 motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover/cta:translate-x-0.5" aria-hidden="true" />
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
              title={t.events.title}
              subtitle={t.events.subtitle}
            />

            <div className="od-stagger mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
              <Reveal className="od-lift">
                <Card className="h-full gap-0 overflow-hidden rounded-2xl border-stone-200/80 py-0 shadow-md transition-shadow duration-300 hover:shadow-xl">
                  <div className="group/img relative aspect-[16/9] overflow-hidden rounded-t-2xl">
                      <Image src="/img/estadio.webp" alt={t.events.river.alt} fill sizes="(max-width: 1024px) 100vw, 50vw" loading="lazy" className="object-cover transition-transform duration-700 group-hover/img:scale-105" />
                    <span className="absolute top-4 left-4 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-slate-900 shadow tabular-nums">
                      {lang === "en" ? "01/19 · 2027" : "19/01 · 2027"}
                    </span>
                  </div>
                  <CardContent className="flex flex-1 flex-col p-7 sm:p-8">
                    <div className="flex flex-1 flex-col">
                      <h3 className="text-xl font-semibold text-slate-900 sm:text-2xl">
                        <Link href={detail("river-inter-miami")} className="transition-colors hover:text-brand-terracotta">
                          {lang === "pt" ? "River Plate x Inter Miami CF" : "River Plate vs Inter Miami CF"}
                        </Link>
                      </h3>
                      <p className="mt-2.5 mb-6 text-sm leading-relaxed text-stone-600 sm:text-[15px]">
                        {t.events.river.text}
                      </p>
                      <WaLink
                        kind="reserve"
                        topic={t.events.river.topic}
                        className={buttonVariants({
                          className:
                            "mt-auto h-11 self-center rounded-full bg-brand-terracotta px-6 font-semibold text-white shadow-md hover:bg-brand-terracotta-dark sm:self-start",
                        })}
                      >
                        <CalendarDays className="size-[18px]" aria-hidden="true" />
                        {t.events.river.cta}
                      </WaLink>
                    </div>
                  </CardContent>
                </Card>
              </Reveal>

              <Reveal delay={120} className="od-lift">
                <Card className="h-full gap-0 overflow-hidden rounded-2xl border-stone-200/80 py-0 shadow-md transition-shadow duration-300 hover:shadow-xl">
                  <div className="group/img relative aspect-[16/9] overflow-hidden rounded-t-2xl">
                      <Image src="/img/sunset.png" alt={t.events.sunset.alt} fill sizes="(max-width: 1024px) 100vw, 50vw" loading="lazy" className="object-cover transition-transform duration-700 group-hover/img:scale-105" />
                    <span className="absolute top-4 left-4 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-slate-900 shadow">
                      Sunset
                    </span>
                  </div>
                  <CardContent className="flex flex-1 flex-col p-7 sm:p-8">
                    <div className="flex flex-1 flex-col">
                      <h3 className="text-xl font-semibold text-slate-900 sm:text-2xl">
                        <Link href={detail("modo-sunset")} className="transition-colors hover:text-brand-terracotta">
                          Mendoza Modo Sunset
                        </Link>
                      </h3>
                      <p className="mt-2.5 mb-6 text-sm leading-relaxed text-stone-600 sm:text-[15px]">
                        {t.events.sunset.text}
                      </p>
                      <WaLink
                        kind="info"
                        topic={t.events.sunset.topic}
                        className={buttonVariants({
                          className:
                            "mt-auto h-11 self-center rounded-full bg-brand-terracotta px-6 font-semibold text-white shadow-md hover:bg-brand-terracotta-dark sm:self-start",
                        })}
                      >
                        <Sun className="size-[18px]" aria-hidden="true" />
                        {t.consult}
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
              <p className="text-xs font-semibold text-brand-terracotta">{t.about.eyebrow}</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance text-slate-900 sm:text-4xl lg:text-[2.75rem]">
                {t.about.title}
              </h2>
              <span aria-hidden="true" className="mt-4 block h-1 w-16 rounded-full bg-brand-terracotta" />
              <p className="mt-6 max-w-[55ch] text-base leading-relaxed text-stone-600 sm:text-lg">
                {t.about.p1}
              </p>
              <p className="mt-4 max-w-[55ch] text-base leading-relaxed text-stone-600 sm:text-lg">
                {t.about.p2}
              </p>
            </Reveal>

            <Reveal delay={120} className="od-lift">
              <Card className="gap-0 rounded-2xl border-stone-200/80 bg-brand-sand-muted py-0 shadow-sm">
                <CardContent className="p-7">
                  <h3 className="text-lg font-semibold text-slate-900">{t.about.listTitle}</h3>
                  <ul className="mt-5 space-y-3 text-sm text-stone-700">
                    {t.about.list.map((item) => (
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
              title={t.reviews.title}
              subtitle={t.reviews.subtitle}
            />

            <Reveal className="od-lift mx-auto mt-10 flex max-w-3xl flex-col items-center gap-5 text-center">
              <p className="flex items-center gap-3">
                <span className="text-5xl font-semibold tracking-tight text-slate-900 tabular-nums">{lang === "en" ? "4.8" : "4,8"}</span>
                <span className="text-left">
                  <Stars />
                  <span className="mt-1 block text-sm font-semibold text-stone-600">{t.reviews.count}</span>
                </span>
              </p>
              <ul className="flex flex-wrap justify-center gap-2" aria-label={t.reviews.highlightsLabel}>
                {t.reviews.highlights.map((h) => (
                  <li key={h} className="rounded-full border border-[#e2d2bd] bg-white px-4 py-1.5 text-sm font-medium text-stone-700">
                    {h}
                  </li>
                ))}
              </ul>
            </Reveal>

            <div className="od-stagger mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
              {t.reviews.items.map((r, i) => (
                <Reveal key={r.name} delay={i * 120} className="od-lift">
                  <Card className="h-full gap-0 rounded-2xl border-stone-200/80 bg-white py-0 shadow-sm">
                    <CardContent className="h-full p-7">
                      <figure className="flex h-full flex-col">
                        {r.fiveStars ? <Stars /> : <BadgeCheck className="size-5 text-brand-terracotta" aria-hidden="true" />}
                        <blockquote className="mt-4 mb-6 text-base leading-relaxed text-slate-800 [text-wrap:pretty]">“{r.text}”</blockquote>
                        <figcaption className="mt-auto border-t border-stone-200 pt-4 text-sm [text-wrap:pretty]">
                          <span className="font-semibold text-slate-900">{r.name}</span>
                          <span className="text-stone-600"> · Google · {r.when}</span>
                          {t.reviews.translatedNote ? (
                            <span className="mt-1 block text-xs text-stone-500">{t.reviews.translatedNote}</span>
                          ) : null}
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
                {t.reviews.cta}
              </a>
            </Reveal>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-24 py-16 lg:py-24">
          <div className="mx-auto max-w-5xl px-5 sm:px-6">
            <SectionTitle title={t.faq.title} />

            <Reveal className="od-lift mt-10">
              <Accordion defaultValue={["q1"]} className="w-full gap-4">
                {t.faq.items.map((faq, i) => (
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
                  alt={t.contact.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  loading="lazy"
                  suppressHydrationWarning
                  className="od-unveil zoom-child object-cover"
                />
              </div>
              <p className="mt-4 flex items-center gap-2 text-sm text-stone-600">
                <Sun className="size-[18px]" aria-hidden="true" />
                {t.contact.caption}
              </p>
            </Reveal>

            <Reveal delay={120} className="od-lift">
              <h2 className="text-3xl font-semibold tracking-tight text-balance text-slate-900 sm:text-4xl lg:text-[2.75rem]">
                {t.contact.title}
              </h2>
              <span aria-hidden="true" className="mt-4 block h-1 w-16 rounded-full bg-brand-terracotta" />
              <p className="mt-5 text-base leading-relaxed text-stone-600 sm:text-lg">
                {t.contact.lead}
              </p>

              <ul className="mt-9 space-y-6 text-base">
                <li className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#e9ddcd] bg-brand-sand-muted text-brand-terracotta">
                    <MapPin className="size-[18px]" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-semibold text-slate-900">Av. España 808, M5500 Mendoza</p>
                    <p className="mt-0.5 text-sm text-stone-600">
                      {t.contact.hours}
                    </p>
                    <a
                      className="group/link mt-1.5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-terracotta hover:text-brand-terracotta-dark"
                      href={MAPS_URL}
                      target="_blank"
                      rel="noopener"
                    >
                      {t.contact.directions} <ArrowRight className="size-3.5 motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover/link:translate-x-0.5" aria-hidden="true" />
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
                        {lang === "es" ? "261 205 1316" : "+54 9 261 205 1316"}
                      </a>{" "}
                      <span className="text-sm font-semibold text-stone-600">· {t.contact.phoneSales}</span>
                    </p>
                    <p className="mt-1 font-semibold text-slate-900 tabular-nums">
                      <a href="tel:+5492617607432" className="transition-colors hover:text-brand-terracotta">
                        {lang === "es" ? "261 760 7432" : "+54 9 261 760 7432"}
                      </a>{" "}
                      <span className="text-sm font-semibold text-stone-600">· {t.contact.phoneGuard}</span>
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
                      {t.contact.igText}
                    </p>
                  </div>
                </li>
              </ul>

              <div className="mt-10 flex flex-wrap justify-center gap-4">
                <WaLink
                  kind="general"
                  className={buttonVariants({
                    className:
                      "h-14 rounded-full bg-brand-terracotta px-8 font-semibold text-white shadow-lg hover:bg-brand-terracotta-dark max-sm:w-full",
                  })}
                >
                  <MessageCircle className="size-[18px]" aria-hidden="true" />
                  {t.contact.ctaWa}
                </WaLink>
                <a
                  href={IG_URL}
                  target="_blank"
                  rel="noopener"
                  className={buttonVariants({
                    variant: "outline",
                    className:
                      "h-14 rounded-full border-2 border-brand-charcoal px-8 font-semibold text-brand-charcoal hover:bg-brand-charcoal hover:text-white max-sm:w-full",
                  })}
                >
                  <AtSign className="size-[18px]" aria-hidden="true" />
                  {t.contact.ctaIg}
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Cierre */}
        <section className="relative overflow-clip bg-stone-900 py-24 sm:py-32">
          <Image
            src={IMG.closing}
            alt={t.closing.alt}
            fill
            sizes="100vw"
            loading="lazy"
            suppressHydrationWarning
            className="od-kenburns closing-media object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-black/45" aria-hidden="true" />
          <Reveal className="od-lift relative mx-auto max-w-4xl px-5 text-center text-white sm:px-6">
            <h2 className="text-3xl font-semibold tracking-tight text-balance drop-shadow-md sm:text-5xl">
              {t.closing.title}
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-stone-100 drop-shadow sm:text-lg">
              {t.closing.text}
            </p>
            <WaLink
              kind="general"
              className={buttonVariants({
                variant: "sand",
                className: "mt-9 h-14 rounded-full px-9 shadow-xl",
              })}
            >
              <MessageCircle className="size-[18px]" aria-hidden="true" />
              {t.closing.cta}
            </WaLink>
          </Reveal>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
