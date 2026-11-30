import Image from 'next/image';
import Link from 'next/link';
import { Building2, Fuel, MapPin, Truck } from 'lucide-react';
import { PageHero } from '@/layouts/PageHero';
import { ContentWithAside } from '@/layouts/ContentWithAside';
import { CtaBand } from '@/components/CtaBand';
import { company, locations } from '@/data/company';
import { media } from '@/data/media';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Empresa: más de 30 años distribuyendo gasóleo | Combustibles Fiel',
  description:
    'Combustibles Fiel es una empresa familiar con más de 30 años en el transporte y venta de gasóleo. Distribuidor oficial BP OIL España en Madrid y Castilla-La Mancha.',
  path: '/empresa',
});

const pillars = [
  { icon: Fuel, title: 'Gasóleo A, B y C', text: 'Automoción e industria, uso agrícola y calefacción.' },
  { icon: Truck, title: 'Flota propia', text: 'Camiones cisterna de 1.000 a 20.000 litros con contadores homologados.' },
  { icon: Building2, title: 'Distribuidor oficial BP', text: 'Parte de la red de distribuidores oficiales de BP OIL España.' },
  { icon: MapPin, title: 'Dos sedes', text: 'Móstoles (Madrid) y Villarrobledo (Albacete).' },
];

export default function EmpresaPage() {
  return (
    <>
      <PageHero
        title="Una empresa familiar al servicio de su suministro"
        lead={`${company.legalName} es una empresa familiar con ${company.experience} de experiencia en el sector, dedicada al transporte y venta de gasóleo.`}
        eyebrow="Empresa"
        crumbs={[{ label: 'Empresa', href: '/empresa' }]}
        image={media.company}
        imageAlt="Ilustración de la base de Combustibles Fiel"
      />
      <ContentWithAside
        links={[
          { href: '/servicios', label: 'Nuestros servicios' },
          { href: '/flota', label: 'Nuestra flota' },
          { href: '/producto/colaboracion-bp-oil-espana', label: 'Distribuidor oficial BP' },
          { href: '/zonas-de-distribucion', label: 'Zonas de distribución' },
        ]}
      >
        <div className="prose-fiel">
          <h2>Quiénes somos</h2>
          <p>
            Somos una empresa familiar con {company.experience} de experiencia en el sector de los combustibles. Nuestra actividad es el
            transporte y la venta de gasóleo: lo llevamos con nuestros propios camiones hasta el depósito de cada cliente.
          </p>
          <p>
            Como distribuidores oficiales de BP Oil, suministramos gasóleo para todo tipo de vehículos y usos: automoción, agrícola y
            calefacción. Además, ofrecemos leña de encina y pellets.
          </p>
          <h2>Especialistas en distribución de combustibles</h2>
          <p>
            El suministro y la distribución de gasóleo de calefacción a domicilio es una de nuestras actividades principales. También atendemos
            a explotaciones agrícolas, a empresas con flota de vehículos y a la industria.
          </p>
          <h2>Capacidad de suministro</h2>
          <p>
            Contamos con una flota propia de camiones cisterna con contadores analógicos homologados y capacidades desde 1.000 hasta 20.000
            litros. Con ella llegamos a cualquier destino de nuestra zona de reparto en menos de 24 horas.
          </p>
          <h2>Dónde estamos</h2>
          <p>
            Trabajamos en la Comunidad de Madrid y en Castilla-La Mancha (Toledo, Albacete, Guadalajara, Ciudad Real y Cuenca). Nuestro
            domicilio social está en {company.registeredOffice.street}, {company.registeredOffice.postalCode} {company.registeredOffice.city} (
            {company.registeredOffice.province}).
          </p>
        </div>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {locations.map((l) => (
            <li key={l.id} className="card p-5">
              <h3 className="text-lg font-bold">{l.name}</h3>
              <p className="mt-1 text-sm text-ink-soft">{l.role}</p>
              <p className="mt-3 text-ink">
                {l.street}, {l.postalCode} {l.city}
              </p>
            </li>
          ))}
        </ul>
        <h2 className="mb-6 mt-14 text-2xl font-extrabold md:text-3xl">Nuestros pilares</h2>
        <ul className="grid gap-5 sm:grid-cols-2">
          {pillars.map((p) => (
            <li key={p.title} className="flex gap-4 rounded-xl2 bg-mist p-5">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-white text-brand shadow-card">
                <p.icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <span>
                <span className="block font-display font-bold text-navy">{p.title}</span>
                <span className="text-sm text-ink-soft">{p.text}</span>
              </span>
            </li>
          ))}
        </ul>
        <Image src={media.fleet} alt="Ilustración de camiones cisterna de la flota" width={1000} height={520} className="mt-12 w-full rounded-xl2 shadow-card" />
        <p className="mt-8 text-ink-soft">
          ¿Quiere trabajar con nosotros o hacernos un pedido?{' '}
          <Link href="/contacto" className="font-semibold text-brand hover:underline">
            Contacte con nosotros
          </Link>
          .
        </p>
      </ContentWithAside>
      <CtaBand />
    </>
  );
}
