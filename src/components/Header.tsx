'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Clock, Mail, Menu, Phone, X } from 'lucide-react';
import { Logo } from './Logo';
import { company, mainNav } from '@/data/company';
import { services } from '@/data/services';
import { localities } from '@/data/localities';
import { useScrolled } from '@/hooks/useScrolled';

const submenus: Record<string, { href: string; label: string }[]> = {
  '/servicios': [
    ...services.map((s) => ({ href: s.path, label: s.name })),
    { href: '/producto/colaboracion-bp-oil-espana', label: 'Distribuidor oficial BP OIL España' },
  ],
  '/zonas-de-distribucion': [
    ...localities.map((l) => ({ href: l.path, label: l.region === 'Castilla-La Mancha' ? `${l.name} y Castilla-La Mancha` : l.name })),
  ],
};

export function Header() {
  const pathname = usePathname();
  const scrolled = useScrolled();
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setOpen(false);
    setExpanded(null);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-50">
      {/* Barra superior */}
      <div className="hidden bg-navy-900 text-[0.8rem] text-white/80 lg:block">
        <div className="container flex h-10 items-center justify-between">
          <p className="flex items-center gap-2">
            <Clock className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            Lunes a viernes · 09:00–14:00 y 16:00–19:00
          </p>
          <div className="flex items-center gap-6">
            <a href={company.phone.href} className="flex items-center gap-2 font-semibold text-white transition hover:text-accent">
              <Phone className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              {company.phone.display}
            </a>
            <a href={`mailto:${company.email}`} className="flex items-center gap-2 transition hover:text-white">
              <Mail className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              {company.email}
            </a>
            <span className="text-white/60">Distribuidor oficial BP OIL España</span>
          </div>
        </div>
      </div>

      {/* Barra principal */}
      <div className={`border-b bg-white/95 backdrop-blur transition-shadow ${scrolled ? 'border-transparent shadow-card' : 'border-navy/[0.06]'}`}>
        <div className="container flex h-[72px] items-center justify-between gap-4 lg:h-20">
          <Link href="/" className="shrink-0">
            <Logo />
            <span className="sr-only">, ir al inicio</span>
          </Link>

          <nav aria-label="Principal" className="hidden xl:block">
            <ul className="flex items-center gap-0.5">
              {mainNav.map((item) => {
                const sub = submenus[item.href];
                return (
                  <li key={item.href} className="group relative">
                    <Link
                      href={item.href}
                      aria-current={isActive(item.href) ? 'page' : undefined}
                      className={`flex items-center gap-1 whitespace-nowrap rounded-md px-2.5 py-2 text-[0.92rem] font-semibold transition ${
                        isActive(item.href) ? 'text-brand' : 'text-navy hover:text-brand'
                      }`}
                    >
                      {item.label}
                      {sub && <ChevronDown className="h-4 w-4 opacity-60 transition group-hover:rotate-180" aria-hidden="true" />}
                    </Link>
                    {sub && (
                      <div className="invisible absolute left-0 top-full w-72 translate-y-2 pt-2 opacity-0 transition duration-200 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                        <ul className="card overflow-hidden p-2">
                          {sub.map((s) => (
                            <li key={s.href}>
                              <Link href={s.href} className="block rounded-lg px-3 py-2.5 text-sm font-medium text-ink transition hover:bg-brand-50 hover:text-brand">
                                {s.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={company.phone.href}
              className="hidden items-center gap-2.5 rounded-lg px-3 py-2 text-navy transition hover:text-brand md:flex xl:hidden 2xl:flex"
              aria-label={`Llamar al ${company.phone.display}`}
            >
              <span className="grid h-10 w-10 place-items-center rounded-full bg-brand-100 text-brand">
                <Phone className="h-[18px] w-[18px]" aria-hidden="true" />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="text-[0.7rem] font-semibold uppercase tracking-wider text-ink-mute">Llámenos</span>
                <span className="font-display text-lg font-extrabold">{company.phone.display}</span>
              </span>
            </a>
            <Link href="/contacto#formulario" className="btn-primary hidden whitespace-nowrap !min-h-[44px] !px-5 sm:inline-flex">
              Solicitar suministro
            </Link>
            <button
              ref={toggleRef}
              type="button"
              className="grid h-11 w-11 place-items-center rounded-lg text-navy hover:bg-mist xl:hidden"
              aria-expanded={open}
              aria-controls="menu-movil"
              aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
              onClick={() => setOpen((o) => !o)}
            >
              {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Menú móvil */}
      <div
        id="menu-movil"
        hidden={!open}
        className="fixed inset-x-0 bottom-0 top-[72px] overflow-y-auto bg-white xl:hidden lg:top-[120px]"
      >
        <nav aria-label="Menú móvil" className="container py-4">
          <ul className="divide-y divide-navy/[0.07]">
            {mainNav.map((item) => {
              const sub = submenus[item.href];
              const isOpen = expanded === item.href;
              return (
                <li key={item.href}>
                  <div className="flex items-center">
                    <Link
                      href={item.href}
                      aria-current={isActive(item.href) ? 'page' : undefined}
                      className={`flex-1 py-4 font-display text-lg font-bold ${isActive(item.href) ? 'text-brand' : 'text-navy'}`}
                    >
                      {item.label}
                    </Link>
                    {sub && (
                      <button
                        type="button"
                        className="grid h-11 w-11 place-items-center rounded-lg text-navy hover:bg-mist"
                        aria-expanded={isOpen}
                        aria-label={`${isOpen ? 'Ocultar' : 'Mostrar'} apartados de ${item.label}`}
                        onClick={() => setExpanded(isOpen ? null : item.href)}
                      >
                        <ChevronDown className={`h-5 w-5 transition ${isOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
                      </button>
                    )}
                  </div>
                  {sub && isOpen && (
                    <ul className="mb-3 space-y-1 border-l-2 border-accent/40 pl-4">
                      {sub.map((s) => (
                        <li key={s.href}>
                          <Link href={s.href} className="block py-2 text-[0.95rem] font-medium text-ink-soft hover:text-brand">
                            {s.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
          <div className="mt-6 grid gap-3">
            <a href={company.phone.href} className="btn-blue">
              <Phone className="h-5 w-5" aria-hidden="true" /> Llamar al {company.phone.display}
            </a>
            <Link href="/contacto#formulario" className="btn-primary">
              Solicitar suministro
            </Link>
            <a href={`mailto:${company.email}`} className="btn-outline">
              <Mail className="h-5 w-5" aria-hidden="true" /> {company.email}
            </a>
          </div>
          <p className="mt-6 text-sm text-ink-mute">Lunes a viernes · 09:00–14:00 y 16:00–19:00</p>
        </nav>
      </div>
    </header>
  );
}
