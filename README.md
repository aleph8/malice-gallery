# MALICE · Colección Génesis

Galería estática en español para las tres primeras obras de CHAOS05. Incluye la portada de la exposición, el proceso generativo en `/proceso/`, el catálogo en `/obras/` y fichas de sala para abrir desde un QR. El proyecto es autocontenido. Usa las imágenes definitivas y textos públicos de la exposición.

## Desarrollo y compilación

Requiere Node 22.12 o posterior. Con nvm puedes usar la versión indicada en `.nvmrc`.

```sh
nvm use
npm ci
npm run dev
npm run check
npm run build
npm run preview
```

La compilación produce `dist/`. Para emular un repositorio de GitHub Pages, usa `GALLERY_BASE=/chmalice-gallery npm run build` y `GALLERY_BASE=/chmalice-gallery npm run preview`, y abre la URL con ese prefijo. Todas las rutas internas se resuelven desde la base de Astro.

Para abrir la compilación ya generada con un servidor estático local, ejecuta:

```sh
python3 -m http.server 4321 --bind 127.0.0.1 --directory dist
```

La portada estará en [localhost:4321](http://127.0.0.1:4321/).

## Editar la exposición

- `src/content/obras/` contiene las fichas en Markdown. El nombre del archivo es el identificador público. Mantén `wannacry`, `stuxnet` y `mirai` estables para que los QR sigan funcionando. La colección valida los metadatos de cada ficha.
- `src/assets/art/` contiene los PNG definitivos de CHAOS05 importados desde la colección. Astro produce WebP de 320, 480, 640, 960, 1280 y 1920 px durante la compilación. Cada ficha enlaza a una página de ampliación en `/obras/<id>/imagen/`, donde se sirve el WebP de 1920 px. Cada imagen requiere un texto alternativo descriptivo.
- Cada ficha abre con una cartela breve. El relato amplía qué sucedió, a quién afectó y qué capacidades del archivo llegaron a la obra. Atribuye cada afirmación al alcance correcto y coloca la cita cerca. Para añadir una pieza, incorpora su PNG y su Markdown con un orden único.
- Las fuentes tipográficas Anton y Source Sans 3 se sirven localmente a través de Fontsource. Las licencias OFL se conservan en `public/licenses/`.

## Citas y bibliografía

Cada ficha guarda sus referencias en la lista `sources` del Markdown. Para cada fuente, registra `id`, `author`, `title`, una nota breve de contexto y la URL HTTPS. El orden de la lista determina la numeración.

Junto al fragmento que respalda, añade un enlace interno con la clase `citation`, el número y un nombre accesible. Por ejemplo, si la primera referencia tiene el identificador `nao`:

```html
<a class="citation" href="#fuente-nao" aria-label="Referencia 1: National Audit Office">1</a>
```

La bibliografía aparece al final de la ficha. Si varios párrafos citan el mismo documento, reutiliza su número y su ancla.

## Metadatos de búsqueda y vistas previas

El layout de Astro compone el título, la descripción, la URL canónica y los metadatos de Open Graph y Twitter Cards. La tarjeta compartida se guarda en `public/social/malice-genesis.jpg` y muestra la portada en formato horizontal de 1200 × 630 px. El sitemap lista la portada, el proceso, el catálogo y las fichas. El acceso antiguo del visor y las ampliaciones indican a los buscadores que omitan esas páginas auxiliares.

Para revisar las URL absolutas localmente, compila con `GALLERY_SITE=https://aleph8.github.io GALLERY_BASE=/malice-gallery npm run build`.
