import Link from 'next/link';
import { Phone, Send } from 'lucide-react';
import { company } from '@/data/company';

export function CtaBand({
  title = '¿Necesitas suministro de gasóleo?',
  text = 'Cuéntenos qué necesita y dónde. Le daremos precio y fecha de entrega sin compromiso.',
}: { title?: string; text?: string }) {
  return (
    <section className="relative overflow-hidden bg-navy" aria-labelledby="cta-title">
      <div aria-hidden="true" className="absolute inset-0 opacity-[0.07] [background-image:radial-gradient(#fff_1px,transparent_1px)] [background-size:22px_22px]" />
      <div aria-hidden="true" className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand/40 blur-3xl" />
      <div className="container relative flex flex-col items-start gap-8 py-14 md:py-20 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <h2 id="cta-title" className="text-3xl font-extrabold text-white md:text-4xl">
            {title}
          </h2>
          <p className="mt-4 text-lg text-white/80">{text}</p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <a href={company.phone.href} className="btn-ghost-light">
            <Phone className="h-5 w-5" aria-hidden="true" /> Llámenos: {company.phone.display}
          </a>
          <Link href="/contacto#formulario" className="btn-primary">
            <Send className="h-5 w-5" aria-hidden="true" /> Solicite información
          </Link>
        </div>
      </div>
    </section>
  );
}
