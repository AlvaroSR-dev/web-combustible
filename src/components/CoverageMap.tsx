'use client';

import Link from 'next/link';
import { useState } from 'react';
import { localities } from '@/data/localities';
import { coverage, locations } from '@/data/company';

type Pt = { name: string; lat: number; lng: number; href?: string; kind: 'base' | 'town' | 'capital' | 'station' };

// Coordenadas reales aproximadas (centro urbano) para situar cada punto en el esquema.
const capitals: Pt[] = [
  { name: 'Madrid', lat: 40.4168, lng: -3.7038, kind: 'capital', href: '/zonas-de-distribucion#madrid' },
  { name: 'Toledo', lat: 39.8628, lng: -4.0273, kind: 'capital', href: '/zonas-de-distribucion#castilla-la-mancha' },
  { name: 'Guadalajara', lat: 40.6326, lng: -3.16, kind: 'capital', href: '/zonas-de-distribucion#castilla-la-mancha' },
  { name: 'Cuenca', lat: 40.0704, lng: -2.1374, kind: 'capital', href: '/zonas-de-distribucion#castilla-la-mancha' },
  { name: 'Ciudad Real', lat: 38.9848, lng: -3.9274, kind: 'capital', href: '/zonas-de-distribucion#castilla-la-mancha' },
  { name: 'Albacete', lat: 38.9943, lng: -1.8585, kind: 'capital', href: '/gasoleo-a-domicilio-albacete' },
];

const base: Pt = { name: 'Móstoles (base)', lat: locations[0].geo.lat, lng: locations[0].geo.lng, kind: 'base', href: '/contacto' };
const station: Pt = { name: 'Villarrobledo', lat: locations[1].geo.lat, lng: locations[1].geo.lng, kind: 'station', href: '/gasoleo-a-domicilio-albacete' };
const towns: Pt[] = localities
  .filter((l) => l.region === 'Comunidad de Madrid')
  .map((l) => ({ name: l.name, lat: l.geo.lat, lng: l.geo.lng, href: l.path, kind: 'town' as const }));

type View = { id: string; label: string; bbox: [number, number, number, number]; w: number; points: Pt[]; caption: string };

const views: View[] = [
  {
    id: 'oeste',
    label: 'Madrid oeste',
    bbox: [-4.12, 40.27, -3.68, 40.52],
    w: 640,
    points: [...towns, base, { ...capitals[0] }],
    caption: 'Localidades con página propia, alrededor de nuestra base de Móstoles.',
  },
  {
    id: 'region',
    label: 'Madrid y Castilla-La Mancha',
    bbox: [-4.75, 38.7, -1.55, 40.95],
    w: 640,
    points: [...capitals, base, station],
    caption: `Comunidad de Madrid y las provincias de ${coverage.clm.provinces.join(', ')}.`,
  },
];

function project(v: View) {
  const [lng0, lat0, lng1, lat1] = v.bbox;
  const k = Math.cos((((lat0 + lat1) / 2) * Math.PI) / 180);
  const h = Math.round((v.w * (lat1 - lat0)) / ((lng1 - lng0) * k));
  return {
    h,
    xy: (p: { lat: number; lng: number }) => [((p.lng - lng0) / (lng1 - lng0)) * v.w, ((lat1 - p.lat) / (lat1 - lat0)) * h] as const,
  };
}

const style = {
  base: { r: 11, fill: '#009B65' },
  station: { r: 10, fill: '#009B65' },
  town: { r: 8, fill: '#3A7558' },
  capital: { r: 6, fill: '#12365B' },
};

export function CoverageMap() {
  const [viewId, setViewId] = useState(views[0].id);
  const [active, setActive] = useState<string | null>(null);
  const v = views.find((x) => x.id === viewId)!;
  const { h, xy } = project(v);
  const [bx, by] = xy(base);
  const [sx, sy] = xy(station);
  const kmPx = v.w / ((v.bbox[2] - v.bbox[0]) * 85); // ~85 km por grado de longitud a esta latitud

  return (
    <div className="card overflow-hidden">
      <div role="tablist" aria-label="Vista del mapa" className="flex gap-1 border-b border-navy/10 bg-mist p-1.5">
        {views.map((x) => (
          <button
            key={x.id}
            role="tab"
            type="button"
            aria-selected={x.id === viewId}
            onClick={() => setViewId(x.id)}
            className={`flex-1 rounded-lg px-3 py-2.5 text-sm font-semibold transition ${x.id === viewId ? 'bg-white text-navy shadow-sm' : 'text-ink-mute hover:text-navy'}`}
          >
            {x.label}
          </button>
        ))}
      </div>
      <div className="relative bg-[#EEF5F0]">
        <svg viewBox={`0 0 ${v.w} ${h}`} className="block h-auto w-full" role="img" aria-labelledby={`map-cap-${v.id}`}>
          <defs>
            <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse">
              <path d="M32 0H0V32" fill="none" stroke="#12365B" strokeOpacity=".06" />
            </pattern>
            <radialGradient id="area">
              <stop offset="0" stopColor="#3A7558" stopOpacity=".28" />
              <stop offset="1" stopColor="#3A7558" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width={v.w} height={h} fill="url(#grid)" />
          {v.id === 'region' ? (
            <>
              <circle cx={bx} cy={by} r={kmPx * 90} fill="url(#area)" />
              <circle cx={sx} cy={sy} r={kmPx * 140} fill="url(#area)" />
              <ellipse cx={(bx + sx) / 2} cy={(by + sy) / 2 + 20} rx={kmPx * 190} ry={kmPx * 110} fill="url(#area)" transform={`rotate(-28 ${(bx + sx) / 2} ${(by + sy) / 2})`} />
            </>
          ) : (
            <circle cx={bx} cy={by} r={kmPx * 22} fill="url(#area)" />
          )}
          {v.points
            .filter((p) => p.kind !== 'base')
            .map((p) => {
              const [x, y] = xy(p);
              return <line key={`l-${p.name}`} x1={bx} y1={by} x2={x} y2={y} stroke="#3A7558" strokeOpacity=".25" strokeDasharray="4 5" />;
            })}
          {v.points.map((p) => {
            const [x, y] = xy(p);
            const s = style[p.kind];
            const on = active === p.name;
            const anchor = x > v.w * 0.75 ? 'end' : 'start';
            const tx = anchor === 'end' ? x - s.r - 6 : x + s.r + 6;
            const content = (
              <g onMouseEnter={() => setActive(p.name)} onMouseLeave={() => setActive(null)} onFocus={() => setActive(p.name)} onBlur={() => setActive(null)}>
                {(p.kind === 'base' || p.kind === 'station') && <circle cx={x} cy={y} r={s.r + 7} fill="#009B65" opacity=".2" />}
                <circle cx={x} cy={y} r={on ? s.r + 2 : s.r} fill={s.fill} stroke="#fff" strokeWidth="3" className="transition-all" />
                <text
                  x={tx}
                  y={y + 4}
                  textAnchor={anchor}
                  fontSize={p.kind === 'capital' ? 13 : 14}
                  fontWeight={p.kind === 'capital' ? 600 : 700}
                  fill={on ? '#3A7558' : '#12365B'}
                  paintOrder="stroke"
                  stroke="#EEF5F0"
                  strokeWidth="4"
                  fontFamily="Inter Variable, system-ui, sans-serif"
                >
                  {p.name}
                </text>
              </g>
            );
            return p.href ? (
              <Link key={p.name} href={p.href} aria-label={`${p.name}: ver información`}>
                {content}
              </Link>
            ) : (
              <g key={p.name}>{content}</g>
            );
          })}
        </svg>
      </div>
      <div className="flex flex-col gap-3 p-4 text-sm text-ink-soft sm:flex-row sm:items-center sm:justify-between">
        <p id={`map-cap-${v.id}`}>{v.caption} Posiciones aproximadas.</p>
        <ul className="flex shrink-0 flex-wrap gap-4 text-xs font-medium">
          <li className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full bg-accent" /> Instalaciones
          </li>
          {v.id === 'oeste' ? (
            <li className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-full bg-brand" /> Página local
            </li>
          ) : (
            <li className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-full bg-navy" /> Capital de provincia
            </li>
          )}
        </ul>
      </div>
    </div>
  );
}
