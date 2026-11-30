import type { ContactPayload, FieldErrors } from '@/lib/validation';

export type ContactResult = { ok: true } | { ok: false; error?: string; errors?: FieldErrors };

const STATIC = process.env.NEXT_PUBLIC_STATIC_EXPORT === 'true';
const ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || (STATIC ? '' : '/api/contact');

/** true si el formulario tiene un destino real (API propia o servicio externo configurado). */
export const contactFormAvailable = Boolean(ENDPOINT);

/**
 * Envía el formulario. Por defecto usa la API propia (/api/contact, SMTP).
 * En la versión estática (GitHub Pages) usa NEXT_PUBLIC_CONTACT_ENDPOINT: cualquier servicio que acepte
 * un POST JSON y responda 2xx (por ejemplo, https://formsubmit.co/ajax/<email>).
 */
export async function submitContact(payload: ContactPayload): Promise<ContactResult> {
  if (!ENDPOINT) return { ok: false, error: 'El envío del formulario no está disponible en este momento. Llámenos o escríbanos por email.' };
  const external = /^https?:/.test(ENDPOINT);
  const body = external
    ? {
        Nombre: payload.name,
        Teléfono: payload.phone,
        email: payload.email,
        'Tipo de suministro': payload.supplyType,
        Localidad: payload.locality,
        Mensaje: payload.message,
        _subject: `Solicitud web: ${payload.supplyType} – ${payload.locality}`,
        _replyto: payload.email,
        _template: 'table',
        _captcha: 'false',
        _honey: payload.website || '',
      }
    : payload;
  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(body),
    });
    const data = (await res.json().catch(() => ({}))) as Record<string, unknown>;
    const success = res.ok && (data.ok === true || data.success === true || data.success === 'true' || (external && data.ok !== false && data.success === undefined));
    if (success) return { ok: true };
    return { ok: false, error: (data.error as string) || (data.message as string), errors: data.errors as FieldErrors | undefined };
  } catch {
    return { ok: false, error: 'No hay conexión. Compruebe su red o llámenos.' };
  }
}
