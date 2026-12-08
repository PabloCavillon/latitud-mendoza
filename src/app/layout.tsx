import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { SITE_URL } from "@/lib/site";
import { LocaleProvider } from "@/components/locale-provider";
import { HOME } from "@/content/home";
import "./globals.css";

// Solo pesos usados: Jakarta 400–700 (800 no se usa).
const jakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const HERO_IMG = "/img/hero.jpg";

export const viewport: Viewport = {
  viewportFit: "cover",
};

// Vista previa al compartir: la imagen OG necesita URL absoluta. El dominio sale
// de Vercel (o NEXT_PUBLIC_SITE_URL si se define) y localhost en desarrollo.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // Título y descripción por idioma: los define cada página (ver content/home.ts).
  title: HOME.es.meta.title,
  description: HOME.es.meta.description,
  openGraph: {
    siteName: "Latitud Mendoza",
    images: [{ url: HERO_IMG, alt: HOME.es.meta.ogAlt }],
  },
  twitter: {
    card: "summary_large_image",
  },
  icons: {
    icon: "/img/rosa-vientos.jpg",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es-AR"
      className={`${jakarta.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-background font-sans text-slate-800">
        <LocaleProvider>{children}</LocaleProvider>
      </body>
    </html>
  );
}
