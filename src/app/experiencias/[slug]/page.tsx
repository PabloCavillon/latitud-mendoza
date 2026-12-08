import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ExperienciaPage } from "@/components/experiencia-page";
import { getExperiencia } from "@/lib/experiencias";
import { experienciaMetadata, experienciaParams } from "@/lib/experiencia-route";

export const dynamicParams = false;

export function generateStaticParams() {
  return experienciaParams();
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return experienciaMetadata(slug, "es");
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const exp = getExperiencia(slug);
  if (!exp) notFound();
  return <ExperienciaPage exp={exp} lang="es" />;
}
