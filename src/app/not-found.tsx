import Link from 'next/link';
import { company } from '@/data/company';

export const metadata = { title: 'Página no encontrada | Combustibles Fiel', robots: { index: false } };

export default function NotFound() {
  return (
    <section className="container flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="font-display text-7xl font-extrabold text-brand">404</p>
      <h1 className="mt-4 text-3xl font-extrabold">No encontramos esta página</h1>
      <p className="mt-4 max-w-md text-ink-soft">Puede que la dirección haya cambiado. Vuelva al inicio o llámenos al {company.phone.display}.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn-secondary">
          Ir al inicio
        </Link>
        <Link href="/contacto" className="btn-outline">
          Contacto
        </Link>
      </div>
    </section>
  );
}
