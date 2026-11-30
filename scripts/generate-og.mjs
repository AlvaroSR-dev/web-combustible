// Genera public/og-image.png (1200x630) a partir de la ilustración del hero.
// Uso: node scripts/generate-og.mjs  (requiere Playwright y Chromium)
import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const hero = readFileSync(join(root, 'public/images/hero-camion-cisterna.svg'), 'utf8');
const logo = readFileSync(join(root, 'public/logo.svg'), 'utf8');
const html = `<!doctype html><html><body style="margin:0;width:1200px;height:630px;background:radial-gradient(ellipse at top right,#2A7DBF55,transparent 60%),#12365B;font-family:Arial,Helvetica,sans-serif;color:#fff;position:relative;overflow:hidden">
<div style="position:absolute;left:70px;top:64px;display:flex;align-items:center;gap:18px"><div style="width:72px;height:72px">${logo}</div>
<div><div style="font-size:18px;letter-spacing:5px;color:#9cc8ee;font-weight:700">COMBUSTIBLES</div><div style="font-size:42px;font-weight:900;line-height:1">FIEL</div></div></div>
<div style="position:absolute;left:70px;top:200px;width:560px"><div style="font-size:54px;font-weight:900;line-height:1.08">Gasóleo a domicilio en Madrid y Castilla-La Mancha</div>
<div style="margin-top:24px;font-size:24px;color:#cfe0f0">Distribuidor oficial BP OIL España · 916 165 576</div></div>
<div style="position:absolute;right:-40px;bottom:40px;width:640px">${hero.replace('<svg ', '<svg style="width:100%;height:auto" ')}</div>
<div style="position:absolute;left:0;right:0;bottom:0;height:10px;background:#009B65"></div></body></html>`;

const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html);
await page.screenshot({ path: join(root, 'public/og-image.png') });
await browser.close();
console.log('public/og-image.png generada');
