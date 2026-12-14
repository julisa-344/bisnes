# Bisnes · sitio web

Prototipo del sitio de Bisnes (Yarkan SAC) generado con [Eleventy](https://www.11ty.dev/). El entregable final será un tema Twig para el CMS.

## Comandos

```bash
npm install      # una sola vez
npm run dev      # servidor local en http://localhost:8765
npm run build    # genera dist/ (HTML limpio, sitemap.xml y robots.txt)
```

## Estructura

```
src/
  _data/          site.js (dominio, logo, fuentes), navigation.js (menú y pie), organization.js
  _includes/
    layouts/      base.njk (con cabecera y pie) · bare.njk (sin ellos, p. ej. login)
    partials/     head, header, footer, sprite, scripts
  pages/          una plantilla por página; el front matter define permalink, título, CSS y scripts
  assets/
    css/          tokens.css · site/ y linea/ (partes numeradas, se cargan en orden) · login.css
    js/           un archivo por comportamiento
    data/         precios.js (única fuente de precios)
    img/          brand/ · ui/ · fotos/ · logos/
  404.njk · robots.txt.njk · sitemap.xml.njk
docs/             brief, notas de diseño, créditos de fotos
```

## Notas

- El dominio sale de `SITE_URL` (por defecto `https://bisnes.pe`); define la variable en el despliegue para el sitemap y las URL canónicas.
- Las páginas con `noindex: true` quedan fuera del sitemap.
- Despliegue: Vercel ejecuta `npm run build` y publica `dist/`.

## CSS

`site/` y `linea/` se dividen en partes numeradas por tema. Se cargan siempre en ese orden (lista en `src/_data/styles.js`, se pide por nombre en el front matter de cada página: `css: [site, linea]`) porque las partes `09`–`11` de `site/` ajustan reglas de las anteriores. Para agregar una parte, crear el archivo y añadirlo a `styles.js` en su posición.
