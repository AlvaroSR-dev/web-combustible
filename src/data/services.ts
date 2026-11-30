// Servicios. Los hechos comerciales proceden de la web original (ver docs/AUDITORIA.md).
// Las explicaciones técnicas generales (usos de cada tipo de gasóleo) son información sectorial, no promesas comerciales.

export type IconName = 'Flame' | 'Fuel' | 'Tractor' | 'Factory' | 'TreePine' | 'Truck';
export type Illustration = 'heating' | 'automotive' | 'agri' | 'industry' | 'wood' | 'truck';

export type Section = { h2: string; paragraphs?: string[]; bullets?: string[] };
export type Faq = { q: string; a: string };

export type Service = {
  slug: string;
  path: string;
  name: string;
  short: string;
  product: string;
  icon: IconName;
  illustration: Illustration;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  lead: string;
  sections: Section[];
  forWho: string[];
  faqs: Faq[];
};

export const services: Service[] = [
  {
    slug: 'gasoleo-calefaccion',
    path: '/servicios/gasoleo-calefaccion',
    name: 'Gasóleo para calefacción',
    short: 'Gasóleo C a domicilio para viviendas, comunidades y locales, con entrega en el día que mejor le venga.',
    product: 'Gasóleo C',
    icon: 'Flame',
    illustration: 'heating',
    metaTitle: 'Gasóleo de calefacción a domicilio en Madrid y Castilla-La Mancha',
    metaDescription:
      'Gasóleo C para calefacción a domicilio. Distribuidor oficial BP OIL España con flota propia y contadores homologados. Pida su suministro en el 916 165 576.',
    h1: 'Gasóleo de calefacción a domicilio',
    lead:
      'El suministro y la distribución de gasóleo de calefacción a domicilio es nuestra actividad principal. Llenamos su depósito con gasóleo C de BP, con camiones cisterna propios y contadores homologados.',
    sections: [
      {
        h2: 'Gasóleo C: el combustible pensado para su calefacción',
        paragraphs: [
          'El gasóleo se comercializa en tres tipos según su uso. El tipo A está indicado para la industria y la automoción, el tipo B para las empresas agrícolas y el tipo C para las calefacciones.',
          'El gasóleo C es el combustible específico para calderas y tiene una fiscalidad propia para este uso. Por eso, calentar la vivienda con gasóleo C resulta más económico que hacerlo con gasóleo A.',
        ],
      },
      {
        h2: 'Cómo funciona el suministro',
        bullets: [
          'Nos llama o nos envía el formulario indicando la localidad y los litros aproximados que necesita.',
          'Acordamos con usted el día de entrega, adaptándonos a su horario.',
          'Nuestro camión cisterna llega a su domicilio y llena el depósito con un contador homologado.',
          'Recibe exactamente los litros que marca el contador.',
        ],
      },
      {
        h2: 'Flexibilidad de horarios',
        paragraphs: [
          'Sabemos que no siempre es fácil estar en casa. Por eso somos flexibles con los horarios y le entregamos el gasóleo cuando mejor le venga, dentro de nuestra planificación de rutas.',
        ],
      },
    ],
    forWho: ['Viviendas unifamiliares', 'Comunidades de propietarios', 'Locales y oficinas', 'Naves con calefacción por caldera'],
    faqs: [
      {
        q: '¿Cuál es el pedido mínimo de gasóleo de calefacción?',
        a: 'Nuestras cisternas trabajan desde 1.000 litros de capacidad. Para conocer el mínimo de entrega en su localidad, llámenos al 916 165 576 y se lo confirmamos.',
      },
      {
        q: '¿Cuánto tardan en traerlo?',
        a: 'Llegamos a cualquier destino de nuestra zona de reparto en menos de 24 horas. Acordaremos con usted el momento de la entrega.',
      },
      {
        q: '¿Qué gasóleo de BP suministran?',
        a: 'Somos distribuidor oficial de BP OIL España y suministramos su gasóleo para calefacción (gasóleo C).',
      },
    ],
  },
  {
    slug: 'gasoleo-automocion',
    path: '/servicios/gasoleo-automocion',
    name: 'Gasóleo para automoción',
    short: 'Gasóleo A de BP para flotas de vehículos, transportistas y depósitos propios de empresas.',
    product: 'Gasóleo A',
    icon: 'Fuel',
    illustration: 'automotive',
    metaTitle: 'Gasóleo A para automoción y flotas | Combustibles Fiel',
    metaDescription:
      'Suministro de gasóleo A de BP para automoción: flotas, transportistas y depósitos de empresa en Madrid y Castilla-La Mancha. Camiones de 1.000 a 20.000 litros.',
    h1: 'Gasóleo A para automoción',
    lead:
      'Como distribuidores oficiales de BP Oil, suministramos gasóleo para todo tipo de vehículos y usos. Llevamos gasóleo A a los depósitos de empresas, flotas y profesionales del transporte.',
    sections: [
      {
        h2: 'Combustible para vehículos de carretera',
        paragraphs: [
          'El gasóleo A es el combustible para los motores diésel de los vehículos que circulan por carretera: turismos, furgonetas, camiones y autobuses. Si su empresa tiene un depósito propio, se lo llenamos directamente en sus instalaciones.',
        ],
      },
      {
        h2: 'Capacidad para cualquier volumen',
        paragraphs: [
          'Nuestra flota de camiones cisterna va desde 1.000 hasta 20.000 litros. Así atendemos tanto un depósito pequeño como el consumo de una flota de vehículos.',
        ],
        bullets: [
          'Entrega en su depósito, sin desplazar los vehículos.',
          'Contadores analógicos homologados en todas las cisternas.',
          'Producto BP, como distribuidor oficial.',
        ],
      },
    ],
    forWho: ['Empresas con flota propia', 'Transportistas', 'Empresas de autobuses', 'Depósitos de empresa'],
    faqs: [
      {
        q: '¿Pueden llenar el depósito de gasóleo de mi empresa?',
        a: 'Sí. Llevamos el gasóleo A hasta su depósito con nuestros camiones cisterna. Indíquenos la ubicación y el volumen habitual en el formulario o por teléfono.',
      },
      {
        q: '¿Qué capacidad tienen sus camiones?',
        a: 'Nuestras cisternas van desde 1.000 hasta 20.000 litros.',
      },
    ],
  },
  {
    slug: 'gasoleo-agricola',
    path: '/servicios/gasoleo-agricola',
    name: 'Gasóleo agrícola',
    short: 'Gasóleo B para tractores, maquinaria agrícola y explotaciones, entregado en la finca o la nave.',
    product: 'Gasóleo B',
    icon: 'Tractor',
    illustration: 'agri',
    metaTitle: 'Gasóleo agrícola (gasóleo B) a domicilio | Combustibles Fiel',
    metaDescription:
      'Gasóleo B agrícola de BP para tractores y maquinaria. Suministro en explotaciones de Madrid, Toledo, Albacete, Ciudad Real, Cuenca y Guadalajara.',
    h1: 'Gasóleo agrícola (gasóleo B)',
    lead:
      'El gasóleo tipo B está indicado para las empresas agrícolas. Lo llevamos a su explotación con nuestros camiones cisterna, en la Comunidad de Madrid y en toda Castilla-La Mancha.',
    sections: [
      {
        h2: 'Para tractores y maquinaria agrícola',
        paragraphs: [
          'El gasóleo B es el combustible destinado a la maquinaria agrícola y a otros usos autorizados. Tiene una fiscalidad reducida y su uso está regulado: solo puede emplearse en los vehículos y la maquinaria autorizados.',
          'Nuestra estación de Villarrobledo (Albacete) y nuestra base de Móstoles nos permiten atender a explotaciones de las dos comunidades.',
        ],
      },
      {
        h2: 'Entrega en la explotación',
        bullets: [
          'Llenamos el depósito de su finca o nave agrícola.',
          'Camiones de 1.000 a 20.000 litros, según el tamaño de la explotación.',
          'Contadores homologados en cada entrega.',
        ],
      },
    ],
    forWho: ['Agricultores', 'Cooperativas', 'Explotaciones ganaderas', 'Empresas de servicios agrícolas'],
    faqs: [
      {
        q: '¿En qué provincias reparten gasóleo agrícola?',
        a: 'En la Comunidad de Madrid y en las provincias de Toledo, Albacete, Guadalajara, Ciudad Real y Cuenca.',
      },
      {
        q: '¿Puedo usar gasóleo B en mi coche o furgoneta?',
        a: 'No. El gasóleo B solo puede usarse en los vehículos y la maquinaria autorizados por la normativa. Para vehículos de carretera, el combustible es el gasóleo A.',
      },
    ],
  },
  {
    slug: 'suministro-empresas',
    path: '/servicios/suministro-empresas',
    name: 'Suministro a empresas e industria',
    short: 'Gasóleo para industria, maquinaria y transporte: suministro planificado para su actividad.',
    product: 'Gasóleo A, B y C',
    icon: 'Factory',
    illustration: 'industry',
    metaTitle: 'Gasóleo para empresas e industria | Suministro profesional',
    metaDescription:
      'Suministro de gasóleo para empresas, industria, maquinaria y transporte. Distribuidor oficial BP OIL España con cisternas de hasta 20.000 litros.',
    h1: 'Suministro de gasóleo a empresas e industria',
    lead:
      'Distribuimos productos de BP Oil para todo tipo de vehículos y usos. Atendemos a empresas, industrias y profesionales que necesitan un suministro fiable para su actividad.',
    sections: [
      {
        h2: 'Un único proveedor para todos sus consumos',
        paragraphs: [
          'Muchas empresas necesitan más de un tipo de gasóleo: gasóleo A para sus vehículos e industria, gasóleo B para maquinaria autorizada y gasóleo C para la calefacción de naves y oficinas. Los suministramos todos.',
        ],
      },
      {
        h2: 'Distribución industrial y maquinaria',
        paragraphs: [
          'El gasóleo tipo A está indicado para la industria. Lo llevamos a los depósitos de naves, obras y centros de trabajo para que su maquinaria y sus vehículos no se paren.',
        ],
        bullets: [
          'Cisternas de 1.000 a 20.000 litros.',
          'Menos de 24 horas para llegar a cualquier destino de nuestra zona.',
          'Contadores analógicos homologados.',
          'Atención directa con la empresa, sin intermediarios.',
        ],
      },
    ],
    forWho: ['Industria', 'Construcción y obra pública', 'Transporte y logística', 'Maquinaria y grupos electrógenos'],
    faqs: [
      {
        q: '¿Pueden suministrar varios tipos de gasóleo a la misma empresa?',
        a: 'Sí. Distribuimos gasóleo A, B y C, y podemos atender los distintos consumos de su empresa.',
      },
      {
        q: '¿Cómo solicito un presupuesto para mi empresa?',
        a: 'Rellene el formulario de contacto eligiendo "Empresa / industria" o llámenos al 916 165 576 en horario de oficina.',
      },
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

export type Product = {
  id: string;
  name: string;
  use: string;
  description: string;
  illustration: Illustration;
  href: string;
};

export const products: Product[] = [
  {
    id: 'gasoleo-a',
    name: 'Gasóleo A',
    use: 'Automoción e industria',
    description: 'El gasóleo tipo A está indicado para la industria y para los vehículos diésel de carretera.',
    illustration: 'automotive',
    href: '/servicios/gasoleo-automocion',
  },
  {
    id: 'gasoleo-b',
    name: 'Gasóleo B',
    use: 'Agrícola',
    description: 'El gasóleo tipo B está indicado para las empresas agrícolas: tractores y maquinaria autorizada.',
    illustration: 'agri',
    href: '/servicios/gasoleo-agricola',
  },
  {
    id: 'gasoleo-c',
    name: 'Gasóleo C',
    use: 'Calefacción',
    description: 'El gasóleo tipo C está indicado para las calefacciones de viviendas, comunidades y locales.',
    illustration: 'heating',
    href: '/servicios/gasoleo-calefaccion',
  },
  {
    id: 'lena-pellets',
    name: 'Leña de encina y pellets',
    use: 'Estufas, chimeneas y calderas de biomasa',
    description: 'Además del gasóleo, suministramos leña de encina y pellets. Consúltenos la disponibilidad en su zona.',
    illustration: 'wood',
    href: '/productos#lena-pellets',
  },
];
