import Image from 'next/image';
import { asset } from '@/data/company';

// Logotipo original de Combustibles Fiel (óvalo verde), facilitado por la empresa.
// Archivos en public/brand/ (PNG y WebP a 240 y 480 px de ancho).
const RATIO = 827 / 448;

export function LogoMark({ height = 44, className = '' }: { height?: number; className?: string }) {
  return (
    <Image
      src={asset('/brand/logo-fiel-480.png')}
      alt=""
      width={Math.round(height * RATIO)}
      height={height}
      priority
      className={`shrink-0 ${className}`}
      style={{ height, width: 'auto' }}
    />
  );
}

export function Logo({ light = false, compact = false }: { light?: boolean; compact?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <LogoMark height={compact ? 40 : 46} />
      <span className="flex flex-col leading-tight">
        <span className={`font-display text-[1.05rem] font-extrabold tracking-tight ${light ? 'text-white' : 'text-navy'}`}>
          Combustibles Fiel
        </span>
        <span className={`text-[0.72rem] font-semibold ${light ? 'text-leaf-200' : 'text-brand'}`}>Gasóleo a domicilio</span>
      </span>
    </span>
  );
}

/** Marca BP facilitada por la empresa ("Distribuidor oficial de Productos BP"). */
export function BpSeal({
  size = 'md',
  light = false,
  inline = false,
  className = '',
}: {
  size?: 'xs' | 'sm' | 'md' | 'lg';
  light?: boolean;
  inline?: boolean;
  className?: string;
}) {
  const h = size === 'xs' ? 22 : size === 'sm' ? 26 : size === 'lg' ? 56 : 38;
  if (inline) {
    return (
      <span className={`inline-flex items-center gap-2 ${className}`}>
        <Image src={asset('/brand/bp-distribuidor.png')} alt="Logotipo de BP" width={Math.round((h * 95) / 59)} height={h} style={{ height: h, width: 'auto' }} />
        <span className={light ? 'text-white/70' : 'text-ink-soft'}>Distribuidor oficial de Productos BP</span>
      </span>
    );
  }
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <Image src={asset('/brand/bp-distribuidor.png')} alt="Logotipo de BP" width={Math.round((h * 95) / 59)} height={h} style={{ height: h, width: 'auto' }} />
      <span className={`leading-tight ${size === 'sm' ? 'text-xs' : 'text-sm'} font-semibold ${light ? 'text-white/85' : 'text-ink-soft'}`}>
        Distribuidor oficial
        <br />
        de Productos BP
      </span>
    </span>
  );
}
