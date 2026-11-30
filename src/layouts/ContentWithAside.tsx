import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowRight, Phone, Send } from 'lucide-react';
import { company } from '@/data/company';

export type AsideLink = { href: string; label: string };

/** Contenido principal con columna lateral de contacto rápido y enlaces internos. */
export function ContentWithAside({ children, links = [], linksTitle = 'También le puede interesar' }: { children: ReactNode; links?: AsideLink[]; linksTitle?: string }) {
  return (
    <div className="container grid gap-12 py-14 md:py-20 lg:grid-cols-[1fr_340px]">
      <div className="min-w-0">{children}</div>
      <aside className="space-y-6 lg:sticky lg:top-32 lg:self-start" aria-label="Contacto rápido">
        <div className="card overflow-hidden">
          <div className="bg-navy p-6 text-white">
            <h2 className="text-xl font-extrabold text-white">¿Hablamos?</h2>
            <p className="mt-2 text-sm text-white/80">Lunes a viernes, de 09:00 a 14:00 y de 16:00 a 19:00.</p>
          </div>
          <div className="grid gap-3 p-6">
            <a href={company.phone.href} className="btn-secondary">
              <Phone className="h-5 w-5" aria-hidden="true" /> {company.phone.display}
            </a>
            <Link href="/contacto#formulario" className="btn-primary">
              <Send className="h-5 w-5" aria-hidden="true" /> Solicitar suministro
            </Link>
            <a href={`mailto:${company.email}`} className="text-center text-sm font-semibold text-brand hover:underline">
              {company.email}
            </a>
          </div>
        </div>
        {links.length > 0 && (
          <nav className="card p-6" aria-label={linksTitle}>
            <h2 className="mb-3 text-base font-bold">{linksTitle}</h2>
            <ul className="divide-y divide-navy/[0.07]">
              {links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="group flex items-center justify-between gap-3 py-3 text-[0.95rem] font-medium text-ink transition hover:text-brand">
                    {l.label}
                    <ArrowRight className="h-4 w-4 shrink-0 text-brand transition group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </aside>
    </div>
  );
}
