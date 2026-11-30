import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CircleCheck } from 'lucide-react';
import { PageHero } from '@/layouts/PageHero';
import { ContentWithAside } from '@/layouts/ContentWithAside';
import { Sections } from '@/components/Sections';
import { Faq } from '@/components/Faq';
import { CtaBand } from '@/components/CtaBand';
import { JsonLd } from '@/components/JsonLd';
import { getService, services } from '@/data/services';
import { illustrationSrc } from '@/data/media';
import { buildMetadata } from '@/lib/seo';
import { serviceSchema } from '@/lib/schema';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props) {
  const s = getService((await params).slug);
  if (!s) return {};
  return buildMetadata({ title: s.metaTitle, description: s.metaDescription, path: s.path });
}

export default async function ServicePage({ params }: Props) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const others = services.filter((o) => o.slug !== s.slug);
  return (
    <>
      <PageHero
        title={s.h1}
        lead={s.lead}
        eyebrow={s.product}
        crumbs={[
          { label: 'Servicios', href: '/servicios' },
          { label: s.name, href: s.path },
        ]}
        image={illustrationSrc[s.illustration]}
        imageAlt={`Ilustración: ${s.name.toLowerCase()}`}
      />
      <ContentWithAside
        links={[
          ...others.map((o) => ({ href: o.path, label: o.name })),
          { href: '/producto/colaboracion-bp-oil-espana', label: 'Distribuidor oficial BP' },
          { href: '/zonas-de-distribucion', label: 'Zonas de distribución' },
        ]}
        linksTitle="Otros servicios"
      >
        <Image src={illustrationSrc[s.illustration]} alt="" width={800} height={500} className="mb-10 w-full rounded-xl2 shadow-card lg:hidden" />
        <Sections sections={s.sections} />
        <section className="mt-12 rounded-xl2 bg-mist p-6 md:p-8" aria-labelledby="para-quien">
          <h2 id="para-quien" className="text-2xl font-extrabold">
            ¿A quién va dirigido?
          </h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {s.forWho.map((w) => (
              <li key={w} className="flex items-center gap-2.5 font-medium text-navy">
                <CircleCheck className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" /> {w}
              </li>
            ))}
          </ul>
        </section>
        <p className="mt-8 text-ink-soft">
          ¿Quiere saber si llegamos a su localidad? Consulte nuestras{' '}
          <Link href="/zonas-de-distribucion" className="font-semibold text-brand hover:underline">
            zonas de distribución
          </Link>{' '}
          o vea nuestra{' '}
          <Link href="/flota" className="font-semibold text-brand hover:underline">
            flota de camiones cisterna
          </Link>
          .
        </p>
        <Faq items={s.faqs} />
      </ContentWithAside>
      <CtaBand title={`¿Necesita ${s.name.toLowerCase()}?`} />
      <JsonLd data={serviceSchema({ name: s.name, description: s.metaDescription, path: s.path })} />
    </>
  );
}
