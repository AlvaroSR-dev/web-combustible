// Consentimiento de cookies. Las categorías no necesarias empiezan desactivadas.
export type ConsentCategories = { necessary: true; preferences: boolean; analytics: boolean; marketing: boolean; thirdParty: boolean };
export type ConsentState = ConsentCategories & { version: number; date: string };

export const CONSENT_COOKIE = 'cf_consent';
export const CONSENT_VERSION = 1;
export const CONSENT_EVENT = 'cf:consent-change';
export const OPEN_SETTINGS_EVENT = 'cf:open-cookie-settings';

export const defaultDenied: ConsentCategories = { necessary: true, preferences: false, analytics: false, marketing: false, thirdParty: false };
export const allGranted: ConsentCategories = { necessary: true, preferences: true, analytics: true, marketing: true, thirdParty: true };

export function readConsent(): ConsentState | null {
  if (typeof document === 'undefined') return null;
  const raw = document.cookie.split('; ').find((c) => c.startsWith(`${CONSENT_COOKIE}=`));
  if (!raw) return null;
  try {
    const parsed = JSON.parse(decodeURIComponent(raw.split('=').slice(1).join('='))) as ConsentState;
    return parsed.version === CONSENT_VERSION ? parsed : null;
  } catch {
    return null;
  }
}

export function saveConsent(c: ConsentCategories) {
  const state: ConsentState = { ...c, necessary: true, version: CONSENT_VERSION, date: new Date().toISOString() };
  const secure = location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${CONSENT_COOKIE}=${encodeURIComponent(JSON.stringify(state))}; Max-Age=${60 * 60 * 24 * 180}; Path=/; SameSite=Lax${secure}`;
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: state }));
  return state;
}

export const openCookieSettings = () => window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT));
