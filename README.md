# CoderHub.run - Sitio Web

Sitio estático responsivo construido con HTML5, Bootstrap 5 y Animate.css.

## Páginas
- `index.html`: Inicio con hero, banner, CTA.
- `about.html`: Historia, misión, visión, valores y equipo (3 perfiles).
- `services.html`: Servicios en tarjetas Bootstrap con íconos.
- `projects.html`: Portafolio con 4 proyectos en grid responsivo.
- `contact.html`: Formulario validado (Nombre, Correo, Asunto, Mensaje) y mapa con iframe.

## Tecnologías
- Bootstrap 5 (`cdn.jsdelivr.net`)
- Bootstrap Icons
- Animate.css
- JavaScript propio: `assets/js/main.js` (animaciones on-scroll y validación de formulario)
- CSS propio: `assets/css/styles.css`

## Cómo ejecutar localmente
1. Abre `index.html` en tu navegador.
2. No se requiere servidor, pero puedes usar uno opcional:
   - VS Code Live Server, o
   - Python 3: `python -m http.server 5500` y abre `http://localhost:5500/`.

## Deploy
- GitHub Pages:
  1. Sube este proyecto a un repositorio público.
  2. En Settings > Pages, selecciona la rama `main` y carpeta `/root`.
  3. La URL será `https://<tu-usuario>.github.io/<repo>/`.
- Vercel/Netlify:
  1. Importa el repositorio.
  2. Framework: `Static`. Directorio: raíz del repo.
  3. Despliega con un clic.

## Créditos de imágenes
Imágenes de muestra provenientes de Unsplash.
