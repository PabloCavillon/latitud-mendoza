// Catálogo de experiencias: fuente única para las páginas de detalle, la home y el sitemap.
export type Categoria = "vinos" | "salidas" | "eventos";

export type Experiencia = {
  slug: string;
  categoria: Categoria;
  title: string;
  subtitle: string;
  img: string;
  alt: string;
  price?: string;
  priceNote?: string;
  dates?: string;
  duration?: string;
  includes: string[];
  conditions: string[];
  faq: { q: string; a: string }[];
  waMsg: string;
  metaTitle: string;
  metaDescription: string;
  offer?: { price: string; currency: string };
};

export const CATEGORIA_LABEL: Record<Categoria, string> = {
  vinos: "Tour de vino",
  salidas: "Salida 2027",
  eventos: "Salida especial",
};

export const CATEGORIA_ANCHOR: Record<Categoria, string> = {
  vinos: "#vinos",
  salidas: "#salidas-2027",
  eventos: "#eventos",
};

export const EXPERIENCIAS: Experiencia[] = [
  {
    slug: "mendoza-boutique",
    categoria: "vinos",
    title: "Mendoza Boutique",
    subtitle: "Bodegas boutique y artesanales, olivícola y almuerzo en bodega.",
    img: "/img/bodega.jpg",
    alt: "Mesa de degustación con copas de vino en una bodega boutique de Mendoza",
    price: "$110.000",
    priceNote: "Por pasajero · base doble",
    includes: [
      "Visitas y degustaciones en bodegas",
      "Almuerzo en bodega boutique",
      "Transporte con conductor",
    ],
    conditions: [
      "Salida desde Mendoza, con atención en Av. España 808.",
      "Precio por pasajero en base doble: confirmamos disponibilidad y detalles al instante por WhatsApp.",
    ],
    faq: [
      {
        q: "¿Qué incluye el tour Mendoza Boutique?",
        a: "Visitas y degustaciones en bodegas boutique y artesanales, una olivícola, almuerzo en bodega boutique y transporte con conductor.",
      },
      {
        q: "¿Desde dónde sale?",
        a: "Desde Mendoza, con atención en persona en Av. España 808. Al reservar te confirmamos el punto exacto de encuentro.",
      },
    ],
    waMsg: "Hola Latitud Mendoza! Quiero info del tour Mendoza Boutique ($110.000 base 2). Fechas disponibles?",
    metaTitle: "Tour Mendoza Boutique con almuerzo en bodega",
    metaDescription:
      "Tour de vino por bodegas boutique y artesanales con olivícola, almuerzo en bodega y traslado con conductor. Desde $110.000 por pasajero, base doble.",
    offer: { price: "110000", currency: "ARS" },
  },
  {
    slug: "mendoza-artesanal",
    categoria: "vinos",
    title: "Mendoza Artesanal",
    subtitle: "Lo esencial del vino mendocino: bodegas boutique y artesanales.",
    img: "/img/cava.jpg",
    alt: "Degustación de vino tinto servido en copa en una cava artesanal",
    price: "$100.000",
    priceNote: "Por pasajero · base doble",
    includes: ["Visitas, degustaciones y almuerzo", "Transporte con conductor"],
    conditions: [
      "Salida desde Mendoza, con atención en Av. España 808.",
      "Precio por pasajero en base doble: confirmamos disponibilidad y detalles al instante por WhatsApp.",
    ],
    faq: [
      {
        q: "¿Qué incluye el tour Mendoza Artesanal?",
        a: "Visitas y degustaciones en bodegas boutique y artesanales, almuerzo en bodega artesanal y transporte con conductor.",
      },
      {
        q: "¿Es apto para quien no toma vino?",
        a: "Sí: la experiencia incluye la visita y el almuerzo. Contanos tus preferencias al reservar y coordinamos las opciones de degustación.",
      },
    ],
    waMsg: "Hola Latitud Mendoza! Quiero info del tour Mendoza Artesanal ($100.000 base 2). Fechas disponibles?",
    metaTitle: "Tour Mendoza Artesanal por bodegas boutique",
    metaDescription:
      "Recorrido por bodegas boutique y artesanales con degustaciones, almuerzo y traslado con conductor. Desde $100.000 por pasajero, base doble.",
    offer: { price: "100000", currency: "ARS" },
  },
  {
    slug: "valle-de-uco",
    categoria: "vinos",
    title: "Valle de Uco",
    subtitle: "Viñedos de altura frente a la cordillera, con vino libre en bodega.",
    img: "/img/valle.jpg",
    alt: "Valle de Uco con la Cordillera de los Andes de fondo",
    price: "$160.000",
    priceNote: "Por pasajero · base doble",
    includes: [
      "Degustaciones con almuerzo en bodega boutique",
      "Transporte con conductor ida y vuelta",
    ],
    conditions: [
      "Salida desde Mendoza, con atención en Av. España 808.",
      "Precio por pasajero en base doble: confirmamos disponibilidad y detalles al instante por WhatsApp.",
    ],
    faq: [
      {
        q: "¿Qué distingue al tour Valle de Uco?",
        a: "Los viñedos de altura frente a la cordillera: bodega boutique, degustaciones con almuerzo incluido y vino libre en la bodega.",
      },
      {
        q: "¿Cuánto dura la salida?",
        a: "Es una salida de día completo, con traslado ida y vuelta desde Mendoza. Los horarios exactos se confirman al reservar.",
      },
    ],
    waMsg: "Hola Latitud Mendoza! Quiero info del tour Valle de Uco ($160.000 base 2). Fechas disponibles?",
    metaTitle: "Tour Valle de Uco entre viñedos de altura",
    metaDescription:
      "Día completo en el Valle de Uco: bodega boutique, degustaciones con almuerzo, vino libre y traslado con conductor. Desde $160.000 por pasajero.",
    offer: { price: "160000", currency: "ARS" },
  },
  {
    slug: "camboriu-2027",
    categoria: "salidas",
    title: "Camboriú 2027",
    subtitle: "Terrestre · Bus semicama · Media pensión",
    img: "/img/playa.webp",
    alt: "Playa de Camboriú con mar turquesa y cerros verdes",
    price: "USD 850",
    priceNote: "Por persona · base doble",
    duration: "11 días / 7 noches",
    dates: "Salidas 12/01 · 09/02 · 16/03 · 13/04",
    includes: [
      "Hotel Sagras, media pensión: desayuno y cena buffet libre",
      "Excursiones a Bombinhas y barco pirata",
      "Impuestos incluidos · espacio kids",
    ],
    conditions: [
      "Butaca cama: +USD 130 ida y vuelta (según salida).",
      "Semicama: asiento reclinable amplio.",
      "Base doble: precio por persona compartiendo habitación.",
    ],
    faq: [
      {
        q: "¿Qué incluye el paquete a Camboriú?",
        a: "Hotel Sagras con media pensión, excursiones a Bombinhas y barco pirata, impuestos incluidos y espacio kids. El traslado es en bus semicama.",
      },
      {
        q: "¿Se puede pagar en cuotas?",
        a: "La financiación varía por salida y cupo. Escribinos por WhatsApp y te pasamos las opciones vigentes.",
      },
    ],
    waMsg: "Hola Latitud Mendoza! Quiero info de Camboriu 2027 (terrestre, desde USD 850). Me pasas detalles?",
    metaTitle: "Camboriú 2027 en bus desde Mendoza",
    metaDescription:
      "11 días y 7 noches en Camboriú: bus semicama, Hotel Sagras con media pensión, excursiones a Bombinhas y barco pirata. Desde USD 850 por persona.",
    offer: { price: "850", currency: "USD" },
  },
  {
    slug: "brasil-aereo",
    categoria: "salidas",
    title: "Brasil aéreo 2027",
    subtitle: "Verano 2027 · Río de Janeiro, Salvador de Bahía y Recife.",
    img: "/img/brasil-aereo.avif",
    alt: "Vista aérea de la costa brasileña con agua turquesa",
    price: "A consultar",
    priceNote: "Tarifas y cuotas según fecha y cupo aéreo",
    dates: "Río: ene–feb · Salvador: 7 y 29/1 · Recife: 18/1 y 12/2",
    includes: [
      "Río: salidas desde Buenos Aires, Rosario, Córdoba y Salta (ene–feb)",
      "Salvador de Bahía: desde Buenos Aires, 7 y 29/1",
      "Recife: desde Buenos Aires, 18/1 y 12/2",
    ],
    conditions: [
      "Salidas por ciudad y fecha según cupo aéreo.",
      "Consultá tarifas y cuotas vigentes por WhatsApp.",
    ],
    faq: [
      {
        q: "¿Desde qué ciudades salen los aéreos a Brasil?",
        a: "Río tiene salidas desde Buenos Aires, Rosario, Córdoba y Salta. Salvador de Bahía y Recife salen desde Buenos Aires, según fecha.",
      },
      {
        q: "¿Las cuotas están incluidas?",
        a: "Las cuotas varían por fecha y cupo aéreo. Te confirmamos la financiación vigente al consultar.",
      },
    ],
    waMsg: "Hola Latitud Mendoza! Quiero info de Brasil 2027 aereo (Rio, Salvador o Recife). Tarifas y cuotas?",
    metaTitle: "Brasil aéreo 2027: Río, Salvador y Recife",
    metaDescription:
      "Aéreos a Brasil 2027 desde Argentina: Río de Janeiro, Salvador de Bahía y Recife. Salidas por ciudad y fecha según cupo. Cuotas a consultar.",
  },
  {
    slug: "norte-argentino",
    categoria: "salidas",
    title: "Norte Argentino",
    subtitle: "Semana Santa · 5 noches · Bus cama · Hoteles 3★",
    img: "/img/norte.jpg",
    alt: "Quebrada del norte argentino con cerros de colores",
    price: "$950.000",
    priceNote: "Por pasajero · base doble/triple",
    duration: "5 noches",
    dates: "Salida 22/03/2027",
    includes: [
      "4 noches en Salta + 1 en Cafayate, media pensión (base doble/triple según ocupación)",
      "City tour Salta, Quebrada de Humahuaca, Cafayate y Tafí del Valle",
      "Desayuno a bordo ida y vuelta",
    ],
    conditions: [
      "3 cuotas sin interés con tarjetas bancarizadas.",
      "Precio por pasajero en base doble/triple según ocupación.",
    ],
    faq: [
      {
        q: "¿Qué incluye el Norte Argentino?",
        a: "4 noches en Salta y 1 en Cafayate con media pensión, city tour Salta, Quebrada de Humahuaca, Cafayate, Tafí del Valle y desayuno a bordo ida y vuelta.",
      },
      {
        q: "¿Se puede pagar en cuotas?",
        a: "Sí: 3 cuotas sin interés con tarjetas bancarizadas. También consultamos efectivo y transferencia según la salida.",
      },
    ],
    waMsg: "Hola Latitud Mendoza! Quiero info del Norte Argentino Semana Santa 2027 (desde $950.000). Me pasas detalles?",
    metaTitle: "Norte Argentino en Semana Santa 2027",
    metaDescription:
      "5 noches por Salta y Cafayate en Semana Santa: bus cama, hoteles 3★, Quebrada de Humahuaca y Tafí del Valle. Desde $950.000 en 3 cuotas sin interés.",
    offer: { price: "950000", currency: "ARS" },
  },
  {
    slug: "river-inter-miami",
    categoria: "eventos",
    title: "River Plate vs Inter Miami",
    subtitle: "Estadio Monumental · Salida 18/01 desde Mendoza.",
    img: "/img/estadio.webp",
    alt: "Estadio de fútbol con hinchada en las tribunas",
    price: "A consultar",
    priceNote: "Pre-reserva abierta",
    dates: "Partido 19/01/2027 · salida 18/01",
    includes: [
      "Traslado desde Mendoza",
      "Coordinación del viaje",
      "Entrada asegurada",
    ],
    conditions: [
      "Salida el 18/01 desde Mendoza y regreso después del partido.",
      "Cupos limitados: la pre-reserva se confirma por WhatsApp.",
    ],
    faq: [
      {
        q: "¿La entrada al partido está incluida?",
        a: "Sí: viajamos con la entrada asegurada antes de subir al micro. La pre-reserva se hace por WhatsApp.",
      },
      {
        q: "¿Cuándo se sale?",
        a: "Salimos el 18/01 desde Mendoza y volvemos después del partido del 19/01/2027.",
      },
    ],
    waMsg: "Hola Latitud Mendoza! Quiero pre-reservar para River vs Inter Miami (19/01/2027). Info?",
    metaTitle: "River vs Inter Miami: salida desde Mendoza",
    metaDescription:
      "Viajá a River Plate vs Inter Miami el 19/01/2027: salida 18/01 desde Mendoza, coordinación y entrada asegurada. Pre-reserva abierta por WhatsApp.",
  },
  {
    slug: "modo-sunset",
    categoria: "eventos",
    title: "Mendoza Modo Sunset",
    subtitle: "Potrerillos con la cordillera de fondo · música electrónica al atardecer.",
    img: "/img/sunset.png",
    alt: "Atardecer en Potrerillos con la cordillera de fondo",
    price: "A consultar",
    priceNote: "Próximas fechas por WhatsApp",
    includes: ["Coordinación de la salida", "Traslado a Potrerillos"],
    conditions: [
      "Puntos de salida y fechas se confirman por WhatsApp.",
      "Evento al atardecer: llevá abrigo según la temporada.",
    ],
    faq: [
      {
        q: "¿Dónde es el Modo Sunset?",
        a: "En Potrerillos, con la cordillera de fondo y música electrónica al atardecer.",
      },
      {
        q: "¿Cuándo son las próximas fechas?",
        a: "Las fechas y los puntos de salida se confirman por WhatsApp. Escribinos y te pasamos las próximas.",
      },
    ],
    waMsg: "Hola Latitud Mendoza! Quiero info de Mendoza Modo Sunset en Potrerillos. Proximas fechas?",
    metaTitle: "Mendoza Modo Sunset en Potrerillos",
    metaDescription:
      "Mendoza Modo Sunset: música electrónica al atardecer en Potrerillos con la cordillera de fondo. Consultá próximas fechas y puntos de salida.",
  },
];

export function getExperiencia(slug: string) {
  return EXPERIENCIAS.find((e) => e.slug === slug);
}
