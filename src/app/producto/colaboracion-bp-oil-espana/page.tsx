import Link from 'next/link';
import { BadgeCheck } from 'lucide-react';
import { PageHero } from '@/layouts/PageHero';
import { BpSeal } from '@/components/Logo';
import { ContentWithAside } from '@/layouts/ContentWithAside';
import { CtaBand } from '@/components/CtaBand';
import { buildMetadata } from '@/lib/seo';

// URL original conservada: /producto/colaboracion-bp-oil-espana
export const metadata = buildMetadata({
  title: 'Distribuidor Oficial BP OIL España - Combustibles Fiel',
  description:
    'Combustibles Fiel forma parte de la red de distribuidores oficiales de BP OIL España: gasóleo BP para automoción, uso agrícola y calefacción.',
  path: '/producto/colaboracion-bp-oil-espana',
});

export default function BpPage() {
  return (
    <>
      <PageHero
        title="Distribuidor oficial de BP OIL España"
        lead="Nos incorporamos a la red de distribuidores oficiales de BP OIL España para ofrecer en nuestra zona un mejor servicio y nuevos productos."
        eyebrow="Colaboración BP"
        crumbs={[
          { label: 'Servicios', href: '/servicios' },
          { label: 'Distribuidor oficial BP', href: '/producto/colaboracion-bp-oil-espana' },
        ]}
      >
        <div className="mt-8 inline-flex rounded-2xl bg-white px-5 py-3">
          <BpSeal size="lg" />
        </div>
      </PageHero>
      <ContentWithAside
        links={[
          { href: '/productos', label: 'Nuestros productos' },
          { href: '/servicios/gasoleo-calefaccion', label: 'Gasóleo para calefacción' },
          { href: '/servicios/gasoleo-agricola', label: 'Gasóleo agrícola' },
          { href: '/servicios/gasoleo-automocion', label: 'Gasóleo para automoción' },
        ]}
      >
        <div className="prose-fiel">
          <h2>Qué significa ser distribuidor oficial</h2>
          <p>
            Combustibles Fiel forma parte de la red de distribuidores oficiales de BP OIL España. Distribuimos productos de BP Oil para todo
            tipo de vehículos y usos: automoción, agrícola y calefacción.
          </p>
          <p>
            Para nuestros clientes, esto significa recibir gasóleo de una marca reconocida con el servicio cercano de una empresa familiar: el
            pedido, el transporte y la entrega los hacemos nosotros, con nuestra propia flota.
          </p>
          <h2>Productos BP que distribuimos</h2>
        </div>
        <ul className="mb-10 grid gap-4 sm:grid-cols-3">
          {[
            ['Gasóleo A', 'Automoción e industria', '/servicios/gasoleo-automocion'],
            ['Gasóleo B', 'Uso agrícola', '/servicios/gasoleo-agricola'],
            ['Gasóleo C', 'Calefacción', '/servicios/gasoleo-calefaccion'],
          ].map(([n, u, h]) => (
            <li key={n}>
              <Link href={h} className="card block h-full p-5 transition hover:-translate-y-1 hover:shadow-lift">
                <BadgeCheck className="h-7 w-7 text-accent" aria-hidden="true" />
                <span className="mt-3 block font-display text-lg font-extrabold text-navy">{n}</span>
                <span className="text-sm text-ink-soft">{u}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="prose-fiel">
          <h2>Dónde lo distribuimos</h2>
          <p>
            Llevamos los productos de BP a domicilio en la Comunidad de Madrid y en las provincias de Toledo, Albacete, Guadalajara, Ciudad Real
            y Cuenca. Consulte las <Link href="/zonas-de-distribucion">zonas de distribución</Link>.
          </p>
        </div>
        <p className="mt-10 rounded-lg bg-mist p-4 text-sm text-ink-mute">
          BP y BP OIL España son marcas de sus respectivos titulares. Combustibles Fiel, S.L. es una empresa independiente que forma parte de
          su red de distribuidores oficiales.
        </p>
      </ContentWithAside>
      <CtaBand />
    </>
  );
}
