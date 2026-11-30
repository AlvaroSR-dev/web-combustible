import Link from 'next/link';
import { MapPin, Navigation } from 'lucide-react';
import { PageHero } from './PageHero';
import { ContentWithAside } from './ContentWithAside';
import { Sections } from '@/components/Sections';
import { Faq } from '@/components/Faq';
import { CtaBand } from '@/components/CtaBand';
import { ContactForm } from '@/components/ContactForm';
import { JsonLd } from '@/components/JsonLd';
import { getLocality, kmFromBase, type Locality } from '@/data/localities';
import { services } from '@/data/services';
import { locations } from '@/data/company';
import { serviceSchema } from '@/lib/schema';

/** Plantilla de las páginas SEO locales. El texto de cada localidad viene de data/localities.ts. */
export function LocalityPage({ l }: { l: Locality }) {
  const isMadrid = l.region === 'Comunidad de Madrid';
  const km = kmFromBase(l.geo);
  const nearby = l.nearby.map(getLocality).filter(Boolean) as Locality[];
  const station = locations[1];
  return (
    <>
      <PageHero
        title={l.h1}
        lead={l.lead}
        eyebrow={`${l.region} · ${l.focus}`}
        crumbs={[
          { label: 'Zonas de distribución', href: '/zonas-de-distribucion' },
          { label: l.name, href: l.path },
        ]}
      />
      <section className="border-b border-navy/[0.06] bg-mist">
        <div className="container flex flex-col gap-4 py-6 text-sm sm:flex-row sm:flex-wrap sm:items-center sm:gap-8">
          <p className="flex items-center gap-2 font-medium text-navy">
            <MapPin className="h-5 w-5 text-accent" aria-hidden="true" />
            {isMadrid ? `Servicio desde nuestra base de Móstoles` : `Estación de servicio en ${station.street}, ${station.city}`}
          </p>
          {isMadrid && (
            <p className="flex items-center gap-2 font-medium text-navy">
              <Navigation className="h-5 w-5 text-accent" aria-hidden="true" />
              {km <= 2 ? 'En el mismo municipio que nuestra base' : `A unos ${km} km en línea recta de nuestra base`}
            </p>
          )}
          <p className="font-medium text-navy">Entrega en menos de 24 horas</p>
        </div>
      </section>
      <ContentWithAside
        links={[
          ...services.map((s) => ({ href: s.path, label: s.name })),
          { href: '/flota', label: 'Nuestra flota' },
        ]}
        linksTitle="Nuestros servicios"
      >
        <Sections sections={l.sections} />
        <Faq items={l.faqs} title={`Preguntas frecuentes en ${l.name}`} />
        {nearby.length > 0 && (
          <section className="mt-14" aria-labelledby="cerca">
            <h2 id="cerca" className="mb-4 text-2xl font-extrabold">
              También repartimos cerca de {l.name}
            </h2>
            <ul className="flex flex-wrap gap-2">
              {nearby.map((n) => (
                <li key={n.slug}>
                  <Link href={n.path} className="inline-flex rounded-full border border-navy/10 bg-white px-4 py-2 text-sm font-semibold text-navy transition hover:border-brand hover:text-brand">
                    Gasóleo en {n.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/zonas-de-distribucion" className="inline-flex rounded-full bg-brand-100 px-4 py-2 text-sm font-semibold text-brand">
                  Ver todas las zonas
                </Link>
              </li>
            </ul>
          </section>
        )}
        <section className="mt-14 scroll-mt-32" id="formulario" aria-labelledby="pedido">
          <h2 id="pedido" className="mb-6 text-2xl font-extrabold md:text-3xl">
            Pida su gasóleo en {l.name}
          </h2>
          <ContactForm defaultLocality={l.name} />
        </section>
      </ContentWithAside>
      <CtaBand title={`¿Necesita gasóleo en ${l.name}?`} />
      <JsonLd data={serviceSchema({ name: `Distribución de gasóleo en ${l.name}`, description: l.metaDescription, path: l.path, areaServed: [l.name] })} />
    </>
  );
}
