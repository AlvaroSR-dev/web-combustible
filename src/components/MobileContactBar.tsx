'use client';
import Link from 'next/link';
import { Phone, Send } from 'lucide-react';
import { company } from '@/data/company';

/** Botones de contacto fijos en móvil (llamar y solicitar). No hay WhatsApp porque no hay un número verificado. */
export function MobileContactBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-navy/10 bg-white/95 p-3 shadow-[0_-8px_24px_-12px_rgba(18,54,91,.3)] backdrop-blur md:hidden">
      <div className="grid grid-cols-2 gap-3">
        <a href={company.phone.href} className="btn-secondary !min-h-[48px] !bg-navy !px-3 text-sm" aria-label={`Llamar al ${company.phone.display}`}>
          <Phone className="h-5 w-5" aria-hidden="true" /> Llamar
        </a>
        <Link href="/contacto#formulario" className="btn-primary !min-h-[48px] !px-3 text-sm">
          <Send className="h-5 w-5" aria-hidden="true" /> Solicitar
        </Link>
      </div>
    </div>
  );
}
