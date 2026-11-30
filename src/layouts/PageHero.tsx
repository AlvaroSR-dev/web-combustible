import Image from 'next/image';
import type { ReactNode } from 'react';
import { Breadcrumbs, type Crumb } from '@/components/Breadcrumbs';

/** Cabecera de las páginas interiores: H1 único, entradilla, migas e ilustración opcional. */
export function PageHero({
  title,
  lead,
  crumbs,
  eyebrow,
  image,
  imageAlt = '',
  children,
}: {
  title: string;
  lead?: string;
  crumbs: Crumb[];
  eyebrow?: string;
  image?: string;
  imageAlt?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <div aria-hidden="true" className="absolute inset-0 opacity-[0.06] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:48px_48px]" />
      <div aria-hidden="true" className="absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-brand/40 blur-3xl" />
      <div className={`container relative grid items-center gap-10 py-12 md:py-16 ${image ? 'lg:grid-cols-[1.15fr_1fr]' : ''}`}>
        <div className="animate-fade-up">
          <Breadcrumbs items={crumbs} light />
          {eyebrow && <p className="eyebrow-light mt-8">{eyebrow}</p>}
          <h1 className={`${eyebrow ? '' : 'mt-8'} max-w-3xl text-[2.1rem] font-extrabold leading-[1.1] text-white md:text-5xl`}>{title}</h1>
          {lead && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/80">{lead}</p>}
          {children}
        </div>
        {image && (
          <div className="relative hidden lg:block">
            <Image src={image} alt={imageAlt} width={800} height={500} priority className="w-full rounded-xl2 shadow-lift ring-1 ring-white/10" />
          </div>
        )}
      </div>
    </section>
  );
}
