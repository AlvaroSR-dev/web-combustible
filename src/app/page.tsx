import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  BadgeCheck,
  CalendarClock,
  CircleCheck,
  Gauge,
  Handshake,
  MapPinned,
  Timer,
  Truck,
  Users,
} from 'lucide-react';
import { ServiceCard } from '@/components/ServiceCard';
import { Reveal } from '@/components/Reveal';
import { CoverageMap } from '@/components/CoverageMap';
import { CtaBand } from '@/components/CtaBand';
import { ContactForm } from '@/components/ContactForm';
import { ContactDetails } from '@/components/ContactDetails';
import { MapEmbed } from '@/components/MapEmbed';
import { services, products } from '@/data/services';
import { localities } from '@/data/localities';
import { company, coverage, fleet, locations } from '@/data/company';
import { media, illustrationSrc } from '@/data/media';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Gasóleo a domicilio en Madrid y Castilla-La Mancha | Combustibles Fiel',
  description:
    'Distribución de gasóleo de calefacción, agrícola y automoción a domicilio. Distribuidor oficial BP OIL España con flota propia de cisternas. Tel. 916 165 576.',
  path: '/',
});

const stats = [
  { value: '+30', label: 'años de experiencia' },
  { value: '1.000–20.000', label: 'litros por cisterna' },
  { value: '< 24 h', label: 'para llegar a cualquier destino' },
  { value: '6', label: 'provincias de servicio' },
];

const advantages = [
  { icon: Users, title: 'Empresa familiar', text: `${company.experience[0].toUpperCase()}${company.experience.slice(1)} dedicados al transporte y venta de gasóleo.` },
  { icon: Award, title: 'Producto BP', text: 'Distribuidor oficial de BP OIL España para automoción, uso agrícola y calefacción.' },
  { icon: Truck, title: 'Flota propia', text: 'Camiones cisterna propios, de 1.000 a 20.000 litros.' },
  { icon: Gauge, title: 'Contadores homologados', text: 'Contadores analógicos homologados en todas las cisternas.' },
  { icon: Timer, title: 'Rapidez', text: 'Llegamos a cualquier destino de nuestra zona en menos de 24 horas.' },
  { icon: CalendarClock, title: 'Horarios flexibles', text: 'Le entregamos el gasóleo cuando mejor le venga.' },
  { icon: Handshake, title: 'Particulares y empresas', text: 'Atendemos viviendas, explotaciones agrícolas, flotas e industria.' },
  { icon: MapPinned, title: 'Dos comunidades', text: 'Comunidad de Madrid y las cinco provincias de Castilla-La Mancha.' },
];

export default function HomePage() {
  const woodProduct = products.find((p) => p.id === 'lena-pellets')!;
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-navy text-white">
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(42,125,191,.45),transparent_55%)]" />
        <div aria-hidden="true" className="absolute inset-0 opacity-[0.05] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:56px_56px]" />
        <div className="container relative grid items-center gap-10 pb-10 pt-12 md:pt-16 lg:grid-cols-[1.05fr_1fr] lg:pb-16 lg:pt-20">
          <div className="animate-fade-up">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-semibold text-white/90">
              <BadgeCheck className="h-4 w-4 text-accent" aria-hidden="true" /> Distribuidor oficial BP OIL España
            </p>
            <h1 className="mt-6 text-[2.4rem] font-extrabold leading-[1.05] text-white sm:text-5xl lg:text-[3.6rem]">
              Su gasóleo a domicilio, <span className="text-sky-300">siempre en buenas manos</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80 md:text-xl">
              Distribución de gasóleo para particulares, empresas y profesionales en Madrid y Castilla-La Mancha. Calidad, experiencia y
              compromiso en cada suministro.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/contacto#formulario" className="btn-primary">
                Solicitar información <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
              <Link href="/servicios" className="btn-ghost-light">
                Conocer nuestros servicios
              </Link>
            </div>
          </div>
          <div className="relative animate-fade-up [animation-delay:150ms]">
            <Image
              src={media.hero}
              alt="Camión cisterna de Combustibles Fiel en ruta de reparto"
              width={940}
              height={440}
              priority
              sizes="(min-width:1024px) 50vw, 100vw"
              className="w-full"
            />
          </div>
        </div>
        <div className="relative border-t border-white/10 bg-navy-900/60">
          <dl className="container grid grid-cols-2 gap-y-6 py-7 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="border-l-2 border-accent pl-4">
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <span className="block font-display text-2xl font-extrabold text-white md:text-3xl">{s.value}</span>
                  <span className="text-sm text-white/70">{s.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* EMPRESA */}
      <section className="section" aria-labelledby="empresa-title">
        <div className="container grid items-center gap-12 lg:grid-cols-2">
          <Reveal className="relative">
            <Image src={media.company} alt="Ilustración de la base de Combustibles Fiel con un camión cisterna" width={800} height={560} className="w-full rounded-xl2 shadow-card" sizes="(min-width:1024px) 50vw, 100vw" />
            <div className="absolute -bottom-6 right-4 rounded-xl2 bg-accent-dark px-6 py-4 text-white shadow-lift md:right-8">
              <span className="block font-display text-3xl font-extrabold">+30</span>
              <span className="text-sm font-medium">años de experiencia</span>
            </div>
          </Reveal>
          <Reveal>
            <p className="eyebrow">Quiénes somos</p>
            <h2 id="empresa-title" className="h2">
              Una empresa familiar especializada en la distribución de gasóleo
            </h2>
            <p className="lead mt-5">
              {company.legalName} es una empresa familiar con {company.experience} de experiencia en el sector, dedicada al transporte y venta
              de gasóleo.
            </p>
            <p className="mt-4 leading-relaxed text-ink-soft">
              Como distribuidores oficiales de BP Oil, suministramos gasóleo para todo tipo de vehículos y usos: automoción, agrícola y
              calefacción. Trabajamos en la Comunidad de Madrid desde nuestra base de Móstoles y en Castilla-La Mancha desde Villarrobledo
              (Albacete), donde tenemos nuestro domicilio social y una estación de servicio.
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {['Flota propia de camiones cisterna', 'Contadores homologados', 'Gasóleo A, B y C', 'Leña de encina y pellets'].map((t) => (
                <li key={t} className="flex items-center gap-2.5 font-medium text-navy">
                  <CircleCheck className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" /> {t}
                </li>
              ))}
            </ul>
            <Link href="/empresa" className="btn-outline mt-8">
              Conozca la empresa <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* SERVICIOS */}
      <section className="section bg-mist" aria-labelledby="servicios-title">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Servicios</p>
            <h2 id="servicios-title" className="h2">
              Gasóleo para cada necesidad
            </h2>
            <p className="lead mt-4">El gasóleo tipo A está indicado para la industria; el tipo B, para las empresas agrícolas, y el tipo C, para las calefacciones.</p>
          </div>
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s, i) => (
              <Reveal as="li" key={s.slug} delay={i * 80}>
                <ServiceCard s={s} />
              </Reveal>
            ))}
          </ul>
          <Reveal className="card mt-6 flex flex-col items-center gap-6 overflow-hidden p-0 md:flex-row">
            <Image src={illustrationSrc.wood} alt="" width={800} height={500} className="h-48 w-full object-cover md:h-40 md:w-72" />
            <div className="flex flex-1 flex-col gap-4 px-6 pb-6 md:flex-row md:items-center md:justify-between md:py-6 md:pl-0">
              <div>
                <h3 className="text-xl font-extrabold">{woodProduct.name}</h3>
                <p className="mt-1 text-ink-soft">{woodProduct.description}</p>
              </div>
              <Link href="/productos" className="btn-outline shrink-0">
                Ver productos <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* BP */}
      <section className="section" aria-labelledby="bp-title">
        <div className="container">
          <Reveal className="relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-brand-50 to-white p-8 ring-1 ring-navy/[0.06] md:p-14">
            <div aria-hidden="true" className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/10" />
            <div className="relative grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
              <div>
                <p className="eyebrow">Distribuidor oficial</p>
                <h2 id="bp-title" className="h2">
                  Distribuidor oficial de BP OIL España
                </h2>
                <p className="lead mt-5">
                  Formamos parte de la red de distribuidores oficiales de BP OIL España. Así podemos ofrecer en nuestra zona un mejor servicio y
                  nuevos productos.
                </p>
                <Link href="/producto/colaboracion-bp-oil-espana" className="btn-blue mt-8">
                  Más sobre la colaboración con BP <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
              <ul className="grid gap-4">
                {[
                  ['Automoción', 'Gasóleo A para vehículos e industria'],
                  ['Agrícola', 'Gasóleo B para explotaciones agrícolas'],
                  ['Calefacción', 'Gasóleo C para viviendas y locales'],
                ].map(([t, d]) => (
                  <li key={t} className="flex items-center gap-4 rounded-xl bg-white p-4 shadow-card">
                    <BadgeCheck className="h-8 w-8 shrink-0 text-accent" aria-hidden="true" />
                    <span>
                      <span className="block font-display font-bold text-navy">{t}</span>
                      <span className="text-sm text-ink-soft">{d}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FLOTA */}
      <section className="section bg-navy text-white" aria-labelledby="flota-title">
        <div className="container grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow-light">Nuestra flota</p>
            <h2 id="flota-title" className="h2 text-white">
              Camiones cisterna propios, de 1.000 a 20.000 litros
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-white/80">
              Nuestra flota nos permite atender desde el depósito de una vivienda hasta los grandes consumos de la industria y el campo, sin
              depender de terceros.
            </p>
            <dl className="mt-8 grid gap-5 sm:grid-cols-2">
              {fleet.facts.map((f) => (
                <div key={f.title} className="rounded-xl border border-white/10 bg-white/[0.04] p-5">
                  <dt className="font-display text-lg font-bold text-white">{f.title}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-white/70">{f.text}</dd>
                </div>
              ))}
            </dl>
            <Link href="/flota" className="btn-ghost-light mt-8">
              Ver nuestra flota <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
          <Reveal>
            <Image src={media.fleet} alt="Ilustración de dos camiones cisterna de distinta capacidad" width={1000} height={520} className="w-full rounded-xl2 shadow-lift" sizes="(min-width:1024px) 50vw, 100vw" />
          </Reveal>
        </div>
      </section>

      {/* VENTAJAS */}
      <section className="section" aria-labelledby="ventajas-title">
        <div className="container">
          <div className="max-w-2xl">
            <p className="eyebrow">Por qué elegirnos</p>
            <h2 id="ventajas-title" className="h2">
              Lo que nos diferencia
            </h2>
          </div>
          <ul className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {advantages.map((a, i) => (
              <Reveal as="li" key={a.title} delay={(i % 4) * 70}>
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-100 text-brand">
                  <a.icon className="h-7 w-7" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-bold">{a.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-soft">{a.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ZONAS */}
      <section className="section bg-mist" aria-labelledby="zonas-title">
        <div className="container grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:items-start">
          <div>
            <p className="eyebrow">Zonas de distribución</p>
            <h2 id="zonas-title" className="h2">
              Madrid y Castilla-La Mancha
            </h2>
            <p className="lead mt-5">{coverage.madrid.note}</p>
            <h3 className="mt-8 font-display text-sm font-bold uppercase tracking-widest text-ink-mute">Gasóleo a domicilio en</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {localities.map((l) => (
                <li key={l.slug}>
                  <Link href={l.path} className="inline-flex rounded-full border border-navy/10 bg-white px-4 py-2 text-sm font-semibold text-navy transition hover:border-brand hover:text-brand">
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
            <h3 className="mt-8 font-display text-sm font-bold uppercase tracking-widest text-ink-mute">Castilla-La Mancha</h3>
            <p className="mt-3 text-ink-soft">{coverage.clm.note}</p>
            <Link href="/zonas-de-distribucion" className="btn-outline mt-8">
              Todas las zonas <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <CoverageMap />
        </div>
      </section>

      <CtaBand />

      {/* CONTACTO */}
      <section className="section" aria-labelledby="contacto-title" id="contacto">
        <div className="container grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <p className="eyebrow">Contacto</p>
            <h2 id="contacto-title" className="h2">
              Pida su gasóleo
            </h2>
            <p className="lead mt-4 mb-8">Llámenos en horario de oficina o envíenos el formulario y le responderemos con precio y fecha de entrega.</p>
            <ContactDetails compact />
            <div className="mt-6">
              <MapEmbed query={locations[0].mapQuery} title="Ubicación de Combustibles Fiel en Móstoles" />
            </div>
          </div>
          <div>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
