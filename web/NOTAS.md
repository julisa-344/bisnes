# Inicio Bisnes · notas de entrega (4 dic 2026)

Abrir `web/index.html` en el navegador (sin build). `src/` no se tocó.

## Estructura
- `css/tokens.css` tokens (color, tipografía, espaciado, radios, sombras). `data-type="producto"` en `<html>` cambia a Figtree.
- `css/base.css`, `css/components.css` (prefijo `yk-`), `css/home.css`.
- `content/precios.js` única fuente de precios. `js/precios.js` los pinta. `js/main.js` eventos y conmutador de tipografía.

## Asumí
- Login: enlace discreto en la cabecera (no se promociona en el hero).
- Precio anual = mensual × 12 × 0,90, calculado desde el archivo de contenido.
- Textos de rubro solo con funciones que el brief confirma que existen.
- «Hecho en Perú desde 2004» sale de CLAUDE.md (Yarkan SAC desde 2004).

## Abierto / pendiente
- Imagotipo oficial (hoy marcador «b» con borde punteado), capturas reales, logos de credenciales (vigencia y permiso), testimonios, datos de contacto y legales.
- URLs reales: `#registro`, `#cotizar`, `#login`, `#precios-pagina`.
- Comprobantes del plan «Comercial y Contable»: no hay dato (marcador en pantalla).
- Los precios dependen de JavaScript. Si el CMS los renderiza en servidor (Twig), esto se vuelve un bucle sobre los datos.
- Eventos: `probar_gratis` y `solicitud_cotizacion` ya se disparan (dataLayer y Clarity). `cuenta_creada` va en la página de confirmación del registro.
- La barra «Vista de diseño» del pie es solo para revisión: quitar al publicar.
- Fuentes desde Google Fonts: en producción conviene alojarlas (WOFF2) para el LCP.
- Rendimiento y CLS: sin imágenes aún; LCP y CLS se miden con la captura real. Contraste calculado a mano, falta pasar un auditor (Lighthouse).
