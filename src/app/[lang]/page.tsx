import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HomePage } from "@/components/home-page";
import { HOME } from "@/content/home";
import { isLang } from "@/lib/i18n";
import { alternatesFor, ogLocales } from "@/lib/seo";

// Solo /en y /pt: el español vive en la raíz.
export const dynamicParams = false;

export function generateStaticParams() {
  return [{ lang: "en" }, { lang: "pt" }];
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang) || lang === "es") return {};
  const m = HOME[lang].meta;
  return {
    title: m.title,
    description: m.description,
    alternates: alternatesFor(lang, "/"),
    openGraph: {
      title: m.ogTitle,
      description: m.ogDescription,
      type: "website",
      siteName: "Latitud Mendoza",
      ...ogLocales(lang),
      images: [{ url: "/img/hero.jpg", alt: m.ogAlt }],
    },
  };
}

export default async function LangHome({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang) || lang === "es") notFound();
  return <HomePage lang={lang} />;
}
