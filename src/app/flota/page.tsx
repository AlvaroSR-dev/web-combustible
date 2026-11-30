import Image from 'next/image';
import Link from 'next/link';
import { Gauge, ShieldCheck, Timer, Truck } from 'lucide-react';
import { PageHero } from '@/layouts/PageHero';
import { ContentWithAside } from '@/layouts/ContentWithAside';
import { CtaBand } from '@/components/CtaBand';
import { fleet } from '@/data/company';
import { media } from '@/data/media';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Nuestra flota de camiones cisterna | Combustibles Fiel',
  description:
    'Flota propia de camiones cisterna de 1.000 a 20.000 litros con contadores analógicos homologados. Llegamos a cualquier destino en menos de 24 horas.',
  path: '/flota',
});

const icons = [Truck, ShieldCheck, Gauge, Timer];

export default function FlotaPage() {
  return (
    <>
      <PageHero
        title="Nuestra flota de camiones cisterna"
        lead="Disponemos de una flota propia de camiones cisterna con contadores analógicos homologados y capacidades desde 1.000 litros hasta 20.000."
        eyebrow="Capacidad logística"
        crumbs={[{ label: 'Nuestra flota', href: '/flota' }]}
        image={media.fleet}
        imageAlt="Ilustración de camiones cisterna de distinta capacidad"
      />
      <section className="border-b border-navy/[0.06] bg-mist">
        <dl className="container grid gap-6 py-10 sm:grid-cols-2 lg:grid-cols-4">
          {fleet.facts.map((f, i) => {
            const Icon = icons[i];
            return (
              <div key={f.title} className="flex gap-4">
                <Icon className="h-8 w-8 shrink-0 text-brand" aria-hidden="true" />
                <div>
                  <dt className="font-display text-lg font-extrabold text-navy">{f.title}</dt>
                  <dd className="mt-1 text-sm text-ink-soft">{f.text}</dd>
                </div>
              </div>
            );
          })}
        </dl>
      </section>
      <ContentWithAside
        links={[
          { href: '/servicios/gasoleo-calefaccion', label: 'Gasóleo para calefacción' },
          { href: '/servicios/suministro-empresas', label: 'Suministro a empresas' },
          { href: '/zonas-de-distribucion', label: 'Zonas de distribución' },
        ]}
      >
        <div className="prose-fiel">
          <h2>Transporte propio, sin intermediarios</h2>
          <p>
            Todo el gasóleo que vendemos lo transportamos nosotros. Tener flota propia nos permite controlar los plazos, planificar las rutas
            según las necesidades de cada cliente y responder con rapidez: llegamos a cualquier destino de nuestra zona de reparto en menos de
            24 horas.
          </p>
          <h2>Una cisterna para cada pedido</h2>
          <p>
            Nuestras cisternas van desde {fleet.capacityMin} hasta {fleet.capacityMax} litros. Los vehículos más pequeños entran con facilidad en
            calles estrechas y urbanizaciones, y los de mayor capacidad atienden los grandes consumos de comunidades, explotaciones agrícolas e
            industria.
          </p>
          <h2>Contadores analógicos homologados</h2>
          <p>
            Cada camión lleva un contador analógico homologado que mide los litros que se descargan en su depósito. Así sabe exactamente cuánto
            gasóleo ha recibido.
          </p>
        </div>
        <Image src={media.hero} alt="Ilustración de un camión cisterna de Combustibles Fiel en carretera" width={940} height={440} className="mt-10 w-full rounded-xl2 bg-navy shadow-card" />
        <p className="mt-8 text-ink-soft">
          ¿Tiene dudas sobre el acceso a su depósito?{' '}
          <Link href="/contacto#formulario" className="font-semibold text-brand hover:underline">
            Cuéntenoslo al hacer su pedido
          </Link>{' '}
          y elegiremos el camión adecuado.
        </p>
      </ContentWithAside>
      <CtaBand />
    </>
  );
}
