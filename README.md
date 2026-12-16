# Fibranova Text · Web corporativa

Sitio web estático de **Fibranova Text** (reciclaje textil B2B · Torrellano, Elche).
HTML + CSS + JS puro, sin dependencias ni paso de compilación.

## Estructura

```
.
├── index.html          # Página principal
├── gracias.html        # Confirmación del formulario
├── 404.html            # Página de error
├── css/styles.css
├── js/main.js
├── assets/             # Logo, planos, fotos, vídeo (MP4 comprimido) y póster
├── favicon.png
├── netlify.toml        # Configuración de despliegue y cabeceras
└── robots.txt
```

## Probar en local

```bash
python3 -m http.server 8000
# abre http://localhost:8000
```

## Publicar en GitHub

```bash
git init -b main
git add .
git commit -m "Primera versión de la web de Fibranova Text"
git remote add origin https://github.com/TU_USUARIO/fibranova-text-web.git
git push -u origin main
```

## Desplegar en Netlify

1. En Netlify: **Add new site → Import an existing project → GitHub** y elige este repositorio.
2. Build command: *(vacío)* · Publish directory: `.` (ya lo fija `netlify.toml`).
3. Pulsa **Deploy**. Cada `git push` a `main` republicará la web.
4. El formulario de contacto usa **Netlify Forms** (se activa solo en el primer despliegue). Los envíos aparecen en *Forms* y puedes pedir aviso por correo en *Forms → Form notifications*.

## Antes de publicar

- Sustituye la imagen Open Graph (`assets/og-image.jpg`) por una URL absoluta con tu dominio en `index.html`.
- El contenido describe un proyecto **en fase de estudio**; revisa los textos antes de darlos por públicos.
