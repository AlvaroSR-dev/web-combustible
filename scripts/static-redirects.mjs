// Tras `next build` con STATIC_EXPORT=true: crea páginas de redirección para las URLs antiguas
// y el archivo .nojekyll que necesita GitHub Pages para servir la carpeta _next.
import { mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import redirects from '../redirects.mjs';

const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'out');
const base = (process.env.NEXT_PUBLIC_BASE_PATH || '').replace(/\/$/, '');
const site = (process.env.NEXT_PUBLIC_SITE_URL || '').replace(/\/$/, '');

for (const [from, to] of redirects) {
  if (from === '/index.html' || from === '/index.htm') continue; // /index.html ya es la página de inicio
  const target = `${base}${to === '/' ? '/' : `${to}/`}`;
  const file = from.endsWith('.html') || from.endsWith('.htm') ? join(out, from) : join(out, from, 'index.html');
  if (existsSync(file)) continue;
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(
    file,
    `<!doctype html><html lang="es"><head><meta charset="utf-8"><title>Redirigiendo…</title>` +
      `<link rel="canonical" href="${site}${to === '/' ? '' : to}"><meta name="robots" content="noindex">` +
      `<meta http-equiv="refresh" content="0; url=${target}"><script>location.replace(${JSON.stringify(target)})</script></head>` +
      `<body><p>Esta página se ha movido: <a href="${target}">${target}</a></p></body></html>`,
  );
  console.log(`redirección ${from} → ${target}`);
}
writeFileSync(join(out, '.nojekyll'), '');
