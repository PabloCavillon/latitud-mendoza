import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, Check, Clock, MapPin, MessageCircle } from "lucide-react";
import { PillNavbar } from "@/components/pill-navbar";
import { SiteFooter } from "@/components/site-footer";
import { WaLink } from "@/components/wa-link";
import { Reveal } from "@/components/reveal";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  CATEGORIA_ANCHOR,
  CATEGORIA_LABEL,
  EXPERIENCIAS,
  priceLabel,
  type Experiencia,
} from "@/lib/experiencias";
import { UI } from "@/content/ui";
import { homeAnchor, localePath, type Lang } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";

export function ExperienciaPage({ exp, lang }: { exp: Experiencia; lang: Lang }) {
  const c = exp.copy[lang];
  const ui = UI[lang].detail;
  const cat = CATEGORIA_LABEL[lang];
  const price = priceLabel(exp, lang);
  const home = localePath(lang, "/");
  const catHref = homeAnchor(lang, CATEGORIA_ANCHOR[exp.categoria]);
  const url = `${SITE_URL}${localePath(lang, `/experiencias/${exp.slug}`)}`;
  // Primero otras experiencias de la misma categoría, después el resto.
  const relacionadas = [
    ...EXPERIENCIAS.filter((e) => e.categoria === exp.categoria && e.slug !== exp.slug),
    ...EXPERIENCIAS.filter((e) => e.categoria !== exp.categoria),
  ].slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: ui.home, item: `${SITE_URL}${home === "/" ? "" : home}` },
          {
            "@type": "ListItem",
            position: 2,
            name: cat[exp.categoria],
            item: `${SITE_URL}${catHref}`,
          },
          { "@type": "ListItem", position: 3, name: c.title, item: url },
        ],
      },
      {
        "@type": "TouristTrip",
        inLanguage: lang,
        name: c.title,
        description: c.metaDescription,
        image: `${SITE_URL}${exp.img}`,
        url,
        provider: { "@type": "TravelAgency", name: "Latitud Mendoza", url: SITE_URL },
        ...(exp.price
          ? {
              offers: {
                "@type": "Offer",
                price: String(exp.price.amount),
                priceCurrency: exp.price.currency,
                url,
              },
            }
          : {}),
      },
    ],
  };

  return (
    <>
      <a
        href="#inicio"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-brand-terracotta focus:px-5 focus:py-2.5 focus:font-semibold focus:text-white"
      >
        {lang === "es" ? "Saltar al contenido" : lang === "en" ? "Skip to content" : "Pular para o conteúdo"}
      </a>
      <PillNavbar />
      <main id="inicio">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        {/* Hero */}
        <section className="relative isolate flex min-h-[62svh] items-end overflow-hidden bg-stone-900 pt-28 pb-12 text-white sm:min-h-[66svh]">
          <Image
            src={exp.img}
            alt={c.alt}
            fill
            priority
            sizes="100vw"
            className="hero-media -z-10 object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/45 to-black/20"
          />
          <div className="mx-auto w-full max-w-7xl px-5 sm:px-6">
            <nav aria-label={ui.breadcrumb} className="hero-up mb-5 flex flex-wrap items-center gap-2 text-sm text-stone-200">
              <Link href={home} className="transition-colors hover:text-white">{ui.home}</Link>
              <span aria-hidden="true">/</span>
              <a href={catHref} className="transition-colors hover:text-white">
                {cat[exp.categoria]}
              </a>
              <span aria-hidden="true">/</span>
              <span className="text-brand-sand">{c.title}</span>
            </nav>
            <span className="hero-up hero-up-1 inline-flex rounded-md bg-brand-terracotta px-3.5 py-1 text-xs font-semibold">
              {cat[exp.categoria]}
            </span>
            <h1 className="hero-up hero-up-1 mt-4 max-w-4xl text-4xl leading-[1.05] font-bold tracking-tight text-balance drop-shadow-md sm:text-5xl lg:text-6xl">
              {c.title}
            </h1>
            <p className="hero-up hero-up-2 mt-4 max-w-2xl text-lg text-stone-100 drop-shadow sm:text-xl">
              {c.subtitle}
            </p>
            <div className="hero-up hero-up-3 mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
              <p className="leading-none">
                <span className="mb-1.5 block text-xs font-semibold text-stone-300">{c.priceNote || ui.rate}</span>
                <span className="text-3xl font-semibold tabular-nums sm:text-4xl">{price}</span>
              </p>
              <WaLink
                kind="info"
                topic={c.title}
                className={buttonVariants({
                  variant: "sand",
                  className: "h-13 rounded-full px-8 text-sm font-semibold shadow-lg max-sm:w-full",
                })}
              >
                <MessageCircle className="size-[18px]" aria-hidden="true" />
                {ui.ctaWa}
              </WaLink>
            </div>
          </div>
        </section>

        {/* Detalle */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 sm:px-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
            <div className="space-y-12">
              <Reveal>
                <h2 className="text-2xl font-semibold text-slate-900 sm:text-3xl">{c.includesTitle ?? ui.includes}</h2>
                <span aria-hidden="true" className="mt-3 block h-1 w-16 rounded-full bg-brand-terracotta" />
                <ul className="mt-6 space-y-3 text-base text-stone-700">
                  {c.includes.map((item) => (
                    <li key={item} className="flex gap-3">
                      <Check className="mt-0.5 size-5 shrink-0 text-brand-terracotta" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal>
                <h2 className="text-2xl font-semibold text-slate-900 sm:text-3xl">{ui.conditions}</h2>
                <span aria-hidden="true" className="mt-3 block h-1 w-16 rounded-full bg-brand-terracotta" />
                <ul className="mt-6 space-y-3 text-base text-stone-700">
                  {c.conditions.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-brand-terracotta" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal>
                <h2 className="text-2xl font-semibold text-slate-900 sm:text-3xl">{ui.faq}</h2>
                <span aria-hidden="true" className="mt-3 block h-1 w-16 rounded-full bg-brand-terracotta" />
                <Accordion defaultValue={["faq-0"]} className="mt-6 w-full gap-4">
                  {c.faq.map((faq, i) => (
                    <AccordionItem
                      key={faq.q}
                      value={`faq-${i}`}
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

            <aside className="lg:sticky lg:top-28 lg:self-start">
              <Card className="gap-0 rounded-2xl border-stone-200/80 py-0 shadow-md">
                <CardContent className="p-7">
                  <p className="text-xs font-semibold text-stone-600">{ui.summary}</p>
                  <p className="mt-3 text-3xl font-semibold text-slate-900 tabular-nums">{price}</p>
                  <p className="mt-1 text-sm text-stone-600">{c.priceNote}</p>

                  <dl className="mt-6 space-y-4 border-t border-stone-200 pt-6 text-sm">
                    {c.dates ? (
                      <div className="flex gap-3">
                        <CalendarDays className="mt-0.5 size-[18px] shrink-0 text-brand-terracotta" aria-hidden="true" />
                        <div>
                          <dt className="font-semibold text-slate-900">{ui.dates}</dt>
                          <dd className="text-stone-600">{c.dates}</dd>
                        </div>
                      </div>
                    ) : null}
                    {c.duration ? (
                      <div className="flex gap-3">
                        <Clock className="mt-0.5 size-[18px] shrink-0 text-brand-terracotta" aria-hidden="true" />
                        <div>
                          <dt className="font-semibold text-slate-900">{ui.duration}</dt>
                          <dd className="text-stone-600">{c.duration}</dd>
                        </div>
                      </div>
                    ) : null}
                    <div className="flex gap-3">
                      <MapPin className="mt-0.5 size-[18px] shrink-0 text-brand-terracotta" aria-hidden="true" />
                      <div>
                        <dt className="font-semibold text-slate-900">{ui.departure}</dt>
                        <dd className="text-stone-600">{c.departure}</dd>
                      </div>
                    </div>
                  </dl>

                  <WaLink
                    kind="info"
                    topic={c.title}
                    className={buttonVariants({
                      className:
                        "mt-6 h-12 w-full rounded-full bg-brand-terracotta px-6 font-semibold text-white shadow-md hover:bg-brand-terracotta-dark",
                    })}
                  >
                    <MessageCircle className="size-[18px]" aria-hidden="true" />
                    {ui.ctaAvailability}
                  </WaLink>
                </CardContent>
              </Card>
            </aside>
          </div>
        </section>

        {/* Relacionadas */}
        <section className="border-t border-[#e9ddcd] bg-brand-sand-muted py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-6">
            <h2 className="text-2xl font-semibold text-slate-900 sm:text-3xl">{ui.related}</h2>
            <span aria-hidden="true" className="mt-3 block h-1 w-16 rounded-full bg-brand-terracotta" />

            <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
              {relacionadas.map((r, i) => (
                <Reveal key={r.slug} delay={i * 120} className="od-lift">
                  <Link
                    href={localePath(lang, `/experiencias/${r.slug}`)}
                    className="group flex h-full flex-col overflow-clip rounded-2xl border border-stone-200/80 bg-white shadow-sm transition-shadow duration-300 hover:shadow-xl"
                  >
                    <div className="relative aspect-[4/3] overflow-clip">
                      <Image
                        src={r.img}
                        alt={r.copy[lang].alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        loading="lazy"
                        className="od-media zoom-child object-cover"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <span className="text-xs font-semibold text-brand-terracotta">
                        {cat[r.categoria]}
                      </span>
                      <h3 className="mt-2 text-lg font-semibold text-slate-900">{r.copy[lang].title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-stone-600">{r.copy[lang].subtitle}</p>
                      <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-brand-terracotta">
                        {ui.seeMore} <ArrowRight className="size-4 motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:translate-x-0.5" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>

            <p className="mt-10 text-center text-sm text-stone-600">
              {ui.notFoundQ}{" "}
              <WaLink
                kind="general"
                className="font-semibold text-brand-terracotta-dark underline decoration-brand-sand underline-offset-4 hover:text-brand-charcoal"
              >
                {ui.notFoundCta}
              </WaLink>
              .
            </p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
