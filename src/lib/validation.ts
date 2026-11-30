// Validación compartida entre el formulario (cliente) y la API (servidor).

export const supplyTypes = [
  'Gasóleo de calefacción (C)',
  'Gasóleo de automoción (A)',
  'Gasóleo agrícola (B)',
  'Empresa / industria',
  'Leña de encina o pellets',
  'Otra consulta',
] as const;

export type ContactPayload = {
  name: string;
  phone: string;
  email: string;
  supplyType: string;
  locality: string;
  message: string;
  privacy: boolean;
  website?: string; // honeypot anti-spam: debe llegar vacío
};

export type FieldErrors = Partial<Record<keyof ContactPayload, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?[0-9\s().-]{9,20}$/;

export function validateContact(p: Partial<ContactPayload>): FieldErrors {
  const e: FieldErrors = {};
  const s = (v: unknown) => (typeof v === 'string' ? v.trim() : '');
  if (s(p.name).length < 2) e.name = 'Indique su nombre.';
  else if (s(p.name).length > 100) e.name = 'El nombre es demasiado largo.';
  const phoneDigits = s(p.phone).replace(/\D/g, '');
  if (!s(p.phone)) e.phone = 'Indique un teléfono de contacto.';
  else if (!PHONE_RE.test(s(p.phone)) || phoneDigits.length < 9) e.phone = 'Introduzca un teléfono válido (9 dígitos como mínimo).';
  if (!s(p.email)) e.email = 'Indique su correo electrónico.';
  else if (!EMAIL_RE.test(s(p.email)) || s(p.email).length > 150) e.email = 'Introduzca un correo electrónico válido.';
  if (!supplyTypes.includes(s(p.supplyType) as (typeof supplyTypes)[number])) e.supplyType = 'Seleccione el tipo de suministro.';
  if (s(p.locality).length < 2) e.locality = 'Indique la localidad de entrega.';
  else if (s(p.locality).length > 100) e.locality = 'La localidad es demasiado larga.';
  if (s(p.message).length < 10) e.message = 'Cuéntenos un poco más (10 caracteres como mínimo).';
  else if (s(p.message).length > 3000) e.message = 'El mensaje no puede superar los 3.000 caracteres.';
  if (p.privacy !== true) e.privacy = 'Debe aceptar la política de privacidad.';
  return e;
}
