// Textos de la home en los tres idiomas. Los precios se escriben con formatPrice
// (ver lib/i18n) para que cada idioma use su formato y aclare la moneda.
import type { Lang } from "@/lib/i18n";

type Item = { title: string; text: string };

export type HomeCopy = {
  meta: { title: string; description: string; ogTitle: string; ogDescription: string; ogAlt: string };
  skip: string;
  hero: {
    alt: string;
    title: string;
    kicker: string;
    lead: string;
    ctaWine: string;
    cta2027: string;
    proofRating: string;
    proofFrom: string; // "{price}" se reemplaza por el precio
  };
  statsLabel: string;
  cinema: {
    scrollCue: string;
    chapters: { eyebrow: string; title: string; cta?: { href: string; label: string } }[];
    /** Frase que se enciende palabra por palabra. Las palabras con * van resaltadas. */
    statement: string;
  };
  stats: { rating: string; guard: string; guardValue: string; installments: string; wineFrom: string };
  perPersonDouble: string;
  consult: string;
  moreDetails: string;
  lessDetails: string;
  seeDetailOf: string; // "{name}"
  wines: {
    title: string;
    subtitle: string;
    cards: Record<"boutique" | "artesanal" | "uco", { tag: string; alt: string; text: string; includes: string[] }>;
    lujanText: string;
    lujanCta: string;
    lujanTopic: string;
  };
  season2027: {
    title: string;
    subtitle: string;
    fromPerPersonDouble: string;
    fromPerPersonDoubleTriple: string;
    camboriu: {
      badge: string;
      alt: string;
      meta: string;
      dates: string;
      includes: string[];
      note: string;
      cta: string;
    };
    brasil: {
      badge: string;
      alt: string;
      title: string;
      meta: string;
      routes: string[];
      note: string;
      cta: string;
    };
    norte: {
      badge: string;
      alt: string;
      title: string;
      meta: string;
      installments: string;
      includes: string[];
      cta: string;
      topic: string;
    };
    disclaimer: string;
  };
  seasons: {
    label: string;
    title: string;
    subtitle: string;
    items: (Item & { cta: string; href: string })[];
  };
  events: {
    title: string;
    subtitle: string;
    river: { alt: string; text: string; cta: string; topic: string };
    sunset: { alt: string; text: string; topic: string };
  };
  about: {
    eyebrow: string;
    title: string;
    p1: string;
    p2: string;
    listTitle: string;
    list: string[];
  };
  reviews: {
    title: string;
    subtitle: string;
    count: string;
    highlightsLabel: string;
    highlights: string[];
    translatedNote: string | null;
    items: { name: string; when: string; fiveStars: boolean; text: string }[];
    cta: string;
  };
  faq: { title: string; items: { q: string; a: string }[] };
  contact: {
    alt: string;
    caption: string;
    title: string;
    lead: string;
    hours: string;
    directions: string;
    phoneSales: string;
    phoneGuard: string;
    igText: string;
    ctaWa: string;
    ctaIg: string;
  };
  closing: { alt: string; title: string; text: string; cta: string };
  agencyDescription: string;
};

export const HOME: Record<Lang, HomeCopy> = {
  es: {
    meta: {
      title: "Latitud Mendoza, Viajes y Turismo | Tours de vino, Brasil 2027 y Norte Argentino",
      description:
        "Agencia de viajes en Mendoza, Av. España 808. Tours por bodegas con almuerzo, Camboriú y Brasil 2027, Norte Argentino en Semana Santa y salidas especiales. Consultanos por WhatsApp.",
      ogTitle: "Latitud Mendoza, Viajes y Turismo",
      ogDescription:
        "Tours por bodegas de Mendoza y salidas 2027: Camboriú desde USD 850, Brasil aéreo y Norte Argentino desde $950.000. Guardia 24 hs durante tu viaje.",
      ogAlt: "Viñedos de Mendoza con la Cordillera de los Andes nevada",
    },
    skip: "Saltar al contenido",
    hero: {
      alt: "Viñedos de Mendoza con la Cordillera de los Andes nevada de fondo",
      title: "Tu mejor viaje es el próximo",
      kicker: "Agencia de viajes en Mendoza",
      lead: "Bodegas con almuerzo incluido, escapadas por Argentina y la playa 2027 que soñás, con coordinación permanente y guardia las 24 hs.",
      ctaWine: "Rutas del vino",
      cta2027: "Salidas 2027",
      proofRating: "4,8 en Google · 13 reseñas",
      proofFrom: "Tours de vino desde {price}",
    },
    cinema: {
      scrollCue: "Deslizá",
      chapters: [
        { eyebrow: "Rutas del vino", title: "Bodegas, copa en mano y almuerzo incluido" },
        {
          eyebrow: "Potrerillos · Sunset en la montaña",
          title: "Atardeceres con la cordillera de fondo",
          cta: { href: "#eventos", label: "Ver eventos sunset" },
        },
        {
          eyebrow: "Camboriú y Brasil 2027",
          title: "Y cuando quieras mar, también",
          cta: { href: "#salidas-2027", label: "Ver salidas 2027" },
        },
      ],
      statement: "De la copa a la cordillera. Del Norte al mar. Tu próximo viaje sale de *Mendoza.*",
    },
    statsLabel: "Lo que ofrecemos",
    stats: {
      rating: "13 reseñas en Google",
      guard: "Guardia durante el viaje",
      guardValue: "24 hs",
      installments: "Cuotas sin interés",
      wineFrom: "Tour de vino, desde",
    },
    perPersonDouble: "Por persona · base doble",
    consult: "Consultar",
    moreDetails: "Ver detalles",
    lessDetails: "Ocultar detalles",
    seeDetailOf: "Ver detalle de {name}",
    wines: {
      title: "Rutas del vino",
      subtitle:
        "Un día entero entre bodegas boutique y artesanales, con degustaciones, almuerzo en bodega y traslado con conductor. Precios por persona en base doble.",
      cards: {
        boutique: {
          tag: "Bodega boutique",
          alt: "Mesa de degustación con copas de vino en una bodega boutique",
          text: "Bodegas boutique y artesanales, visita a una olivícola y almuerzo en bodega boutique. La experiencia completa, sin apuro y con todo resuelto.",
          includes: ["Visitas y degustaciones en bodegas", "Almuerzo en bodega boutique", "Traslado con conductor"],
        },
        artesanal: {
          tag: "Bodega artesanal",
          alt: "Copa de vino tinto en una cava artesanal",
          text: "Lo esencial del vino mendocino: bodegas boutique y artesanales, con almuerzo en una bodega artesanal.",
          includes: ["Visitas, degustaciones y almuerzo", "Traslado con conductor"],
        },
        uco: {
          tag: "Alta montaña",
          alt: "Cordillera de los Andes y embalse frente a los viñedos del Valle de Uco",
          text: "Viñedos de altura frente a la cordillera: bodega boutique, degustaciones con almuerzo incluido y vino libre durante el almuerzo.",
          includes: ["Degustaciones y almuerzo en bodega boutique", "Traslado con conductor, ida y vuelta"],
        },
      },
      lujanText: "¿Preferís Luján de Cuyo? También organizamos salidas a sus bodegas.",
      lujanCta: "Consultá fechas y tarifas",
      lujanTopic: "las bodegas de Luján de Cuyo",
    },
    season2027: {
      title: "Temporada 2027: playa, norte y cuotas",
      subtitle:
        "El viaje que querés, con las cuotas que necesitás. Salidas terrestres y aéreas con coordinación permanente y tarifas promocionales por tiempo limitado.",
      fromPerPersonDouble: "Desde · por persona, base doble",
      fromPerPersonDoubleTriple: "Desde · por persona, base doble o triple",
      camboriu: {
        badge: "Cupos limitados",
        alt: "Playa de Camboriú",
        meta: "En bus semicama · Media pensión",
        dates: "11 días / 7 noches · Salidas: 12/01, 09/02, 16/03 y 13/04",
        includes: [
          "Hotel Sagras con media pensión: desayuno y cena tipo buffet libre",
          "Excursiones a Bombinhas y paseo en barco pirata",
          "Impuestos incluidos · espacio para chicos",
        ],
        note: "Butaca cama: USD 130 adicionales ida y vuelta (según la salida). Semicama: asiento amplio y reclinable. Base doble: precio por persona compartiendo habitación.",
        cta: "Consultar Camboriú",
      },
      brasil: {
        badge: "Cupos confirmados",
        alt: "Vista aérea de la costa de Brasil",
        title: "Brasil en avión",
        meta: "Verano 2027 · Cuotas a consultar",
        routes: [
          "Río de Janeiro: desde Buenos Aires, Rosario, Córdoba y Salta (enero y febrero)",
          "Salvador de Bahía: desde Buenos Aires, 7 y 29 de enero",
          "Recife: desde Buenos Aires, 18 de enero y 12 de febrero",
        ],
        note: "Salidas por ciudad y fecha, según cupo aéreo. Consultá tarifas y cuotas vigentes.",
        cta: "Consultar Brasil",
      },
      norte: {
        badge: "Salida 22/03/2027",
        alt: "Quebrada de colores en el norte argentino",
        title: "Norte Argentino",
        meta: "Semana Santa · 5 noches · Bus cama · Hoteles 3★",
        installments: "3 cuotas sin interés con tarjetas bancarias",
        includes: [
          "4 noches en Salta y 1 en Cafayate, con media pensión",
          "City tour por Salta, Quebrada de Humahuaca, Cafayate y Tafí del Valle",
          "Desayuno a bordo, ida y vuelta",
        ],
        cta: "Consultar Norte",
        topic: "el Norte Argentino en Semana Santa 2027",
      },
      disclaimer:
        "Tarifas promocionales publicadas en nuestros flyers, por persona según la base indicada. Cupos, fechas y financiación sujetos a disponibilidad: confirmalos por WhatsApp antes de viajar.",
    },
    seasons: {
      label: "Qué hacer en Mendoza según la temporada",
      title: "Qué hacer en Mendoza en cada temporada",
      subtitle:
        "Mendoza cambia con las estaciones. Te contamos qué conviene en cada época y qué salidas tenemos armadas para esos días.",
      items: [
        {
          title: "Vendimia y otoño · marzo a mayo",
          text: "Marzo es mes de Vendimia y las bodegas están en plena cosecha; después, el otoño tiñe los viñedos de dorado. Es la mejor época para recorrer bodegas, y en Semana Santa salimos al Norte Argentino.",
          cta: "Tours de vino",
          href: "#vinos",
        },
        {
          title: "Invierno · junio a agosto",
          text: "La cordillera se cubre de nieve y los atardeceres en Potrerillos se vuelven un plan en sí mismos: abrigo, cabalgata y sunset con la montaña de fondo.",
          cta: "Salidas especiales",
          href: "#eventos",
        },
        {
          title: "Primavera y verano · septiembre a febrero",
          text: "Vuelven el calor y las escapadas largas: Valle de Uco entre viñedos verdes y, desde enero, la playa en Camboriú o Brasil. Reservá con tiempo, porque los cupos vuelan.",
          cta: "Salidas 2027",
          href: "#salidas-2027",
        },
      ],
    },
    events: {
      title: "Salidas especiales que no te podés perder",
      subtitle:
        "Cuando hay un plan distinto, armamos la salida: traslado, coordinación y, para el fútbol, la entrada asegurada antes de subir al micro.",
      river: {
        alt: "Estadio de fútbol con la hinchada en las tribunas",
        text: "Noche de fútbol en el Estadio Monumental. Salimos el 18/01 desde Mendoza con la entrada ya asegurada y volvemos después del partido. La pre-reserva está abierta.",
        cta: "Pre-reservar mi lugar",
        topic: "River vs Inter Miami (19/01/2027)",
      },
      sunset: {
        alt: "Atardecer en Potrerillos",
        text: "Potrerillos, con la cordillera de fondo y música electrónica al atardecer. ¿Venís a ver a Hernán Cattaneo? Consultá las próximas fechas y los puntos de salida.",
        topic: "Mendoza Modo Sunset en Potrerillos",
      },
    },
    about: {
      eyebrow: "Quiénes somos",
      title: "Una agencia de viajes en Mendoza que te atiende de verdad",
      p1: "Somos Latitud Mendoza, una agencia dedicada a crear experiencias únicas en Argentina y el mundo. Organizamos viajes nacionales e internacionales, excursiones, visitas guiadas y experiencias a medida para viajeros solos, familias, grupos y empresas.",
      p2: "Nos especializamos en viajes privados y en la coordinación integral de viajes para equipos deportivos y delegaciones: transporte, alojamiento y actividades. Te damos atención personalizada, asesoramiento profesional y soluciones a medida para que disfrutes cada destino con tranquilidad.",
      listTitle: "Qué organizamos",
      list: [
        "Viajes nacionales e internacionales",
        "Excursiones y visitas guiadas",
        "Experiencias a medida y viajes privados",
        "Coordinación para equipos deportivos y delegaciones",
      ],
    },
    reviews: {
      title: "Lo que dicen quienes viajaron",
      subtitle: "Reseñas reales de nuestro perfil de Google, escritas por pasajeros que viajaron con nosotros… y algunos que repitieron.",
      count: "13 reseñas en Google",
      highlightsLabel: "Lo que más destacan",
      highlights: ["Superaron las expectativas", "Súper amables", "Puntuales", "Se adaptan a los cambios"],
      translatedNote: null,
      items: [
        {
          name: "Paulo Melgarejo",
          when: "hace 4 meses",
          fiveStars: true,
          text: "Unos genios, muy buena predisposición y aprovechamos el tiempo al máximo. Vinimos en febrero y tuvimos que volver en julio porque nos encantó el trato. Muy recomendable.",
        },
        {
          name: "Agostina Juárez",
          when: "hace 3 meses",
          fiveStars: false,
          text: "¡Excelente servicio! Noe y su equipo siempre nos hicieron sentir como en casa. Es la segunda vez que contratamos sus servicios…",
        },
        {
          name: "Siluaimar Hernández",
          when: "hace 5 meses",
          fiveStars: true,
          text: "Muy feliz de haberlos conocido y contratar sus servicios, fue una experiencia única. Amabilidad y puntualidad fue lo primero, luego la tranquilidad en cada parada…",
        },
      ],
      cta: "Ver nuestro perfil y las reseñas en Google",
    },
    faq: {
      title: "Preguntas frecuentes",
      items: [
        {
          q: "¿Qué incluye un tour de vino?",
          a: "Traslado con conductor, visitas y degustaciones en bodegas boutique y artesanales (más una olivícola en la opción Boutique) y almuerzo en bodega, según la salida elegida. Los precios publicados son por persona en base doble; confirmamos disponibilidad y detalles al instante por WhatsApp.",
        },
        {
          q: "¿Desde dónde salen?",
          a: "Desde Mendoza, y te atendemos en persona en Av. España 808. Los vuelos a Brasil salen, según la fecha, desde Buenos Aires, Rosario, Córdoba o Salta. Al consultar te confirmamos el punto de encuentro exacto.",
        },
        {
          q: "¿Cómo se paga? ¿Hay cuotas?",
          a: "Depende de la salida: el Norte Argentino 2027 se puede pagar en 3 cuotas sin interés con tarjetas bancarias, y en Brasil las cuotas varían según la fecha y el cupo aéreo. También aceptamos efectivo y transferencia. Escribinos y te lo detallamos sin compromiso.",
        },
        {
          q: "¿Qué pasa si necesito ayuda durante el viaje?",
          a: "Tenemos una guardia las 24 hs durante tu viaje, al 261 760 7432, además de la coordinación permanente en cada salida. No viajás solo: viajás acompañado.",
        },
      ],
    },
    contact: {
      alt: "Local de Latitud Mendoza en Av. España 808, con su cartel de viajes y turismo",
      caption: "Nuestro local, tal como es. Pasá a planificar tu próximo viaje.",
      title: "Pasá, escribinos o llamanos",
      lead: "Consultanos y planificá tu próxima aventura. Respondemos rápido y, durante tu viaje, estamos las 24 hs.",
      hours: "Lunes a viernes de 8:30 a 18 hs · Sábados de 9 a 14 hs",
      directions: "Cómo llegar",
      phoneSales: "Consultas y reservas",
      phoneGuard: "Guardia 24 hs durante el viaje",
      igText: "Salidas, promos y postales de nuestros viajeros.",
      ctaWa: "Consultar por WhatsApp",
      ctaIg: "Seguinos en Instagram",
    },
    closing: {
      alt: "Cabalgata al atardecer frente a la Cordillera de los Andes",
      title: "Tu próximo viaje empieza con un mensaje",
      text: "Contanos adónde querés ir y te respondemos con fechas, disponibilidad y la mejor forma de pago. Así de simple.",
      cta: "Consultar por WhatsApp",
    },
    agencyDescription:
      "Agencia de viajes en Mendoza: viajes nacionales e internacionales, excursiones, visitas guiadas, experiencias a medida, viajes privados y coordinación para equipos deportivos y delegaciones.",
  },

  en: {
    meta: {
      title: "Latitud Mendoza Travel Agency | Wine tours, Brazil 2027 and Northern Argentina",
      description:
        "Travel agency in Mendoza, Argentina (Av. España 808). Winery tours with lunch, Camboriú and Brazil 2027, Northern Argentina over Easter and special trips. Message us on WhatsApp.",
      ogTitle: "Latitud Mendoza Travel Agency",
      ogDescription:
        "Mendoza winery tours and 2027 trips: Camboriú from USD 850, flights to Brazil and Northern Argentina from ARS 950,000. 24/7 support while you travel.",
      ogAlt: "Mendoza vineyards with the snow-capped Andes",
    },
    skip: "Skip to content",
    hero: {
      alt: "Mendoza vineyards with the snow-capped Andes in the background",
      title: "Your best trip is the next one",
      kicker: "Travel agency in Mendoza, Argentina",
      lead: "Winery tours with lunch included, getaways across Argentina and the 2027 beach trip you've been dreaming of, with full coordination and 24/7 support.",
      ctaWine: "Wine routes",
      cta2027: "2027 trips",
      proofRating: "4.8 on Google · 13 reviews",
      proofFrom: "Wine tours from {price}",
    },
    cinema: {
      scrollCue: "Scroll",
      chapters: [
        { eyebrow: "Wine routes", title: "Wineries, glass in hand, lunch included" },
        {
          eyebrow: "Potrerillos · Mountain sunset",
          title: "Sunsets with the Andes as a backdrop",
          cta: { href: "#eventos", label: "See sunset events" },
        },
        {
          eyebrow: "Camboriú & Brazil 2027",
          title: "And when you want the sea, that too",
          cta: { href: "#salidas-2027", label: "See 2027 trips" },
        },
      ],
      statement: "From the glass to the Andes. From the North to the sea. Your next trip starts in *Mendoza.*",
    },
    statsLabel: "What we offer",
    stats: {
      rating: "13 Google reviews",
      guard: "Support while you travel",
      guardValue: "24/7",
      installments: "Interest-free installments",
      wineFrom: "Wine tour, from",
    },
    perPersonDouble: "Per person · double occupancy",
    consult: "Ask us",
    moreDetails: "See details",
    lessDetails: "Hide details",
    seeDetailOf: "See details of {name}",
    wines: {
      title: "Wine routes",
      subtitle:
        "A full day among boutique and small-batch wineries, with tastings, lunch at a winery and a private driver. Prices per person, double occupancy.",
      cards: {
        boutique: {
          tag: "Boutique winery",
          alt: "Tasting table with wine glasses at a boutique winery",
          text: "Boutique and small-batch wineries, a visit to an olive oil estate and lunch at a boutique winery. The full experience, unhurried and fully arranged.",
          includes: ["Winery visits and tastings", "Lunch at a boutique winery", "Private driver"],
        },
        artesanal: {
          tag: "Small-batch winery",
          alt: "Glass of red wine in a small-batch wine cellar",
          text: "The essence of Mendoza wine: boutique and small-batch wineries, with lunch at a small-batch winery.",
          includes: ["Visits, tastings and lunch", "Private driver"],
        },
        uco: {
          tag: "High altitude",
          alt: "The Andes and a reservoir facing the Uco Valley vineyards",
          text: "High-altitude vineyards facing the Andes: a boutique winery, tastings with lunch included and free-flowing wine with your meal.",
          includes: ["Tastings and lunch at a boutique winery", "Private driver, round trip"],
        },
      },
      lujanText: "Prefer Luján de Cuyo? We also run trips to its wineries.",
      lujanCta: "Ask for dates and rates",
      lujanTopic: "the Luján de Cuyo wineries",
    },
    season2027: {
      title: "2027 season: beaches, the north and installments",
      subtitle:
        "The trip you want, with the payment plan you need. Bus and air departures with full coordination and limited-time promo rates.",
      fromPerPersonDouble: "From · per person, double occupancy",
      fromPerPersonDoubleTriple: "From · per person, double or triple occupancy",
      camboriu: {
        badge: "Limited spots",
        alt: "Camboriú beach",
        meta: "By semi-sleeper bus · Half board",
        dates: "11 days / 7 nights · Departures: Jan 12, Feb 9, Mar 16 and Apr 13",
        includes: [
          "Hotel Sagras, half board: buffet breakfast and dinner",
          "Trips to Bombinhas and a pirate-ship cruise",
          "Taxes included · kids' area",
        ],
        note: "Sleeper seat: USD 130 extra, round trip (depending on departure). Semi-sleeper: wide reclining seat. Double occupancy: price per person sharing a room.",
        cta: "Ask about Camboriú",
      },
      brasil: {
        badge: "Confirmed seats",
        alt: "Aerial view of the Brazilian coast",
        title: "Brazil by air",
        meta: "Summer 2027 · Ask about installments",
        routes: [
          "Rio de Janeiro: from Buenos Aires, Rosario, Córdoba and Salta (January and February)",
          "Salvador da Bahia: from Buenos Aires, January 7 and 29",
          "Recife: from Buenos Aires, January 18 and February 12",
        ],
        note: "Departures by city and date, subject to seat availability. Ask for current rates and installments.",
        cta: "Ask about Brazil",
      },
      norte: {
        badge: "Departs 03/22/2027",
        alt: "Colorful gorge in northern Argentina",
        title: "Northern Argentina",
        meta: "Easter week · 5 nights · Sleeper bus · 3★ hotels",
        installments: "3 interest-free installments with Argentine bank cards",
        includes: [
          "4 nights in Salta and 1 in Cafayate, half board",
          "Salta city tour, Quebrada de Humahuaca, Cafayate and Tafí del Valle",
          "Breakfast on board, both ways",
        ],
        cta: "Ask about the North",
        topic: "Northern Argentina over Easter 2027",
      },
      disclaimer:
        "Promo rates as published in our flyers, per person for the occupancy shown. Spots, dates and payment plans subject to availability: confirm them on WhatsApp before you travel.",
    },
    seasons: {
      label: "What to do in Mendoza by season",
      title: "What to do in Mendoza in every season",
      subtitle:
        "Mendoza changes with the seasons. Here's what's best at each time of year and which trips we have lined up for those days.",
      items: [
        {
          title: "Harvest and autumn · March to May",
          text: "March is harvest season (Vendimia) and the wineries are in full swing; then autumn turns the vineyards gold. It's the best time to visit wineries, and over Easter we head to Northern Argentina.",
          cta: "Wine tours",
          href: "#vinos",
        },
        {
          title: "Winter · June to August",
          text: "Snow covers the Andes and sunsets in Potrerillos become a plan of their own: warm layers, horseback riding and a sunset with the mountains behind.",
          cta: "Special trips",
          href: "#eventos",
        },
        {
          title: "Spring and summer · September to February",
          text: "The warmth and the long getaways are back: the green vineyards of the Uco Valley and, from January, the beaches of Camboriú or Brazil. Book early, spots go fast.",
          cta: "2027 trips",
          href: "#salidas-2027",
        },
      ],
    },
    events: {
      title: "Special trips you can't miss",
      subtitle:
        "When there's something different going on, we organize the trip: transport, coordination and, for football, your ticket secured before you board the bus.",
      river: {
        alt: "Football stadium with fans in the stands",
        text: "A football night at the Estadio Monumental in Buenos Aires. We leave Mendoza on January 18 with your ticket already secured and come back after the match. Pre-booking is open.",
        cta: "Pre-book my spot",
        topic: "River vs Inter Miami (01/19/2027)",
      },
      sunset: {
        alt: "Sunset in Potrerillos",
        text: "Potrerillos, with the Andes in the background and electronic music at sunset. Coming to see Hernán Cattaneo? Ask for upcoming dates and pick-up points.",
        topic: "Mendoza Modo Sunset in Potrerillos",
      },
    },
    about: {
      eyebrow: "About us",
      title: "A Mendoza travel agency that really looks after you",
      p1: "We're Latitud Mendoza, an agency devoted to creating unique experiences in Argentina and around the world. We organize domestic and international trips, excursions, guided tours and tailor-made experiences for solo travelers, families, groups and companies.",
      p2: "We specialize in private trips and in end-to-end travel coordination for sports teams and delegations: transport, accommodation and activities. You get personal attention, professional advice and tailored solutions so you can enjoy every destination with peace of mind.",
      listTitle: "What we organize",
      list: [
        "Domestic and international trips",
        "Excursions and guided tours",
        "Tailor-made experiences and private trips",
        "Coordination for sports teams and delegations",
      ],
    },
    reviews: {
      title: "What our travelers say",
      subtitle: "Real reviews from our Google profile, written by people who traveled with us… and some who came back for more.",
      count: "13 Google reviews",
      highlightsLabel: "What they highlight most",
      highlights: ["Exceeded expectations", "Super friendly", "Punctual", "Flexible with changes"],
      translatedNote: "Translated from Spanish",
      items: [
        {
          name: "Paulo Melgarejo",
          when: "4 months ago",
          fiveStars: true,
          text: "Absolute legends, really helpful, and we made the most of every minute. We came in February and had to come back in July because we loved how they treated us. Highly recommended.",
        },
        {
          name: "Agostina Juárez",
          when: "3 months ago",
          fiveStars: false,
          text: "Excellent service! Noe and the team always made us feel at home. It's the second time we've booked with them…",
        },
        {
          name: "Siluaimar Hernández",
          when: "5 months ago",
          fiveStars: true,
          text: "So happy to have met them and booked their services, it was a unique experience. Friendliness and punctuality came first, then the peace of mind at every stop…",
        },
      ],
      cta: "See our profile and reviews on Google",
    },
    faq: {
      title: "Frequently asked questions",
      items: [
        {
          q: "What does a wine tour include?",
          a: "A private driver, visits and tastings at boutique and small-batch wineries (plus an olive oil estate on the Boutique tour) and lunch at a winery, depending on the tour. Published prices are per person, double occupancy; we confirm availability and details right away on WhatsApp.",
        },
        {
          q: "Where do trips leave from?",
          a: "From Mendoza, and you can visit us in person at Av. España 808. Flights to Brazil leave from Buenos Aires, Rosario, Córdoba or Salta depending on the date. When you get in touch we'll confirm the exact meeting point.",
        },
        {
          q: "How can I pay? Are there installments?",
          a: "It depends on the trip: Northern Argentina 2027 can be paid in 3 interest-free installments with Argentine bank cards, and installments for Brazil vary by date and seat availability. We also take cash and bank transfers. Message us and we'll walk you through it, no strings attached.",
        },
        {
          q: "What if I need help during the trip?",
          a: "We have a 24/7 support line while you travel, +54 9 261 760 7432, plus full coordination on every trip. You never travel alone.",
        },
      ],
    },
    contact: {
      alt: "Latitud Mendoza's office at Av. España 808, with its travel agency sign",
      caption: "Our office, just as it is. Drop by to plan your next trip.",
      title: "Visit, message or call us",
      lead: "Get in touch and plan your next adventure. We reply quickly and, while you travel, we're available 24/7.",
      hours: "Monday to Friday 8:30 am–6 pm · Saturday 9 am–2 pm",
      directions: "Get directions",
      phoneSales: "Enquiries and bookings",
      phoneGuard: "24/7 support while traveling",
      igText: "Trips, deals and snapshots from our travelers.",
      ctaWa: "Chat on WhatsApp",
      ctaIg: "Follow us on Instagram",
    },
    closing: {
      alt: "Horseback ride at sunset in front of the Andes",
      title: "Your next trip starts with a message",
      text: "Tell us where you want to go and we'll get back to you with dates, availability and the best way to pay. It's that simple.",
      cta: "Chat on WhatsApp",
    },
    agencyDescription:
      "Travel agency in Mendoza, Argentina: domestic and international trips, excursions, guided tours, tailor-made experiences, private trips and coordination for sports teams and delegations.",
  },

  pt: {
    meta: {
      title: "Latitud Mendoza Viagens e Turismo | Rotas do vinho, Brasil 2027 e Norte Argentino",
      description:
        "Agência de viagens em Mendoza, Argentina (Av. España 808). Passeios por vinícolas com almoço, Camboriú e Brasil 2027, Norte Argentino na Semana Santa e saídas especiais. Fale conosco pelo WhatsApp.",
      ogTitle: "Latitud Mendoza Viagens e Turismo",
      ogDescription:
        "Passeios por vinícolas de Mendoza e viagens 2027: Camboriú a partir de USD 850, Brasil aéreo e Norte Argentino a partir de ARS 950.000. Plantão 24 h durante a viagem.",
      ogAlt: "Vinhedos de Mendoza com a Cordilheira dos Andes nevada",
    },
    skip: "Pular para o conteúdo",
    hero: {
      alt: "Vinhedos de Mendoza com a Cordilheira dos Andes nevada ao fundo",
      title: "Sua melhor viagem é a próxima",
      kicker: "Agência de viagens em Mendoza, Argentina",
      lead: "Vinícolas com almoço incluído, passeios pela Argentina e a praia 2027 dos seus sonhos, com coordenação permanente e plantão 24 horas.",
      ctaWine: "Rotas do vinho",
      cta2027: "Viagens 2027",
      proofRating: "4,8 no Google · 13 avaliações",
      proofFrom: "Passeios de vinho a partir de {price}",
    },
    cinema: {
      scrollCue: "Role",
      chapters: [
        { eyebrow: "Rotas do vinho", title: "Vinícolas, taça na mão e almoço incluído" },
        {
          eyebrow: "Potrerillos · Pôr do sol na montanha",
          title: "Entardeceres com a cordilheira ao fundo",
          cta: { href: "#eventos", label: "Ver eventos ao pôr do sol" },
        },
        {
          eyebrow: "Camboriú e Brasil 2027",
          title: "E quando quiser mar, também",
          cta: { href: "#salidas-2027", label: "Ver saídas 2027" },
        },
      ],
      statement: "Da taça à cordilheira. Do Norte ao mar. Sua próxima viagem sai de *Mendoza.*",
    },
    statsLabel: "O que oferecemos",
    stats: {
      rating: "13 avaliações no Google",
      guard: "Plantão durante a viagem",
      guardValue: "24 h",
      installments: "Parcelas sem juros",
      wineFrom: "Passeio de vinho, a partir de",
    },
    perPersonDouble: "Por pessoa · quarto duplo",
    consult: "Consultar",
    moreDetails: "Ver detalhes",
    lessDetails: "Ocultar detalhes",
    seeDetailOf: "Ver detalhes de {name}",
    wines: {
      title: "Rotas do vinho",
      subtitle:
        "Um dia inteiro entre vinícolas boutique e artesanais, com degustações, almoço na vinícola e transporte com motorista. Preços por pessoa em quarto duplo.",
      cards: {
        boutique: {
          tag: "Vinícola boutique",
          alt: "Mesa de degustação com taças de vinho em uma vinícola boutique",
          text: "Vinícolas boutique e artesanais, visita a um olival e almoço em vinícola boutique. A experiência completa, sem pressa e com tudo resolvido.",
          includes: ["Visitas e degustações em vinícolas", "Almoço em vinícola boutique", "Transporte com motorista"],
        },
        artesanal: {
          tag: "Vinícola artesanal",
          alt: "Taça de vinho tinto em uma adega artesanal",
          text: "O essencial do vinho de Mendoza: vinícolas boutique e artesanais, com almoço em uma vinícola artesanal.",
          includes: ["Visitas, degustações e almoço", "Transporte com motorista"],
        },
        uco: {
          tag: "Alta montanha",
          alt: "Cordilheira dos Andes e represa diante dos vinhedos do Vale de Uco",
          text: "Vinhedos de altitude diante da cordilheira: vinícola boutique, degustações com almoço incluído e vinho à vontade durante o almoço.",
          includes: ["Degustações e almoço em vinícola boutique", "Transporte com motorista, ida e volta"],
        },
      },
      lujanText: "Prefere Luján de Cuyo? Também organizamos passeios às vinícolas de lá.",
      lujanCta: "Consulte datas e valores",
      lujanTopic: "as vinícolas de Luján de Cuyo",
    },
    season2027: {
      title: "Temporada 2027: praia, norte e parcelas",
      subtitle:
        "A viagem que você quer, com as parcelas de que precisa. Saídas de ônibus e de avião com coordenação permanente e tarifas promocionais por tempo limitado.",
      fromPerPersonDouble: "A partir de · por pessoa, quarto duplo",
      fromPerPersonDoubleTriple: "A partir de · por pessoa, quarto duplo ou triplo",
      camboriu: {
        badge: "Vagas limitadas",
        alt: "Praia de Camboriú",
        meta: "De ônibus semileito · Meia pensão",
        dates: "11 dias / 7 noites · Saídas: 12/01, 09/02, 16/03 e 13/04",
        includes: [
          "Hotel Sagras com meia pensão: café da manhã e jantar com buffet livre",
          "Passeios a Bombinhas e no barco pirata",
          "Impostos incluídos · espaço kids",
        ],
        note: "Poltrona leito: USD 130 adicionais, ida e volta (conforme a saída). Semileito: poltrona ampla e reclinável. Quarto duplo: preço por pessoa dividindo o quarto.",
        cta: "Consultar Camboriú",
      },
      brasil: {
        badge: "Vagas confirmadas",
        alt: "Vista aérea do litoral brasileiro",
        title: "Brasil de avião",
        meta: "Verão 2027 · Parcelas sob consulta",
        routes: [
          "Rio de Janeiro: saindo de Buenos Aires, Rosário, Córdoba e Salta (janeiro e fevereiro)",
          "Salvador: saindo de Buenos Aires, 7 e 29 de janeiro",
          "Recife: saindo de Buenos Aires, 18 de janeiro e 12 de fevereiro",
        ],
        note: "Saídas por cidade e data, conforme disponibilidade aérea. Consulte valores e parcelas vigentes.",
        cta: "Consultar Brasil",
      },
      norte: {
        badge: "Saída 22/03/2027",
        alt: "Quebrada colorida no norte da Argentina",
        title: "Norte Argentino",
        meta: "Semana Santa · 5 noites · Ônibus leito · Hotéis 3★",
        installments: "3 parcelas sem juros com cartões de bancos argentinos",
        includes: [
          "4 noites em Salta e 1 em Cafayate, com meia pensão",
          "City tour em Salta, Quebrada de Humahuaca, Cafayate e Tafí del Valle",
          "Café da manhã a bordo, ida e volta",
        ],
        cta: "Consultar Norte",
        topic: "o Norte Argentino na Semana Santa 2027",
      },
      disclaimer:
        "Tarifas promocionais publicadas nos nossos folhetos, por pessoa conforme a acomodação indicada. Vagas, datas e parcelamento sujeitos a disponibilidade: confirme pelo WhatsApp antes de viajar.",
    },
    seasons: {
      label: "O que fazer em Mendoza em cada estação",
      title: "O que fazer em Mendoza em cada estação",
      subtitle:
        "Mendoza muda com as estações. Contamos o que vale mais a pena em cada época e quais saídas temos para esses dias.",
      items: [
        {
          title: "Vindima e outono · março a maio",
          text: "Março é mês de Vindima e as vinícolas estão em plena colheita; depois, o outono deixa os vinhedos dourados. É a melhor época para visitar vinícolas, e na Semana Santa partimos para o Norte Argentino.",
          cta: "Passeios de vinho",
          href: "#vinos",
        },
        {
          title: "Inverno · junho a agosto",
          text: "A cordilheira se cobre de neve e o pôr do sol em Potrerillos vira um programa à parte: agasalho, cavalgada e sunset com a montanha ao fundo.",
          cta: "Saídas especiais",
          href: "#eventos",
        },
        {
          title: "Primavera e verão · setembro a fevereiro",
          text: "Voltam o calor e as viagens mais longas: o Vale de Uco com os vinhedos verdes e, a partir de janeiro, a praia em Camboriú ou no Brasil. Reserve com antecedência, as vagas acabam rápido.",
          cta: "Viagens 2027",
          href: "#salidas-2027",
        },
      ],
    },
    events: {
      title: "Saídas especiais imperdíveis",
      subtitle:
        "Quando aparece um programa diferente, organizamos a viagem: transporte, coordenação e, no futebol, o ingresso garantido antes de embarcar no ônibus.",
      river: {
        alt: "Estádio de futebol com a torcida nas arquibancadas",
        text: "Noite de futebol no Estádio Monumental, em Buenos Aires. Saímos de Mendoza no dia 18/01 com o ingresso já garantido e voltamos depois do jogo. A pré-reserva está aberta.",
        cta: "Fazer minha pré-reserva",
        topic: "River x Inter Miami (19/01/2027)",
      },
      sunset: {
        alt: "Pôr do sol em Potrerillos",
        text: "Potrerillos, com a cordilheira ao fundo e música eletrônica ao pôr do sol. Vem ver o Hernán Cattaneo? Consulte as próximas datas e os pontos de saída.",
        topic: "Mendoza Modo Sunset em Potrerillos",
      },
    },
    about: {
      eyebrow: "Quem somos",
      title: "Uma agência de viagens em Mendoza que cuida de você de verdade",
      p1: "Somos a Latitud Mendoza, uma agência dedicada a criar experiências únicas na Argentina e no mundo. Organizamos viagens nacionais e internacionais, excursões, visitas guiadas e experiências sob medida para quem viaja sozinho, famílias, grupos e empresas.",
      p2: "Somos especialistas em viagens privadas e na coordenação completa de viagens para equipes esportivas e delegações: transporte, hospedagem e atividades. Você recebe atendimento personalizado, assessoria profissional e soluções sob medida para aproveitar cada destino com tranquilidade.",
      listTitle: "O que organizamos",
      list: [
        "Viagens nacionais e internacionais",
        "Excursões e visitas guiadas",
        "Experiências sob medida e viagens privadas",
        "Coordenação para equipes esportivas e delegações",
      ],
    },
    reviews: {
      title: "O que dizem os nossos viajantes",
      subtitle: "Avaliações reais do nosso perfil no Google, escritas por quem viajou com a gente… e por quem voltou para repetir.",
      count: "13 avaliações no Google",
      highlightsLabel: "O que mais destacam",
      highlights: ["Superaram as expectativas", "Super simpáticos", "Pontuais", "Flexíveis com mudanças"],
      translatedNote: "Traduzido do espanhol",
      items: [
        {
          name: "Paulo Melgarejo",
          when: "há 4 meses",
          fiveStars: true,
          text: "Uns gênios, muita boa vontade e aproveitamos o tempo ao máximo. Viemos em fevereiro e tivemos que voltar em julho porque adoramos o atendimento. Super recomendo.",
        },
        {
          name: "Agostina Juárez",
          when: "há 3 meses",
          fiveStars: false,
          text: "Excelente serviço! Noe e a equipe sempre nos fizeram sentir em casa. É a segunda vez que contratamos os serviços deles…",
        },
        {
          name: "Siluaimar Hernández",
          when: "há 5 meses",
          fiveStars: true,
          text: "Muito feliz por tê-los conhecido e contratado os serviços deles, foi uma experiência única. Simpatia e pontualidade em primeiro lugar, depois a tranquilidade em cada parada…",
        },
      ],
      cta: "Ver nosso perfil e as avaliações no Google",
    },
    faq: {
      title: "Perguntas frequentes",
      items: [
        {
          q: "O que inclui um passeio de vinho?",
          a: "Transporte com motorista, visitas e degustações em vinícolas boutique e artesanais (e um olival na opção Boutique) e almoço na vinícola, conforme o passeio escolhido. Os preços publicados são por pessoa em quarto duplo; confirmamos disponibilidade e detalhes na hora pelo WhatsApp.",
        },
        {
          q: "De onde saem as viagens?",
          a: "De Mendoza, e você pode nos visitar pessoalmente na Av. España 808. Os voos para o Brasil saem de Buenos Aires, Rosário, Córdoba ou Salta, conforme a data. Ao consultar, confirmamos o ponto de encontro exato.",
        },
        {
          q: "Como posso pagar? Tem parcelamento?",
          a: "Depende da saída: o Norte Argentino 2027 pode ser pago em 3 parcelas sem juros com cartões de bancos argentinos, e no Brasil as parcelas variam conforme a data e a disponibilidade aérea. Também aceitamos dinheiro e transferência. Escreva para nós e explicamos tudo, sem compromisso.",
        },
        {
          q: "E se eu precisar de ajuda durante a viagem?",
          a: "Temos plantão 24 horas durante a sua viagem, no +54 9 261 760 7432, além da coordenação permanente em cada saída. Você nunca viaja sozinho.",
        },
      ],
    },
    contact: {
      alt: "Loja da Latitud Mendoza na Av. España 808, com a placa de viagens e turismo",
      caption: "Nossa loja, do jeitinho que é. Venha planejar sua próxima viagem.",
      title: "Venha, escreva ou ligue para nós",
      lead: "Fale conosco e planeje sua próxima aventura. Respondemos rápido e, durante a viagem, estamos disponíveis 24 horas.",
      hours: "Segunda a sexta, das 8h30 às 18h · Sábado, das 9h às 14h",
      directions: "Como chegar",
      phoneSales: "Consultas e reservas",
      phoneGuard: "Plantão 24 h durante a viagem",
      igText: "Saídas, promoções e fotos dos nossos viajantes.",
      ctaWa: "Falar no WhatsApp",
      ctaIg: "Siga no Instagram",
    },
    closing: {
      alt: "Cavalgada ao pôr do sol diante da Cordilheira dos Andes",
      title: "Sua próxima viagem começa com uma mensagem",
      text: "Conte para onde você quer ir e respondemos com datas, disponibilidade e a melhor forma de pagamento. Simples assim.",
      cta: "Falar no WhatsApp",
    },
    agencyDescription:
      "Agência de viagens em Mendoza, Argentina: viagens nacionais e internacionais, excursões, visitas guiadas, experiências sob medida, viagens privadas e coordenação para equipes esportivas e delegações.",
  },
};
