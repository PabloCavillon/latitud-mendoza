import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ExperienciaPage } from "@/components/experiencia-page";
import { getExperiencia } from "@/lib/experiencias";
import { experienciaMetadata, experienciaParams } from "@/lib/experiencia-route";
import { isLang } from "@/lib/i18n";

export const dynamicParams = false;

export function generateStaticParams() {
  return ["en", "pt"].flatMap((lang) => experienciaParams().map((p) => ({ lang, ...p })));
}

type Params = { params: Promise<{ lang: string; slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isLang(lang) || lang === "es") return {};
  return experienciaMetadata(slug, lang);
}

export default async function Page({ params }: Params) {
  const { lang, slug } = await params;
  const exp = getExperiencia(slug);
  if (!isLang(lang) || lang === "es" || !exp) notFound();
  return <ExperienciaPage exp={exp} lang={lang} />;
}
