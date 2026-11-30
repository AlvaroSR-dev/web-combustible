import { SITE_URL, company, locations, coverage } from '@/data/company';
import { localities } from '@/data/localities';

const postal = (l: (typeof locations)[number]) => ({
  '@type': 'PostalAddress',
  streetAddress: l.street,
  postalCode: l.postalCode,
  addressLocality: l.city,
  addressRegion: l.province,
  addressCountry: 'ES',
});

export const ORG_ID = `${SITE_URL}/#organization`;

export function organizationSchema() {
  const madrid = locations[0];
  const station = locations[1];
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      '@id': ORG_ID,
      name: company.name,
      legalName: company.legalName,
      taxID: company.cif,
      description: company.description,
      url: SITE_URL,
      logo: `${SITE_URL}/brand/logo-fiel-480.png`,
      image: `${SITE_URL}/og-image.png`,
      email: company.email,
      telephone: company.phone.e164,
      address: postal(madrid),
      geo: { '@type': 'GeoCoordinates', latitude: madrid.geo.lat, longitude: madrid.geo.lng },
      openingHoursSpecification: madrid.openingHoursSpec?.map((o) => ({
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: o.days,
        opens: o.opens,
        closes: o.closes,
      })),
      areaServed: [
        { '@type': 'AdministrativeArea', name: coverage.madrid.name },
        ...coverage.clm.provinces.map((p) => ({ '@type': 'AdministrativeArea', name: `Provincia de ${p}` })),
        ...localities.filter((l) => l.region === 'Comunidad de Madrid').map((l) => ({ '@type': 'City', name: l.name })),
      ],
      sameAs: [company.facebook],
      department: [
        {
          '@type': 'GasStation',
          name: `${company.name} – ${station.city}`,
          telephone: station.phone?.e164,
          address: postal(station),
          geo: { '@type': 'GeoCoordinates', latitude: station.geo.lat, longitude: station.geo.lng },
        },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: company.name,
      inLanguage: 'es-ES',
      publisher: { '@id': ORG_ID },
    },
  ];
}

export function serviceSchema(opts: { name: string; description: string; path: string; areaServed?: string[] }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: opts.name,
    description: opts.description,
    url: `${SITE_URL}${opts.path}`,
    provider: { '@id': ORG_ID },
    serviceType: 'Distribución de gasóleo',
    areaServed: (opts.areaServed ?? [coverage.madrid.name, coverage.clm.name]).map((name) => ({ '@type': 'Place', name })),
  };
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}
