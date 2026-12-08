// Catálogo de experiencias: fuente única para las páginas de detalle, la home y el
// sitemap. Lo que no cambia con el idioma (slug, imagen, precio) va arriba; los
// textos de cada idioma van en `copy`.
import { formatPrice, type Lang } from "@/lib/i18n";

export type Categoria = "vinos" | "salidas" | "eventos";

type ExperienciaCopy = {
  title: string;
  subtitle: string;
  alt: string;
  priceNote: string;
  dates?: string;
  duration?: string;
  departure: string;
  includesTitle?: string;
  includes: string[];
  conditions: string[];
  faq: { q: string; a: string }[];
  metaTitle: string;
  metaDescription: string;
};

export type Experiencia = {
  slug: string;
  categoria: Categoria;
  img: string;
  /** Precio publicado; sin precio se muestra "A consultar". */
  price?: { amount: number; currency: "ARS" | "USD" };
  copy: Record<Lang, ExperienciaCopy>;
};

export const CATEGORIA_LABEL: Record<Lang, Record<Categoria, string>> = {
  es: { vinos: "Tour de vino", salidas: "Salida 2027", eventos: "Salida especial" },
  en: { vinos: "Wine tour", salidas: "2027 trip", eventos: "Special trip" },
  pt: { vinos: "Passeio de vinho", salidas: "Viagem 2027", eventos: "Saída especial" },
};

export const CATEGORIA_ANCHOR: Record<Categoria, string> = {
  vinos: "#vinos",
  salidas: "#salidas-2027",
  eventos: "#eventos",
};

const ON_REQUEST: Record<Lang, string> = { es: "A consultar", en: "On request", pt: "Sob consulta" };

export function priceLabel(exp: Experiencia, lang: Lang): string {
  return exp.price ? formatPrice(lang, exp.price.amount, exp.price.currency) : ON_REQUEST[lang];
}

const FROM_MENDOZA: Record<Lang, string> = {
  es: "Mendoza · Av. España 808",
  en: "Mendoza · Av. España 808",
  pt: "Mendoza · Av. España 808",
};

const WINE_CONDITIONS: Record<Lang, string[]> = {
  es: [
    "Salida desde Mendoza; te atendemos en Av. España 808.",
    "Precio por persona en base doble. Confirmamos disponibilidad y detalles al instante por WhatsApp.",
  ],
  en: [
    "Departs from Mendoza; visit us at Av. España 808.",
    "Price per person, double occupancy. We confirm availability and details right away on WhatsApp.",
  ],
  pt: [
    "Saída de Mendoza; atendemos você na Av. España 808.",
    "Preço por pessoa em quarto duplo. Confirmamos disponibilidade e detalhes na hora pelo WhatsApp.",
  ],
};

const PER_PERSON_DOUBLE: Record<Lang, string> = {
  es: "Por persona · base doble",
  en: "Per person · double occupancy",
  pt: "Por pessoa · quarto duplo",
};

export const EXPERIENCIAS: Experiencia[] = [
  {
    slug: "mendoza-boutique",
    categoria: "vinos",
    img: "/img/bodega.jpg",
    price: { amount: 110000, currency: "ARS" },
    copy: {
      es: {
        title: "Mendoza Boutique",
        subtitle: "Bodegas boutique y artesanales, una olivícola y almuerzo en bodega.",
        alt: "Mesa de degustación con copas de vino en una bodega boutique de Mendoza",
        priceNote: PER_PERSON_DOUBLE.es,
        departure: FROM_MENDOZA.es,
        includes: ["Visitas y degustaciones en bodegas", "Visita a una olivícola", "Almuerzo en bodega boutique", "Traslado con conductor"],
        conditions: WINE_CONDITIONS.es,
        faq: [
          {
            q: "¿Qué incluye el tour Mendoza Boutique?",
            a: "Visitas y degustaciones en bodegas boutique y artesanales, una olivícola, almuerzo en bodega boutique y traslado con conductor.",
          },
          {
            q: "¿Desde dónde sale?",
            a: "Desde Mendoza, y te atendemos en persona en Av. España 808. Al reservar te confirmamos el punto de encuentro exacto.",
          },
        ],
        metaTitle: "Tour Mendoza Boutique con almuerzo en bodega",
        metaDescription:
          "Tour de vino por bodegas boutique y artesanales, con olivícola, almuerzo en bodega y traslado con conductor. Desde $110.000 por persona, base doble.",
      },
      en: {
        title: "Mendoza Boutique",
        subtitle: "Boutique and small-batch wineries, an olive oil estate and lunch at a winery.",
        alt: "Tasting table with wine glasses at a boutique winery in Mendoza",
        priceNote: PER_PERSON_DOUBLE.en,
        departure: FROM_MENDOZA.en,
        includes: ["Winery visits and tastings", "Olive oil estate visit", "Lunch at a boutique winery", "Private driver"],
        conditions: WINE_CONDITIONS.en,
        faq: [
          {
            q: "What does the Mendoza Boutique tour include?",
            a: "Visits and tastings at boutique and small-batch wineries, an olive oil estate, lunch at a boutique winery and a private driver.",
          },
          {
            q: "Where does it leave from?",
            a: "From Mendoza, and you can visit us in person at Av. España 808. We'll confirm the exact meeting point when you book.",
          },
        ],
        metaTitle: "Mendoza Boutique wine tour with lunch at a winery",
        metaDescription:
          "Wine tour of boutique and small-batch wineries, with an olive oil estate, lunch at a winery and a private driver. From ARS 110,000 per person, double occupancy.",
      },
      pt: {
        title: "Mendoza Boutique",
        subtitle: "Vinícolas boutique e artesanais, um olival e almoço na vinícola.",
        alt: "Mesa de degustação com taças de vinho em uma vinícola boutique de Mendoza",
        priceNote: PER_PERSON_DOUBLE.pt,
        departure: FROM_MENDOZA.pt,
        includes: ["Visitas e degustações em vinícolas", "Visita a um olival", "Almoço em vinícola boutique", "Transporte com motorista"],
        conditions: WINE_CONDITIONS.pt,
        faq: [
          {
            q: "O que inclui o passeio Mendoza Boutique?",
            a: "Visitas e degustações em vinícolas boutique e artesanais, um olival, almoço em vinícola boutique e transporte com motorista.",
          },
          {
            q: "De onde sai?",
            a: "De Mendoza, e você pode nos visitar pessoalmente na Av. España 808. Ao reservar, confirmamos o ponto de encontro exato.",
          },
        ],
        metaTitle: "Passeio Mendoza Boutique com almoço na vinícola",
        metaDescription:
          "Passeio por vinícolas boutique e artesanais, com olival, almoço na vinícola e transporte com motorista. A partir de ARS 110.000 por pessoa, quarto duplo.",
      },
    },
  },
  {
    slug: "mendoza-artesanal",
    categoria: "vinos",
    img: "/img/cava.jpg",
    price: { amount: 100000, currency: "ARS" },
    copy: {
      es: {
        title: "Mendoza Artesanal",
        subtitle: "Lo esencial del vino mendocino: bodegas boutique y artesanales.",
        alt: "Copa de vino tinto en una cava artesanal",
        priceNote: PER_PERSON_DOUBLE.es,
        departure: FROM_MENDOZA.es,
        includes: ["Visitas y degustaciones", "Almuerzo en bodega artesanal", "Traslado con conductor"],
        conditions: WINE_CONDITIONS.es,
        faq: [
          {
            q: "¿Qué incluye el tour Mendoza Artesanal?",
            a: "Visitas y degustaciones en bodegas boutique y artesanales, almuerzo en una bodega artesanal y traslado con conductor.",
          },
          {
            q: "¿Puedo ir si no tomo vino?",
            a: "Sí: la experiencia incluye las visitas y el almuerzo. Contanos tus preferencias al reservar y coordinamos opciones sin alcohol.",
          },
        ],
        metaTitle: "Tour Mendoza Artesanal por bodegas boutique",
        metaDescription:
          "Recorrido por bodegas boutique y artesanales con degustaciones, almuerzo y traslado con conductor. Desde $100.000 por persona, base doble.",
      },
      en: {
        title: "Mendoza Artesanal",
        subtitle: "The essence of Mendoza wine: boutique and small-batch wineries.",
        alt: "Glass of red wine in a small-batch wine cellar",
        priceNote: PER_PERSON_DOUBLE.en,
        departure: FROM_MENDOZA.en,
        includes: ["Visits and tastings", "Lunch at a small-batch winery", "Private driver"],
        conditions: WINE_CONDITIONS.en,
        faq: [
          {
            q: "What does the Mendoza Artesanal tour include?",
            a: "Visits and tastings at boutique and small-batch wineries, lunch at a small-batch winery and a private driver.",
          },
          {
            q: "Can I join if I don't drink wine?",
            a: "Yes: the experience includes the visits and lunch. Tell us your preferences when you book and we'll arrange alcohol-free options.",
          },
        ],
        metaTitle: "Mendoza Artesanal tour of boutique wineries",
        metaDescription:
          "A tour of boutique and small-batch wineries with tastings, lunch and a private driver. From ARS 100,000 per person, double occupancy.",
      },
      pt: {
        title: "Mendoza Artesanal",
        subtitle: "O essencial do vinho de Mendoza: vinícolas boutique e artesanais.",
        alt: "Taça de vinho tinto em uma adega artesanal",
        priceNote: PER_PERSON_DOUBLE.pt,
        departure: FROM_MENDOZA.pt,
        includes: ["Visitas e degustações", "Almoço em vinícola artesanal", "Transporte com motorista"],
        conditions: WINE_CONDITIONS.pt,
        faq: [
          {
            q: "O que inclui o passeio Mendoza Artesanal?",
            a: "Visitas e degustações em vinícolas boutique e artesanais, almoço em uma vinícola artesanal e transporte com motorista.",
          },
          {
            q: "Posso ir se não bebo vinho?",
            a: "Sim: a experiência inclui as visitas e o almoço. Conte suas preferências ao reservar e combinamos opções sem álcool.",
          },
        ],
        metaTitle: "Passeio Mendoza Artesanal por vinícolas boutique",
        metaDescription:
          "Roteiro por vinícolas boutique e artesanais com degustações, almoço e transporte com motorista. A partir de ARS 100.000 por pessoa, quarto duplo.",
      },
    },
  },
  {
    slug: "valle-de-uco",
    categoria: "vinos",
    img: "/img/valle.jpg",
    price: { amount: 160000, currency: "ARS" },
    copy: {
      es: {
        title: "Valle de Uco",
        subtitle: "Viñedos de altura frente a la cordillera, con vino libre durante el almuerzo.",
        alt: "Valle de Uco con la Cordillera de los Andes de fondo",
        priceNote: PER_PERSON_DOUBLE.es,
        departure: FROM_MENDOZA.es,
        includes: ["Degustaciones y almuerzo en bodega boutique", "Vino libre durante el almuerzo", "Traslado con conductor, ida y vuelta"],
        conditions: WINE_CONDITIONS.es,
        faq: [
          {
            q: "¿Qué tiene de especial el tour al Valle de Uco?",
            a: "Los viñedos de altura frente a la cordillera: bodega boutique, degustaciones con almuerzo incluido y vino libre durante el almuerzo.",
          },
          {
            q: "¿Cuánto dura la salida?",
            a: "Es una salida de día completo, con traslado ida y vuelta desde Mendoza. Los horarios exactos se confirman al reservar.",
          },
        ],
        metaTitle: "Tour al Valle de Uco entre viñedos de altura",
        metaDescription:
          "Día completo en el Valle de Uco: bodega boutique, degustaciones con almuerzo, vino libre y traslado con conductor. Desde $160.000 por persona, base doble.",
      },
      en: {
        title: "Uco Valley",
        subtitle: "High-altitude vineyards facing the Andes, with free-flowing wine at lunch.",
        alt: "The Uco Valley with the Andes in the background",
        priceNote: PER_PERSON_DOUBLE.en,
        departure: FROM_MENDOZA.en,
        includes: ["Tastings and lunch at a boutique winery", "Free-flowing wine at lunch", "Private driver, round trip"],
        conditions: WINE_CONDITIONS.en,
        faq: [
          {
            q: "What makes the Uco Valley tour special?",
            a: "High-altitude vineyards facing the Andes: a boutique winery, tastings with lunch included and free-flowing wine with your meal.",
          },
          {
            q: "How long is the trip?",
            a: "It's a full-day trip with round-trip transport from Mendoza. Exact times are confirmed when you book.",
          },
        ],
        metaTitle: "Uco Valley tour among high-altitude vineyards",
        metaDescription:
          "A full day in the Uco Valley: boutique winery, tastings with lunch, free-flowing wine and a private driver. From ARS 160,000 per person, double occupancy.",
      },
      pt: {
        title: "Vale de Uco",
        subtitle: "Vinhedos de altitude diante da cordilheira, com vinho à vontade no almoço.",
        alt: "Vale de Uco com a Cordilheira dos Andes ao fundo",
        priceNote: PER_PERSON_DOUBLE.pt,
        departure: FROM_MENDOZA.pt,
        includes: ["Degustações e almoço em vinícola boutique", "Vinho à vontade no almoço", "Transporte com motorista, ida e volta"],
        conditions: WINE_CONDITIONS.pt,
        faq: [
          {
            q: "O que o passeio ao Vale de Uco tem de especial?",
            a: "Os vinhedos de altitude diante da cordilheira: vinícola boutique, degustações com almoço incluído e vinho à vontade durante a refeição.",
          },
          {
            q: "Quanto tempo dura o passeio?",
            a: "É um passeio de dia inteiro, com transporte de ida e volta a partir de Mendoza. Os horários exatos são confirmados na reserva.",
          },
        ],
        metaTitle: "Passeio ao Vale de Uco entre vinhedos de altitude",
        metaDescription:
          "Dia inteiro no Vale de Uco: vinícola boutique, degustações com almoço, vinho à vontade e transporte com motorista. A partir de ARS 160.000 por pessoa, quarto duplo.",
      },
    },
  },
  {
    slug: "camboriu-2027",
    categoria: "salidas",
    img: "/img/playa.webp",
    price: { amount: 850, currency: "USD" },
    copy: {
      es: {
        title: "Camboriú 2027",
        subtitle: "En bus semicama · Media pensión",
        alt: "Playa de Camboriú con mar turquesa y cerros verdes",
        priceNote: "Por persona · base doble",
        duration: "11 días / 7 noches",
        dates: "Salidas: 12/01, 09/02, 16/03 y 13/04",
        departure: FROM_MENDOZA.es,
        includes: [
          "Hotel Sagras con media pensión: desayuno y cena tipo buffet libre",
          "Excursiones a Bombinhas y paseo en barco pirata",
          "Impuestos incluidos · espacio para chicos",
        ],
        conditions: [
          "Butaca cama: USD 130 adicionales ida y vuelta (según la salida).",
          "Semicama: asiento amplio y reclinable.",
          "Base doble: precio por persona compartiendo habitación.",
        ],
        faq: [
          {
            q: "¿Qué incluye el paquete a Camboriú?",
            a: "Viaje en bus semicama, Hotel Sagras con media pensión, excursiones a Bombinhas y barco pirata, impuestos incluidos y espacio para chicos.",
          },
          {
            q: "¿Se puede pagar en cuotas?",
            a: "La financiación varía según la salida y el cupo. Escribinos por WhatsApp y te pasamos las opciones vigentes.",
          },
        ],
        metaTitle: "Camboriú 2027 en bus desde Mendoza",
        metaDescription:
          "11 días y 7 noches en Camboriú: bus semicama, Hotel Sagras con media pensión, excursiones a Bombinhas y barco pirata. Desde USD 850 por persona.",
      },
      en: {
        title: "Camboriú 2027",
        subtitle: "By semi-sleeper bus · Half board",
        alt: "Camboriú beach with turquoise water and green hills",
        priceNote: "Per person · double occupancy",
        duration: "11 days / 7 nights",
        dates: "Departures: Jan 12, Feb 9, Mar 16 and Apr 13",
        departure: FROM_MENDOZA.en,
        includes: [
          "Hotel Sagras, half board: buffet breakfast and dinner",
          "Trips to Bombinhas and a pirate-ship cruise",
          "Taxes included · kids' area",
        ],
        conditions: [
          "Sleeper seat: USD 130 extra, round trip (depending on departure).",
          "Semi-sleeper: wide reclining seat.",
          "Double occupancy: price per person sharing a room.",
        ],
        faq: [
          {
            q: "What does the Camboriú package include?",
            a: "Semi-sleeper bus travel, Hotel Sagras with half board, trips to Bombinhas and a pirate-ship cruise, taxes included and a kids' area.",
          },
          {
            q: "Can I pay in installments?",
            a: "Payment plans vary by departure and availability. Message us on WhatsApp and we'll send you the current options.",
          },
        ],
        metaTitle: "Camboriú 2027 by bus from Mendoza",
        metaDescription:
          "11 days and 7 nights in Camboriú, Brazil: semi-sleeper bus, Hotel Sagras with half board, Bombinhas and a pirate-ship cruise. From USD 850 per person.",
      },
      pt: {
        title: "Camboriú 2027",
        subtitle: "De ônibus semileito · Meia pensão",
        alt: "Praia de Camboriú com mar azul-turquesa e morros verdes",
        priceNote: "Por pessoa · quarto duplo",
        duration: "11 dias / 7 noites",
        dates: "Saídas: 12/01, 09/02, 16/03 e 13/04",
        departure: FROM_MENDOZA.pt,
        includes: [
          "Hotel Sagras com meia pensão: café da manhã e jantar com buffet livre",
          "Passeios a Bombinhas e no barco pirata",
          "Impostos incluídos · espaço kids",
        ],
        conditions: [
          "Poltrona leito: USD 130 adicionais, ida e volta (conforme a saída).",
          "Semileito: poltrona ampla e reclinável.",
          "Quarto duplo: preço por pessoa dividindo o quarto.",
        ],
        faq: [
          {
            q: "O que inclui o pacote para Camboriú?",
            a: "Viagem de ônibus semileito, Hotel Sagras com meia pensão, passeios a Bombinhas e no barco pirata, impostos incluídos e espaço kids.",
          },
          {
            q: "Dá para parcelar?",
            a: "O parcelamento varia conforme a saída e a disponibilidade. Fale com a gente pelo WhatsApp e enviamos as opções vigentes.",
          },
        ],
        metaTitle: "Camboriú 2027 de ônibus saindo de Mendoza",
        metaDescription:
          "11 dias e 7 noites em Camboriú: ônibus semileito, Hotel Sagras com meia pensão, Bombinhas e barco pirata. A partir de USD 850 por pessoa.",
      },
    },
  },
  {
    slug: "brasil-aereo",
    categoria: "salidas",
    img: "/img/brasil-aereo.avif",
    copy: {
      es: {
        title: "Brasil en avión 2027",
        subtitle: "Verano 2027 · Río de Janeiro, Salvador de Bahía y Recife.",
        alt: "Vista aérea de la costa de Brasil con agua turquesa",
        priceNote: "Tarifas y cuotas según fecha y cupo aéreo",
        dates: "Río: enero y febrero · Salvador: 7 y 29/1 · Recife: 18/1 y 12/2",
        departure: "Buenos Aires, Rosario, Córdoba o Salta, según el destino",
        includesTitle: "Salidas disponibles",
        includes: [
          "Río de Janeiro: desde Buenos Aires, Rosario, Córdoba y Salta (enero y febrero)",
          "Salvador de Bahía: desde Buenos Aires, 7 y 29 de enero",
          "Recife: desde Buenos Aires, 18 de enero y 12 de febrero",
        ],
        conditions: ["Salidas por ciudad y fecha, según cupo aéreo.", "Consultá tarifas y cuotas vigentes por WhatsApp."],
        faq: [
          {
            q: "¿Desde qué ciudades salen los vuelos a Brasil?",
            a: "A Río hay salidas desde Buenos Aires, Rosario, Córdoba y Salta. A Salvador de Bahía y Recife se sale desde Buenos Aires, según la fecha.",
          },
          {
            q: "¿Hay cuotas?",
            a: "Sí, y varían según la fecha y el cupo aéreo. Al consultar te confirmamos la financiación vigente.",
          },
        ],
        metaTitle: "Brasil en avión 2027: Río, Salvador y Recife",
        metaDescription:
          "Vuelos a Brasil 2027 desde Argentina: Río de Janeiro, Salvador de Bahía y Recife. Salidas por ciudad y fecha según cupo. Cuotas a consultar.",
      },
      en: {
        title: "Brazil by air 2027",
        subtitle: "Summer 2027 · Rio de Janeiro, Salvador da Bahia and Recife.",
        alt: "Aerial view of the Brazilian coast with turquoise water",
        priceNote: "Rates and installments depend on date and seat availability",
        dates: "Rio: January and February · Salvador: Jan 7 and 29 · Recife: Jan 18 and Feb 12",
        departure: "Buenos Aires, Rosario, Córdoba or Salta, depending on destination",
        includesTitle: "Available departures",
        includes: [
          "Rio de Janeiro: from Buenos Aires, Rosario, Córdoba and Salta (January and February)",
          "Salvador da Bahia: from Buenos Aires, January 7 and 29",
          "Recife: from Buenos Aires, January 18 and February 12",
        ],
        conditions: ["Departures by city and date, subject to seat availability.", "Ask for current rates and installments on WhatsApp."],
        faq: [
          {
            q: "Which cities do the flights to Brazil leave from?",
            a: "Flights to Rio leave from Buenos Aires, Rosario, Córdoba and Salta. Flights to Salvador da Bahia and Recife leave from Buenos Aires, depending on the date.",
          },
          {
            q: "Are installments available?",
            a: "Yes, and they vary by date and seat availability. We'll confirm the current payment plan when you get in touch.",
          },
        ],
        metaTitle: "Brazil by air 2027: Rio, Salvador and Recife",
        metaDescription:
          "Flights to Brazil in 2027 from Argentina: Rio de Janeiro, Salvador da Bahia and Recife. Departures by city and date, subject to availability. Ask about installments.",
      },
      pt: {
        title: "Brasil de avião 2027",
        subtitle: "Verão 2027 · Rio de Janeiro, Salvador e Recife.",
        alt: "Vista aérea do litoral brasileiro com água azul-turquesa",
        priceNote: "Valores e parcelas conforme a data e a disponibilidade aérea",
        dates: "Rio: janeiro e fevereiro · Salvador: 7 e 29/1 · Recife: 18/1 e 12/2",
        departure: "Buenos Aires, Rosário, Córdoba ou Salta, conforme o destino",
        includesTitle: "Saídas disponíveis",
        includes: [
          "Rio de Janeiro: saindo de Buenos Aires, Rosário, Córdoba e Salta (janeiro e fevereiro)",
          "Salvador: saindo de Buenos Aires, 7 e 29 de janeiro",
          "Recife: saindo de Buenos Aires, 18 de janeiro e 12 de fevereiro",
        ],
        conditions: ["Saídas por cidade e data, conforme disponibilidade aérea.", "Consulte valores e parcelas vigentes pelo WhatsApp."],
        faq: [
          {
            q: "De quais cidades saem os voos para o Brasil?",
            a: "Para o Rio há saídas de Buenos Aires, Rosário, Córdoba e Salta. Para Salvador e Recife, a saída é de Buenos Aires, conforme a data.",
          },
          {
            q: "Tem parcelamento?",
            a: "Sim, e varia conforme a data e a disponibilidade aérea. Ao consultar, confirmamos o parcelamento vigente.",
          },
        ],
        metaTitle: "Brasil de avião 2027: Rio, Salvador e Recife",
        metaDescription:
          "Voos para o Brasil em 2027 saindo da Argentina: Rio de Janeiro, Salvador e Recife. Saídas por cidade e data, conforme disponibilidade. Parcelas sob consulta.",
      },
    },
  },
  {
    slug: "norte-argentino",
    categoria: "salidas",
    img: "/img/norte.jpg",
    price: { amount: 950000, currency: "ARS" },
    copy: {
      es: {
        title: "Norte Argentino",
        subtitle: "Semana Santa · 5 noches · Bus cama · Hoteles 3★",
        alt: "Quebrada del norte argentino con cerros de colores",
        priceNote: "Por persona · base doble o triple",
        duration: "5 noches",
        dates: "Salida: 22/03/2027",
        departure: FROM_MENDOZA.es,
        includes: [
          "4 noches en Salta y 1 en Cafayate, con media pensión",
          "City tour por Salta, Quebrada de Humahuaca, Cafayate y Tafí del Valle",
          "Desayuno a bordo, ida y vuelta",
        ],
        conditions: ["3 cuotas sin interés con tarjetas bancarias.", "Precio por persona en base doble o triple, según ocupación."],
        faq: [
          {
            q: "¿Qué incluye el viaje al Norte Argentino?",
            a: "4 noches en Salta y 1 en Cafayate con media pensión, city tour por Salta, Quebrada de Humahuaca, Cafayate y Tafí del Valle, y desayuno a bordo ida y vuelta.",
          },
          {
            q: "¿Se puede pagar en cuotas?",
            a: "Sí: 3 cuotas sin interés con tarjetas bancarias. También aceptamos efectivo y transferencia.",
          },
        ],
        metaTitle: "Norte Argentino en Semana Santa 2027",
        metaDescription:
          "5 noches por Salta y Cafayate en Semana Santa: bus cama, hoteles 3★, Quebrada de Humahuaca y Tafí del Valle. Desde $950.000, en 3 cuotas sin interés.",
      },
      en: {
        title: "Northern Argentina",
        subtitle: "Easter week · 5 nights · Sleeper bus · 3★ hotels",
        alt: "Gorge in northern Argentina with colorful hills",
        priceNote: "Per person · double or triple occupancy",
        duration: "5 nights",
        dates: "Departs: 03/22/2027",
        departure: FROM_MENDOZA.en,
        includes: [
          "4 nights in Salta and 1 in Cafayate, half board",
          "Salta city tour, Quebrada de Humahuaca, Cafayate and Tafí del Valle",
          "Breakfast on board, both ways",
        ],
        conditions: [
          "3 interest-free installments with Argentine bank cards.",
          "Price per person, double or triple occupancy.",
        ],
        faq: [
          {
            q: "What does the Northern Argentina trip include?",
            a: "4 nights in Salta and 1 in Cafayate with half board, a Salta city tour, Quebrada de Humahuaca, Cafayate and Tafí del Valle, and breakfast on board both ways.",
          },
          {
            q: "Can I pay in installments?",
            a: "Yes: 3 interest-free installments with Argentine bank cards. We also take cash and bank transfers.",
          },
        ],
        metaTitle: "Northern Argentina over Easter 2027",
        metaDescription:
          "5 nights in Salta and Cafayate over Easter: sleeper bus, 3★ hotels, Quebrada de Humahuaca and Tafí del Valle. From ARS 950,000 in 3 interest-free installments.",
      },
      pt: {
        title: "Norte Argentino",
        subtitle: "Semana Santa · 5 noites · Ônibus leito · Hotéis 3★",
        alt: "Quebrada no norte da Argentina com morros coloridos",
        priceNote: "Por pessoa · quarto duplo ou triplo",
        duration: "5 noites",
        dates: "Saída: 22/03/2027",
        departure: FROM_MENDOZA.pt,
        includes: [
          "4 noites em Salta e 1 em Cafayate, com meia pensão",
          "City tour em Salta, Quebrada de Humahuaca, Cafayate e Tafí del Valle",
          "Café da manhã a bordo, ida e volta",
        ],
        conditions: [
          "3 parcelas sem juros com cartões de bancos argentinos.",
          "Preço por pessoa em quarto duplo ou triplo, conforme a ocupação.",
        ],
        faq: [
          {
            q: "O que inclui a viagem ao Norte Argentino?",
            a: "4 noites em Salta e 1 em Cafayate com meia pensão, city tour em Salta, Quebrada de Humahuaca, Cafayate e Tafí del Valle, e café da manhã a bordo na ida e na volta.",
          },
          {
            q: "Dá para parcelar?",
            a: "Sim: 3 parcelas sem juros com cartões de bancos argentinos. Também aceitamos dinheiro e transferência.",
          },
        ],
        metaTitle: "Norte Argentino na Semana Santa 2027",
        metaDescription:
          "5 noites em Salta e Cafayate na Semana Santa: ônibus leito, hotéis 3★, Quebrada de Humahuaca e Tafí del Valle. A partir de ARS 950.000 em 3 parcelas sem juros.",
      },
    },
  },
  {
    slug: "river-inter-miami",
    categoria: "eventos",
    img: "/img/estadio.webp",
    copy: {
      es: {
        title: "River Plate vs Inter Miami",
        subtitle: "Estadio Monumental · Salida el 18/01 desde Mendoza.",
        alt: "Estadio de fútbol con la hinchada en las tribunas",
        priceNote: "Pre-reserva abierta",
        dates: "Partido: 19/01/2027 · Salida: 18/01",
        departure: FROM_MENDOZA.es,
        includes: ["Traslado desde Mendoza", "Coordinación del viaje", "Entrada asegurada"],
        conditions: [
          "Salida el 18/01 desde Mendoza y regreso después del partido.",
          "Cupos limitados: la pre-reserva se confirma por WhatsApp.",
        ],
        faq: [
          {
            q: "¿La entrada al partido está incluida?",
            a: "Sí: viajás con la entrada asegurada antes de subir al micro. La pre-reserva se hace por WhatsApp.",
          },
          {
            q: "¿Cuándo se sale?",
            a: "Salimos el 18/01 desde Mendoza y volvemos después del partido del 19/01/2027.",
          },
        ],
        metaTitle: "River vs Inter Miami: viaje desde Mendoza",
        metaDescription:
          "Viajá a ver River Plate vs Inter Miami el 19/01/2027: salida el 18/01 desde Mendoza, coordinación y entrada asegurada. Pre-reserva abierta por WhatsApp.",
      },
      en: {
        title: "River Plate vs Inter Miami",
        subtitle: "Estadio Monumental · Leaves Mendoza on January 18.",
        alt: "Football stadium with fans in the stands",
        priceNote: "Pre-booking open",
        dates: "Match: 01/19/2027 · Departs: Jan 18",
        departure: FROM_MENDOZA.en,
        includes: ["Transport from Mendoza", "Trip coordination", "Match ticket secured"],
        conditions: [
          "Leaves Mendoza on January 18 and returns after the match.",
          "Limited spots: pre-bookings are confirmed on WhatsApp.",
        ],
        faq: [
          {
            q: "Is the match ticket included?",
            a: "Yes: your ticket is secured before you board the bus. Pre-booking is done on WhatsApp.",
          },
          {
            q: "When do we leave?",
            a: "We leave Mendoza on January 18 and come back after the match on January 19, 2027.",
          },
        ],
        metaTitle: "River vs Inter Miami: trip from Mendoza",
        metaDescription:
          "See River Plate vs Inter Miami on 01/19/2027: leaves Mendoza on January 18, full coordination and match ticket secured. Pre-booking open on WhatsApp.",
      },
      pt: {
        title: "River Plate x Inter Miami",
        subtitle: "Estádio Monumental · Saída de Mendoza em 18/01.",
        alt: "Estádio de futebol com a torcida nas arquibancadas",
        priceNote: "Pré-reserva aberta",
        dates: "Jogo: 19/01/2027 · Saída: 18/01",
        departure: FROM_MENDOZA.pt,
        includes: ["Transporte saindo de Mendoza", "Coordenação da viagem", "Ingresso garantido"],
        conditions: [
          "Saída de Mendoza em 18/01 e volta depois do jogo.",
          "Vagas limitadas: a pré-reserva é confirmada pelo WhatsApp.",
        ],
        faq: [
          {
            q: "O ingresso para o jogo está incluído?",
            a: "Sim: você viaja com o ingresso garantido antes de embarcar no ônibus. A pré-reserva é feita pelo WhatsApp.",
          },
          {
            q: "Quando é a saída?",
            a: "Saímos de Mendoza em 18/01 e voltamos depois do jogo de 19/01/2027.",
          },
        ],
        metaTitle: "River x Inter Miami: viagem saindo de Mendoza",
        metaDescription:
          "Assista a River Plate x Inter Miami em 19/01/2027: saída de Mendoza em 18/01, coordenação e ingresso garantido. Pré-reserva aberta pelo WhatsApp.",
      },
    },
  },
  {
    slug: "modo-sunset",
    categoria: "eventos",
    img: "/img/sunset.png",
    copy: {
      es: {
        title: "Mendoza Modo Sunset",
        subtitle: "Potrerillos con la cordillera de fondo · Música electrónica al atardecer.",
        alt: "Atardecer en Potrerillos con la cordillera de fondo",
        priceNote: "Próximas fechas por WhatsApp",
        departure: "Mendoza · puntos de salida a confirmar",
        includes: ["Coordinación de la salida", "Traslado a Potrerillos"],
        conditions: [
          "Las fechas y los puntos de salida se confirman por WhatsApp.",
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
        metaTitle: "Mendoza Modo Sunset en Potrerillos",
        metaDescription:
          "Mendoza Modo Sunset: música electrónica al atardecer en Potrerillos, con la cordillera de fondo. Consultá las próximas fechas y los puntos de salida.",
      },
      en: {
        title: "Mendoza Modo Sunset",
        subtitle: "Potrerillos with the Andes behind · Electronic music at sunset.",
        alt: "Sunset in Potrerillos with the Andes in the background",
        priceNote: "Upcoming dates on WhatsApp",
        departure: "Mendoza · pick-up points to be confirmed",
        includes: ["Trip coordination", "Transport to Potrerillos"],
        conditions: [
          "Dates and pick-up points are confirmed on WhatsApp.",
          "Sunset event: bring warm layers depending on the season.",
        ],
        faq: [
          {
            q: "Where is Modo Sunset held?",
            a: "In Potrerillos, with the Andes in the background and electronic music at sunset.",
          },
          {
            q: "When are the next dates?",
            a: "Dates and pick-up points are confirmed on WhatsApp. Message us and we'll send you the upcoming ones.",
          },
        ],
        metaTitle: "Mendoza Modo Sunset in Potrerillos",
        metaDescription:
          "Mendoza Modo Sunset: electronic music at sunset in Potrerillos, with the Andes in the background. Ask for upcoming dates and pick-up points.",
      },
      pt: {
        title: "Mendoza Modo Sunset",
        subtitle: "Potrerillos com a cordilheira ao fundo · Música eletrônica ao pôr do sol.",
        alt: "Pôr do sol em Potrerillos com a cordilheira ao fundo",
        priceNote: "Próximas datas pelo WhatsApp",
        departure: "Mendoza · pontos de saída a confirmar",
        includes: ["Coordenação da saída", "Transporte até Potrerillos"],
        conditions: [
          "As datas e os pontos de saída são confirmados pelo WhatsApp.",
          "Evento ao pôr do sol: leve agasalho conforme a estação.",
        ],
        faq: [
          {
            q: "Onde acontece o Modo Sunset?",
            a: "Em Potrerillos, com a cordilheira ao fundo e música eletrônica ao pôr do sol.",
          },
          {
            q: "Quando são as próximas datas?",
            a: "As datas e os pontos de saída são confirmados pelo WhatsApp. Fale com a gente e enviamos as próximas.",
          },
        ],
        metaTitle: "Mendoza Modo Sunset em Potrerillos",
        metaDescription:
          "Mendoza Modo Sunset: música eletrônica ao pôr do sol em Potrerillos, com a cordilheira ao fundo. Consulte as próximas datas e os pontos de saída.",
      },
    },
  },
];

export function getExperiencia(slug: string) {
  return EXPERIENCIAS.find((e) => e.slug === slug);
}
