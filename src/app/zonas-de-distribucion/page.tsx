import Link from 'next/link';
import { ArrowRight, MapPin, Phone } from 'lucide-react';
import { PageHero } from '@/layouts/PageHero';
import { CoverageMap } from '@/components/CoverageMap';
import { CtaBand } from '@/components/CtaBand';
import { localities, kmFromBase } from '@/data/localities';
import { company, coverage, locations } from '@/data/company';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Zonas de distribución de gasóleo: Madrid y Castilla-La Mancha',
  description:
    'Gasóleo a domicilio en la Comunidad de Madrid (Brunete, Majadahonda, Boadilla, Pozuelo, Villaviciosa de Odón, Sevilla la Nueva) y en Toledo, Albacete, Guadalajara, Ciudad Real y Cuenca.',
  path: '/zonas-de-distribucion',
});

export default function ZonasPage() {
  const madrid = localities.filter((l) => l.region === 'Comunidad de Madrid');
  const station = locations[1];
  return (
    <>
      <PageHero
        title="Zonas de distribución de gasóleo"
        lead="Llevamos gasóleo a domicilio en la Comunidad de Madrid y en las cinco provincias de Castilla-La Mancha. Llegamos a cualquier destino de nuestra zona en menos de 24 horas."
        eyebrow="Cobertura"
        crumbs={[{ label: 'Zonas de distribución', href: '/zonas-de-distribucion' }]}
      />
      <section className="section">
        <div className="container grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-center">
          <div>
            <p className="eyebrow">Mapa de cobertura</p>
            <h2 className="h2">Dónde repartimos</h2>
            <p className="lead mt-4">
              Desde nuestra base de Móstoles atendemos la Comunidad de Madrid, con páginas específicas para las localidades del oeste. Desde
              Villarrobledo cubrimos Castilla-La Mancha.
            </p>
            <p className="mt-4 text-ink-soft">Pulse en cualquier punto del mapa para ver la información de esa zona.</p>
          </div>
          <CoverageMap />
        </div>
      </section>

      <section id="madrid" className="section scroll-mt-28 bg-mist pt-0 md:pt-0" aria-labelledby="madrid-title">
        <div className="container pt-16 md:pt-20">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow">Comunidad de Madrid</p>
              <h2 id="madrid-title" className="h2">
                Gasóleo a domicilio en Madrid
              </h2>
              <p className="lead mt-4">{coverage.madrid.note}</p>
            </div>
            <div className="card p-5 text-sm">
              <p className="font-bold text-navy">{locations[0].name}</p>
              <p className="text-ink-soft">
                {locations[0].street}, {locations[0].postalCode} {locations[0].city}
              </p>
              <a href={company.phone.href} className="mt-2 inline-flex items-center gap-2 font-semibold text-brand">
                <Phone className="h-4 w-4" aria-hidden="true" /> {company.phone.display}
              </a>
            </div>
          </div>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {madrid.map((l) => (
              <li key={l.slug}>
                <Link href={l.path} className="card group flex h-full flex-col p-6 transition hover:-translate-y-1 hover:shadow-lift">
                  <span className="flex items-center gap-2 text-sm font-semibold text-accent-dark">
                    <MapPin className="h-4 w-4" aria-hidden="true" /> {l.province} · {kmFromBase(l.geo)} km de Móstoles
                  </span>
                  <span className="mt-2 font-display text-xl font-extrabold text-navy">{l.name}</span>
                  <span className="mt-2 flex-1 text-sm text-ink-soft">{l.focus}</span>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand group-hover:gap-3">
                    Gasóleo en {l.name} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-ink-soft">
            ¿Su localidad no aparece? También repartimos en otros municipios de la Comunidad de Madrid.{' '}
            <Link href="/contacto#formulario" className="font-semibold text-brand hover:underline">
              Consúltenos
            </Link>
            .
          </p>
        </div>
      </section>

      <section id="castilla-la-mancha" className="section scroll-mt-28" aria-labelledby="clm-title">
        <div className="container grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="eyebrow">Castilla-La Mancha</p>
            <h2 id="clm-title" className="h2">
              Distribución de gasóleo en Castilla-La Mancha
            </h2>
            <p className="lead mt-4">{coverage.clm.note}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {coverage.clm.provinces.map((p) => (
                <li key={p} className="rounded-full bg-brand-100 px-4 py-2 text-sm font-semibold text-navy">
                  {p}
                </li>
              ))}
            </ul>
            <Link href="/gasoleo-a-domicilio-albacete" className="btn-secondary mt-8">
              Gasóleo en Albacete <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="card p-6">
            <h3 className="text-lg font-bold">{station.name}</h3>
            <p className="mt-2 text-ink-soft">
              {station.street}, {station.postalCode} {station.city} ({station.province})
            </p>
            {station.phone && (
              <a href={station.phone.href} className="mt-3 inline-flex items-center gap-2 font-semibold text-brand">
                <Phone className="h-4 w-4" aria-hidden="true" /> {station.phone.display}
              </a>
            )}
            <p className="mt-4 text-sm text-ink-mute">
              Domicilio social: {company.registeredOffice.street}, {company.registeredOffice.postalCode} {company.registeredOffice.city}.
            </p>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
