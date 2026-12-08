import type { Metadata, Viewport } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

// Solo pesos usados: Jakarta 400–700 (800 no se usa); Playfair solo 600 normal
// (la itálica no se usa: todo <em> lleva not-italic y la serif va en 600).
const jakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["600"],
});

const HERO_IMG = "/img/hero.jpg";

export const viewport: Viewport = {
  viewportFit: "cover",
};

// Vista previa al compartir: la imagen OG necesita URL absoluta. Usa el dominio de
// Vercel (o NEXT_PUBLIC_SITE_URL si se define) y localhost en desarrollo.
const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Latitud Mendoza, Viajes y Turismo | Vinos, Brasil 2027 y Norte Argentino",
  description:
    "Agencia de viajes en Mendoza, Av. España 808. Tours de viñedos con almuerzo en bodega, Camboriú y Brasil 2027, Norte Argentino en Semana Santa y salidas especiales. Consultanos por WhatsApp: tu mejor viaje es el próximo.",
  openGraph: {
    title: "Latitud Mendoza, Viajes y Turismo",
    description:
      "Descubrí la magia de los viñedos de Mendoza y viajá en 2027: Camboriú desde USD 850, Brasil aéreo, Norte Argentino desde $950.000. Guardia 24 hs durante tu viaje.",
    type: "website",
    locale: "es_AR",
    siteName: "Latitud Mendoza",
    images: [{ url: HERO_IMG, alt: "Viñedos de Mendoza con la Cordillera de los Andes nevada" }],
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
      lang="es"
      className={`${jakarta.variable} ${playfair.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-[#faf8f5] font-sans text-slate-800">{children}</body>
    </html>
  );
}
