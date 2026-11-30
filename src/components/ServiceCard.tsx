import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { Service } from '@/data/services';
import { ServiceIcon } from './icons';
import { illustrationSrc } from '@/data/media';

export function ServiceCard({ s, headingLevel = 3 }: { s: Service; headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? 'h2' : 'h3';
  return (
    <article className="card group relative flex h-full flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-lift">
      <div className="relative aspect-[16/10] overflow-hidden bg-brand-50">
        <Image
          src={illustrationSrc[s.illustration]}
          alt=""
          width={800}
          height={500}
          sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
        />
        <span className="absolute bottom-0 left-5 grid h-12 w-12 translate-y-1/2 place-items-center rounded-xl bg-navy text-white shadow-card">
          <ServiceIcon name={s.icon} className="h-6 w-6" />
        </span>
      </div>
      <div className="flex flex-1 flex-col px-5 pb-6 pt-9">
        <p className="text-xs font-bold uppercase tracking-widest text-accent-dark">{s.product}</p>
        <H className="mt-1 text-xl font-extrabold">{s.name}</H>
        <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-ink-soft">{s.short}</p>
        <Link href={s.path} className="mt-5 inline-flex items-center gap-2 font-semibold text-brand after:absolute after:inset-0 group-hover:gap-3">
          Más información<span className="sr-only"> sobre {s.name.toLowerCase()}</span> <ArrowRight className="h-4 w-4 transition-all" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
