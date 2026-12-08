"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { PillNavbar } from "@/components/pill-navbar";
import { SiteFooter } from "@/components/site-footer";
import { buttonVariants } from "@/components/ui/button";
import { WaLink } from "@/components/wa-link";
import { useLang } from "@/components/locale-provider";
import { UI } from "@/content/ui";
import { localePath } from "@/lib/i18n";

export default function NotFound() {
  const { lang } = useLang();
  const t = UI[lang].notFound;
  return (
    <>
      <a
        href="#inicio"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-brand-terracotta focus:px-5 focus:py-2.5 focus:font-semibold focus:text-white"
      >
        {lang === "es" ? "Saltar al contenido" : lang === "en" ? "Skip to content" : "Pular para o conteúdo"}
      </a>
      <PillNavbar />
      <main
        id="inicio"
        className="relative flex min-h-[88svh] items-center overflow-hidden bg-brand-sand-muted pt-[4.5rem]"
      >
        <div className="mx-auto w-full max-w-3xl px-5 py-20 text-center sm:px-6">
          <span className="group mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-white p-2 shadow-md ring-1 ring-stone-300">
            <Image
              src="/img/rosa-vientos.jpg"
              alt=""
              width={80}
              height={80}
              className="compass-child h-full w-full object-contain"
            />
          </span>

          <h1 className="mt-8 text-4xl leading-[1.05] font-semibold tracking-tight text-balance text-slate-900 sm:text-5xl">
            {t.title}
          </h1>
          <span
            aria-hidden="true"
            className="mx-auto mt-5 block h-1 w-16 rounded-full bg-brand-terracotta"
          />
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-stone-600 sm:text-lg">
            {t.text}
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <Link
              href={localePath(lang, "/")}
              className={buttonVariants({
                className:
                  "h-13 rounded-full bg-brand-terracotta px-8 text-sm font-semibold text-white shadow-lg hover:bg-brand-terracotta-dark max-sm:w-full",
              })}
            >
              {t.home}
              <ArrowRight className="size-[18px]" aria-hidden="true" />
            </Link>
            <WaLink
              kind="general"
              className={buttonVariants({
                variant: "outline",
                className:
                  "h-13 rounded-full border-2 border-brand-charcoal px-8 text-sm font-semibold text-brand-charcoal hover:bg-brand-charcoal hover:text-white max-sm:w-full",
              })}
            >
              <MessageCircle className="size-[18px]" aria-hidden="true" />
              {t.wa}
            </WaLink>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
