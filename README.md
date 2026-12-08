# Portafolio de Mariangel Campos

Portafolio personal desarrollado con Astro para presentar mi perfil, habilidades, trayectoria y proyectos de ingeniería en computación.

**Sitio publicado:** https://mariangel2811.github.io/Portafolio/

## Tecnologías

- Astro 5
- JavaScript y TypeScript
- HTML y CSS
- simple-icons
- GitHub Pages

## Requisitos

- Node.js 18 o superior
- npm

## Ejecutar en local

```bash
npm install
npm run dev
```

Astro mostrará la dirección local una vez que el servidor esté iniciado, normalmente `http://localhost:4321/Portafolio/`.

## Comandos disponibles

| Comando | Acción |
| --- | --- |
| `npm run dev` | Inicia el servidor de desarrollo |
| `npm run build` | Genera la versión optimizada en `dist/` |
| `npm run preview` | Previsualiza la compilación local |

## Contenido del portafolio

La información se encuentra centralizada en `src/data/portafolio.json`:

- `profile`: nombre, presentación, foto y metadatos SEO
- `skills`: habilidades agrupadas por categorías
- `timeline`: formación y experiencia académica
- `contact`: enlaces de contacto
- `projects`: proyectos incluidos en el portafolio

Las imágenes públicas se guardan en `public/img/`. Para una imagen, usa una ruta relativa como `img/nombre-del-proyecto.jpg`.

### Añadir un proyecto

Agrega un objeto nuevo a la lista `projects`. El campo `id` debe ser único, ya que se utiliza para crear automáticamente su página en `/proyectos/<id>/`.

```json
{
  "id": "nombre-del-proyecto",
  "title": "Nombre del proyecto",
  "summary": "Descripción breve.",
  "description": "Descripción detallada.",
  "imageUrl": "img/nombre-del-proyecto.jpg",
  "imageAlt": "Descripción de la imagen",
  "technologies": ["HTML", "CSS", "JavaScript"],
  "demoUrl": "",
  "repoUrl": "https://github.com/usuario/repositorio"
}
```

Los campos `imageUrl`, `demoUrl` y `repoUrl` pueden quedar vacíos cuando no haya contenido que mostrar.

## Estructura del proyecto

```text
.
├── public/
│   ├── img/                 # Fotografías e imágenes de proyectos
│   └── favicon.svg
├── src/
│   ├── components/          # Secciones y elementos reutilizables
│   ├── data/
│   │   ├── portafolio.json  # Contenido principal
│   │   └── rutas.js         # Gestión de rutas con base de GitHub Pages
│   ├── layouts/             # Plantilla general de las páginas
│   ├── pages/
│   │   ├── index.astro      # Página principal
│   │   └── proyectos/[id].astro
│   └── styles/              # Estilos globales
├── astro.config.mjs
└── package.json
```

## Despliegue

La configuración usa el dominio de GitHub Pages y el subdirectorio `/Portafolio`, definidos en `astro.config.mjs`:

```js
site: 'https://mariangel2811.github.io',
base: '/Portafolio'
```

Después de modificar o agregar proyectos, ejecuta `npm run build` para comprobar que la compilación termina correctamente.
