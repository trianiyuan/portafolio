# Portfolio & Brows Studio

Plataforma bilingüe (Español/English) que integra portafolio de web/design y servicios de Brows Studio.

**Live URLs:**
- Portfolio: https://trianiyuan.vercel.app
- Joyería App: https://golden-bay-jewelry.vercel.app
- Gaming Center: https://infinitygamingcenter.com/

---

## 🎯 ¿Qué es este Portfolio?

Tu portfolio es un **sitio web bilingüe (ES/EN)** que muestra **tres facetas profesionales** en una sola plataforma:

1. **Project Management** — Tu experiencia como PM (empresas, squads, proyectos)
2. **Web & Diseño** — Servicios y proyectos de UX/UI/web development para pymes
3. **Brows Studio** — Galería y servicios de micropigmentación de cejas

**Características técnicas:**
- ✅ **Totalmente responsive** — funciona en desktop, tablet y móvil
- ✅ **Bilingüe** — botón para cambiar entre español e inglés
- ✅ **Sin frameworks pesados** — HTML, CSS y JavaScript vanilla (muy rápido)
- ✅ **4 vistas interconectadas** — navegación fluida sin recargas
- ✅ **Desplegado en Vercel** — actualización automática con Git

---

## 📋 Tabla de Contenidos

1. [Requisitos Previos](#requisitos-previos)
2. [Clonar desde GitHub](#clonar-desde-github)
3. [Abrir en VS Code](#abrir-en-vs-code)
4. [Correr el Proyecto Localmente](#correr-el-proyecto-localmente)
5. [Estructura del Proyecto](#estructura-del-proyecto)
6. [Modificar el Proyecto](#modificar-el-proyecto)
7. [Subir Cambios a GitHub](#subir-cambios-a-github)
8. [Deploy a Vercel](#deploy-a-vercel)
9. [Troubleshooting](#troubleshooting)

---

## Requisitos Previos

Antes de empezar, asegúrate de tener instalado:

- **Git** → [Descargar](https://git-scm.com/)
- **Node.js** (si usas React/npm) → [Descargar](https://nodejs.org/)
- **Un editor de código** → [VS Code](https://code.visualstudio.com/) (recomendado)

Verifica que tengas Git instalado:
```bash
git --version
```

---

## Clonar desde GitHub

### Paso 1: Abre Terminal/PowerShell

En Windows, presiona `Win + R`, escribe `powershell` y presiona Enter.

### Paso 2: Navega a donde quieres guardar el proyecto

```bash
cd C:\Users\trian\Documents\
```

(Cambia la ruta según donde prefieras guardarlo)

### Paso 3: Clona el repositorio

```bash
git clone https://github.com/USERNAME/portafolio.git
```

⚠️ **Reemplaza `USERNAME` con tu usuario de GitHub**

### Paso 4: Entra a la carpeta

```bash
cd portafolio
```

✅ **¡Ya tienes el proyecto en local!**

---

## Abrir en VS Code

### Paso 1: Abre la carpeta del proyecto en VS Code

Después de clonar, tienes dos opciones:

**Opción A: Desde la terminal**
```bash
cd portafolio
code .
```

**Opción B: Manualmente**
1. Abre VS Code
2. Ve a **File** → **Open Folder**
3. Navega a `C:\Users\trian\Documents\portafolio\`
4. Click **Select Folder**

✅ VS Code abre la carpeta y ves todos tus archivos en el Explorer (izquierda)

---

## Correr el Proyecto Localmente

### Estructura del Proyecto

```
portafolio/
├── Portfolio.html          # Archivo principal (abre esto)
├── styles.css             # Estilos (colores, tipografía, responsive)
├── app.js                 # Lógica (navegación, idiomas, interacciones)
├── img/
│   ├── triani.jpg         # Retrato de perfil
│   ├── brow-1.jpg         # Fotos antes/después de cejas (10 total)
│   ├── brow-2.jpg
│   └── ... (brow-10.jpg)
├── README.md              # Este archivo
├── vercel.json           # Configuración de Vercel (no editar)
├── .gitignore            # Archivos ignorados por Git
└── .vercel/              # Carpeta de Vercel (no tocar)
```

### Opción 1: Live Server (Recomendado) ⭐

**Instala la extensión Live Server:**

1. En VS Code, ve a **Extensions** (Ctrl+Shift+X)
2. Busca `Live Server` (del autor Ritwick Dey)
3. Click **Install**

**Abre el proyecto con Live Server:**

1. En el Explorer (izquierda), haz clic derecho sobre **`Portfolio.html`**
2. Selecciona **"Open with Live Server"**
3. ¡Se abre en tu navegador automáticamente en `http://localhost:5500`!

✅ **Ventaja:** Cada vez que edites un archivo y lo guardes (Ctrl+S), el navegador recarga solo.

### Opción 2: Abre el archivo directamente

1. En el Explorer, haz doble clic en **`Portfolio.html`**
2. Click derecho → **"Open in Default Browser"**

⚠️ **Desventaja:** Tienes que recargar manualmente (F5) después de editar.

---

## Estructura del Proyecto

### Archivos principales

| Archivo | Qué contiene | Edita si quieres... |
|---------|-------------|---------------------|
| `Portfolio.html` | Toda la estructura (las 4 vistas: Hub, PM, Web, Brows) + textos bilingües | Cambiar textos, agregar proyectos, ajustar contenido |
| `styles.css` | Colores, tipografía, espacios, diseño responsive | Cambiar colores, fondos, tamaños, hacer el sitio responsive |
| `app.js` | Navegación, cambio de idioma, interacciones | Cambiar cómo funciona la navegación o agregar nuevas interacciones |
| `img/` | Fotos y imágenes | Agregar nuevas fotos (brows, proyectos) |

### Las 4 vistas

Tu portfolio tiene 4 pantallas:

1. **Hub** (`#hub`) — Landing/Inicio con 3 puertas (Project Management, Web & Diseño, Brows Studio)
2. **PM** (`#pm`) — Tu experiencia como Project Manager
3. **Web** (`#web`) — Tus proyectos web y servicios de diseño
4. **Brows** (`#brows`) — Galería y servicios de micropigmentación

---

## Modificar el Proyecto

### Cambios más comunes:

#### 1. **Cambiar textos (mantener bilingüismo)**

En `Portfolio.html`, busca los atributos `data-es` y `data-en`:

```html
<h1 data-es="Hola, soy Triani" data-en="Hi, I'm Triani">Hola, soy Triani</h1>
```

⚠️ **IMPORTANTE:** Edita AMBOS atributos para que funcione el idioma:
- `data-es="..."` — Texto en español
- `data-en="..."` — Texto en inglés

Ejemplo — Si quieres cambiar "Entregando con Agile":
```html
<!-- ANTES -->
<h2 data-es="Entregando con Agile" data-en="Delivering with Agile">
  Entregando con <em>Agile</em>
</h2>

<!-- DESPUÉS -->
<h2 data-es="Entregando con Excelencia" data-en="Delivering with Excellence">
  Entregando con <em>Excelencia</em>
</h2>
```

#### 2. **Cambiar colores**

En `styles.css`, busca la sección `:root` (línea 1-30):

```css
:root {
  --red: #f5301c;        /* Rojo principal */
  --ink: #16150f;        /* Texto negro */
  --paper: #ffffff;      /* Fondo blanco */
  --greige: #ecebe6;     /* Gris topo */
  /* ... más colores ... */
}
```

Ejemplo — Cambiar el rojo:
```css
--red: #ff0000;  /* Cambia de #f5301c (rojo oscuro) a #ff0000 (rojo puro) */
```

Guarda (Ctrl+S) y con Live Server verás el cambio al instante.

#### 3. **Agregar una nueva foto a la galería de cejas**

1. Guarda tu imagen en `img/brow-11.jpg` (o el número siguiente)
2. En `Portfolio.html`, busca la sección `#brows` y la clase `.ba-grid`
3. Agrega una nueva `<figure>`:

```html
<figure class="ba">
  <img src="img/brow-11.jpg" alt="Técnica nueva">
  <figcaption class="cap">Técnica Nueva</figcaption>
</figure>
```

Guarda y recarga → aparece en la galería.

#### 4. **Agregar un nuevo proyecto a la sección Web**

En `Portfolio.html`, busca la sección `#web` y el área de proyectos. Copia un proyecto existente y adapta:

```html
<div class="proj">
  <div class="ph-img ph"></div>
  <div class="tx">
    <h3 data-es="Mi nuevo proyecto" data-en="My new project">
      Mi nuevo proyecto
    </h3>
    <p data-es="Descripción breve..." data-en="Brief description...">
      Descripción breve...
    </p>
    <p class="stack" data-es="Tech: React, Vercel" data-en="Tech: React, Vercel">
      Tech: React, Vercel
    </p>
    <a href="#" class="arrow" data-en="View →" data-es="Ver →">Ver →</a>
  </div>
</div>
```

#### 5. **Cambiar tamaños y espacios**

En `styles.css`, busca valores como:
- `font-size` — tamaño de texto
- `padding` — espacios dentro
- `margin` — espacios entre elementos
- `width` / `height` — ancho/alto

Ejemplo — Aumentar el espaciado de las secciones:
```css
section {
  padding: 90px 0;  /* Cambiar a 120px 0 para más espacio */
}
```

---

### Flujo de edición típico con Live Server:

1. **Abre Live Server** (clic derecho en `Portfolio.html`)
2. **Abre VS Code** lado a lado con el navegador (Win+Izquierda / Win+Derecha)
3. **Edita un archivo** (HTML, CSS o JS)
4. **Guarda** (Ctrl+S)
5. **Navegador recarga solo** → ves los cambios al instante
6. Si no ves cambios, recarga forzado (Ctrl+Shift+R) para limpiar caché

---

## Subir Cambios a GitHub

### Paso 1: Verifica los cambios

```bash
git status
```

Verás archivos en rojo (modificados/nuevos)

### Paso 2: Agrega los cambios

Para agregar todos los cambios:
```bash
git add .
```

O agregar archivos específicos:
```bash
git add archivo.html css/styles.css
```

### Paso 3: Crea un commit (mensaje descriptivo)

```bash
git commit -m "Descripción del cambio"
```

**Ejemplos de buenos mensajes:**
- `git commit -m "Add new project - Gaming Dashboard"`
- `git commit -m "Fix mobile responsive layout"`
- `git commit -m "Update Brows Studio pricing"`
- `git commit -m "Add Spanish translations"`

### Paso 4: Sube a GitHub

```bash
git push origin main
```

✅ **¡Listo! Los cambios están en GitHub**

Verifica en https://github.com/USERNAME/portafolio → deberías ver los cambios.

---

## Deploy a Vercel

### Opción 1: Deploy automático (Recomendado)

Vercel se sincroniza automáticamente con GitHub. Solo:
1. Haz push a GitHub (pasos arriba)
2. Vercel detecta el cambio automáticamente
3. Genera una nueva versión en https://trianiyuan.vercel.app

### Opción 2: Deploy manual desde terminal

```bash
vercel --prod
```

⚠️ **Importante:** Asegúrate de remover `"public": true` del `vercel.json`

---

## Flujo Completo (Ejemplo)

Digamos que quieres agregar un nuevo proyecto:

```bash
# 1. Clona (primera vez)
git clone https://github.com/USERNAME/portafolio.git
cd portafolio

# 2. Modifica
# → Abre VS Code, edita index.html, agrega imagen, etc.

# 3. Verifica cambios
git status

# 4. Agrega cambios
git add .

# 5. Commit
git commit -m "Add new project - Portfolio Update 2026"

# 6. Push a GitHub
git push origin main

# 7. Vercel se despliega automáticamente ✅
```

---

## Troubleshooting

### "El Live Server no recarga los cambios"

**Solución:**
1. Cierra Live Server (haz clic en "Go Live" en la barra inferior para apagarlo)
2. Recarga forzado en el navegador: **Ctrl+Shift+R** (Windows) o **Cmd+Shift+R** (Mac)
3. Abre Live Server de nuevo

### "Los estilos CSS no cambian aunque edité styles.css"

**Causas comunes:**
- El navegador está en caché. Haz recarga forzada (Ctrl+Shift+R)
- El archivo CSS tiene un parámetro `?v=8` que controla versiones. Si quieres obligar recarga:
  - En `Portfolio.html`, busca: `<link rel="stylesheet" href="styles.css?v=8">`
  - Cambia el número: `<link rel="stylesheet" href="styles.css?v=9">`

### "Los textos bilingües no funcionan"

**Causa:** Olvidaste actualizar el atributo `data-en` o `data-es`.

**Solución:**
```html
<!-- ❌ INCORRECTO -->
<h2 data-es="Hola" data-en="Hello">Hola solamente</h2>

<!-- ✅ CORRECTO -->
<h2 data-es="Hola" data-en="Hello">Hola</h2>
```

### "Las imágenes no cargan"

**Verifica:**
1. ¿La imagen está en la carpeta `img/`?
2. ¿El nombre del archivo es exacto? (mayúsculas/minúsculas importan)
3. ¿La ruta en `src` es correcta?

Ejemplo:
```html
<!-- ✅ Correcto -->
<img src="img/brow-1.jpg" alt="Antes/Después">

<!-- ❌ Incorrecto (falta carpeta) -->
<img src="brow-1.jpg" alt="Antes/Después">
```

### "Quiero revertir cambios accidentales"

**Con Git:**
```bash
# Ver qué cambió
git status

# Descartar cambios en un archivo específico
git checkout archivo.html

# Descartar TODO (⚠️ cuidado)
git checkout .
```

### "Live Server no inicia"

**Solución:**
1. Cierra todos los VS Code abiertos
2. Abre de nuevo
3. Instala Live Server de nuevo desde Extensions
4. Haz clic derecho en `Portfolio.html` → "Open with Live Server"

### Error: "fatal: not a git repository"

**Solución:** Asegúrate de estar en la carpeta correcta:
```bash
cd portafolio
git status
```

### El navegador muestra "Cannot GET /"

**Causa:** Intentaste abrir un puerto sin archivo HTML.

**Solución:** 
- Si usas Live Server: clic derecho en `Portfolio.html` → "Open with Live Server"
- Si usas otra herramienta: asegúrate de abrir `Portfolio.html` como archivo inicial

---

## Comandos Rápidos (Cheat Sheet)

| Comando | Qué hace |
|---------|----------|
| `git clone URL` | Descarga el repositorio |
| `git status` | Ve qué cambió |
| `git add .` | Agrega todos los cambios |
| `git commit -m "Mensaje"` | Crea un punto de control |
| `git push origin main` | Sube a GitHub |
| `git pull origin main` | Descarga últimos cambios |
| `git log` | Ve historial de commits |
| `npm install` | Instala dependencias |
| `npm start` | Inicia servidor local |
| `vercel --prod` | Deploy manual a Vercel |

---

## Notas Importantes

✅ **Haz commits regularmente** - No esperes a tener 100 cambios.
- Ejemplo: `git commit -m "Add new brows photo - Ombré technique"`

✅ **Escribe mensajes claros**
- ❌ "Fix"
- ✅ "Fix mobile layout for brows gallery on screens under 600px"

✅ **Siempre haz `git pull` antes de empezar** - Por si hay cambios remotos.

✅ **Textos bilingües** - Cuando edites contenido, actualiza AMBOS atributos:
```html
<!-- SIEMPRE EDITA AMBOS -->
<p data-es="Texto en español" data-en="Text in English">Texto en español</p>
```

✅ **Caché del navegador** - Si cambias CSS y no ves cambios:
```bash
# Opción 1: Recarga forzada en navegador
Ctrl+Shift+R (Windows) o Cmd+Shift+R (Mac)

# Opción 2: Aumenta el número de versión en Portfolio.html
<link rel="stylesheet" href="styles.css?v=9">  <!-- Cambia v=8 a v=9 -->
```

✅ **Imágenes optimizadas** - Las fotos deben ser ~1100px de ancho máximo para carga rápida.

---

## Pendientes de Contenido (TODOs)

Basándose en el documento de Handoff, estos items aún necesitan:

- [ ] **Precios de Brows** — Reemplazar `$ —` con precios reales (4 servicios)
- [ ] **Links reales** — LinkedIn, GitHub, WhatsApp, PDF del CV
- [ ] **Imágenes de proyectos** — Mockups de Clínica, App Joyería, Gaming Center
- [ ] **Logos de marcas** — Logitech, Office Depot (en sección PM)
- [ ] **Técnicas de cejas** — Confirmar nombres de las 10 fotos en galería

---

## 🚀 Quick Start (Resumen para el futuro)

**Primera vez:**
```bash
git clone https://github.com/USERNAME/portafolio.git
cd portafolio
code .
# Clic derecho en Portfolio.html → "Open with Live Server"
```

**Editar y subir:**
```bash
# Edita lo que necesites en VS Code
# Guarda (Ctrl+S) → el navegador recarga solo

# Cuando termines:
git add .
git commit -m "Descripción del cambio"
git push origin main
```

**Vercel despliega automáticamente** ✅ (sin hacer nada más)

---

## 📚 Recursos útiles

- **Git & GitHub:** https://git-scm.com/doc
- **VS Code:** https://code.visualstudio.com/docs
- **CSS:** https://developer.mozilla.org/en-US/docs/Web/CSS
- **HTML:** https://developer.mozilla.org/en-US/docs/Web/HTML
- **JavaScript:** https://developer.mozilla.org/en-US/docs/Web/JavaScript
- **Google Fonts** (Playfair Display, Hanken Grotesk, JetBrains Mono): https://fonts.google.com
- **Vercel Docs:** https://vercel.com/docs

---

## 📄 Documentación Técnica

Este README cubre el flujo de trabajo. Para detalles técnicos profundos (estructura HTML, variables CSS, funciones JavaScript), consulta el documento **HANDOFF.md** incluido en el proyecto.

---

**Última actualización:** 29/6/2026
**Portfolio:** https://trianiyuan.vercel.app
**Repositorio:** GitHub (portafolio)
