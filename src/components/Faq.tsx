import { ChevronDown } from 'lucide-react';
import type { Faq as FaqT } from '@/data/services';
import { JsonLd } from './JsonLd';
import { faqSchema } from '@/lib/schema';

export function Faq({ items, title = 'Preguntas frecuentes' }: { items: FaqT[]; title?: string }) {
  if (!items.length) return null;
  return (
    <section aria-labelledby="faq-title" className="mt-14">
      <h2 id="faq-title" className="mb-6 text-2xl font-extrabold md:text-3xl">
        {title}
      </h2>
      <div className="space-y-3">
        {items.map((f) => (
          <details key={f.q} className="card group p-0 [&_summary::-webkit-details-marker]:hidden">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-semibold text-navy">
              {f.q}
              <ChevronDown className="h-5 w-5 shrink-0 text-brand transition group-open:rotate-180" aria-hidden="true" />
            </summary>
            <p className="px-5 pb-5 leading-relaxed text-ink-soft">{f.a}</p>
          </details>
        ))}
      </div>
      <JsonLd data={faqSchema(items)} />
    </section>
  );
}
