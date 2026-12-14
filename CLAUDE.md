# Proyecto: rediseño web de Bisnes (bisnes.pe)

Contexto acumulado hasta el 3 dic 2026 (fase 1, investigación). Léelo completo antes de proponer o escribir código. Responde siempre en español.

## Objetivo
Rediseñar bisnes.pe como **web de conversión** y entregar el **template en código para el CMS propio de Bisnes** (el mismo que Bisnes ofrece en su producto, módulo "Páginas Web"). Trabaja una sola persona (diseñadora) con acceso al código del CMS y de administrador a Microsoft Clarity.

- Comercio y servicios (bodegas, farmacias, ferreterías…): autoservicio → CTA "Probar gratis 30 días".
- Agencias de viajes y hoteles (núcleo histórico de Yarkan, precio por cotización): asesorado → CTA "Solicitar cotización".

## Qué es Bisnes
- Software peruano de facturación electrónica y ERP para pymes; marca de Yarkan SAC (desde 2004).
- Diferencial dado por el equipo: es **muy completo e integrado** (todo en un sistema).
- Credenciales confirmadas por el equipo (falta vigencia y permiso de uso de logos): SUNAT, AWS, CCL, Bizlinks, ISO 27001.
- Misión: soluciones tecnológicas innovadoras, seguras y amigables para el mercado peruano. Visión: ser el sistema de gestión comercial, contable y financiera más usado por las empresas peruanas.

## Producto (visto en la app, cuenta de prueba)
Menú: Tablero · Facturación electrónica (asistente SUNAT en 3 pasos: contribuyente, alta PSE/OSE, numeración) · Clientes y proveedores · Comercio (productos y servicios; compras; ventas con cotización, guías, facturas y notas de crédito; transformaciones) · Tesorería (cajas y bancos, cobros y pagos, transferencias, rendiciones) · Contabilidad (plan de cuentas, asientos, archivadores, SIRE SUNAT) · Reportes (Kardex, stock valorizado, rentabilidad, series y lotes, OPPF/SNIPPF para boticas) · Configuraciones (multiempresa, roles, centros de costos, presupuestos, bloqueo por meses, historiales) · Punto de ventas · Agencia de viajes (tablero, contratos, paquetes, cotizaciones, reservas, torre de control, finanzas) · Transportes · Hoteles · Páginas Web (CMS: entradas, formularios, menús, personalización del sitio, guía del theme).
Botón "+" global para crear cualquier documento. UI: azul de marca, botones naranja.
No se vio: planillas/RR. HH., e-commerce propio. Sin confirmar: qué trae cada plan, qué es "Nuevo (web)", contenido de Transportes y Hoteles.

## Precios (aclarado)
- **Vigente (página Precios):** 4 planes cerrados con selector. Solo Gestión Comercial: S/30, 80, 120, 200 al mes (1, 2, 3 y 5 usuarios y almacenes; hasta 50, 150, 550 y 2.500 comprobantes; ventas ilimitadas). Gestión Comercial y Contable: S/40, 100, 160, 260. Anual con 10 % de descuento.
- **Planes (base + módulos: Contabilidad S/10, 20, 40, 60; Transporte TMS; Hotel Manager; E-commerce):** desarrollada pero **no lanzada** (ruta protegida). Es una propuesta de rediseño con los mismos precios presentados distinto.
- Decisión abierta: mantener el selector (recomendación UX) o lanzar la propuesta; módulos para Transporte, Hotel y E-commerce; viajes y hoteles por cotización.

## Marca (Manual de Identidad Corporativa 2021)
- Colores: azul **#0076b8**, naranja **#f1a000** (el naranja debe estar siempre presente). Secundarios: #0050b8, #ff7800. Complementarios (uno por composición, máx. ~20 % del área): #003049, #17395c, #d62828, #c24229, #f77f00, #efb758, #fcbf49, #eae2b7, #e1dcc9.
- Tipografía: **Righteous** (títulos, cortos), **Montserrat** (Medium subtítulos, Light cuerpo), Calibri/Arial como respaldo. Escribir "Bisnes".
- Logo: sin rotar, sin uso vertical, sin cambiar color ni borde; imagotipo con slogan ("tu negocio, tu sistema") en la primera aparición y sin slogan donde se repita; la "b" como favicon.
- Accesibilidad: texto blanco sobre #f1a000 ≈ 2,1:1 (no cumple) → en botones naranja usar texto oscuro (#003049 ≈ 6:1). Blanco sobre #0076b8 ≈ 4,9:1 (cumple AA). Probar Montserrat Regular (400) a 16 px o más para el cuerpo.
- El manual no cubre UI, iconografía, fotografía ni tono: se extiende con tokens propios, sin contradecirlo.

## Datos de Clarity (90 días, escritorio salvo indicación)
- ~1.771 sesiones; Chrome 73 %; móvil ≈ 19 %; origen principal Google (876). Rendimiento 81/100; LCP 3 s, INP 220 ms, CLS 0,05; errores JS 0,17 % ("xbrowser is not defined", "$ is not defined").
- **Inicio** (1.629 vistas): 72,9 % de los clics es "Iniciar sesión"; "Crear mi cuenta" 0,9 %; Precios 4 %; Características 1,5 %. El sitio funciona sobre todo como acceso para clientes existentes. Casi nadie baja ni explora industrias o hexágonos.
- **Precios** (~152 vistas): 85,6 % del tiempo en el primer 35 % de la página; los clics van al selector y al texto de límites de comprobantes; solo 1 clic en un "Probar gratis" (Plan Pro).
- **Contáctenos** (39 vistas, 56 clics): campo de mensaje el más usado (28,6 %); solo 9 envíos de formulario y 17 clics en "Póngase en contacto" en 90 días. No hay embudos configurados.
- **Características** (15 días, 7 vistas): 65 % del tiempo en el 0–5 % superior; página de unos 16.000 px.
- Pendientes de Clarity: panel general a 90 días, Canal, Dispositivos, móvil, Características a 90 días.

## Competencia (borrador)
- **SmartClic (smartclic.pe)**: competencia directa solo en comercio. Prueba 15 días sin tarjeta; planes S/39, 49, 69 (oferta; regular 55, 70, 99) con facturación ilimitada; recomendador de plan; 217 historias por rubro; garantía de devolución de 14 días; PSE e ISO 27001 (las certificaciones no diferencian por sí solas); mensaje por problema del dueño. No tiene agencias ni transporte ni contabilidad completa.
- Oportunidad de Bisnes: contabilidad y tesorería completas, módulos de viajes/transporte/hoteles, multiempresa y roles, prueba de 30 días, 20+ años de trayectoria.
- Faltan fichas de otros competidores (facturación/ERP, hoteles y agencias, referentes SaaS).

## Reglas de diseño acordadas
- Un mensaje por sección; títulos de máximo 8 palabras, apoyo de máximo 20.
- Mostrar el producto real (tablero, botón "+", tablero de agencia de viajes) en lugar de describirlo.
- Mensaje por problema del cliente, no por lista de funciones; prueba social por rubro; garantías explícitas.
- Dos caminos de conversión claramente separados (probar gratis / solicitar cotización). Login de clientes accesible pero sin dominar el Inicio.
- Evitar urgencia artificial tipo cuenta regresiva (marca más corporativa); validar con el equipo.
- Texto de 16 px o más, contraste AA, móvil desde el inicio (≈ 1 de cada 5 visitas).

## Decisiones abiertas
1. Capacidades del CMS: cómo recibe un template, qué bloques y campos soporta (pedir acceso al código del CMS y analizarlo primero).
2. Alcance de la primera entrega (propuesta: Inicio, Precios, Registro y la primera landing).
3. Si el manual de 2021 está vigente y se puede ampliar (UI, tono).
4. Rubro de viajes/hoteles con más clientes para empezar.
5. Modelo de precios visible (selector vigente o propuesta Planes).
6. KPIs con meta (cuentas de prueba creadas, cotizaciones solicitadas) y fecha de lanzamiento.

## Restricciones del CMS (leído del código el 3 dic 2026)
El sitio público es **PHP/Symfony + Twig, SSR, sin bundler ni framework JS**; Bootstrap 5, jQuery, AOS y JS plano. El frontend Vue/Quasar es solo el panel de administración. Un tema es una carpeta `view/themes/<tema>/` con layouts, templates, sections, widgets y components, más assets planos. Detalle completo en docs/ficha-tecnica-cms-bisnes.md.
- Los datos llegan solo por Twig con la forma de `entry` ({ title, content, featuredpicture, url, custom: { Subtitle, Summary, … }, children }) y de `customSiteHelper()` (colores, tipografía, logo, contacto).
- Campos editables: solo el catálogo de custom fields existente; un campo nuevo se anota como requisito aparte.
- Colores y fuentes salen de variables CSS: `--primary-color`, `--secondary-color`, `--tertiary-color`, `--font-family-body`, `--font-family-title`. Righteous no está en el selector del admin.
- Formularios: el HTML lo genera el CMS; el prototipo solo diseña su apariencia.
- **Decidido (3 dic):** será un **tema nuevo** dentro del CMS (Twig). Primero se diseña y se muestra el prototipo en React; después se recrea en Twig con Bootstrap u otra base que convenga. Por ahora la prioridad es el diseño, no la portabilidad.

## Cómo trabajar aquí
- Esta carpeta es un sitio estático generado con **Eleventy** (`npm run dev` para trabajar en http://localhost:8765, `npm run build` para generar `dist/`). Es el **prototipo de presentación**; el entregable final será un tema Twig, así que conviene no complicar lo que luego haya que rehacer:
  - Estructura: `src/pages/*.njk` (una por página, con su front matter: `permalink`, `title`, `description`, `css`, `scripts`, `noindex`), `src/_includes/layouts` y `partials` (head, header, footer, sprite), `src/_data` (`site.js`, `navigation.js`) y `src/assets/{css,js,data,img}`. Los textos del menú y el pie se editan en `src/_data/navigation.js`, una sola vez.
  - Las rutas internas son absolutas y con URL limpia (`/ventas/`, `/assets/img/...`).
  - CSS plano con variables CSS (`tokens.css`, `site/` y `linea/` (partes numeradas que se cargan en orden; el orden importa porque las últimas ajustan a las primeras)); sin CSS-in-JS ni librerías de UI pesadas.
  - Animaciones con CSS o JS ligero (`util.js`, `animaciones.js`); nada que dependa de un framework para pintar contenido.
  - Imágenes con proporción fija y respaldo; probar con contenido largo, corto y vacío.
  - Mobile first (1 de cada 5 visitas es móvil).
  - El historial de decisiones de diseño está en `docs/notas-de-diseno.md`; los créditos de fotos, en `docs/creditos-fotos.md`.
- Orden de trabajo: 1) tokens y estilos base, 2) Inicio, 3) Precios, 4) landing de viajes y hoteles, 5) registro y contacto. Mostrar cada paso antes de seguir.
- Define primero tokens (colores, tipografía, espaciado) en CSS variables según la sección Marca.
- Componentes reutilizables (hero, tarjeta de plan, bloque de módulo, testimonios, formulario, FAQ) pensados como bloques del CMS.
- No inventes datos de clientes, cifras ni logos: usa marcadores claramente identificados hasta tener los reales.
- Figma (archivo 8moLIrGCGsFSXih6zIIeI6) tiene páginas INVESTIGACION (50 preguntas), ACTUAL y Beanchmark.
- Tarjetas Q03, Q12, Q21, Q22, Q23, Q24, Q31 y Q39 de Figma siguen con el planteamiento antiguo de "dos modelos" de precios; lo vigente es lo descrito en la sección Precios.

## Pendientes
- Resolver el límite de Figma o seguir sin él; corregir esas 8 tarjetas.
- Competidores restantes y matriz resumen.
- Preguntar al equipo: contenido de cada plan, "Nuevo (web)", Transportes y Hoteles, planillas.
- Propuesta de valor por segmento (comercio, viajes, hoteles); wireframes; ficha técnica del CMS.
