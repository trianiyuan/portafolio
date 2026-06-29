# 👋 Portafolio de Triani Yuan Argüello

Portafolio profesional multipropósito con tres facetas:
1. **Project Management** - Perfil profesional
2. **Web & Diseño** - Servicios de diseño y desarrollo
3. **Brows Studio** - Micropigmentación de cejas

## 🚀 Cómo subir a Vercel (2 minutos)

### Opción 1: CLI de Vercel (Más fácil)

```bash
# 1. Instala Vercel CLI
npm i -g vercel

# 2. En la carpeta del proyecto
vercel

# 3. Sigue las instrucciones del CLI
# Selecciona:
# - Proyecto: Y (es un proyecto nuevo)
# - Nombre: portafolio
# - Framework: Other (es HTML puro)
# - Deploy source: ./ (carpeta actual)

# ¡Listo! Tu URL aparecerá en la terminal
```

### Opción 2: GitHub + Vercel (Automático)

```bash
# 1. Sube a GitHub
git init
git add .
git commit -m "Initial commit: portafolio"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/portafolio.git
git push -u origin main

# 2. Ve a vercel.com
# 3. "Add New..." → "Project"
# 4. "Import Git Repository"
# 5. Selecciona tu repo "portafolio"
# 6. Clic "Deploy"

# Auto-deploy cada vez que hagas push a main
```

## 📁 Estructura

```
portafolio/
├── index.html           # Página principal
├── styles.css           # Estilos
├── app.js              # Lógica (navegación, idioma)
├── img/                # Imágenes
│   ├── triani.jpg      # Foto de perfil
│   ├── brow-1.jpg      # Galería cejas (antes)
│   ├── brow-2.jpg      # Galería cejas (después)
│   └── ...             # Más fotos
├── vercel.json         # Config Vercel
├── .gitignore          # Git ignore
└── README.md           # Este archivo
```

## ⚙️ Características

- ✅ **Bilingüe** (ES/EN) - Toggle en la barra superior
- ✅ **Responsive** - Mobile, tablet, desktop
- ✅ **SPA (Single Page App)** - Navegación sin recargas
- ✅ **Diseño minimalista** - Blanco, negro, rojo, greige
- ✅ **Rápido** - HTML/CSS/JS puro (sin frameworks)

## 🎨 Personalización

### Cambiar contenido

Edita directamente en `index.html`:
- Textos: Busca el texto que quieres cambiar
- Imágenes: Reemplaza archivos en carpeta `img/`
- Colores: En `styles.css`, busca variables CSS

### Cambiar estilos

Todo está en `styles.css` con variables CSS:

```css
:root {
  --red: #ef4444;      /* Color rojo principal */
  --black: #000000;    /* Negro */
  --white: #ffffff;    /* Blanco */
  --greige: #a8a8a8;   /* Gris */
}
```

### Cambiar fuentes

Las fuentes se cargan de Google Fonts (en `index.html`):
```html
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Hanken+Grotesk:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
```

## 📱 Testing Local

```bash
# Opción 1: Python simple server (macOS/Linux)
python3 -m http.server 8000
# Abre http://localhost:8000

# Opción 2: Python (si tienes Python 2)
python -m SimpleHTTPServer 8000
# Abre http://localhost:8000

# Opción 3: Node.js (si tienes npm)
npm install -g http-server
http-server
# Abre http://localhost:8080

# Opción 4: VS Code Live Server (recomendado)
# 1. Instala extensión "Live Server" en VS Code
# 2. Click derecho en index.html
# 3. "Open with Live Server"
```

## 🌍 URL Final en Vercel

Después de deploy, tu portafolio estará en:

```
https://portafolio-XXXX.vercel.app
```

O si conectas custom domain:
```
https://tudominio.com
```

## 📝 Notas

- El archivo `styles.css?v=8` tiene un parámetro de versión para cache busting
- Si cambias CSS y no ves cambios, haz refresh forzado (Cmd/Ctrl+Shift+R)
- El `app.js` maneja:
  - Navegación entre secciones
  - Toggle de idioma
  - Panel de "Tweaks" (versión de landing y color)

## 🔧 Si necesitas agregar más adelante

**Formulario de contacto:**
```
Podrías usar un servicio como Formspree (gratis)
sin necesidad de backend
```

**Blog dinámico o reservas:**
```
Entonces sí necesitarías un backend (Node.js, Python, etc.)
Pero por ahora, portafolio HTML es perfecto
```

## 💬 Soporte

Si algo no funciona:
1. Abre Developer Tools (F12)
2. Revisa la consola (Console tab)
3. Los errores de rutas usualmente indican problema con paths de archivos

---

**Hecho con 💙 en San José, CR**

Última actualización: 2026
