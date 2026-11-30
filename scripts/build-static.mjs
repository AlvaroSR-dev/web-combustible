// Compilación estática para GitHub Pages: `npm run build:static` → carpeta /out.
// La ruta /api/contact necesita servidor, así que se aparta durante la compilación y se restaura al acabar.
import { renameSync, existsSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const api = join(root, 'src/app/api');
const parked = join(root, 'src/api.parked');
const env = { ...process.env, STATIC_EXPORT: 'true', NEXT_PUBLIC_STATIC_EXPORT: 'true' };

if (existsSync(api)) renameSync(api, parked);
try {
  execSync('npx next build', { stdio: 'inherit', cwd: root, env });
  execSync('node scripts/static-redirects.mjs', { stdio: 'inherit', cwd: root, env });
} finally {
  if (existsSync(parked)) renameSync(parked, api);
}
