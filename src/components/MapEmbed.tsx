'use client';

import { ExternalLink, MapPin } from 'lucide-react';
import { useConsent } from '@/hooks/useConsent';
import { readConsent, saveConsent } from '@/lib/consent';

/** Mapa de Google Maps que solo se carga con consentimiento de "contenido de terceros". */
export function MapEmbed({ query, title }: { query: string; title: string }) {
  const { consent } = useConsent();
  const q = encodeURIComponent(query);
  const external = `https://www.google.com/maps/search/?api=1&query=${q}`;

  if (consent?.thirdParty) {
    return (
      <div className="overflow-hidden rounded-xl2 border border-navy/10 bg-mist">
        <iframe
          title={title}
          src={`https://www.google.com/maps?q=${q}&output=embed`}
          className="block h-72 w-full md:h-80"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    );
  }

  return (
    <div className="flex h-72 flex-col items-center justify-center gap-4 rounded-xl2 border border-dashed border-navy/20 bg-mist p-6 text-center md:h-80">
      <MapPin className="h-8 w-8 text-brand" aria-hidden="true" />
      <p className="max-w-xs text-sm text-ink-soft">
        <strong className="block text-navy">{query}</strong>
        El mapa lo ofrece Google y puede instalar cookies. Se mostrará cuando lo acepte.
      </p>
      <div className="flex flex-wrap justify-center gap-2">
        <button
          type="button"
          className="btn-secondary !min-h-[44px] !px-4 text-sm"
          onClick={() => saveConsent({ ...(readConsent() ?? { necessary: true, preferences: false, analytics: false, marketing: false }), necessary: true, thirdParty: true })}
        >
          Aceptar y ver mapa
        </button>
        <a href={external} target="_blank" rel="noopener noreferrer" className="btn-outline !min-h-[44px] !px-4 text-sm">
          Abrir en Google Maps <ExternalLink className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
