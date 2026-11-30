// Logotipo tipográfico provisional. Sustituir por el logotipo oficial de Combustibles Fiel
// cuando se disponga del archivo (ver docs/AUDITORIA.md, apartado 7).

export function LogoMark({ className = 'h-10 w-10' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <rect width="48" height="48" rx="12" fill="#12365B" />
      <path d="M24 9c-6 8-11 14.2-11 20.2C13 35.3 17.9 40 24 40s11-4.7 11-10.8C35 23.2 30 17 24 9z" fill="#1767A5" />
      <path d="M24 9c-6 8-11 14.2-11 20.2C13 35.3 17.9 40 24 40" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M19 31.5c1 2.6 3 4 5.6 4.3" fill="none" stroke="#009B65" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span className={`font-display text-[0.68rem] font-bold uppercase tracking-[0.22em] ${light ? 'text-sky-200' : 'text-brand'}`}>
          Combustibles
        </span>
        <span className={`font-display text-2xl font-extrabold tracking-tight ${light ? 'text-white' : 'text-navy'}`}>FIEL</span>
      </span>
    </span>
  );
}
