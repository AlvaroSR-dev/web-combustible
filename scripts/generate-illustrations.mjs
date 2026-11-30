// Genera las ilustraciones vectoriales del proyecto en public/images.
// Son recursos creados para esta web y sustituibles por fotografías reales (ver docs/IMAGENES.md).
// Uso: node scripts/generate-illustrations.mjs
import { writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'images');
mkdirSync(out, { recursive: true });

const C = {
  navy: '#12365B', navy9: '#0B243E', blue: '#1767A5', blue5: '#2A7DBF', sky: '#E3EEF8', sky2: '#F1F7FC',
  mist: '#F4F6F8', ink: '#263445', green: '#009B65', greenSoft: '#BFE6D6', white: '#FFFFFF', steel: '#C9D3DE', steel2: '#9AA9B9',
};

/** Camión cisterna mirando a la derecha. Caja ~ 560x210, origen arriba-izquierda. */
const tanker = (x, y, s = 1, label = true) => `
<g transform="translate(${x} ${y}) scale(${s})">
  <ellipse cx="290" cy="212" rx="285" ry="10" fill="#0B243E" opacity=".18"/>
  <!-- chasis -->
  <rect x="20" y="150" width="500" height="18" rx="4" fill="${C.ink}"/>
  <!-- cisterna -->
  <rect x="20" y="40" width="370" height="112" rx="56" fill="${C.white}"/>
  <rect x="20" y="40" width="370" height="112" rx="56" fill="url(#tankShade)"/>
  <rect x="20" y="104" width="370" height="16" fill="${C.blue}"/>
  <rect x="20" y="120" width="370" height="5" fill="${C.green}"/>
  <rect x="70" y="30" width="60" height="12" rx="3" fill="${C.steel2}"/>
  <rect x="220" y="30" width="60" height="12" rx="3" fill="${C.steel2}"/>
  <rect x="40" y="26" width="330" height="5" rx="2.5" fill="${C.steel}"/>
  ${label ? `<text x="205" y="86" text-anchor="middle" font-family="Manrope, Arial, sans-serif" font-weight="800" font-size="30" letter-spacing="1" fill="${C.navy}">COMBUSTIBLES FIEL</text>` : ''}
  <!-- armario trasero / contador -->
  <rect x="300" y="128" width="70" height="26" rx="3" fill="${C.steel}"/>
  <circle cx="318" cy="141" r="7" fill="${C.white}" stroke="${C.navy}" stroke-width="2"/>
  <rect x="332" y="135" width="30" height="4" rx="2" fill="${C.navy}"/>
  <rect x="332" y="143" width="22" height="4" rx="2" fill="${C.navy}"/>
  <!-- cabina -->
  <path d="M402 60 h70 q14 0 22 12 l26 40 q6 9 6 20 v36 h-124 z" fill="${C.navy}"/>
  <path d="M418 72 h50 q8 0 12 7 l20 32 h-82 z" fill="${C.sky}" opacity=".95"/>
  <path d="M424 76 l18 0 l-12 31 h-6 z" fill="${C.white}" opacity=".5"/>
  <rect x="402" y="128" width="124" height="6" fill="${C.blue}"/>
  <rect x="512" y="140" width="16" height="10" rx="3" fill="#FFE6A3"/>
  <rect x="460" y="118" width="16" height="4" rx="2" fill="${C.sky}"/>
  <!-- ruedas -->
  ${[80, 150, 330, 470].map((cx) => `
  <circle cx="${cx}" cy="176" r="28" fill="${C.ink}"/>
  <circle cx="${cx}" cy="176" r="14" fill="${C.steel}"/>
  <circle cx="${cx}" cy="176" r="5" fill="${C.ink}"/>`).join('')}
</g>`;

const defs = `
<defs>
  <linearGradient id="tankShade" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#FFFFFF" stop-opacity="0"/>
    <stop offset=".55" stop-color="#FFFFFF" stop-opacity="0"/>
    <stop offset="1" stop-color="#9AA9B9" stop-opacity=".35"/>
  </linearGradient>
  <linearGradient id="skyG" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="${C.sky}"/>
    <stop offset="1" stop-color="${C.sky2}"/>
  </linearGradient>
</defs>`;

const svg = (w, h, body, title) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${title}"><title>${title}</title>${defs}${body}</svg>\n`;

const hills = (w, h, base, c1, c2) => `
  <path d="M0 ${base} C ${w * 0.18} ${base - 90}, ${w * 0.35} ${base - 40}, ${w * 0.5} ${base - 70} S ${w * 0.82} ${base - 120}, ${w} ${base - 60} V ${h} H 0 Z" fill="${c1}"/>
  <path d="M0 ${base + 30} C ${w * 0.25} ${base - 20}, ${w * 0.45} ${base + 40}, ${w * 0.7} ${base} S ${w * 0.9} ${base - 10}, ${w} ${base + 10} V ${h} H 0 Z" fill="${c2}"/>`;

const road = (w, y) => `
  <rect x="0" y="${y}" width="${w}" height="70" fill="#2E3D4F"/>
  <rect x="0" y="${y}" width="${w}" height="4" fill="#4A5869"/>
  ${Array.from({ length: Math.ceil(w / 120) }, (_, i) => `<rect x="${i * 120 + 20}" y="${y + 33}" width="60" height="5" rx="2.5" fill="#E8EEF4" opacity=".8"/>`).join('')}`;

// 1. Hero: escena panorámica para fondo oscuro, con bordes difuminados para fundirse con el fondo.
writeFileSync(join(out, 'hero-camion-cisterna.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="180 230 940 440" width="940" height="440" role="img" aria-label="Ilustración de un camión cisterna de Combustibles Fiel en carretera"><title>Ilustración de un camión cisterna de Combustibles Fiel en carretera</title>${defs}
  <defs>
    <linearGradient id="fadeX" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".14" stop-color="#fff"/><stop offset=".86" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="fadeY" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#fff"/><stop offset=".8" stop-color="#fff"/><stop offset="1" stop-color="#000"/>
    </linearGradient>
    <mask id="edge" maskUnits="userSpaceOnUse" x="180" y="230" width="940" height="440">
      <rect x="180" y="230" width="940" height="440" fill="url(#fadeX)"/>
    </mask>
    <mask id="edgeY" maskUnits="userSpaceOnUse" x="180" y="230" width="940" height="440">
      <rect x="180" y="230" width="940" height="440" fill="url(#fadeY)"/>
    </mask>
  </defs>
  <circle cx="930" cy="300" r="70" fill="${C.blue5}" opacity=".22"/>
  <circle cx="930" cy="300" r="40" fill="${C.blue5}" opacity=".32"/>
  <g mask="url(#edgeY)"><g mask="url(#edge)">
    ${hills(1200, 700, 500, '#1A4673', '#163E66')}
    ${road(1200, 560)}
  </g></g>
  ${tanker(330, 372, 1.25)}
</svg>
`);

// 2. Calefacción: casa con chimenea y camión llenando el depósito.
writeFileSync(join(out, 'gasoleo-calefaccion.svg'), svg(800, 500, `
  <rect width="800" height="500" fill="url(#skyG)"/>
  ${hills(800, 500, 360, '#D6E5F3', '#C9DCEE')}
  <rect x="0" y="420" width="800" height="80" fill="#B8CCE0"/>
  <g transform="translate(70 170)">
    <rect x="0" y="90" width="250" height="170" fill="${C.white}"/>
    <path d="M-20 100 L125 0 L270 100 Z" fill="${C.navy}"/>
    <rect x="180" y="20" width="30" height="60" fill="${C.navy9}"/>
    <path d="M195 10 q-14 -18 0 -36 q14 -18 0 -36" fill="none" stroke="${C.steel2}" stroke-width="6" stroke-linecap="round" opacity=".7"/>
    <rect x="30" y="130" width="60" height="55" rx="4" fill="#FFE6A3"/>
    <rect x="58" y="130" width="4" height="55" fill="${C.white}"/>
    <rect x="150" y="160" width="60" height="100" rx="4" fill="${C.blue}"/>
    <rect x="262" y="200" width="70" height="60" rx="10" fill="${C.green}"/>
    <rect x="262" y="215" width="70" height="6" fill="${C.white}" opacity=".6"/>
  </g>
  <path d="M402 400 C 380 400, 380 405, 365 405" stroke="${C.ink}" stroke-width="6" fill="none"/>
  ${tanker(390, 260, 0.68)}
`, 'Ilustración de suministro de gasóleo de calefacción a una vivienda'));

// 3. Automoción: camión cisterna y furgonetas de flota.
const van = (x, y, c) => `<g transform="translate(${x} ${y})">
  <rect x="0" y="20" width="150" height="70" rx="10" fill="${c}"/>
  <path d="M150 40 h28 q10 0 16 10 l16 26 v14 h-60 z" fill="${c}"/>
  <path d="M156 46 h20 q6 0 10 6 l12 20 h-42 z" fill="${C.sky}"/>
  <circle cx="40" cy="92" r="16" fill="${C.ink}"/><circle cx="40" cy="92" r="7" fill="${C.steel}"/>
  <circle cx="175" cy="92" r="16" fill="${C.ink}"/><circle cx="175" cy="92" r="7" fill="${C.steel}"/>
</g>`;
writeFileSync(join(out, 'gasoleo-automocion.svg'), svg(800, 500, `
  <rect width="800" height="500" fill="url(#skyG)"/>
  <rect x="0" y="330" width="800" height="170" fill="#C9D6E3"/>
  ${Array.from({ length: 5 }, (_, i) => `<rect x="${i * 170 + 30}" y="460" width="100" height="6" rx="3" fill="${C.white}" opacity=".8"/>`).join('')}
  <rect x="560" y="150" width="200" height="190" rx="6" fill="${C.white}"/>
  <rect x="560" y="150" width="200" height="30" fill="${C.navy}"/>
  <rect x="590" y="210" width="60" height="130" fill="${C.steel}"/>
  <rect x="670" y="210" width="60" height="130" fill="${C.steel}"/>
  ${van(560, 340, C.blue)}
  ${tanker(30, 200, 0.85)}
`, 'Ilustración de suministro de gasóleo A para flotas de vehículos'));

// 4. Agrícola: tractor en campo.
writeFileSync(join(out, 'gasoleo-agricola.svg'), svg(800, 500, `
  <rect width="800" height="500" fill="url(#skyG)"/>
  <circle cx="650" cy="110" r="50" fill="#FFE6A3"/>
  <path d="M0 300 C 200 250, 500 280, 800 240 V 500 H 0 Z" fill="#CFE8DC"/>
  ${Array.from({ length: 9 }, (_, i) => `<path d="M${-40 + i * 110} 500 L ${300 + i * 40} 300" stroke="${C.greenSoft}" stroke-width="16"/>`).join('')}
  <path d="M0 300 C 200 250, 500 280, 800 240" stroke="#9FD3BC" stroke-width="4" fill="none"/>
  <g transform="translate(250 240)">
    <ellipse cx="160" cy="205" rx="190" ry="10" fill="#0B243E" opacity=".15"/>
    <rect x="60" y="90" width="210" height="60" rx="10" fill="${C.green}"/>
    <path d="M150 90 V 20 h90 q12 0 14 12 l10 58 z" fill="${C.green}"/>
    <path d="M162 32 h70 l8 50 h-78 z" fill="${C.sky}"/>
    <rect x="40" y="70" width="14" height="40" rx="4" fill="${C.ink}"/>
    <rect x="44" y="40" width="6" height="34" fill="${C.ink}"/>
    <circle cx="250" cy="150" r="56" fill="${C.ink}"/><circle cx="250" cy="150" r="28" fill="#F2C14E"/><circle cx="250" cy="150" r="9" fill="${C.ink}"/>
    <circle cx="90" cy="168" r="36" fill="${C.ink}"/><circle cx="90" cy="168" r="17" fill="#F2C14E"/><circle cx="90" cy="168" r="6" fill="${C.ink}"/>
  </g>
`, 'Ilustración de un tractor, uso del gasóleo B agrícola'));

// 5. Empresas e industria: nave industrial con depósito.
writeFileSync(join(out, 'suministro-empresas.svg'), svg(800, 500, `
  <rect width="800" height="500" fill="url(#skyG)"/>
  <rect x="0" y="400" width="800" height="100" fill="#C9D6E3"/>
  <g transform="translate(60 140)">
    <path d="M0 80 L120 20 L240 80 L360 20 L480 80 V 260 H 0 Z" fill="${C.navy}"/>
    <rect x="30" y="130" width="420" height="16" fill="${C.blue}"/>
    ${[50, 150, 250, 350].map((x) => `<rect x="${x}" y="170" width="70" height="90" fill="${C.steel}"/><rect x="${x}" y="170" width="70" height="8" fill="${C.steel2}"/>`).join('')}
    <rect x="400" y="-40" width="26" height="120" fill="${C.ink}"/>
  </g>
  <g transform="translate(570 250)">
    <rect x="0" y="40" width="190" height="110" rx="55" fill="${C.white}" stroke="${C.steel}" stroke-width="4"/>
    <rect x="0" y="95" width="190" height="12" fill="${C.green}"/>
    <rect x="30" y="150" width="14" height="40" fill="${C.ink}"/><rect x="146" y="150" width="14" height="40" fill="${C.ink}"/>
    <text x="95" y="82" text-anchor="middle" font-family="Manrope, Arial, sans-serif" font-weight="800" font-size="22" fill="${C.navy}">GASÓLEO</text>
  </g>
`, 'Ilustración de una nave industrial con depósito de gasóleo'));

// 6. Leña y pellets.
writeFileSync(join(out, 'lena-pellets.svg'), svg(800, 500, `
  <rect width="800" height="500" fill="#F6F1EA"/>
  <rect x="0" y="390" width="800" height="110" fill="#E7DCCD"/>
  <g transform="translate(110 200)">
    ${[[0, 140], [90, 140], [180, 140], [45, 62], [135, 62], [90, -16]].map(([x, y]) => `
      <rect x="${x}" y="${y}" width="200" height="78" rx="39" fill="#9B6B43"/>
      <circle cx="${x + 39}" cy="${y + 39}" r="37" fill="#E8C9A0"/>
      <circle cx="${x + 39}" cy="${y + 39}" r="24" fill="none" stroke="#C99D6B" stroke-width="3"/>
      <circle cx="${x + 39}" cy="${y + 39}" r="11" fill="none" stroke="#C99D6B" stroke-width="3"/>`).join('')}
  </g>
  <g transform="translate(520 250)">
    <path d="M10 0 h170 l10 160 h-190 z" fill="${C.navy}"/>
    <rect x="30" y="40" width="130" height="60" rx="6" fill="${C.white}"/>
    <text x="95" y="80" text-anchor="middle" font-family="Manrope, Arial, sans-serif" font-weight="800" font-size="22" fill="${C.navy}">PELLET</text>
    ${Array.from({ length: 14 }, (_, i) => `<rect x="${-10 + (i * 37) % 220}" y="${168 + (i % 3) * 8}" width="16" height="7" rx="3.5" fill="#C99D6B" transform="rotate(${(i * 23) % 60 - 30} ${(i * 37) % 220} ${170 + (i % 3) * 8})"/>`).join('')}
  </g>
`, 'Ilustración de leña de encina y saco de pellets'));

// 7. Flota: dos camiones (pequeño y grande) para comunicar el rango de capacidades.
writeFileSync(join(out, 'flota-cisternas.svg'), svg(1000, 520, `
  <rect width="1000" height="520" fill="url(#skyG)"/>
  ${hills(1000, 520, 340, '#D6E5F3', '#C9DCEE')}
  ${road(1000, 420)}
  ${tanker(40, 230, 0.62)}
  ${tanker(410, 150, 1.0)}
`, 'Ilustración de camiones cisterna de distinta capacidad de la flota'));

// 8. Empresa: oficina/base con camión.
writeFileSync(join(out, 'empresa-base.svg'), svg(800, 560, `
  <rect width="800" height="560" fill="url(#skyG)"/>
  <rect x="0" y="430" width="800" height="130" fill="#C9D6E3"/>
  <g transform="translate(60 150)">
    <rect x="0" y="40" width="360" height="240" fill="${C.white}"/>
    <rect x="0" y="40" width="360" height="44" fill="${C.navy}"/>
    <text x="180" y="70" text-anchor="middle" font-family="Manrope, Arial, sans-serif" font-weight="800" font-size="22" fill="${C.white}">COMBUSTIBLES FIEL</text>
    ${[30, 130, 230].map((x) => `<rect x="${x}" y="110" width="80" height="60" rx="4" fill="${C.sky}"/>`).join('')}
    <rect x="140" y="190" width="80" height="90" fill="${C.blue}"/>
    <rect x="290" y="190" width="50" height="90" fill="${C.steel}"/>
  </g>
  ${tanker(420, 300, 0.62)}
`, 'Ilustración de la base de Combustibles Fiel con un camión cisterna'));

console.log('Ilustraciones generadas en', out);
