// Datos corporativos verificados en la auditoría (ver docs/AUDITORIA.md).
// Cualquier cambio de teléfono, horario o dirección se hace solo aquí.

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.combustiblesfiel.es').replace(/\/$/, '');

// Prefijo de ruta cuando la web se publica en un subdirectorio (p. ej. GitHub Pages: /web-combustible).
export const BASE_PATH = (process.env.NEXT_PUBLIC_BASE_PATH || '').replace(/\/$/, '');
/** Ruta pública de un recurso de /public teniendo en cuenta el prefijo. */
export const asset = (path: string) => `${BASE_PATH}${path}`;

/** Compilación estática (GitHub Pages): sin API propia ni redirecciones de servidor. */
export const IS_STATIC_EXPORT = process.env.NEXT_PUBLIC_STATIC_EXPORT === 'true';

export const company = {
  name: 'Combustibles Fiel',
  legalName: 'COMBUSTIBLES FIEL, S.L.',
  cif: 'B02223139',
  tagline: 'Distribución de gasóleo a domicilio en Madrid y Castilla-La Mancha',
  experience: 'más de 30 años',
  description:
    'Empresa familiar con más de 30 años de experiencia dedicada al transporte y venta de gasóleo. Distribuidor oficial de BP OIL España para automoción, uso agrícola y calefacción.',
  email: 'info@combustiblesfiel.com',
  phone: { display: '916 165 576', href: 'tel:+34916165576', e164: '+34916165576' },
  facebook: 'https://www.facebook.com/combustiblesfiel/',
  registeredOffice: {
    street: 'Calle San Juan, 13',
    postalCode: '02600',
    city: 'Villarrobledo',
    province: 'Albacete',
  },
} as const;

export type Location = {
  id: string;
  name: string;
  role: string;
  street: string;
  postalCode: string;
  city: string;
  province: string;
  region: string;
  phone?: { display: string; href: string; e164: string };
  hours?: { label: string; value: string }[];
  openingHoursSpec?: { days: string[]; opens: string; closes: string }[];
  mapQuery: string;
  geo: { lat: number; lng: number };
};

export const locations: Location[] = [
  {
    id: 'mostoles',
    name: 'Base de distribución en Madrid',
    role: 'Oficina comercial y distribución para la Comunidad de Madrid',
    street: 'Calle Plasencia, 55',
    postalCode: '28935',
    city: 'Móstoles',
    province: 'Madrid',
    region: 'Comunidad de Madrid',
    phone: company.phone,
    hours: [
      { label: 'Lunes a viernes', value: '09:00 – 14:00 y 16:00 – 19:00' },
      { label: 'Sábados y domingos', value: 'Cerrado' },
    ],
    openingHoursSpec: [
      { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '14:00' },
      { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '16:00', closes: '19:00' },
    ],
    mapQuery: 'Calle Plasencia 55, 28935 Móstoles, Madrid',
    geo: { lat: 40.3223, lng: -3.8649 },
  },
  {
    id: 'villarrobledo',
    name: 'Estación de servicio en Villarrobledo',
    role: 'Estación de servicio y atención en Castilla-La Mancha',
    street: 'Calle Arquímedes, 62',
    postalCode: '02600',
    city: 'Villarrobledo',
    province: 'Albacete',
    region: 'Castilla-La Mancha',
    phone: { display: '967 145 503', href: 'tel:+34967145503', e164: '+34967145503' },
    mapQuery: 'Calle Arquímedes 62, 02600 Villarrobledo, Albacete',
    geo: { lat: 39.267, lng: -2.601 },
  },
];

export const coverage = {
  madrid: {
    name: 'Comunidad de Madrid',
    note: 'Reparto desde nuestra base de Móstoles, con especial presencia en la zona oeste.',
  },
  clm: {
    name: 'Castilla-La Mancha',
    provinces: ['Toledo', 'Albacete', 'Guadalajara', 'Ciudad Real', 'Cuenca'],
    note: 'Servicio en las cinco provincias de Castilla-La Mancha, con estación propia en Villarrobledo (Albacete).',
  },
} as const;

// Datos de la flota recuperados de la web original. No se publica el número de vehículos porque no consta.
export const fleet = {
  capacityMin: '1.000',
  capacityMax: '20.000',
  facts: [
    { title: 'Flota propia', text: 'Camiones cisterna propios, sin intermediarios en el transporte.' },
    { title: 'De 1.000 a 20.000 litros', text: 'Cisternas con capacidades desde 1.000 hasta 20.000 litros, para pedidos domésticos y grandes consumos.' },
    { title: 'Contadores homologados', text: 'Contadores analógicos homologados: el litro que pide es el litro que recibe.' },
    { title: 'Menos de 24 horas', text: 'Llegamos a cualquier destino de nuestra zona de reparto en menos de 24 horas.' },
  ],
} as const;

export const mainNav = [
  { href: '/', label: 'Inicio' },
  { href: '/empresa', label: 'Empresa' },
  { href: '/servicios', label: 'Servicios' },
  { href: '/productos', label: 'Productos' },
  { href: '/flota', label: 'Nuestra flota' },
  { href: '/zonas-de-distribucion', label: 'Zonas de distribución' },
  { href: '/contacto', label: 'Contacto' },
] as const;
