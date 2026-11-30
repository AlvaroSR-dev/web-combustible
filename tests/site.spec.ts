import { test, expect, type Page } from '@playwright/test';
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

async function sitemapPaths(page: Page) {
  const xml = await (await page.request.get('/sitemap.xml')).text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname || '/');
}

async function dismissCookies(page: Page) {
  const reject = page.getByRole('region', { name: 'Aviso de cookies' }).getByRole('button', { name: 'Rechazar' });
  if (await reject.isVisible().catch(() => false)) await reject.click();
}

test.describe('Todas las páginas', () => {
  test('cargan, tienen metadatos, un H1 y sin errores de consola ni imágenes rotas', async ({ page }, info) => {
    test.skip(info.project.name !== 'desktop', 'basta con una pasada');
    const paths = await sitemapPaths(page);
    expect(paths.length).toBeGreaterThanOrEqual(23);
    const titles = new Set<string>();
    for (const path of paths) {
      const errors: string[] = [];
      page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
      page.on('pageerror', (e) => errors.push(e.message));
      const res = await page.goto(path, { waitUntil: 'networkidle' });
      expect(res?.status(), path).toBe(200);
      await expect(page.locator('h1'), path).toHaveCount(1);
      const title = await page.title();
      expect(title.length, path).toBeGreaterThan(10);
      expect(titles.has(title), `title duplicado en ${path}`).toBeFalsy();
      titles.add(title);
      const desc = await page.locator('meta[name="description"]').getAttribute('content');
      expect(desc?.length ?? 0, path).toBeGreaterThan(50);
      await expect(page.locator('link[rel="canonical"]'), path).toHaveCount(1);
      await expect(page.locator('meta[property="og:title"]'), path).toHaveCount(1);
      const broken = await page.evaluate(() =>
        [...document.images].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.src),
      );
      expect(broken, path).toEqual([]);
      const ld = await page.locator('script[type="application/ld+json"]').allTextContents();
      expect(ld.length, path).toBeGreaterThan(0);
      ld.forEach((t) => JSON.parse(t));
      expect(errors, path).toEqual([]);
      page.removeAllListeners('console');
      page.removeAllListeners('pageerror');
    }
  });

  test('todos los enlaces internos responden', async ({ page }, info) => {
    test.skip(info.project.name !== 'desktop', 'basta con una pasada');
    const paths = await sitemapPaths(page);
    const links = new Set<string>();
    for (const p of paths) {
      await page.goto(p);
      const hrefs = await page.locator('a[href]').evaluateAll((as) => as.map((a) => (a as HTMLAnchorElement).getAttribute('href')!));
      hrefs.forEach((h) => links.add(h));
    }
    const bad: string[] = [];
    for (const h of links) {
      if (h.startsWith('tel:')) {
        expect(h).toMatch(/^tel:\+34\d{9}$/);
        continue;
      }
      if (h.startsWith('mailto:')) {
        expect(h).toMatch(/^mailto:[^@]+@[^@]+\.\w+$/);
        continue;
      }
      if (/^https?:/.test(h)) continue; // externos (Facebook, Google Maps)
      if (h === '#contenido') continue; // enlace "saltar al contenido" (existe en todas las páginas)
      expect(h.startsWith('/'), `enlace relativo raro: ${h}`).toBeTruthy();
      const [path, hash] = h.split('#');
      const res = await page.request.get(path || '/');
      if (res.status() >= 400) bad.push(`${h} → ${res.status()}`);
      if (hash) {
        await page.goto(path || '/');
        if ((await page.locator(`#${hash}`).count()) === 0) bad.push(`${h} → ancla inexistente`);
      }
    }
    expect(bad).toEqual([]);
  });
});

test('redirecciones 301 de URLs antiguas', async ({ request }) => {
  const cases: [string, string][] = [
    ['/index.html', '/'],
    ['/index-2.html', '/empresa'],
    ['/index-4.html', '/'],
    ['/es', '/'],
    ['/zonas', '/zonas-de-distribucion'],
  ];
  for (const [from, to] of cases) {
    const res = await request.get(from, { maxRedirects: 0 });
    expect(res.status(), from).toBe(301);
    expect(new URL(res.headers()['location'], 'http://x').pathname, from).toBe(to);
  }
  // Las URLs originales de páginas locales y BP se conservan con 200
  for (const p of ['/es/gasoleo-calefaccion-a-domicilio-brunete', '/producto/colaboracion-bp-oil-espana', '/politica-de-privacidad']) {
    expect((await request.get(p, { maxRedirects: 0 })).status(), p).toBe(200);
  }
});

test('robots.txt y sitemap.xml', async ({ request }) => {
  const robots = await (await request.get('/robots.txt')).text();
  expect(robots).toContain('Sitemap:');
  expect(robots).toContain('Disallow: /api/');
  const sm = await (await request.get('/sitemap.xml')).text();
  expect(sm).toContain('/es/gasoleo-para-calefaccion-precio-sevilla-la-nueva');
});

test('sin scroll horizontal', async ({ page }) => {
  for (const path of ['/', '/contacto', '/zonas-de-distribucion', '/productos', '/servicios/gasoleo-agricola', '/es/gasoleo-calefaccion-a-domicilio-majadahonda', '/politica-de-cookies']) {
    await page.goto(path);
    const [sw, iw] = await page.evaluate(() => [document.documentElement.scrollWidth, window.innerWidth]);
    expect(sw, path).toBeLessThanOrEqual(iw);
  }
});

test('menú de navegación', async ({ page }, info) => {
  await page.goto('/');
  await dismissCookies(page);
  if (info.project.name === 'mobile') {
    const toggle = page.getByRole('button', { name: 'Abrir menú' });
    await toggle.click();
    const menu = page.locator('#menu-movil');
    await expect(menu).toBeVisible();
    await menu.getByRole('button', { name: /Mostrar apartados de Servicios/ }).click();
    await menu.getByRole('link', { name: 'Gasóleo agrícola' }).click();
    await expect(page).toHaveURL(/\/servicios\/gasoleo-agricola$/);
    await expect(page.locator('#menu-movil')).toBeHidden();
    await expect(page.locator('h1')).toContainText('Gasóleo agrícola');
  } else {
    const nav = page.getByRole('navigation', { name: 'Principal' });
    await nav.getByRole('link', { name: 'Servicios' }).hover();
    await nav.getByRole('link', { name: 'Gasóleo para calefacción' }).click();
    await expect(page).toHaveURL(/\/servicios\/gasoleo-calefaccion$/);
    await nav.getByRole('link', { name: 'Nuestra flota' }).click();
    await expect(page).toHaveURL(/\/flota$/);
  }
});

test('contacto rápido: teléfono y email', async ({ page }, info) => {
  await page.goto('/');
  await expect(page.locator('a[href="tel:+34916165576"]').first()).toBeAttached();
  await expect(page.locator('a[href="mailto:info@combustiblesfiel.com"]').first()).toBeAttached();
  if (info.project.name === 'mobile') {
    await expect(page.getByRole('link', { name: 'Llamar al 916 165 576' }).last()).toBeVisible();
  }
  // No hay botón de WhatsApp (número no verificado)
  await expect(page.locator('a[href*="wa.me"], a[href*="whatsapp"]')).toHaveCount(0);
});

test('cookies: rechazar no carga terceros; aceptar carga el mapa', async ({ page, context }) => {
  await page.goto('/contacto');
  const banner = page.getByRole('region', { name: 'Aviso de cookies' });
  await expect(banner).toBeVisible();
  await banner.getByRole('button', { name: 'Rechazar' }).click();
  await expect(banner).toBeHidden();
  let consent = (await context.cookies()).find((c) => c.name === 'cf_consent');
  expect(JSON.parse(decodeURIComponent(consent!.value)).thirdParty).toBe(false);
  await expect(page.locator('iframe')).toHaveCount(0);
  await page.reload();
  await expect(banner).toBeHidden();
  // Configurar desde el pie
  await page.getByRole('button', { name: 'Configurar cookies' }).click();
  const dialog = page.getByRole('dialog', { name: 'Configurar cookies' });
  await dialog.getByLabel(/Contenido de terceros/).check();
  await dialog.getByRole('button', { name: 'Guardar' }).click();
  consent = (await context.cookies()).find((c) => c.name === 'cf_consent');
  expect(JSON.parse(decodeURIComponent(consent!.value)).thirdParty).toBe(true);
  await expect(page.locator('iframe[title^="Mapa"]').first()).toBeAttached();
});

test.describe('formulario de contacto', () => {
  test('valida los campos', async ({ page }) => {
    await page.goto('/contacto');
    await dismissCookies(page);
    const form = page.locator('#formulario form');
    await form.getByRole('button', { name: 'Enviar solicitud' }).click();
    await expect(form.locator('.field-error')).toHaveCount(7);
    await expect(page.locator('#f-name')).toBeFocused();
    await form.getByLabel(/Correo electrónico/).fill('no-es-un-email');
    await form.getByLabel(/Correo electrónico/).blur();
    await expect(page.locator('#f-email-error')).toHaveText('Introduzca un correo electrónico válido.');
  });

  test('la API rechaza datos no válidos', async ({ request }) => {
    const res = await request.post('/api/contact', { data: { name: 'A', email: 'x' } });
    expect(res.status()).toBe(422);
    const body = await res.json();
    expect(Object.keys(body.errors)).toEqual(expect.arrayContaining(['name', 'phone', 'email', 'supplyType', 'locality', 'message', 'privacy']));
  });

  test('envía un correo real por SMTP', async ({ page }, info) => {
    const mailbox = join(__dirname, '.mailbox');
    test.skip(!existsSync(mailbox), 'SMTP de pruebas no arrancado');
    const before = new Set(readdirSync(mailbox));
    const tag = `Prueba ${info.project.name} ${Date.now()}`;
    await page.goto('/es/gasoleo-calefaccion-a-domicilio-pozuelo-de-alarcon');
    await dismissCookies(page);
    const form = page.locator('#formulario form');
    await expect(form.getByLabel(/Localidad de entrega/)).toHaveValue('Pozuelo de Alarcón');
    await form.getByLabel(/Nombre y apellidos/).fill(tag);
    await form.getByLabel(/Teléfono/).fill('600 123 456');
    await form.getByLabel(/Correo electrónico/).fill('cliente@example.com');
    await form.getByLabel(/Tipo de suministro/).selectOption('Gasóleo de calefacción (C)');
    await form.getByLabel(/Mensaje/).fill('Necesito unos 1.500 litros para el depósito de casa.');
    await form.getByLabel(/política de privacidad/).check();
    await form.getByRole('button', { name: 'Enviar solicitud' }).click();
    await expect(page.getByTestId('form-success')).toBeVisible();
    await expect.poll(() => readdirSync(mailbox).filter((f) => !before.has(f)).length).toBeGreaterThan(0);
    const files = readdirSync(mailbox).filter((f) => !before.has(f));
    const content = files.map((f) => readFileSync(join(mailbox, f), 'utf8')).join('\n');
    expect(content).toContain(tag);
    expect(content).toContain('info@combustiblesfiel.com');
  });
});
