# Web corporativa de Combustibles Fiel

Web multipágina de Combustibles Fiel, S.L.: distribución de gasóleo a domicilio en Madrid y Castilla-La Mancha.

- **Stack:** Next.js 15 (App Router, páginas estáticas prerenderizadas) · React 19 · TypeScript · Tailwind CSS 3 · Lucide Icons · Nodemailer.
- **Identidad:** logotipo original de Fiel y sello BP en `public/brand/`. Paleta en `tailwind.config.ts`: azul marino `#12365B` (principal), verde bosque `#3A7558` (secundario, `brand`) y verde `#009B65` (acento).
- **Fuentes:** Inter y Manrope autoalojadas (`@fontsource-variable`), sin llamadas a Google Fonts.
- **Contenido:** separado en `src/data/` (empresa, servicios, localidades). Los teléfonos, horarios y direcciones se cambian solo en `src/data/company.ts`.

## Puesta en marcha

```bash
npm install
cp .env.example .env.local   # y rellenar las variables SMTP
npm run build
npm start                    # http://localhost:3000
```

Requiere Node 18.18 o superior. Se despliega en cualquier hosting con Node (Vercel, un VPS con PM2, etc.). El formulario necesita servidor: no uses `next export`.

## Variables de entorno

| Variable | Uso |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Dominio canónico (por defecto `https://www.combustiblesfiel.es`). Se usa en canonical, sitemap, Open Graph y Schema.org |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS` | Servidor de correo que envía el formulario |
| `CONTACT_TO` | Buzón que recibe las solicitudes (`info@combustiblesfiel.com`) |
| `CONTACT_FROM` | Remitente autorizado por el SMTP |
| `CONTACT_RATE_LIMIT` | Envíos por IP cada 10 minutos (por defecto 5) |
| `NEXT_PUBLIC_CONTACT_ENDPOINT` | Opcional: otra URL para enviar el formulario (por ejemplo, un servicio externo) |

Si falta la configuración SMTP, la API responde **503** y el formulario muestra el teléfono y el email. **No simula el envío.**

## Estructura

```
src/
  app/          Rutas (equivalente a pages/): una carpeta por URL, más api/contact, sitemap.ts y robots.ts
  components/   Header, Footer, ContactForm, CoverageMap, CookieConsent, MapEmbed…
  layouts/      PageHero, ContentWithAside, LocalityPage, LegalPage
  data/         company.ts, services.ts, localities.ts, media.ts (contenido)
  hooks/        useConsent, useScrolled
  lib/          seo.ts (metadatos), schema.ts (JSON-LD), validation.ts, consent.ts
  services/     contact.ts (cliente de la API), mailer.ts (SMTP, solo servidor)
  styles/       globals.css
public/images/  Ilustraciones SVG (sustituibles por fotos reales)
scripts/        Generadores de ilustraciones y de la imagen Open Graph
tests/          Pruebas Playwright y servidor SMTP de pruebas
docs/           Auditoría y guía de imágenes
```

## Mapa de URLs

| URL | Página |
|---|---|
| `/` | Inicio |
| `/empresa` | Empresa / Quiénes somos |
| `/servicios` | Servicios |
| `/servicios/gasoleo-calefaccion` · `/gasoleo-automocion` · `/gasoleo-agricola` · `/suministro-empresas` | Fichas de servicio |
| `/productos` | Gasóleo A, B, C, leña y pellets |
| `/producto/colaboracion-bp-oil-espana` | Distribuidor oficial BP (**URL original**) |
| `/flota` | Nuestra flota |
| `/zonas-de-distribucion` | Zonas, con mapa interactivo |
| `/es/gasoleo-…-brunete`, `-majadahonda`, `-boadilla-del-monte`, `-pozuelo-de-alarcon`, `-villaviciosa-de-odon`, `-sevilla-la-nueva` | Páginas locales (**URLs originales**) |
| `/gasoleo-a-domicilio-albacete` | Página local nueva (Albacete / Villarrobledo) |
| `/es/blog/razones-para-elegir-una-calefaccion-que-funcione-a-gasoil` | Artículo (**URL original**) |
| `/contacto` | Contacto y formulario |
| `/aviso-legal` · `/politica-de-privacidad` (**original**) · `/politica-de-cookies` | Textos legales |

Las redirecciones 301 (`/index.html`, `/index-2.html`, `/index-4.html`, `/es`…) están en `next.config.mjs`. Si `combustiblesfiel.com` sigue activo, redirige todo el dominio a `.es` en el DNS o el hosting.

## Despliegue en GitHub Pages (versión estática)

El workflow `.github/workflows/deploy-pages.yml` compila y publica la web en cada push a `main`
(`https://<usuario>.github.io/<repositorio>/`). Requisito: en GitHub, **Settings → Pages → Source: GitHub Actions**.

En Pages solo hay archivos estáticos, así que esta versión tiene diferencias:

| Función | Servidor Node (`npm run build && npm start`) | GitHub Pages (`npm run build:static`) |
|---|---|---|
| Formulario | API propia con SMTP | Servicio externo configurado en la variable `CONTACT_ENDPOINT` del repositorio (p. ej. `https://formsubmit.co/ajax/info@combustiblesfiel.com`). Sin ella, el formulario se sustituye por los botones de llamar y de email |
| URLs antiguas | Redirección 301 | Página HTML que redirige |
| Indexación | Normal | `noindex` por defecto, para no competir con el dominio oficial. Se quita creando la variable `NOINDEX=false` |

Para la web definitiva con dominio propio se recomienda la versión con servidor, por ejemplo en Vercel (plan gratuito): importar el repositorio y añadir las variables SMTP.

## Pruebas

```bash
node tests/smtp-sink.mjs &   # SMTP local que guarda los correos en tests/.mailbox
SMTP_HOST=127.0.0.1 SMTP_PORT=2525 CONTACT_TO=info@combustiblesfiel.com CONTACT_FROM=web@combustiblesfiel.com CONTACT_RATE_LIMIT=1000 npm start &
npm run test:e2e             # CHROMIUM_PATH=/ruta/a/chromium si hace falta
```

Qué comprueba: todas las páginas del sitemap (código 200, un H1, title único, description, canonical, Open Graph, JSON-LD válido, sin errores de consola ni imágenes rotas); todos los enlaces internos y sus anclas; redirecciones 301; robots y sitemap; que no haya scroll horizontal; el menú en escritorio y móvil; los enlaces tel: y mailto:; el consentimiento de cookies; la validación del formulario; y el envío real de un correo por SMTP. Se ejecuta en escritorio (1366 px) y en móvil (Pixel 7).

## Antes de publicar

Consulta `docs/AUDITORIA.md`, apartado 9: hay datos que la empresa tiene que validar, y faltan el logotipo y las fotografías reales.
