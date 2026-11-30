# Auditoría de contenidos — Combustibles Fiel

Fecha: 30/11/2026

## 1. Cómo se ha hecho y qué ha fallado

El entorno donde se ha desarrollado el proyecto **no tiene acceso de red** a estos dominios. El proxy rechaza la conexión (HTTP 403 en el CONNECT) y no resuelve el DNS:

| URL | Resultado |
|---|---|
| https://www.combustiblesfiel.com/index.html | Bloqueada (403 proxy / ENOTFOUND) |
| https://www.combustiblesfiel.es/ (+ sitemap.xml, robots.txt) | Bloqueada |
| https://www.agrupaciongasoil.es/ | Bloqueada |
| https://web.archive.org/ (Wayback Machine) | Bloqueada |
| r.jina.ai, caché de Google | Bloqueadas |
| images.unsplash.com, images.pexels.com, upload.wikimedia.org | Bloqueadas |

Se pidió ampliar la lista de hosts permitidos del entorno y la petición fue rechazada. Por eso la auditoría se ha reconstruido con **resultados indexados en buscadores** (títulos, URLs y fragmentos de las páginas de la empresa), la **ficha de distribuidores de bp España** y **directorios y registros mercantiles**.

**Consecuencias:**
- No se ha podido descargar ningún texto íntegro, logotipo, fotografía ni icono de la web original.
- La web de referencia (Agrupación Gasoil) no se ha podido inspeccionar visualmente. Se ha seguido el patrón que se pide en el briefing: cabecera con teléfono y CTA, hero con imagen, tarjetas de servicios, bloque de flota, zonas, CTA y footer completo.

## 2. Dominios detectados

| Dominio | Observación |
|---|---|
| combustiblesfiel.com | Web antigua (index.html, index-2.html "Empresa", index-4.html). Email info@combustiblesfiel.com |
| combustiblesfiel.es | Web actual indexada, con las páginas locales y la página BP. Apple Maps enlaza aquí |
| gasoleosfiel.com | Aparece en empresite (eleconomista) con index-2.html "Empresa". Posible dominio antiguo o de "Gasóleos Fiel SL" |

**Validar:** cuál es el dominio canónico definitivo. El proyecto usa `https://www.combustiblesfiel.es` (configurable con `NEXT_PUBLIC_SITE_URL`).

## 3. URLs encontradas (indexadas)

### combustiblesfiel.es
| URL | Título indexado | Tratamiento en la nueva web |
|---|---|---|
| / | Gasóleo calefacción a domicilio Brunete | Inicio `/` |
| /es/gasoleo-calefaccion-a-domicilio-brunete | Gasóleo para calefacción a domicilio en Brunete | **Se conserva la URL** |
| /es/gasoleo-calefaccion-a-domicilio-majadahonda | Gasóleo para calefacción a domicilio Majadahonda: Combustibles Fiel | **Se conserva** |
| /es/gasoleo-para-calefaccion-a-domicilio-boadilla-del-monte | Gasóleo calefacción a domicilio Boadilla del Monte: Combustibles Fiel | **Se conserva** |
| /es/gasoleo-calefaccion-a-domicilio-pozuelo-de-alarcon | Gasóleo calefacción a domicilio Pozuelo de Alarcón: Combustibles Fiel | **Se conserva** |
| /es/gasoleo-para-calefaccion-a-precio-villaviciosa-de-odon | Gasóleo para calefacción a precio en Villaviciosa de Odón | **Se conserva** |
| /es/gasoleo-para-calefaccion-precio-sevilla-la-nueva | Gasóleo para calefacción a precio asequible en Sevilla la Nueva | **Se conserva** |
| /producto/colaboracion-bp-oil-espana | Distribuidor Oficial BP OIL España - Combustibles Fiel | **Se conserva** |
| /es/blog/razones-para-elegir-una-calefaccion-que-funcione-a-gasoil/ | Gasóleo de calefacción a domicilio en Brunete: sus ventajas | **Se conserva** (artículo reescrito) |
| /politica-de-privacidad | Política de privacidad | **Se conserva** |

### combustiblesfiel.com (web antigua)
| URL | Título indexado | Redirección 301 |
|---|---|---|
| /index.html | Gasoleo y Leña a Domicilio Madrid y Castilla la Mancha | → `/` |
| /index-2.html | Empresa - Gasoleo a Domicilio Madrid y Castilla la Mancha | → `/empresa` |
| /index-4.html | Gasoleo y Leña a Domicilio Madrid y Castilla la Mancha | → `/` (contenido exacto desconocido) |

Las redirecciones de las rutas `.html` están en `next.config.mjs`. Si `combustiblesfiel.com` se apunta al mismo servidor, también hay que redirigir el dominio completo a `.es` en el DNS o hosting.

## 4. Contenido recuperado (fragmentos de la propia empresa)

- "Empresa familiar con más de 30 años de experiencia en el sector, dedicada al transporte y venta de gasóleo." (web .es)
- La web antigua dice "más de 20 años de experiencia en el sector" → **contradicción**; se usa la versión actual (más de 30).
- "Distribuidores oficiales de BP Oil para todo tipo de vehículos y usos: automoción, agrícola y calefacción."
- "El gasóleo tipo A está indicado para la industria; el tipo B para las empresas agrícolas, y el tipo C para las calefacciones."
- El sistema de calefacción con gasóleo C resulta más económico que el gasóleo A (fragmento de página local).
- Flota propia de camiones cisterna con **contadores analógicos homologados** y capacidades **desde 1.000 litros hasta 20.000**.
- "Llegamos a cualquier destino en menos de 24 horas."
- Página BP: se incorporaron a la red de distribuidores oficiales de BP OIL España para ofrecer mejor servicio y nuevos productos en su zona.
- Sevilla la Nueva: especialistas en distribución de gasóleo de calefacción a precio asequible; distribuidor oficial de BP Oil España.
- Brunete: el suministro y la distribución de gasóleo de calefacción a domicilio son su actividad principal.
- Pozuelo de Alarcón: flexibilidad de horarios, entregan el gasóleo cuando mejor le venga al cliente.
- Web antigua: servicio en la Comunidad de Madrid y Castilla-La Mancha; zonas en Castilla-La Mancha: **Toledo, Albacete, Guadalajara, Ciudad Real y Cuenca**.
- Web antigua: suministro de **leña de encina y pellets**.
- Reseñas de clientes en directorios: chóferes puntuales que avisan antes de llegar. **No se publican** como testimonios porque no se pueden verificar ni citar.

## 5. Datos corporativos

| Dato | Valor | Fuente | Estado |
|---|---|---|---|
| Razón social | COMBUSTIBLES FIEL, S.L. | Política de privacidad .es | OK |
| CIF | B02223139 | Política de privacidad, empresia | OK |
| Domicilio social | C/ San Juan 13, 02600 Villarrobledo (Albacete) | Política de privacidad, Iberinform | OK |
| Constitución | 05/12/1995 | empresia (Axesor) | No se publica (dato de registro) |
| Base Madrid | C/ Plasencia 55, 28935 Móstoles (Madrid) | Web, qdq, bp | OK |
| Estación de servicio | C/ Arquímedes 62, 02600 Villarrobledo | Geoportal de gasolineras (Ministerio), facua, micarburante | OK. Páginas Amarillas dice "Av. Arquímedes 1"; **validar** |
| Oficina | Paseo de la Castellana 259C, 28046 Madrid | Un directorio | **No se publica. Validar** |
| Teléfono Madrid | 916 165 576 | Ficha bp, Nextdoor, qdq | OK (el más repetido) |
| Teléfono Villarrobledo | 967 145 503 | empresite, fichas de gasolinera | OK |
| Móvil | 661 838 891 | eInforma (sucursal Móstoles) | **No se publica. Validar** |
| Email | info@combustiblesfiel.com | Web, Facebook, ficha bp | OK |
| Otros emails | oficina@ / administracion@combustiblesfiel.com | empresite | No se publican. Validar |
| Horario Madrid | L-V 09:00–14:00 y 16:00–19:00; S-D cerrado | Web .es, Apple Maps | OK. qdq dice 15:00–18:00 → **validar** |
| Horario estación | L-S 07:00–22:00 | Geoportal de gasolineras | No se publica hasta que se valide |
| Facebook | facebook.com/combustiblesfiel | Resultado de búsqueda | Enlazado en el footer |
| Plantilla | 9 empleados | Directorio | No se publica |

## 6. Información descartada por no verificable

- Ficha de bp con posibles sucursales en Jacarilla (Alicante) y Ronda (Málaga): no se ha podido confirmar que sean de esta empresa. **No se publican.**
- "Fiel" en C/ Cueva de la Mora 7, Villaviciosa de Odón (tel. 918 050 857, Páginas Amarillas): puede ser "Gasóleos Fiel SL", otra sociedad. **No se publica. Validar.**
- "Ahorro de hasta un 30 %": aparece en la web original, pero sin contexto (¿frente a qué?). **No se publica.**
- WhatsApp: no hay ningún número verificado, así que **no hay botón de WhatsApp**.

## 7. Recursos gráficos

| Recurso | Estado |
|---|---|
| Logotipo original | **Incorporado** (lo facilitó la empresa el 30/11/2026). Archivos en `public/brand/` (PNG y WebP), favicon e iconos en `public/`. Se ha rellenado de blanco el interior del óvalo, porque en el PNG las letras eran transparentes |
| Fotos de camiones y flota | **Pendientes.** Se usan ilustraciones vectoriales creadas para el proyecto (`public/images/*.svg`) |
| Fotos de instalaciones | Pendientes |
| Logotipo bp | **Incorporado** el sello "Distribuidor oficial de Productos BP" que facilitó la empresa (`public/brand/bp-distribuidor.png`). Es de baja resolución (95×59 px): conviene pedir a BP el archivo oficial en vectorial |
| Imágenes de Agrupación Gasoil | No se usan |

Cómo sustituir las ilustraciones: ver `docs/IMAGENES.md`.

## 8. Páginas pendientes de recuperar

- Texto íntegro de todas las páginas de combustiblesfiel.es y .com (solo hay fragmentos).
- Aviso legal y política de cookies originales: se han redactado de nuevo con los datos registrales.
- Galería de fotos original (si existía).
- Posibles páginas locales no indexadas (otras localidades).
- Resto de artículos del blog.

Con acceso a la web original, lo primero es comparar los textos de `src/data/*.ts` con los originales y sustituir las ilustraciones por fotos reales.

## 9. Pendiente de validar por la empresa antes de publicar

1. **Fotografías reales** (ver `docs/IMAGENES.md`) y logotipos en vectorial (SVG) si existen.
2. **Datos registrales** (Registro Mercantil: tomo, folio, hoja) para completar el aviso legal (LSSI art. 10).
3. **Horario de tarde**: se publica 16:00–19:00 (web .es y Apple Maps); qdq indica 15:00–18:00.
4. **Dirección exacta de la estación de Villarrobledo**: C/ Arquímedes 62 (geoportal del Ministerio) frente a "Av. Arquímedes 1" (Páginas Amarillas). También su horario, para publicarlo.
5. **Móvil 661 838 891** y **oficina en P.º de la Castellana 259C**: confirmar si son de la empresa.
6. **Número de WhatsApp**: si existe, se puede añadir un botón.
7. **Leña y pellets**: confirmar si se siguen vendiendo y en qué zonas (venía de la web antigua).
8. **Suministro a comunidades de propietarios**: se menciona como un tipo de cliente de calefacción (Majadahonda, servicio de calefacción). Confirmarlo.
9. **Otras localidades** con página propia en la web original que no estuvieran indexadas.
10. **Dominio canónico** (.es o .com) y redirección del dominio sobrante.
11. **Texto del artículo del blog**: se ha redactado de nuevo con información general, conservando la URL original.

## 10. Verificación final (30/11/2026)

- `npm run build`: 28 rutas generadas sin errores; `tsc --noEmit` sin errores.
- Playwright: **20/20 pruebas superadas** en escritorio y móvil (lista en el README).
- Envío real del formulario comprobado contra un SMTP local: el correo llega a `CONTACT_TO` con Reply-To del cliente. Sin SMTP configurado, la API responde 503 y la web ofrece teléfono y email.
- Lighthouse (móvil, simulación): rendimiento 93–97, accesibilidad 100, buenas prácticas 100, SEO 100 en inicio, servicios, zonas y una página local.
