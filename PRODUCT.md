# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Turistas que vienen a Mendoza:** buscan tours de vino, excursiones, visitas guiadas y salidas especiales con poco tiempo para investigar.
- **Mendocinos que viajan:** buscan playa 2027, Brasil, Norte Argentino y escapadas nacionales.
- **Empresas, equipos deportivos y delegaciones:** la agencia también coordina viajes privados y grupos, según su propia descripción.

## Product Purpose

Latitud Mendoza es una agencia de viajes en Mendoza que organiza viajes nacionales e internacionales, excursiones, visitas guiadas y experiencias personalizadas para viajeros individuales, familias, grupos y empresas.

El sitio existe para que un turista o un mendocino que está por viajar entienda la oferta, vea precios y termine consultando por WhatsApp. El éxito es triple: consultas por WhatsApp, buena posición en búsquedas locales de Google, y que el catálogo se entienda sin tener que escribir.

## Positioning

Agencia local con atención en persona en Av. España 808, precios publicados reales, coordinación integral (transporte, alojamiento y actividades) y guardia de 24 hs durante el viaje. No es un buscador ni un marketplace: es atención personalizada con coordinación de punta a punta.

## Operating Context

- Home de una sola página con anclas (`#vinos`, `#salidas-2027`, `#eventos`, `#opiniones`, `#faq`, `#contacto`) más una página de detalle por experiencia en `/experiencias/[slug]`.
- La conversión principal es WhatsApp (`wa.me`), con mensajes precargados por experiencia.
- Presencia en Google Maps y en Instagram (`@latitud_mendoza`) como canales reales de la agencia.
- Construido con Next.js 16 (App Router), React 19 y Tailwind 4 sobre TypeScript.
- No hay reserva ni pago online: todo cierra por WhatsApp o en el local.

## Capabilities and Constraints

- Catálogo de tours de vino, salidas 2027 y salidas especiales, cada una con precio, incluidos, condiciones y FAQ.
- Los precios y las fechas cambian: se publican como referencia y siempre se confirman por WhatsApp. Nunca inventar disponibilidad.
- No hay motor de reservas, carrito ni pasarela de pago.
- Las salidas a Brasil reutilizan imágenes de Mendoza: faltan fotos reales de esos destinos.
- No hay itinerarios día a día cargados: la información publicada es la que ya existe en la home.

## Brand Commitments

- Nombre: **Latitud Mendoza, Viajes y Turismo**.
- Lema de la marca: "Tu mejor viaje es el próximo".
- Voz cálida, regional y personal, en español rioplatense (vos). Habla de atención real, no de corporación.
- Identidad: rosa de los vientos como marca gráfica.

## Evidence on Hand

- Reseñas reales de Google: 4,8 con 13 reseñas (verificable en el perfil de Google Maps).
- Legajo Nº 19716; domicilio Av. España 808, M5500 Mendoza.
- Teléfonos reales: 261 205 1316 (consultas y reservas) y 261 760 7432 (guardia 24 hs en viaje).
- Fotos locales en `public/img/`: `hero.jpg`, `bodega.jpg`, `cava.jpg`, `valle.jpg`, `cabalgata.jpg`, `local.jpg`, `rosa-vientos.jpg`.
- Ausencias que no se deben fabricar: testimonios nuevos, métricas inventadas, itinerarios o tarifas no confirmadas, imágenes de Brasil.

## Product Principles

1. **Datos reales o nada.** Precios, reseñas, legajo y dirección salen de la agencia; no se inventan testimonios ni métricas.
2. **Toda tarifa se confirma.** El sitio informa y orienta; la disponibilidad se cierra por WhatsApp.
3. **La conversión es una conversación.** Cada superficie termina en un mensaje precargado, no en un formulario muerto.
4. **Atención de punta a punta.** El diferencial es la coordinación y el acompañamiento, incluso durante el viaje.
5. **Se encuentra por lo que la gente busca.** El contenido habla de Mendoza, bodegas, excursiones y salidas reales, no de relleno.

## Accessibility & Inclusion

Sin requisito formal declarado. El código ya respeta `prefers-reduced-motion`, foco visible, skip links y textos alternativos; ese piso debe mantenerse.
