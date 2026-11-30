import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { company, locations } from '@/data/company';

export function ContactDetails({ compact = false }: { compact?: boolean }) {
  return (
    <div className="space-y-4">
      <a href={company.phone.href} className="card flex items-center gap-4 p-5 transition hover:-translate-y-0.5 hover:shadow-lift">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-accent text-white">
          <Phone className="h-6 w-6" aria-hidden="true" />
        </span>
        <span>
          <span className="block text-sm font-semibold text-ink-mute">Teléfono de pedidos (Madrid)</span>
          <span className="font-display text-2xl font-extrabold text-navy">{company.phone.display}</span>
        </span>
      </a>
      <a href={`mailto:${company.email}`} className="card flex items-center gap-4 p-5 transition hover:-translate-y-0.5 hover:shadow-lift">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand text-white">
          <Mail className="h-6 w-6" aria-hidden="true" />
        </span>
        <span className="min-w-0">
          <span className="block text-sm font-semibold text-ink-mute">Correo electrónico</span>
          <span className="block break-all font-display text-lg font-bold text-navy">{company.email}</span>
        </span>
      </a>
      {!compact &&
        locations.map((l) => (
          <div key={l.id} className="card p-5">
            <h3 className="flex items-center gap-2 text-lg font-bold">
              <MapPin className="h-5 w-5 text-accent" aria-hidden="true" /> {l.name}
            </h3>
            <p className="mt-2 text-ink-soft">
              {l.street}
              <br />
              {l.postalCode} {l.city} ({l.province})
            </p>
            {l.phone && (
              <p className="mt-2">
                <a href={l.phone.href} className="font-semibold text-brand hover:underline">
                  Tel. {l.phone.display}
                </a>
              </p>
            )}
            {l.hours && (
              <dl className="mt-3 space-y-1 text-sm">
                {l.hours.map((h) => (
                  <div key={h.label} className="flex flex-wrap gap-x-2">
                    <dt className="flex items-center gap-1.5 font-semibold text-navy">
                      <Clock className="h-4 w-4 text-brand" aria-hidden="true" />
                      {h.label}:
                    </dt>
                    <dd className="text-ink-soft">{h.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        ))}
    </div>
  );
}
