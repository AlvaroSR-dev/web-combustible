import { NextResponse } from 'next/server';
import { validateContact, type ContactPayload } from '@/lib/validation';
import { sendContactEmail, MailNotConfiguredError } from '@/services/mailer';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// Límite simple por IP (por defecto 5 envíos cada 10 minutos por instancia; configurable con CONTACT_RATE_LIMIT).
const LIMIT = Number(process.env.CONTACT_RATE_LIMIT || 5);
const hits = new Map<string, number[]>();
function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > LIMIT;
}

export async function POST(req: Request) {
  let body: Partial<ContactPayload>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Solicitud no válida.' }, { status: 400 });
  }

  // Honeypot: los bots rellenan el campo oculto. Se responde 200 sin enviar nada.
  if (body.website) return NextResponse.json({ ok: true });

  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local';
  if (rateLimited(ip)) {
    return NextResponse.json({ ok: false, error: 'Ha enviado demasiadas solicitudes. Inténtelo más tarde o llámenos.' }, { status: 429 });
  }

  const errors = validateContact(body);
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, errors }, { status: 422 });

  const clean: ContactPayload = {
    name: String(body.name).trim(),
    phone: String(body.phone).trim(),
    email: String(body.email).trim(),
    supplyType: String(body.supplyType).trim(),
    locality: String(body.locality).trim(),
    message: String(body.message).trim(),
    privacy: true,
  };

  try {
    await sendContactEmail(clean);
    return NextResponse.json({ ok: true });
  } catch (err) {
    if (err instanceof MailNotConfiguredError) {
      console.error('[contacto] SMTP sin configurar: defina SMTP_HOST, CONTACT_TO y CONTACT_FROM.');
      return NextResponse.json(
        { ok: false, error: 'El envío del formulario no está disponible en este momento. Llámenos o escríbanos por email.' },
        { status: 503 },
      );
    }
    console.error('[contacto] Error SMTP', err);
    return NextResponse.json({ ok: false, error: 'No hemos podido enviar su solicitud. Inténtelo de nuevo o llámenos.' }, { status: 502 });
  }
}
