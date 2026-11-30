# Imágenes: cómo sustituir las ilustraciones por fotografías reales

No se pudieron descargar las fotos originales de la empresa (ver AUDITORIA.md). La web usa ilustraciones vectoriales creadas para el proyecto (`public/images/*.svg`, generadas con `scripts/generate-illustrations.mjs`).

## Fotos recomendadas

| Ilustración actual | Foto real recomendada | Dónde se usa |
|---|---|---|
| `hero-camion-cisterna.svg` | Camión cisterna rotulado, en carretera o en reparto (horizontal, 2400×1400) | Hero de inicio, flota |
| `flota-cisternas.svg` | Flota aparcada, o un camión pequeño junto a uno grande | Inicio, flota, empresa |
| `empresa-base.svg` | Fachada de las instalaciones de Móstoles o Villarrobledo | Inicio, empresa |
| `gasoleo-calefaccion.svg` | Descarga en el depósito de una vivienda | Servicio de calefacción |
| `gasoleo-automocion.svg` | Suministro a una flota o a un depósito de empresa | Servicio de automoción |
| `gasoleo-agricola.svg` | Suministro en una explotación agrícola | Servicio agrícola |
| `suministro-empresas.svg` | Nave, obra o maquinaria | Empresas |
| `lena-pellets.svg` | Leña de encina y sacos de pellets | Productos |

## Pasos

1. Guardar la foto en `public/images/` en formato **AVIF o WebP** (o JPG de alta calidad: `next/image` la convierte a AVIF/WebP automáticamente).
2. Cambiar la ruta en `src/data/media.ts`.
3. En el hero, si la foto es clara, añadir una capa oscura (`bg-navy/60`) para que el texto se lea bien.
4. Escribir un `alt` descriptivo y real (por ejemplo, "Camión cisterna de Combustibles Fiel descargando gasóleo en Brunete").
5. Ejecutar `node scripts/generate-og.mjs` si se quiere regenerar la imagen para redes sociales.

## Logotipo

`src/components/Logo.tsx` y `public/logo.svg` son un logotipo tipográfico provisional. Hay que sustituirlos por el logotipo oficial en SVG.

**No se usa el logotipo de BP**, porque no hay autorización ni recurso oficial. Si BP lo facilita, se puede añadir en la sección "Distribuidor oficial" de la página de inicio y en `/producto/colaboracion-bp-oil-espana`.
