'use client';

import Link from 'next/link';
import { useRef, useState, type FormEvent } from 'react';
import { CheckCircle2, CircleAlert, LoaderCircle, Send } from 'lucide-react';
import { supplyTypes, validateContact, type ContactPayload, type FieldErrors } from '@/lib/validation';
import { contactFormAvailable, submitContact } from '@/services/contact';
import { company } from '@/data/company';

const empty: ContactPayload = { name: '', phone: '', email: '', supplyType: '', locality: '', message: '', privacy: false, website: '' };

export function ContactForm({ defaultLocality = '', defaultSupply = '' }: { defaultLocality?: string; defaultSupply?: string }) {
  const [values, setValues] = useState<ContactPayload>({ ...empty, locality: defaultLocality, supplyType: defaultSupply });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [serverError, setServerError] = useState('');
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  const set = <K extends keyof ContactPayload>(k: K, v: ContactPayload[K]) => {
    setValues((p) => ({ ...p, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const onBlur = (k: keyof ContactPayload) => {
    const e = validateContact(values);
    setErrors((prev) => ({ ...prev, [k]: e[k] }));
  };

  async function onSubmit(ev: FormEvent) {
    ev.preventDefault();
    const e = validateContact(values);
    setErrors(e);
    if (Object.keys(e).length) {
      const first = Object.keys(e)[0];
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setStatus('sending');
    setServerError('');
    const res = await submitContact(values);
    if (res.ok) {
      setStatus('sent');
      setValues({ ...empty });
      setTimeout(() => statusRef.current?.focus(), 50);
    } else {
      if (res.errors) setErrors(res.errors);
      setServerError(res.error || 'Revise los campos marcados.');
      setStatus('error');
      setTimeout(() => statusRef.current?.focus(), 50);
    }
  }

  if (!contactFormAvailable) {
    return (
      <div className="card flex flex-col gap-4 p-8" data-testid="form-unavailable">
        <h3 className="text-2xl font-extrabold">Pida su gasóleo por teléfono o email</h3>
        <p className="text-ink-soft">
          Le atendemos de lunes a viernes, de 09:00 a 14:00 y de 16:00 a 19:00. Indíquenos la localidad, el tipo de gasóleo y los litros que
          necesita, y le daremos precio y fecha de entrega.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <a href={company.phone.href} className="btn-secondary">
            Llamar al {company.phone.display}
          </a>
          <a
            href={`mailto:${company.email}?subject=${encodeURIComponent('Solicitud de suministro de gasóleo')}`}
            className="btn-primary"
          >
            <Send className="h-5 w-5" aria-hidden="true" /> Escribir a {company.email}
          </a>
        </div>
      </div>
    );
  }

  if (status === 'sent') {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="card flex flex-col items-start gap-4 p-8 outline-none" data-testid="form-success">
        <CheckCircle2 className="h-12 w-12 text-accent" aria-hidden="true" />
        <h3 className="text-2xl font-extrabold">Solicitud enviada</h3>
        <p className="text-ink-soft">
          Gracias. Hemos recibido su mensaje y le contestaremos lo antes posible en horario de oficina. Si es urgente, llámenos al{' '}
          <a href={company.phone.href} className="font-semibold text-brand">
            {company.phone.display}
          </a>
          .
        </p>
        <button type="button" className="btn-outline" onClick={() => setStatus('idle')}>
          Enviar otra solicitud
        </button>
      </div>
    );
  }

  const field = (k: keyof ContactPayload) => ({
    id: `f-${k}`,
    name: k,
    'aria-invalid': errors[k] ? true : undefined,
    'aria-describedby': errors[k] ? `f-${k}-error` : undefined,
    onBlur: () => onBlur(k),
  });
  const Err = ({ k }: { k: keyof ContactPayload }) =>
    errors[k] ? (
      <p id={`f-${k}-error`} className="field-error">
        {errors[k]}
      </p>
    ) : null;

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="card p-6 md:p-8" aria-describedby="form-note">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="f-name" className="field-label">
            Nombre y apellidos <span aria-hidden="true" className="text-red-600">*</span>
          </label>
          <input {...field('name')} type="text" autoComplete="name" required className="field" value={values.name} onChange={(e) => set('name', e.target.value)} />
          <Err k="name" />
        </div>
        <div>
          <label htmlFor="f-phone" className="field-label">
            Teléfono <span aria-hidden="true" className="text-red-600">*</span>
          </label>
          <input {...field('phone')} type="tel" inputMode="tel" autoComplete="tel" required className="field" value={values.phone} onChange={(e) => set('phone', e.target.value)} />
          <Err k="phone" />
        </div>
        <div>
          <label htmlFor="f-email" className="field-label">
            Correo electrónico <span aria-hidden="true" className="text-red-600">*</span>
          </label>
          <input {...field('email')} type="email" autoComplete="email" required className="field" value={values.email} onChange={(e) => set('email', e.target.value)} />
          <Err k="email" />
        </div>
        <div>
          <label htmlFor="f-supplyType" className="field-label">
            Tipo de suministro <span aria-hidden="true" className="text-red-600">*</span>
          </label>
          <select {...field('supplyType')} required className="field" value={values.supplyType} onChange={(e) => set('supplyType', e.target.value)}>
            <option value="">Seleccione una opción</option>
            {supplyTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          <Err k="supplyType" />
        </div>
        <div>
          <label htmlFor="f-locality" className="field-label">
            Localidad de entrega <span aria-hidden="true" className="text-red-600">*</span>
          </label>
          <input {...field('locality')} type="text" autoComplete="address-level2" required className="field" value={values.locality} onChange={(e) => set('locality', e.target.value)} />
          <Err k="locality" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="f-message" className="field-label">
            Mensaje <span aria-hidden="true" className="text-red-600">*</span>
          </label>
          <textarea
            {...field('message')}
            rows={5}
            required
            className="field resize-y"
            placeholder="Por ejemplo: litros aproximados, tipo de depósito o día que le viene mejor para la entrega."
            value={values.message}
            onChange={(e) => set('message', e.target.value)}
          />
          <Err k="message" />
        </div>

        {/* Honeypot anti-spam, oculto a personas y lectores de pantalla */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="f-website">No rellenar</label>
          <input id="f-website" name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={(e) => set('website', e.target.value)} />
        </div>

        <div className="sm:col-span-2">
          <label className="flex cursor-pointer items-start gap-3 text-sm text-ink-soft">
            <input
              {...field('privacy')}
              type="checkbox"
              className="mt-0.5 h-5 w-5 shrink-0 accent-[#009B65]"
              checked={values.privacy}
              onChange={(e) => set('privacy', e.target.checked)}
            />
            <span>
              He leído y acepto la{' '}
              <Link href="/politica-de-privacidad" className="font-semibold text-brand underline" target="_blank">
                política de privacidad
              </Link>
              . Sus datos solo se usarán para responder a su solicitud. <span aria-hidden="true" className="text-red-600">*</span>
            </span>
          </label>
          <Err k="privacy" />
        </div>
      </div>

      {status === 'error' && serverError && (
        <div ref={statusRef} tabIndex={-1} role="alert" className="mt-6 flex gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800 outline-none" data-testid="form-error">
          <CircleAlert className="h-5 w-5 shrink-0" aria-hidden="true" />
          <p>
            {serverError} Teléfono:{' '}
            <a href={company.phone.href} className="font-semibold underline">
              {company.phone.display}
            </a>{' '}
            · Email:{' '}
            <a href={`mailto:${company.email}`} className="font-semibold underline">
              {company.email}
            </a>
          </p>
        </div>
      )}

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p id="form-note" className="text-sm text-ink-mute">
          Los campos marcados con <span className="text-red-600">*</span> son obligatorios.
        </p>
        <button type="submit" className="btn-primary w-full sm:w-auto" disabled={status === 'sending'}>
          {status === 'sending' ? (
            <>
              <LoaderCircle className="h-5 w-5 animate-spin" aria-hidden="true" /> Enviando…
            </>
          ) : (
            <>
              <Send className="h-5 w-5" aria-hidden="true" /> Enviar solicitud
            </>
          )}
        </button>
      </div>
    </form>
  );
}
