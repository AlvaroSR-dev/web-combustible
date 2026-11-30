import 'server-only';
import nodemailer from 'nodemailer';
import type { ContactPayload } from '@/lib/validation';

// Envío real por SMTP. Las credenciales llegan por variables de entorno (ver .env.example).
export class MailNotConfiguredError extends Error {}

function getConfig() {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_SECURE, CONTACT_TO, CONTACT_FROM } = process.env;
  if (!SMTP_HOST || !CONTACT_TO || !CONTACT_FROM) return null;
  return {
    host: SMTP_HOST,
    port: Number(SMTP_PORT || 587),
    secure: SMTP_SECURE === 'true',
    auth: SMTP_USER ? { user: SMTP_USER, pass: SMTP_PASS || '' } : undefined,
    to: CONTACT_TO,
    from: CONTACT_FROM,
  };
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

export async function sendContactEmail(p: ContactPayload) {
  const cfg = getConfig();
  if (!cfg) throw new MailNotConfiguredError('SMTP no configurado');
  const transporter = nodemailer.createTransport({ host: cfg.host, port: cfg.port, secure: cfg.secure, auth: cfg.auth });
  const rows: [string, string][] = [
    ['Nombre', p.name],
    ['Teléfono', p.phone],
    ['Email', p.email],
    ['Tipo de suministro', p.supplyType],
    ['Localidad', p.locality],
  ];
  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join('\n')}\n\nMensaje:\n${p.message}\n\nAceptó la política de privacidad: sí`;
  const html = `<h2>Nueva solicitud desde la web</h2><table cellpadding="6">${rows
    .map(([k, v]) => `<tr><th align="left">${esc(k)}</th><td>${esc(v)}</td></tr>`)
    .join('')}</table><p><strong>Mensaje:</strong></p><p>${esc(p.message).replace(/\n/g, '<br>')}</p><p><small>Aceptó la política de privacidad.</small></p>`;
  await transporter.sendMail({
    from: cfg.from,
    to: cfg.to,
    replyTo: `${p.name.replace(/[<>"]/g, '')} <${p.email}>`,
    subject: `Solicitud web: ${p.supplyType} – ${p.locality}`,
    text,
    html,
  });
}
