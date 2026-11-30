import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PageHero } from '@/layouts/PageHero';
import { CtaBand } from '@/components/CtaBand';
import { JsonLd } from '@/components/JsonLd';
import { products } from '@/data/services';
import { illustrationSrc } from '@/data/media';
import { buildMetadata, absoluteUrl } from '@/lib/seo';
import { ORG_ID } from '@/lib/schema';

export const metadata = buildMetadata({
  title: 'Productos: gasóleo A, B y C, leña de encina y pellets | Combustibles Fiel',
  description:
    'Gasóleo A para automoción e industria, gasóleo B agrícola, gasóleo C de calefacción, leña de encina y pellets. Distribuidor oficial BP OIL España.',
  path: '/productos',
});

export default function ProductosPage() {
  return (
    <>
      <PageHero
        title="Nuestros productos"
        lead="Gasóleo de BP para cada uso, además de leña de encina y pellets. El gasóleo tipo A está indicado para la industria; el tipo B, para las empresas agrícolas, y el tipo C, para las calefacciones."
        eyebrow="Productos"
        crumbs={[{ label: 'Productos', href: '/productos' }]}
      />
      <section className="section">
        <div className="container space-y-8">
          {products.map((p, i) => (
            <article key={p.id} id={p.id} className="card grid scroll-mt-32 overflow-hidden md:grid-cols-2">
              <Image
                src={illustrationSrc[p.illustration]}
                alt={`Ilustración: ${p.name}`}
                width={800}
                height={500}
                className={`h-full w-full object-cover ${i % 2 ? 'md:order-2' : ''}`}
                sizes="(min-width:768px) 50vw, 100vw"
              />
              <div className="flex flex-col justify-center p-8 md:p-12">
                <p className="text-xs font-bold uppercase tracking-widest text-accent-dark">{p.use}</p>
                <h2 className="mt-2 text-3xl font-extrabold">{p.name}</h2>
                <p className="mt-4 text-lg leading-relaxed text-ink-soft">{p.description}</p>
                <Link href={p.id === 'lena-pellets' ? '/contacto#formulario' : p.href} className="btn-outline mt-8 self-start">
                  {p.id === 'lena-pellets' ? 'Consultar disponibilidad' : 'Ver el servicio'} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
      <CtaBand />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'OfferCatalog',
          name: 'Productos de Combustibles Fiel',
          url: absoluteUrl('/productos'),
          itemListElement: products.map((p) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Product', name: p.name, description: p.description },
            seller: { '@id': ORG_ID },
          })),
        }}
      />
    </>
  );
}
