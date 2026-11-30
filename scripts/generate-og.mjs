// Genera public/og-image.png (1200x630) a partir de la ilustración del hero.
// Uso: node scripts/generate-og.mjs  (requiere Playwright y Chromium)
import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const hero = readFileSync(join(root, 'public/images/hero-camion-cisterna.svg'), 'utf8');
const logo = `data:image/png;base64,${readFileSync(join(root, 'public/brand/logo-fiel-240.png')).toString('base64')}`;
const bp = `data:image/png;base64,${readFileSync(join(root, 'public/brand/bp-distribuidor.png')).toString('base64')}`;
const html = `<!doctype html><html><body style="margin:0;width:1200px;height:630px;background:radial-gradient(ellipse at top right,#3A755866,transparent 60%),#12365B;font-family:Arial,Helvetica,sans-serif;color:#fff;position:relative;overflow:hidden">
<div style="position:absolute;left:70px;top:64px;display:flex;align-items:center;gap:18px"><img src="${logo}" style="height:80px">
<div><div style="font-size:34px;font-weight:900;line-height:1.1">Combustibles Fiel</div><div style="font-size:18px;color:#B9DEC6;font-weight:700;margin-top:4px">Gasóleo a domicilio</div></div></div>
<div style="position:absolute;left:70px;top:200px;width:620px"><div style="font-size:54px;font-weight:900;line-height:1.08">Gasóleo a domicilio en Madrid y Castilla-La Mancha</div>
<div style="margin-top:28px;display:flex;align-items:center;gap:14px;font-size:22px;color:#dfece3"><img src="${bp}" style="height:44px">Distribuidor oficial de Productos BP · 916 165 576</div></div>
<div style="position:absolute;right:-40px;bottom:40px;width:640px">${hero.replace('<svg ', '<svg style="width:100%;height:auto" ')}</div>
<div style="position:absolute;left:0;right:0;bottom:0;height:10px;background:#009B65"></div></body></html>`;

const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html);
await page.screenshot({ path: join(root, 'public/og-image.png') });
await browser.close();
console.log('public/og-image.png generada');
