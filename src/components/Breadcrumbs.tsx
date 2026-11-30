import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { JsonLd } from './JsonLd';
import { absoluteUrl } from '@/lib/seo';

export type Crumb = { label: string; href: string };

export function Breadcrumbs({ items, light = false }: { items: Crumb[]; light?: boolean }) {
  const all = [{ label: 'Inicio', href: '/' }, ...items];
  return (
    <>
      <nav aria-label="Ruta de navegación">
        <ol className={`flex flex-wrap items-center gap-1.5 text-sm ${light ? 'text-white/70' : 'text-ink-mute'}`}>
          {all.map((c, i) => {
            const last = i === all.length - 1;
            return (
              <li key={`${i}-${c.href}`} className="flex items-center gap-1.5">
                {last ? (
                  <span aria-current="page" className={light ? 'text-white' : 'text-navy'}>
                    {c.label}
                  </span>
                ) : (
                  <>
                    <Link href={c.href} className={`transition ${light ? 'hover:text-white' : 'hover:text-brand'}`}>
                      {c.label}
                    </Link>
                    <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: all.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.label, item: absoluteUrl(c.href) })),
        }}
      />
    </>
  );
}
