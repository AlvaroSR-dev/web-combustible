// Páginas SEO locales. Las URLs son las originales de combustiblesfiel.es (se conservan para no perder posicionamiento).
// Cada página tiene un enfoque propio, basado en el ángulo de la página original, para evitar contenido duplicado.

import type { Faq, Section } from './services';

export type Locality = {
  slug: string;
  path: string;
  name: string;
  province: string;
  region: 'Comunidad de Madrid' | 'Castilla-La Mancha';
  geo: { lat: number; lng: number };
  metaTitle: string;
  metaDescription: string;
  h1: string;
  lead: string;
  focus: string;
  sections: Section[];
  faqs: Faq[];
  nearby: string[];
  original: boolean;
};

export const localities: Locality[] = [
  {
    slug: 'brunete',
    path: '/es/gasoleo-calefaccion-a-domicilio-brunete',
    name: 'Brunete',
    province: 'Madrid',
    region: 'Comunidad de Madrid',
    geo: { lat: 40.4053, lng: -3.9983 },
    metaTitle: 'Gasóleo para calefacción a domicilio en Brunete',
    metaDescription:
      'Gasóleo de calefacción a domicilio en Brunete. Distribuidor oficial BP OIL España con flota propia desde Móstoles. Llámenos al 916 165 576.',
    h1: 'Gasóleo para calefacción a domicilio en Brunete',
    lead:
      'El suministro y la distribución de gasóleo de calefacción a domicilio en Brunete es una de nuestras actividades principales. Llevamos gasóleo C de BP hasta su depósito con nuestros propios camiones cisterna.',
    focus: 'Planificar el llenado del depósito',
    sections: [
      {
        h2: 'Su depósito lleno antes de que llegue el frío',
        paragraphs: [
          'En Brunete abundan las viviendas unifamiliares con calefacción por caldera de gasóleo y depósito propio. Para no quedarse sin calefacción, lo mejor es revisar el nivel del depósito con antelación y pedir el gasóleo antes de los meses de más consumo.',
          'Desde nuestra base en Móstoles llegamos a Brunete con rapidez: atendemos cualquier destino de nuestra zona de reparto en menos de 24 horas.',
        ],
      },
      {
        h2: 'Consejos para pedir gasóleo en Brunete',
        bullets: [
          'Compruebe el nivel del depósito y calcule los litros que caben antes de llamar.',
          'Indíquenos si el acceso a su vivienda tiene alguna limitación para el camión cisterna.',
          'Díganos qué día y franja le vienen mejor: nos adaptamos a su horario.',
          'Al terminar, compruebe la lectura del contador homologado de la cisterna.',
        ],
      },
    ],
    faqs: [
      {
        q: '¿Reparten gasóleo de calefacción en las urbanizaciones de Brunete?',
        a: 'Sí, repartimos a domicilio en todo el término municipal de Brunete. Si el acceso a su vivienda es complicado, indíquelo al hacer el pedido para elegir el camión adecuado.',
      },
      {
        q: '¿Qué gasóleo usan para calefacción?',
        a: 'Gasóleo C de BP, el tipo de gasóleo indicado para calefacciones.',
      },
    ],
    nearby: ['sevilla-la-nueva', 'villaviciosa-de-odon', 'boadilla-del-monte'],
    original: true,
  },
  {
    slug: 'majadahonda',
    path: '/es/gasoleo-calefaccion-a-domicilio-majadahonda',
    name: 'Majadahonda',
    province: 'Madrid',
    region: 'Comunidad de Madrid',
    geo: { lat: 40.4735, lng: -3.8718 },
    metaTitle: 'Gasóleo para calefacción a domicilio Majadahonda: Combustibles Fiel',
    metaDescription:
      'Reparto de gasóleo C de calefacción a domicilio en Majadahonda para viviendas, comunidades y locales. Distribuidor oficial BP. Teléfono 916 165 576.',
    h1: 'Gasóleo de calefacción a domicilio en Majadahonda',
    lead:
      'Suministramos gasóleo de calefacción a domicilio en Majadahonda para viviendas, comunidades de propietarios y locales. Somos una empresa familiar con más de 30 años en el sector.',
    focus: 'Viviendas, comunidades y locales',
    sections: [
      {
        h2: 'Para cada tipo de instalación',
        paragraphs: [
          'En Majadahonda conviven chalets con depósito propio, edificios con calefacción central y locales comerciales. Cada instalación necesita un volumen distinto, y nuestra flota está preparada para ello: tenemos cisternas desde 1.000 hasta 20.000 litros.',
        ],
        bullets: [
          'Viviendas unifamiliares: llenado del depósito particular.',
          'Comunidades de propietarios: suministro a la sala de calderas del edificio.',
          'Locales y oficinas: gasóleo C para su calefacción.',
        ],
      },
      {
        h2: 'Qué es el gasóleo C',
        paragraphs: [
          'El gasóleo C es el tipo de gasóleo indicado para las calefacciones. Es distinto del gasóleo A de los vehículos y del gasóleo B agrícola, y tiene una fiscalidad propia para este uso, por lo que calentar la casa con gasóleo C resulta más económico que hacerlo con gasóleo A.',
        ],
      },
    ],
    faqs: [
      {
        q: '¿Suministran a comunidades de vecinos en Majadahonda?',
        a: 'Sí. Disponemos de cisternas de hasta 20.000 litros, adecuadas para los depósitos de las calefacciones centrales.',
      },
      {
        q: '¿Cómo hago el pedido?',
        a: 'Llámenos al 916 165 576 (de lunes a viernes, de 09:00 a 14:00 y de 16:00 a 19:00) o envíenos el formulario de contacto.',
      },
    ],
    nearby: ['pozuelo-de-alarcon', 'boadilla-del-monte', 'villaviciosa-de-odon'],
    original: true,
  },
  {
    slug: 'boadilla-del-monte',
    path: '/es/gasoleo-para-calefaccion-a-domicilio-boadilla-del-monte',
    name: 'Boadilla del Monte',
    province: 'Madrid',
    region: 'Comunidad de Madrid',
    geo: { lat: 40.405, lng: -3.8783 },
    metaTitle: 'Gasóleo calefacción a domicilio Boadilla del Monte: Combustibles Fiel',
    metaDescription:
      'Gasóleo de calefacción, automoción y agrícola en Boadilla del Monte. Flota propia de cisternas de 1.000 a 20.000 litros con contadores homologados.',
    h1: 'Gasóleo para calefacción a domicilio en Boadilla del Monte',
    lead:
      'Distribuimos productos de BP Oil en Boadilla del Monte para todo tipo de vehículos y usos: calefacción, automoción y agrícola. Con flota propia de camiones cisterna de 1.000 a 20.000 litros.',
    focus: 'Flota propia y contadores homologados',
    sections: [
      {
        h2: 'Camiones cisterna propios',
        paragraphs: [
          'No subcontratamos el transporte: el gasóleo llega a su casa en nuestros propios camiones cisterna. Tenemos vehículos desde 1.000 hasta 20.000 litros, para entrar en las calles de las urbanizaciones y también para atender grandes depósitos.',
          'Todas nuestras cisternas tienen contadores analógicos homologados, así que el litro que pide es el litro que recibe.',
        ],
      },
      {
        h2: 'No solo calefacción',
        paragraphs: [
          'Además del gasóleo C para calefacción, en Boadilla del Monte suministramos gasóleo A para empresas con vehículos o depósito propio, y gasóleo B para usos agrícolas autorizados.',
        ],
      },
    ],
    faqs: [
      {
        q: '¿Su camión puede entrar en mi calle?',
        a: 'Tenemos cisternas desde 1.000 litros, más pequeñas y manejables. Indíquenos las características del acceso al hacer el pedido.',
      },
      {
        q: '¿Cómo sé cuántos litros me han servido?',
        a: 'Cada cisterna tiene un contador analógico homologado que marca los litros servidos.',
      },
    ],
    nearby: ['majadahonda', 'pozuelo-de-alarcon', 'villaviciosa-de-odon'],
    original: true,
  },
  {
    slug: 'pozuelo-de-alarcon',
    path: '/es/gasoleo-calefaccion-a-domicilio-pozuelo-de-alarcon',
    name: 'Pozuelo de Alarcón',
    province: 'Madrid',
    region: 'Comunidad de Madrid',
    geo: { lat: 40.435, lng: -3.8135 },
    metaTitle: 'Gasóleo calefacción a domicilio Pozuelo de Alarcón: Combustibles Fiel',
    metaDescription:
      'Gasóleo de calefacción a domicilio en Pozuelo de Alarcón con flexibilidad de horarios: se lo llevamos cuando mejor le venga. Distribuidor oficial BP.',
    h1: 'Gasóleo de calefacción a domicilio en Pozuelo de Alarcón',
    lead:
      'En Pozuelo de Alarcón le llevamos el gasóleo de calefacción cuando mejor le venga. Somos flexibles con los horarios para que el reparto se adapte a su día a día, y no al revés.',
    focus: 'Flexibilidad de horarios',
    sections: [
      {
        h2: 'Entregas adaptadas a su horario',
        paragraphs: [
          'Sabemos que entre el trabajo y la familia no siempre es fácil estar en casa. Al hacer el pedido, díganos qué días y franjas le vienen mejor y organizaremos la ruta para entregarle el gasóleo en ese momento.',
        ],
        bullets: [
          'Elija el día de entrega al hacer el pedido.',
          'Indíquenos la franja horaria que prefiere.',
          'Si tiene que cambiar la cita, llámenos y buscamos otro hueco.',
        ],
      },
      {
        h2: 'Rapidez en el suministro',
        paragraphs: [
          'Pozuelo de Alarcón está muy cerca de nuestra base de Móstoles. Llegamos a cualquier destino de nuestra zona de reparto en menos de 24 horas, algo especialmente útil si su depósito se ha quedado bajo en pleno invierno.',
        ],
      },
    ],
    faqs: [
      {
        q: '¿Puedo elegir el día de entrega en Pozuelo?',
        a: 'Sí. Somos flexibles con los horarios y le entregamos el gasóleo cuando mejor le venga, dentro de nuestra planificación de rutas.',
      },
      {
        q: '¿En cuánto tiempo pueden servirme?',
        a: 'Llegamos a cualquier destino de nuestra zona en menos de 24 horas.',
      },
    ],
    nearby: ['majadahonda', 'boadilla-del-monte', 'villaviciosa-de-odon'],
    original: true,
  },
  {
    slug: 'villaviciosa-de-odon',
    path: '/es/gasoleo-para-calefaccion-a-precio-villaviciosa-de-odon',
    name: 'Villaviciosa de Odón',
    province: 'Madrid',
    region: 'Comunidad de Madrid',
    geo: { lat: 40.3575, lng: -3.9003 },
    metaTitle: 'Gasóleo para calefacción a precio en Villaviciosa de Odón',
    metaDescription:
      'Precio del gasóleo de calefacción a domicilio en Villaviciosa de Odón. Pida su presupuesto sin compromiso a Combustibles Fiel, distribuidor oficial BP.',
    h1: 'Gasóleo para calefacción a buen precio en Villaviciosa de Odón',
    lead:
      'Pida el precio del gasóleo de calefacción a domicilio en Villaviciosa de Odón. Le damos un presupuesto sin compromiso y le llevamos el gasóleo C de BP con nuestros propios camiones.',
    focus: 'Precio y presupuesto',
    sections: [
      {
        h2: '¿De qué depende el precio del gasóleo de calefacción?',
        paragraphs: [
          'El precio del gasóleo cambia con la cotización internacional del petróleo, por eso no publicamos una tarifa fija. Le damos el precio actualizado en el momento de hacer su pedido.',
          'También influye la cantidad: no es lo mismo llenar un depósito pequeño que el de un edificio. Díganos cuántos litros necesita y le haremos un presupuesto ajustado.',
        ],
      },
      {
        h2: 'Por qué el gasóleo C sale más económico',
        paragraphs: [
          'El gasóleo C es el tipo de gasóleo indicado para calefacción y tiene una fiscalidad propia para este uso. Por eso calentar la vivienda con gasóleo C es más económico que hacerlo con gasóleo A.',
        ],
      },
    ],
    faqs: [
      {
        q: '¿Cuánto cuesta el litro de gasóleo de calefacción en Villaviciosa de Odón?',
        a: 'El precio varía con el mercado. Llámenos al 916 165 576 o envíenos el formulario y le daremos el precio del día para la cantidad que necesite.',
      },
      {
        q: '¿El presupuesto tiene compromiso?',
        a: 'No. Pedir precio no le obliga a nada.',
      },
    ],
    nearby: ['sevilla-la-nueva', 'brunete', 'boadilla-del-monte'],
    original: true,
  },
  {
    slug: 'sevilla-la-nueva',
    path: '/es/gasoleo-para-calefaccion-precio-sevilla-la-nueva',
    name: 'Sevilla la Nueva',
    province: 'Madrid',
    region: 'Comunidad de Madrid',
    geo: { lat: 40.3475, lng: -4.027 },
    metaTitle: 'Gasóleo para calefacción a precio asequible en Sevilla la Nueva',
    metaDescription:
      'Gasóleo de calefacción a precio asequible en Sevilla la Nueva. Especialistas en distribución a domicilio y distribuidor oficial de BP OIL España.',
    h1: 'Gasóleo de calefacción a precio asequible en Sevilla la Nueva',
    lead:
      'Somos especialistas en la distribución de gasóleo de calefacción a precio asequible en Sevilla la Nueva. Como distribuidor oficial de BP OIL España, le llevamos un producto de calidad a un precio competitivo.',
    focus: 'Precio asequible y calidad BP',
    sections: [
      {
        h2: 'Calidad BP a un precio competitivo',
        paragraphs: [
          'Formamos parte de la red de distribuidores oficiales de BP OIL España. Esto nos permite ofrecer en Sevilla la Nueva un gasóleo de calefacción de calidad contrastada, con un precio competitivo y un servicio cercano.',
        ],
      },
      {
        h2: 'Empresa familiar, trato directo',
        paragraphs: [
          'Somos una empresa familiar con más de 30 años dedicados al transporte y venta de gasóleo. En Sevilla la Nueva hablará directamente con nosotros desde el pedido hasta la entrega, sin centralitas ni intermediarios.',
        ],
        bullets: [
          'Precio actualizado en el momento del pedido.',
          'Camiones cisterna propios desde Móstoles.',
          'Contadores homologados en cada entrega.',
        ],
      },
    ],
    faqs: [
      {
        q: '¿Distribuyen gasóleo de calefacción en Sevilla la Nueva?',
        a: 'Sí, repartimos gasóleo C a domicilio en todo el municipio de Sevilla la Nueva.',
      },
      {
        q: '¿Qué marca de gasóleo suministran?',
        a: 'Somos distribuidor oficial de BP OIL España.',
      },
    ],
    nearby: ['brunete', 'villaviciosa-de-odon', 'boadilla-del-monte'],
    original: true,
  },
  {
    slug: 'albacete',
    path: '/gasoleo-a-domicilio-albacete',
    name: 'Albacete',
    province: 'Albacete',
    region: 'Castilla-La Mancha',
    geo: { lat: 39.267, lng: -2.601 },
    metaTitle: 'Distribución de gasóleo en Albacete y Villarrobledo | Combustibles Fiel',
    metaDescription:
      'Distribución de gasóleo de calefacción, agrícola y automoción en la provincia de Albacete. Estación de servicio propia en Villarrobledo. Tel. 967 145 503.',
    h1: 'Distribución de gasóleo en Albacete',
    lead:
      'Combustibles Fiel, S.L. tiene su domicilio social en Villarrobledo, donde también contamos con una estación de servicio. Desde aquí atendemos la provincia de Albacete y el resto de Castilla-La Mancha.',
    focus: 'Presencia propia en Villarrobledo',
    sections: [
      {
        h2: 'Nuestra casa en Villarrobledo',
        paragraphs: [
          'Nuestra sociedad está domiciliada en Villarrobledo (Albacete), y en la calle Arquímedes, 62 tenemos nuestra estación de servicio. Puede contactar con ella en el 967 145 503.',
        ],
      },
      {
        h2: 'Gasóleo para el campo, la empresa y el hogar',
        paragraphs: [
          'En la provincia de Albacete distribuimos los tres tipos de gasóleo: gasóleo B para explotaciones agrícolas, gasóleo A para empresas y vehículos, y gasóleo C para la calefacción de viviendas y locales.',
        ],
        bullets: [
          'Cisternas de 1.000 a 20.000 litros.',
          'Contadores analógicos homologados.',
          'Distribuidor oficial de BP OIL España.',
        ],
      },
    ],
    faqs: [
      {
        q: '¿Dónde está su estación de servicio en Albacete?',
        a: 'En la calle Arquímedes, 62, 02600 Villarrobledo (Albacete). Teléfono 967 145 503.',
      },
      {
        q: '¿Reparten en otras provincias de Castilla-La Mancha?',
        a: 'Sí: Toledo, Albacete, Guadalajara, Ciudad Real y Cuenca.',
      },
    ],
    nearby: [],
    original: false,
  },
];

export const getLocality = (slug: string) => localities.find((l) => l.slug === slug);
export const getLocalityByPath = (path: string) => localities.find((l) => l.path === path);

const BASE = { lat: 40.3223, lng: -3.8649 }; // Móstoles

/** Distancia en línea recta (km) desde la base de Móstoles. Dato calculado, no comercial. */
export function kmFromBase(geo: { lat: number; lng: number }) {
  const R = 6371;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(geo.lat - BASE.lat);
  const dLng = toRad(geo.lng - BASE.lng);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(BASE.lat)) * Math.cos(toRad(geo.lat)) * Math.sin(dLng / 2) ** 2;
  return Math.round(2 * R * Math.asin(Math.sqrt(a)));
}
