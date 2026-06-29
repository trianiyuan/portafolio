# Handoff: Triani Yuan Argüello — Portfolio personal

## Overview
Portafolio personal y multifacético de **Triani Yuan Argüello**. Un solo sitio que reúne tres "mundos" o facetas profesionales:

1. **Project Management** (la faceta destacada) — perfil para reclutadores/empresas.
2. **Web & Diseño** — servicios de UX/UI y desarrollo orientados a pymes (con CTA de cotización).
3. **Brows Studio** — micropigmentación de cejas (galería antes/después, servicios/precios, reserva por WhatsApp).

El sitio es **bilingüe (ES/EN)** con un toggle en la barra superior, completamente **responsive**, y usa una sola paleta unificada (blanco · negro · greige · rojo).

La arquitectura de navegación es un **hub central (landing)** con tres "puertas". Al hacer clic en una, se muestra el mundo correspondiente (las vistas se intercambian en cliente, sin recargar la página).

---

## About the Design Files
Los archivos de este paquete (`Portfolio.html`, `styles.css`, `app.js`, `img/`) son una **referencia de diseño construida en HTML/CSS/JS vanilla** — un prototipo funcional que muestra el aspecto y comportamiento deseados. **No es necesariamente código de producción a copiar tal cual.**

Tienes dos caminos válidos:

- **Opción A — Seguir en HTML/CSS/JS (recomendado para este caso):** El prototipo ya es funcional, ligero y sin dependencias de build. Puedes abrirlo directamente en VS Code y seguir editándolo. Solo abre `Portfolio.html` en el navegador (o usa la extensión *Live Server* de VS Code) y edita los tres archivos. Esta es la ruta más simple si el objetivo es publicar el portafolio tal cual.
- **Opción B — Recrear en un framework (React/Next.js, Astro, Vue…):** Si prefieres integrarlo en un stack moderno (por ejemplo para desplegar en Vercel con un CMS), usa esta documentación para recrear las vistas como componentes, aplicando los patrones del framework elegido. El contenido y los tokens de diseño descritos abajo son la fuente de verdad.

> **Nota sobre el "Design System" del proyecto:** el proyecto tiene un design system adjunto pero está **vacío** (sin tokens ni componentes definidos). Por lo tanto, la fuente de verdad de estilos es el propio `styles.css` de este bundle. Los tokens están documentados más abajo.

---

## Fidelity
**Alta fidelidad (hi-fi).** Colores, tipografía, espaciados e interacciones son finales. Recrear pixel-perfect si se migra a otro framework.

---

## Cómo correr el prototipo (Opción A)
1. Abre la carpeta en **VS Code**.
2. Instala la extensión **Live Server** (Ritwick Dey) — opcional pero recomendado, porque el sitio carga `styles.css`, `app.js` e imágenes por ruta relativa.
3. Clic derecho sobre `Portfolio.html` → **"Open with Live Server"**.
4. Edita y guarda; el navegador recarga solo.

> Nota: el `<link>` al CSS lleva un parámetro de versión (`styles.css?v=8`) usado para evitar caché durante el diseño. Puedes dejarlo o quitarlo; si editas CSS y no ves cambios, haz recarga forzada (Cmd/Ctrl+Shift+R) o sube el número de versión.

---

## Arquitectura de archivos

| Archivo | Rol |
|---|---|
| `Portfolio.html` | Estructura/contenido de las 4 vistas (hub + 3 mundos) y el panel de Tweaks. Todo el texto bilingüe vive en atributos `data-es` / `data-en`. |
| `styles.css` | Todos los estilos. Tokens en `:root`, layout, responsive. |
| `app.js` | Lógica: navegación entre vistas, toggle de idioma, panel de Tweaks (versión de landing + tono de rojo), estado "scrolled" de la barra. |
| `img/` | Fotos: `triani.jpg` (retrato de perfil) y `brow-1.jpg` … `brow-10.jpg` (galería antes/después de cejas). |

---

## Design Tokens (definidos en `styles.css` → `:root`)

### Colores
| Token | Valor | Uso |
|---|---|---|
| `--red` | `#f5301c` | Acento principal (nombres, números, líneas activas, botones, sello 袁子惠). Ajustable vía Tweaks. |
| `--red-deep` | `#cd1f0d` | Hover de botones rojos. |
| `--paper` | `#ffffff` | Fondo principal (blanco limpio). |
| `--ink` | `#16150f` | Texto (casi negro). |
| `--greige` | `#ecebe6` | Tinte de superficie greige. |
| `--greige-2` | `#f4f3ef` | Greige más claro (fondo de tarjetas de experiencia). |
| `--line` | `#dedcd4` | Bordes greige. |
| `--muted` | `#6b685f` | Texto secundario. |
| `--card-bg` | `#fafaf8` | Fondo de tarjetas. |
| Placeholders | `--ph-a #f0efea`, `--ph-b #e7e5de`, `--ph-line #dcdad1`, `--ph-tx #8d8a80` | Cajas de imagen pendientes (patrón rayado). |

### Tipografía (Google Fonts)
- **Playfair Display** (`.display`) — títulos editoriales, serif. Pesos 500/600/700 + itálicas. `line-height:1.02; letter-spacing:-.01em`.
- **Hanken Grotesk** — cuerpo/UI, sans-serif. Pesos 300/400/500/600/700.
- **JetBrains Mono** — etiquetas, kickers, números pequeños, idioma. Pesos 400/500. Suele ir en `uppercase` con `letter-spacing` amplio (.1em–.28em).

Importadas en el `<head>` vía `fonts.googleapis.com`.

### Escala de títulos (clamp responsivo)
- `.huge` → `clamp(48px,9vw,128px)`
- `.big` → `clamp(40px,6.5vw,86px)`
- `.mid` → `clamp(30px,4.4vw,56px)`
- `.lead` (párrafo intro) → `clamp(17px,1.5vw,21px)`, `line-height:1.55`, color `--muted`.

### Otros valores
- Ancho máximo de contenido: `--maxw: 1180px` (`.wrap` con padding lateral 30px, 20px en móvil).
- Easing global: `--ease: cubic-bezier(.22,.61,.36,1)`.
- Radios: botones/tags ~3px, chips/lang/tags-pill 30px, tarjetas 5–6px.
- Padding de sección: `90px 0` (desktop), `56px 0` (móvil ≤600px).

---

## Vistas / Screens

Las 4 vistas son `<section class="view" data-view-id="…">`. Solo una tiene la clase `.active` a la vez (las demás `display:none`). El cambio lo maneja `app.js → go(id)`.

### 1. Hub / Landing (`#hub`)
Punto de entrada. Tiene **dos versiones** intercambiables vía Tweaks (atributo `data-landing` en `<body>`):

- **V1 · Editorial (default)** (`.land.v1`): Hero tipo póster — nombre gigante "Triani Yuan **Argüello**" (Playfair, la última palabra en rojo itálica), firma vertical 袁子惠 a la izquierda, retrato (`img/triani.jpg`, ratio 3:4, `object-fit:cover; object-position:center 30%`) a la derecha. Debajo, **3 filas-portal** (`.portal-row`): "Project Management", "Web & Diseño", "Brows Studio" — cada una numerada (01/02/03), con descripción y flecha "Entrar →". Hover: la fila desliza a la derecha y aparece una barra roja de 4px a la izquierda.
- **V2 · Grid índice** (`.land.v2`): Mástil con 袁子惠 + nombre + ubicación, titular "Project manager que además *diseña y construye*", y un **grid de 3 tarjetas** (`.pcard`) con imagen arriba (la de PM usa `triani.jpg`, la de Brows usa `brow-5.jpg`), número, título, descripción y "Entrar →". Hover: la tarjeta sube 6px y el borde se vuelve rojo. Pie con email/teléfono/idiomas.

Navegación: cualquier elemento con `data-go="pm|web|brows|hub"` cambia de vista. La barra superior muestra "Volver al inicio" en todas las vistas excepto el hub.

### 2. Mundo PM — Project Management (`#pm`)
- **Hero**: kicker "World 01 — Project Management", título `.huge` "Entregando con *Agile*" (Agile en rojo itálica), párrafo lead, y 3 **stats** (`.stat`): 100+ proyectos, 5 squads, 2 rebrandings (número en Playfair rojo).
- **Experiencia** (`.grid-2` de tarjetas `.xp`): "Junior Project Manager — Brand Builders (Nov 2024–Presente)" y "PM Estratégica — INFINITY & DDN Producciones (Ene–Sep 2024)". Cada tarjeta: fecha (float right en desktop), rol (Playfair), organización (mono rojo), y `<ul>` con viñetas en forma de rombo rojo.
- **Tools** (`.toolcat`, grid 160px + chips): grupo **PM** (Jira, Monday, Trello, MS Project, Notion, Miro, Slack) y **Martech/AI** (Google Tag Manager, XtremePush, Unbounce, Claude).
- **Marcas + Educación** (`.grid-2`): logos placeholder (Logitech, Office Depot) + educación (MBA ULACIT 2025–2026, Téc. Desarrollo y Diseño Web Cenfotec 2023–2024) e idiomas (English C1, Español nativo, 中文 HSK3).
- **Footer**: "Construyamos algo." + botón rojo **Descargar CV** + LinkedIn/GitHub + datos de contacto.

### 3. Mundo Web — Web & Diseño (`#web`)
- **Hero**: kicker "World 02 — Web & Design", título `.big` "Web y diseño *para pymes*", lead, y CTA rojo **"Cotizar mi proyecto →"**.
- **Proyectos** en orden de jerarquía, alternando lados (`.proj` y `.proj.rev`):
  1. **Web Clínica** (badge "En proceso") — UX/UI, Sanity, Next.js, Vercel.
  2. **App Joyería & Inventario** — Product, Supabase, React.
  3. **Fatal Infinity** (gaming center) — Web, Branding, UI.
  - Menores (`.proj-min`, grid 3): **Jobhunt** (logo), **Panadería** (identidad+web), **Twitch Overlays** (badge tenue, marcado `VIDEO · MOTION`).
- **Stack** (`.toolcat`): **Diseño** (Figma, Canva, Photoshop, Premiere, Lightroom) y **Dev** (HTML, CSS, JavaScript, Node.js, Python, Git, GitHub, Vercel, Supabase, Strapi, Sanity, WordPress).
- **Footer**: "¿Tienes un proyecto en mente?" + CTA Cotizar + GitHub/LinkedIn.

### 4. Mundo Brows — Brows Studio (`#brows`)
- **Hero centrado**: kicker "Mundo 03 — Estudio de Cejas", título "El arte de las *brows*", lead, botón rojo **"Reservar por WhatsApp"**.
- **Galería Antes/Después** (`.ba-grid`): **mosaico masonry de 3 columnas** (CSS `columns:3`). 10 figuras `.ba`, cada una con `<img>` (composición antes/después) + `<figcaption class="cap">` con nombre de técnica + sello rojo "Antes / Después". Orden actual de las imágenes:
  1. `brow-8.jpg` — Diseño & laminado
  2. `brow-9.jpg` — Henna & perfilado
  3. `brow-6.jpg` — Nano brows
  4. `brow-10.jpg` — Diseño de cejas
  5. `brow-5.jpg` — Diseño natural
  6. `brow-1.jpg` — Diseño & visagismo
  7. `brow-4.jpg` — Powder brows
  8. `brow-3.jpg` — Micropigmentación/Ombré
  9. `brow-7.jpg` — Proceso de corrección (Paso a paso)
  10. `brow-2.jpg` — Microblading
- **Servicios & precios** (`.menu`): 4 items (Diseño & visagismo, Microblading, Powder/Ombré, Retoque/Mantenimiento). **Los precios son placeholders `$ —` (atributo `data-price`) — pendientes de llenar.**
- **Booking**: botón rojo "Reserva tu cita →".
- **Footer**: @brows.triani + teléfono + ubicación.

---

## Interactions & Behavior (en `app.js`)

- **Navegación entre vistas** — `go(id)`: alterna `.active`, fija `data-view` en `<body>`, hace scroll al top, actualiza `location.hash`. Disparada por delegación de eventos sobre `[data-go]`.
- **Toggle de idioma** — `setLang('es'|'en')`: recorre todos los `[data-es]`/`[data-en]` y reemplaza el `textContent`. Persiste en `localStorage` (`tri_lang`). Botones en `#lang`.
  - ⚠️ **Importante para edición:** como el texto se regenera al cargar desde los atributos `data-es`/`data-en`, **para cambiar cualquier copy hay que editar el atributo correspondiente**, no solo el texto visible (si no, se revierte al recargar/cambiar idioma).
- **Barra superior** — al hacer scroll >30px se añade `.scrolled` al `<body>` (fondo blanco translúcido + borde).
- **Panel de Tweaks** (`#tweaks`) — controles de diseño en vivo:
  - **Versión de landing** (V1/V2) → atributo `data-landing`.
  - **Tono de rojo** → variable `--red` (4 swatches).
  - Persistencia vía protocolo host (postMessage) + objeto `TWEAK_DEFAULTS` embebido en el HTML.
  - *Este panel es una herramienta de diseño; en producción puede eliminarse si no se quiere exponer.*
- **Animación de entrada de vista** — keyframe `fade` (opacidad + translateY 8px, .5s).
- **Hover states** — portales (desliza + barra roja), tarjetas (sube + borde rojo), botones (suben 2px), chips (borde/texto rojo), flechas (`.ar` se desplaza 4px).

## Responsive
- **≤900px (tablet):** heros y grids a 1 columna; galería de cejas a 2 columnas; proyectos apilados.
- **≤600px (móvil):** barra superior compacta (oculta el nombre largo, deja 袁子惠 + idioma + volver); firma vertical 袁子惠 oculta; títulos reescalados; galería a 1 columna; panel de Tweaks ocupa el ancho.

## State Management
Estado mínimo, todo en cliente:
- Vista activa (`data-view` + hash de URL).
- Idioma (`localStorage: tri_lang`).
- Tweaks: versión de landing y tono de rojo (`TWEAK_DEFAULTS` + persistencia host).

En una migración a framework: un estado `currentView`, un `lang`, y opcionalmente `landingVariant`/`accentColor`.

---

## Assets
- `img/triani.jpg` — Retrato de perfil (400×400, optimizado ~44KB). Usado en hero V1 y tarjeta PM de V2. *Si se consigue una versión más grande/vertical, mejora el hero.*
- `img/brow-1.jpg` … `brow-10.jpg` — Fotos reales antes/después de cejas (composiciones), optimizadas a ~1100px / ~150–220KB c/u.
- **Fuentes:** Google Fonts (Playfair Display, Hanken Grotesk, JetBrains Mono) vía CDN.
- **Caracteres chinos** 袁子惠 (nombre): texto, no imagen.

## Pendientes de contenido (TODOs para Triani)
1. **Precios** de los 4 servicios de Brows (reemplazar `$ —`).
2. **Links reales** en los `href="#"` marcados con `data-link`: `linkedin`, `github`, `whatsapp`, y el **CV** (PDF descargable).
3. **Imágenes/mockups** de los proyectos web (Clínica, App Joyería, Fatal Infinity, Jobhunt, Panadería) y los **Twitch Overlays** (pueden ser video `.mp4` en loop o embed). Actualmente son placeholders `.ph` con etiquetas que indican qué va en cada uno.
4. **Logos** de marcas (Logitech, Office Depot) en el mundo PM.
5. Revisar/confirmar los **nombres de técnica** de las fotos nuevas de la galería (Diseño & laminado, Henna & perfilado).

## Files
- `Portfolio.html` — markup de las 4 vistas + panel Tweaks.
- `styles.css` — estilos completos y tokens.
- `app.js` — navegación, idioma, tweaks.
- `img/` — retrato + galería de cejas.
