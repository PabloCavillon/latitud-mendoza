import type { Metadata } from "next";
import { HomePage } from "@/components/home-page";
import { HOME } from "@/content/home";
import { alternatesFor, ogLocales } from "@/lib/seo";

export const metadata: Metadata = {
  title: HOME.es.meta.title,
  description: HOME.es.meta.description,
  alternates: alternatesFor("es", "/"),
  openGraph: {
    title: HOME.es.meta.ogTitle,
    description: HOME.es.meta.ogDescription,
    type: "website",
    siteName: "Latitud Mendoza",
    ...ogLocales("es"),
    images: [{ url: "/img/hero.jpg", alt: HOME.es.meta.ogAlt }],
  },
};

export default function Page() {
  return <HomePage lang="es" />;
}
