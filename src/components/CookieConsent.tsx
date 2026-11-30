'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { Cookie, X } from 'lucide-react';
import {
  allGranted,
  defaultDenied,
  OPEN_SETTINGS_EVENT,
  readConsent,
  saveConsent,
  type ConsentCategories,
} from '@/lib/consent';

const categories: { key: keyof ConsentCategories; title: string; text: string; locked?: boolean }[] = [
  { key: 'necessary', title: 'Necesarias', text: 'Imprescindibles para que la web funcione y para recordar su elección sobre cookies. No se pueden desactivar.', locked: true },
  { key: 'thirdParty', title: 'Contenido de terceros (mapas)', text: 'Permite cargar los mapas de Google Maps, que pueden instalar cookies propias de Google.' },
  { key: 'preferences', title: 'Preferencias', text: 'Recuerdan opciones de la web para mejorar su experiencia.' },
  { key: 'analytics', title: 'Analítica', text: 'Medirían de forma agregada el uso de la web. Actualmente no se usa ninguna herramienta de analítica.' },
  { key: 'marketing', title: 'Marketing', text: 'Permitirían mostrar publicidad personalizada. Actualmente no se usa ninguna cookie de marketing.' },
];

export function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [settings, setSettings] = useState(false);
  const [choice, setChoice] = useState<ConsentCategories>(defaultDenied);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const current = readConsent();
    if (!current) setVisible(true);
    else setChoice(current);
    const open = () => {
      const c = readConsent();
      if (c) setChoice(c);
      setVisible(true);
      setSettings(true);
    };
    window.addEventListener(OPEN_SETTINGS_EVENT, open);
    return () => window.removeEventListener(OPEN_SETTINGS_EVENT, open);
  }, []);

  useEffect(() => {
    if (settings) dialogRef.current?.querySelector<HTMLElement>('input:not([disabled]), button')?.focus();
  }, [settings]);

  const decide = (c: ConsentCategories) => {
    saveConsent(c);
    setChoice(c);
    setVisible(false);
    setSettings(false);
  };

  if (!visible) return null;

  if (settings) {
    return (
      <div className="fixed inset-0 z-[60] flex items-end justify-center bg-navy-900/60 p-4 sm:items-center" onKeyDown={(e) => e.key === 'Escape' && setSettings(false)}>
        <div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="cookie-settings-title" className="card max-h-[90vh] w-full max-w-lg overflow-y-auto p-6">
          <div className="mb-4 flex items-start justify-between gap-4">
            <h2 id="cookie-settings-title" className="text-xl font-extrabold">
              Configurar cookies
            </h2>
            <button type="button" onClick={() => setSettings(false)} className="grid h-10 w-10 place-items-center rounded-lg hover:bg-mist" aria-label="Cerrar configuración">
              <X className="h-5 w-5" />
            </button>
          </div>
          <ul className="space-y-4">
            {categories.map((c) => (
              <li key={c.key} className="rounded-lg border border-navy/10 p-4">
                <label className="flex cursor-pointer items-start justify-between gap-4">
                  <span>
                    <span className="block font-semibold text-navy">{c.title}</span>
                    <span className="mt-1 block text-sm text-ink-soft">{c.text}</span>
                  </span>
                  <input
                    type="checkbox"
                    className="mt-1 h-5 w-5 shrink-0 accent-[#009B65]"
                    checked={c.locked ? true : Boolean(choice[c.key])}
                    disabled={c.locked}
                    onChange={(e) => setChoice((prev) => ({ ...prev, [c.key]: e.target.checked }))}
                  />
                </label>
              </li>
            ))}
          </ul>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <button type="button" className="btn-outline !px-3 text-sm" onClick={() => decide(defaultDenied)}>
              Rechazar
            </button>
            <button type="button" className="btn-secondary !px-3 text-sm" onClick={() => decide(choice)}>
              Guardar
            </button>
            <button type="button" className="btn-primary !px-3 text-sm" onClick={() => decide(allGranted)}>
              Aceptar todas
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div role="region" aria-label="Aviso de cookies" className="fixed inset-x-0 bottom-0 z-[60] p-3 sm:p-4">
      <div className="card mx-auto flex max-w-4xl flex-col gap-4 p-5 md:flex-row md:items-center">
        <Cookie className="hidden h-8 w-8 shrink-0 text-brand md:block" aria-hidden="true" />
        <p className="text-sm leading-relaxed text-ink-soft">
          Usamos cookies técnicas necesarias. Con su permiso, también cargaremos contenido de terceros, como los mapas. No activaremos cookies
          opcionales hasta que las acepte. Más información en la{' '}
          <Link href="/politica-de-cookies" className="font-semibold text-brand underline">
            política de cookies
          </Link>
          .
        </p>
        <div className="grid shrink-0 grid-cols-3 gap-2 md:flex">
          <button type="button" className="btn-outline !min-h-[44px] !px-3 text-sm" onClick={() => setSettings(true)}>
            Configurar
          </button>
          <button type="button" className="btn-outline !min-h-[44px] !px-3 text-sm" onClick={() => decide(defaultDenied)}>
            Rechazar
          </button>
          <button type="button" className="btn-primary !min-h-[44px] !px-3 text-sm" onClick={() => decide(allGranted)}>
            Aceptar
          </button>
        </div>
      </div>
    </div>
  );
}
