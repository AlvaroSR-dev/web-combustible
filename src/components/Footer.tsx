import Link from 'next/link';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { BpSeal, Logo } from './Logo';
import { FacebookIcon } from './icons';
import { CookieSettingsButton } from './CookieSettingsButton';
import { company, locations, mainNav } from '@/data/company';
import { services } from '@/data/services';
import { localities } from '@/data/localities';

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-navy-900 text-white/75" aria-labelledby="footer-title">
      <h2 id="footer-title" className="sr-only">
        Información de Combustibles Fiel
      </h2>
      <div className="container grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo light />
          <p className="mt-5 max-w-sm text-[0.95rem] leading-relaxed">
            Empresa familiar con {company.experience} de experiencia en el transporte y la venta de gasóleo. Distribuidor oficial de
            BP OIL España en la Comunidad de Madrid y Castilla-La Mancha.
          </p>
          <a
            href={company.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-lg border border-white/15 px-4 py-2.5 text-sm font-semibold text-white transition hover:border-white/40"
          >
            <FacebookIcon className="h-4 w-4" /> Síguenos en Facebook
          </a>
          <div className="mt-6">
            <BpSeal light />
          </div>
        </div>

        <nav aria-label="Navegación del pie" className="lg:col-span-2">
          <h3 className="mb-4 font-display text-sm font-bold uppercase tracking-widest text-white">Navegación</h3>
          <ul className="space-y-2.5 text-[0.95rem]">
            {mainNav.map((i) => (
              <li key={i.href}>
                <Link href={i.href} className="transition hover:text-white">
                  {i.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/es/blog/razones-para-elegir-una-calefaccion-que-funcione-a-gasoil" className="transition hover:text-white">
                Blog
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Servicios" className="lg:col-span-3">
          <h3 className="mb-4 font-display text-sm font-bold uppercase tracking-widest text-white">Servicios</h3>
          <ul className="space-y-2.5 text-[0.95rem]">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={s.path} className="transition hover:text-white">
                  {s.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/productos" className="transition hover:text-white">
                Leña de encina y pellets
              </Link>
            </li>
            <li>
              <Link href="/producto/colaboracion-bp-oil-espana" className="transition hover:text-white">
                Distribuidor oficial BP
              </Link>
            </li>
          </ul>
          <h3 className="mb-4 mt-8 font-display text-sm font-bold uppercase tracking-widest text-white">Zonas</h3>
          <ul className="flex flex-wrap gap-x-4 gap-y-2 text-[0.95rem]">
            {localities.map((l) => (
              <li key={l.slug}>
                <Link href={l.path} className="transition hover:text-white">
                  {l.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h3 className="mb-4 font-display text-sm font-bold uppercase tracking-widest text-white">Contacto</h3>
          <ul className="space-y-4 text-[0.95rem]">
            <li>
              <a href={company.phone.href} className="flex items-start gap-3 transition hover:text-white">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <span>
                  <span className="block font-display text-lg font-bold text-white">{company.phone.display}</span>
                  Madrid
                </span>
              </a>
            </li>
            {locations[1].phone && (
              <li>
                <a href={locations[1].phone.href} className="flex items-start gap-3 transition hover:text-white">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <span>
                    <span className="block font-semibold text-white">{locations[1].phone.display}</span>
                    Villarrobledo (Albacete)
                  </span>
                </a>
              </li>
            )}
            <li>
              <a href={`mailto:${company.email}`} className="flex items-center gap-3 break-all transition hover:text-white">
                <Mail className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                {company.email}
              </a>
            </li>
            {locations.map((l) => (
              <li key={l.id} className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <span>
                  {l.street}, {l.postalCode} {l.city} ({l.province})
                </span>
              </li>
            ))}
            <li className="flex items-start gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              <span>L–V: 09:00–14:00 y 16:00–19:00</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container flex flex-col gap-4 py-6 pb-24 text-sm md:flex-row md:items-center md:justify-between md:pb-6">
          <p>
            © {year} {company.legalName} · CIF {company.cif}
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li>
              <Link href="/aviso-legal" className="hover:text-white">
                Aviso legal
              </Link>
            </li>
            <li>
              <Link href="/politica-de-privacidad" className="hover:text-white">
                Política de privacidad
              </Link>
            </li>
            <li>
              <Link href="/politica-de-cookies" className="hover:text-white">
                Política de cookies
              </Link>
            </li>
            <li>
              <CookieSettingsButton className="hover:text-white" />
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
