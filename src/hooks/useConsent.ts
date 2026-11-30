'use client';
import { useEffect, useState } from 'react';
import { CONSENT_EVENT, readConsent, type ConsentState } from '@/lib/consent';

/** Devuelve el consentimiento actual (null si el usuario aún no ha decidido) y se actualiza al cambiar. */
export function useConsent() {
  const [consent, setConsent] = useState<ConsentState | null>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    setConsent(readConsent());
    setReady(true);
    const on = (e: Event) => setConsent((e as CustomEvent<ConsentState>).detail);
    window.addEventListener(CONSENT_EVENT, on);
    return () => window.removeEventListener(CONSENT_EVENT, on);
  }, []);
  return { consent, ready };
}
