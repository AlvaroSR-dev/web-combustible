import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PageHero } from '@/layouts/PageHero';
import { ServiceCard } from '@/components/ServiceCard';
import { CtaBand } from '@/components/CtaBand';
import { JsonLd } from '@/components/JsonLd';
import { services } from '@/data/services';
import { buildMetadata, absoluteUrl } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Servicios de distribución de gasóleo | Combustibles Fiel',
  description:
    'Gasóleo de calefacción, automoción y agrícola a domicilio, y suministro a empresas e industria en Madrid y Castilla-La Mancha. Distribuidor oficial BP.',
  path: '/servicios',
});

export default function ServiciosPage() {
  return (
    <>
      <PageHero
        title="Servicios de distribución de gasóleo"
        lead="Distribuimos productos de BP Oil para todo tipo de vehículos y usos: automoción, agrícola y calefacción, para particulares, profesionales y empresas."
        crumbs={[{ label: 'Servicios', href: '/servicios' }]}
        eyebrow="Lo que hacemos"
      />
      <section className="section bg-mist">
        <div className="container">
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <li key={s.slug}>
                <ServiceCard s={s} headingLevel={2} />
              </li>
            ))}
          </ul>
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            <div className="card p-8">
              <h2 className="text-2xl font-extrabold">Suministro para maquinaria y transporte</h2>
              <p className="mt-3 leading-relaxed text-ink-soft">
                Llevamos gasóleo A a los depósitos de empresas de transporte, obras y centros de trabajo, y gasóleo B a la maquinaria agrícola
                autorizada. Tenemos cisternas de 1.000 a 20.000 litros.
              </p>
              <Link href="/servicios/suministro-empresas" className="mt-5 inline-flex items-center gap-2 font-semibold text-brand hover:gap-3">
                Suministro a empresas <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="card p-8">
              <h2 className="text-2xl font-extrabold">Leña de encina y pellets</h2>
              <p className="mt-3 leading-relaxed text-ink-soft">
                Además del gasóleo, suministramos leña de encina y pellets para estufas, chimeneas y calderas de biomasa.
              </p>
              <Link href="/productos#lena-pellets" className="mt-5 inline-flex items-center gap-2 font-semibold text-brand hover:gap-3">
                Ver productos <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
      <CtaBand />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          itemListElement: services.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: s.name, url: absoluteUrl(s.path) })),
        }}
      />
    </>
  );
}
