# Propuesta B · notas (4 dic 2026)

Abrir `web/v2/index.html` (o `localhost:5173/`, que redirige aquí). La propuesta A sigue en `web/index.html`.

## Páginas
index · precios · comercio · viajes-hoteles · registro (prueba gratis) · cotizar (cotización).
Precios salen de `web/content/precios.js` (única fuente), vía `js/planes.js`.

## Animaciones
- Titular palabra por palabra, bloques que suben desde el desenfoque, captura inclinada en 3D, tarjetas de vidrio flotantes.
- «Sin Bisnes / Con Bisnes»: el desorden se ordena solo al llegar a la sección (y se puede alternar con el interruptor).
- Con «Reducir movimiento» activado en macOS no hay desplazamiento ni bucles, pero sí un fundido suave.

## Asumí / hipótesis a validar con el equipo
- Los seis «problemas» de Sin Bisnes (Excel, cuaderno, WhatsApp, etc.) son escenarios genéricos, no citas de clientes. Validarlos con ventas.
- Enlace «Iniciar sesión» separado del botón «Probar gratis» en la cabecera.
- Pasos de «Empieza en tres pasos» basados en el asistente SUNAT de la app.

## Pendiente (marcadores visibles en pantalla)
Imagotipo oficial · logos de credenciales y su permiso · testimonios · capturas de Hoteles/Travel (solo hay el tablero) · respuestas por confirmar en las preguntas frecuentes (tarjeta para probar, cambio de plan, tiempo de respuesta de cotización) · acompañamiento durante la prueba · política de privacidad y contacto.
Formularios: campos de ejemplo, el real lo genera el CMS. Eventos: probar_gratis, solicitud_cotizacion (al enviar el formulario) y cuenta_creada (en el registro, prototipo).
No se menciona CRM, planilla, proyectos ni channel manager.

## Header opción A (11 dic 2026)
Producto ▾ · Soluciones por rubro ▾ · Precios · Recursos ▾, más «Iniciar sesión» y «Probar gratis». Mapa en Figma: página Beanchmark, «Arquitectura del header · 5 alternativas».
- Producto: 9 módulos en 4 grupos (Vender, Comprar y almacenar, Finanzas, Gestión y web). Por ahora todos llevan a la sección de módulos del Inicio (`index.html#modulos`).
- Soluciones por rubro: Comercio y distribución → comercio.html; Hoteles y Agencias de viajes → viajes-hoteles.html; Transporte de carga → cotizar.html (no hay landing propia).
- Recursos: Blog y Contacto sin página todavía (`data-pending`, visible con ?dev).
- Menú móvil en acordeones; «Iniciar sesión» sigue visible fuera del menú.

## Línea gráfica aplicada al Inicio (11 dic 2026)

- Guía: https://claude.ai/artifact/VPiTX5qdA22jfVUmn7GqS2.
- Todo vive en `web/v2/css/linea.css`, cargado después de `site.css` solo en `index.html`.
- Se quedan: tablero en ventana de vidrio con dos piezas flotantes (check azul; en móvil solo una, debajo), corte a 45° en la captura del antes y después, íconos de vidrio en módulos y agencias/hoteles, b oficial (`web/assets/bisnes-b.svg`) al centro del diagrama, plan elegido en azul.
- Descartados por Julisa: la cursiva serif (Instrument Serif), la flecha como ícono (etiquetas, pasos, piezas flotantes) y el cierre en azul oscuro. El cierre vuelve al cielo claro del resto de la página.
- Sección nueva «Lo que tu comercio necesita» (`#comercio`, enlazada desde el pie) con tres fotos de Pexels: bodega (gildasio mota), botica (BYB BYB) y almacén (Tiger Lily). Descargadas en `web/assets/fotos/` (600 y 1200 px); fuentes en `CREDITOS.md` de esa carpeta.
- Trayectoria con el mismo encabezado centrado que el resto y las cifras en tarjetas de cielo.
- Interruptor «Precios A / B» solo visible con `?dev`.
- Las fotos de `public/assets/fotos/` no se usan: farmacia, inventario y receipt son vistas previas de iStock (612 px); almacen y bodega parecen generadas con IA.
- Pendiente: llevar `linea.css` al resto de páginas.
- Precios en el Inicio: se muestra la versión de planes (B) por defecto; el configurador (A) solo con el interruptor de `?dev`.
- Cierre sin los rectángulos de vidrio de fondo.
- Elementos del logo en el Inicio: anillo con flecha (tint-10 y cuña naranja) solo en Preguntas frecuentes; Trayectoria sin anillo, corte a 45° en la captura del antes y después y en el plan destacado.
- Diagrama de módulos: vuelve el logo completo al centro (la b sola no gustó) y el fondo pasa a cielo muy claro con órbitas y líneas en tinte.
- Trayectoria rehecha en formato editorial (referencia: video de details.so): foto y titular fijos a la izquierda («Una empresa» en gris, «con trayectoria.» en azul), párrafo que aparece palabra a palabra (`js/animaciones.js`) y las tres cifras apiladas con contador. El párrafo usa solo datos del pie (Yarkan SAC, desde 2004) y de los pasos (capacitación durante la prueba).
- Animaciones de Trayectoria (las que más gustaron del video): frente de lectura azul en el párrafo, titular que sale del desenfoque con un barrido de azul, foto que se descubre de izquierda a derecha y cifras que suben escalonadas. Todo en `js/animaciones.js` + `linea.css`; sin movimiento con «reducir movimiento».
- Barrido de titulares llevado a todos los h2 de sección del Inicio (salvo «Autorizado y certificado»): desenfoque + máscara de izquierda a derecha, conservando sus colores.
- Módulos en móvil (hasta 640 px): ícono arriba y nombre debajo, para que «Contabilidad» y «Transportes» no se corten.
- Cierre: se probó con la foto de la bodega (teñida y a color con tarjeta de vidrio) y se descartó; vuelve al cielo celeste sin foto. Todos los botones naranjas (.btn--primary) llevan el círculo azul con flecha blanca (antes blanco).
- Cómo empezar como recorrido con scroll: escenario fijo con el degradado de cielo (indicador «Paso N de 3») que cambia de vista previa según el paso que llega al centro; a la derecha (debajo en móvil) los tres pasos con riel que se llena y números que se pintan de azul. Vistas previas animadas (registro, checks de facturación, venta con «Comprobante aceptado por SUNAT»); se reproducen al activarse. Textos de los pasos 2 y 3 más cortos y capacitación como nota bajo el botón. Código en `js/pasos.js`.
- Hero: el tablero ya no tapa «Autorizado y certificado»; crece con el scroll solo hasta dejar 1,5 rem de aire sobre el título de los logos (en pantallas bajas no crece). Cálculo en `js/site.js`.
- Diagrama de módulos: la tarjeta de detalle ya no lleva botón «Probar gratis 30 días».
- Lo que tu comercio necesita: diagramación de referencia «Sectores que transformamos»: etiqueta con barra, titular grande en dos tonos y texto a la derecha; abajo contador 01/03, descripción, barra de avance y flechas azules a la izquierda, y carril de fotos con título sobre degradado que sale por el borde derecho. Código en `js/comercio.js`.
- Preguntas frecuentes: titular fijo a la izquierda con tarjeta «¿Tu duda no está aquí?» (enlace a cotizar.html) y lista numerada 01–09 sin cajas, con filetes y botón +/−.
- Ajustes: el diagrama de módulos ya no tiene tarjeta de detalle debajo (los módulos son etiquetas que se iluminan solas o al pasar el cursor); Comercio con tarjetas más altas y avance automático cada 5 s (vuelve al inicio, se pausa con el cursor sobre las fotos y se detiene al usar flechas o deslizar); preguntas frecuentes sin la tarjeta «¿Tu duda no está aquí?».
- Preguntas frecuentes: el anillo con triángulo se reemplazó por el anillo de marca (`web/assets/anillo.svg`, la b con su cuña naranja), en azul muy tenue y naranja suave como marca de agua.

## Organización del código del Inicio (revisión 11 dic 2026)
- `css/site.css`: estilos compartidos por todas las páginas. Se quitaron 140 reglas que ya no usaba ninguna página (pasos y módulos antiguos, cifras, franja de confianza, fotos, bento de Trayectoria) y animaciones sin uso. `index.backup.html` usaba algunas: esa copia antigua ya no se ve igual.
- `css/linea.css`: solo el Inicio. Ordenado por secciones en el orden de la página, con índice al inicio: piezas compartidas (`.i`, `.eyebrow`, `.h-big`, corte 45°, `.anillo`, barrido de titulares), luego cada sección, y al final un solo bloque de movimiento reducido. Ya no depende de clases antiguas de site.css (la vista previa de Cómo empezar es `.m` propia).
- Íconos: sprite único al inicio del `<body>` (`#i-check`, `#i-arrow-right`, `#i-arrow-left`, `#i-arrow-up-right`); se usan con `<svg class="i"><use href="#i-…"/></svg>`.
- JS: `js/util.js` (`yk.clamp`, `yk.closestIndex`, `yk.onScrollFrame` con un cálculo por cuadro, `yk.reduceMotion`) lo usan `animaciones.js` (antes `palabras.js`), `pasos.js` y `comercio.js`. Las palabras resaltadas de Trayectoria se definen en el HTML (`data-words="Yarkan SAC 2004 equipo"`), no en el JS.
- Pendiente (código anterior a esta etapa): `js/site.js` y `site.css` conservan nombres cortos y capas de ajustes encima de ajustes; conviene ordenarlos cuando se pase el diseño al tema Twig.
- Consistencia (11 dic 2026): se quitó la nota de capacitación de Cómo empezar. Todas las secciones usan la misma etiqueta en píldora (`.tag`, ahora redonda en todo el sitio; antes tenía esquinas de .6rem). Botones y controles siempre redondos (flechas de Comercio, botón sobre la foto, +/− de preguntas). Un solo titular editorial (`.h-big` y Trayectoria): mismo tamaño, primera línea en tinta y segunda en azul, peso 300. Escala de esquinas en `linea.css`: paneles 2rem, tarjetas 1.5rem, piezas 1rem. En Comercio el contador y las flechas se alinean al pie de las fotos.
- Etiqueta de Comercio acortada a «Bodegas · Boticas · Ferreterías» para que entre en una línea en móvil (las distribuidoras siguen en la tercera foto).
- Hero con más aire (11 dic 2026): más espacio arriba del titular, entre titular, texto y botones, y antes del tablero (el tablero se ve menos al cargar). Al hacer scroll el tablero sube lo necesario para quedar siempre 24 px por encima de «Autorizado y certificado» (`js/site.js`).
- Botones del hero con animación de entrada (11 dic 2026): una regla general les quitaba el retraso y entraban mientras estaba el splash, así que no se veía. Ahora entran después del texto, uno tras otro (1,8 s y 1,95 s); con movimiento reducido solo aparecen.

## Página de producto: Ventas y facturación electrónica (`ventas.html`, 11 dic 2026)
- Primera página de producto con la línea del Inicio; el menú «Producto → Ventas y facturación electrónica» de todas las páginas ahora lleva aquí (antes iba a `index.html#modulos`).
- Secciones: hero interno propio (`.phero`: ruta con enlaces a Inicio, Producto y la página, titular editorial a la izquierda y factura ilustrada en ventana de vidrio a la derecha, sin escenario fijo ni splash), flujo Cotiza → Factura → Despacha en tres tarjetas en fila (`.flow3` + `js/flujo.js`: las vistas previas se reproducen una tras otra al entrar en pantalla y la línea bajo los números avanza; distinto del recorrido fijo del Inicio), comprobantes (titular editorial + 4 tarjetas), «Cada venta, conectada» (lista numerada), banda azul con los 3 pasos del asistente SUNAT, preguntas frecuentes y cierre azul.
- CSS nuevo en `linea.css`, sección 9 «Páginas de producto»: `.bento--4`, `.card__n` y `.conn`; `.split2` comparte el diseño de dos columnas de las preguntas frecuentes. Los íconos de tarjeta son azules en todas las secciones.
- Pendiente: si se quiere, cambiar la factura ilustrada del hero por una captura real del módulo de ventas; respuesta de «¿Hay que dar tarjeta para probar?».
- Ventas (11 dic 2026): cintillo bajo el hero con comprobantes y proveedores en bucle (`.ticker`, se pausa con el cursor; con movimiento reducido queda quieto y centrado). Fotos: nueva sección «Del almacén a tu cliente» (foto con texto, `.feat`) y foto de bodega bajo «Cada venta, conectada» (`.split2__media`), ambas con corte 45° y aviso flotante. Fotos propias de Ventas descargadas de Pexels: vendedor cobrando en mostrador y repartidor cargando una furgoneta (créditos en `web/assets/fotos/CREDITOS.md`).
- Ventas: sin el aviso «Stock actualizado» sobre la foto del mostrador; la lista de «Cada venta, conectada» termina alineada al pie de la foto; cintillo más delgado (texto ~1,1–1,4 rem, alto ~69 px).
- Ventas: sin el aviso «Factura aceptada por SUNAT» en el hero (queda solo «Guía de remisión emitida» en escritorio); el cintillo pasa al pie del hero, en vidrio sobre el cielo, recortado por las esquinas del hero.
- Sin avisos flotantes en todo el sitio (11 dic 2026): se quitaron del hero del Inicio, del hero y la foto de Ventas, y el aviso de SUNAT de las vistas previas (Cómo empezar y el flujo de Ventas). También salieron sus estilos (`.float`, `.float__ok`, `.m__toast`) y animaciones.
- Iniciar sesión (11 dic 2026): nueva `login.html` (+ `css/login.css`, `js/login.js`), en HTML/CSS/JS sin React, inspirada en el login 3D de referencia. A la izquierda, sobre el cielo: los módulos de Bisnes orbitan en 3D alrededor del isotipo (dos órbitas con arco azul y naranja), con campo de puntos que se aparta del puntero e inclinación según el puntero. A la derecha, tarjeta de vidrio: correo o usuario, contraseña con ver/ocultar, Recordarme, ¿Olvidaste tu contraseña? (enlace por definir), Ingresar y «Prueba gratis 30 días». Es prototipo: valida y muestra un aviso, no envía datos. Sin botones de Google/GitHub (no confirmados). Todos los «Iniciar sesión» del sitio apuntan a `login.html` (salvo `index.backup.html`).
- Login más sobrio: un solo cielo de fondo para toda la pantalla (sin panel aparte); la tarjeta del formulario en vidrio real sobre el cielo; escena reducida a una órbita con 4 módulos (Ventas, Inventario, Caja y bancos, Contabilidad), más lenta, sin brillos de colores, y puntos blancos escasos.
- Login: el logo pasa a una píldora de vidrio arriba a la izquierda de la página; «Volver al inicio» es ahora un botón redondo con flecha dentro de la tarjeta (arriba a la izquierda, con aria-label y title). Jerarquía de la escena: el isotipo es la pieza principal (tarjeta de 10 rem con halo y pulso suave) y los módulos orbitan como satélites pequeños (60 px) en una órbita más amplia.

- Login: órbita con 6 módulos (Ventas, Compras, Inventario, Caja y bancos, Contabilidad, Reportes) y un anillo interior punteado con 3 nodos pequeños sin etiqueta que giran en sentido contrario. Logo sin píldora, dentro de la tarjeta. «Volver al inicio» como enlace de texto bajo la tarjeta (se quitó el botón redondo).

- Ventas: el hero muestra una maqueta de la lista de Cotizaciones del sistema (Número, Estado, Fecha, Cliente, Importe; datos de ejemplo marcados) en la ventana de vidrio; el cintillo lista los cinco documentos de Ventas (Cotizaciones, Órdenes de requisición, Guías de salida y remitente, Facturas de venta, Notas de crédito) + SUNAT, Bizlinks, Nubefact.

- Ventas (hero): la maqueta de Cotizaciones ahora es una animación en bucle de 14 s solo con CSS: pulso en «Agregar nueva» → vista «Nueva cotización» (se escribe el cliente, aparece el producto y el total, «Guardar») → vuelve la lista con la cotización nueva arriba, que pasa de «Vigente» a «Facturada». Con movimiento reducido se muestra la lista final, sin animación. Datos de ejemplo marcados.

- Ventas (hero): se cambió la maqueta CSS por el GIF cotizacion-ventas-bisnes.gif (web/assets, 680×460, ~3,4 MB) dentro de la ventana de vidrio. Pendiente: reemplazarlo por una grabación real del sistema (más liviana, p. ej. WebM/MP4) y confirmar los datos de ejemplo.

- Inicio, «Sin Bisnes y con Bisnes» (idea 4, del escritorio a la pantalla): la sección es ahora una escena fija durante el scroll (250svh; 230svh en móvil). 8 papeles (6 en móvil) con las frases de los problemas vuelan al tablero, que pasa de gris y borroso a color; al final aparecen 4 chips. Nuevo js/escritorio.js escribe --p (0 a 1); el resto es CSS (container queries). Con movimiento reducido: sin scroll fijo, papeles en su sitio y tablero nítido. Se quitó el interruptor anterior (HTML, bloque de site.js y CSS .vs__*/.bub). Copias de seguridad previas en /tmp/claude-501/*.bak. Las frases «Los gastos, en otra hoja» y «Los pedidos, por mensaje» son nuevas (por confirmar).

- Corrección: al limpiar el CSS del interruptor anterior, mi script borró por error todo `site.css` desde la línea 327 en adelante (hero sin márgenes, botones con la etiqueta duplicada). Se restauró desde la copia y se repitió la limpieza solo con las reglas `.vs__*`, `.bub` y `wob`; el desborde horizontal del Inicio que se veía también venía de ahí (ahora scrollWidth = 1440).

- CTA final del Inicio: titular «Deja de saltar entre herramientas. Maneja todo desde Bisnes» (antes «Factura, cobra y controla desde un solo sistema»).
- Inicio más corto (14 dic 2026): se eliminó la sección «Cómo empezar / Empieza en tres pasos» (`pasos.js` y estilos `.s3x`). La vista previa `.m` se conserva porque la usa Ventas. El cierre pasó a ser un formulario de segmentación (rubro y tamaño + contacto).
- Inicio más corto, segunda pasada: «Lo que tu comercio necesita» (carrusel de fotos) y «Agencias y hoteles» se unieron en «Hecho para tu rubro» (4 tarjetas: comercio, hoteles, agencias, transporte, con enlace a su página). Se eliminó `comercio.js`. La escena de escritorio bajó de 250svh a 170svh (160svh en móvil).
- Precios (14 dic 2026): bloque «Cómo se cobra» con la propuesta híbrida (plan fijo por nivel; consumo solo en IA, WhatsApp y API de facturación; cuota mínima para quien solo factura) y condiciones (30 días, anual −10 %, usuario de contador y precios con IGV sin permanencia por confirmar). Sin montos: marcadores `.dev-only` hasta tener costos reales. No se publican los nombres de competidores ni los pendientes internos.
- Precios (14 dic 2026): la página pasa a la línea gráfica del Inicio (carga `linea`, `body.home`, banda de cielo `.pricing` con las tarjetas cruzándola). `precios-b` (noindex) sigue con el estilo anterior.
- Precios (14 dic 2026): se quitó el configurador con cálculo en vivo («Arma tu plan»; la mayoría de rubros va por cotización). Ahora son tarjetas de plan con checks (`planes.js`), selector «Solo Gestión Comercial / Gestión Comercial y Contable», bloque «Todos los planes incluyen» y un bloque «a medida» con «Solicitar cotización». `modular.js` sigue en uso solo en el Inicio.
- Precios (14 dic 2026): el título pasó a «Paga como te convenga» con tres opciones de cobro (Por consumo, Plan fijo, Mixto; `modo-pago.js`). Plan fijo y Mixto muestran las tarjetas; Por consumo muestra un panel con cotización. Tarifa de consumo y excedente del mixto quedan como marcadores `?dev`. «Cómo se cobra» se retiró de la página porque ahora lo explica el selector.
- Precios (14 dic 2026): cifras PLACEHOLDER inventadas para la maqueta, en `precios.js` (`modular.consumo` y `modular.mixto`): comprobante S/ 0.30, WhatsApp S/ 0.15, consulta de IA S/ 0.10; el mixto cobra la mitad de la cuota del plan fijo, con la mitad de comprobantes incluidos y excedente de S/ 0.40. Reemplazar por las cifras reales antes de publicar.

## Precios en tres planes (14 dic 2026)
- Reemplaza el selector «Por consumo / Plan fijo / Mixto». Propuesta: Básico (S/ 35), Crecimiento (S/ 120, destacado) y Empresa (sin precio, «Agendar una reunión»).
- El tope se mide en comprobantes al mes. En Básico y Crecimiento no hay cobro de excedente: al llegar al tope se avisa para subir de plan. Solo Empresa puede superar el tope, con cobro del excedente acordado en la reunión.
- Los módulos van en un acordeón con casillas personalizadas dentro de la tarjeta de Crecimiento (cerrado por defecto); al marcarlos el precio de la tarjeta se actualiza: precios tomados del plan de S/ 120 de la página vigente (Contabilidad 40, Transporte 35, Hotel 35, E-commerce 50); Agencias de viaje no figura allí y queda por cotización.
- [PLACEHOLDER] Todas las cifras (precios, usuarios, almacenes, topes, soportes) son inventadas para la maqueta; los datos están en `BISNES_PRECIOS.tres` (`assets/data/precios.js`) y se confirman con el equipo antes de publicar.
- `planes-tres.js` pinta esta página; `planes.js` queda solo para Comercio. Se eliminaron `modo-pago.js`, las tarifas por consumo y el excedente del modelo mixto.
- Botones de las tarjetas de plan: se pintan por JS, así que se pasan por `window.ykBtn` para tener el relleno animado estándar. Antes quedaban sin esa estructura y, al pasar el cursor, el fondo de `.btn--grad:hover` (azul) dejaba el texto azul invisible sobre la tarjeta azul; se quitaron esas reglas de hover heredadas de `06-plans.css`.
- Los botones de las tarjetas de plan van sin el círculo con flecha del botón estándar: el texto va centrado y, al pasar el cursor, el relleno aparece por desvanecimiento (mismos colores y contrastes). Aplica a las tarjetas de `/precios/` y de `/comercio/`.

## Página de contacto (14 dic 2026)

`/contacto/` usa el mismo formato que `/cotizar/` y `/registro/`: tarjeta con formulario a la izquierda y datos a la derecha. Evento nuevo al enviar: `contacto_enviado`. Los datos reales de contacto (correo, teléfono o WhatsApp, horario, dirección) no están en el brief y quedan con marcadores visibles «POR CONFIRMAR». Se enlazó desde Recursos (escritorio y menú móvil) y desde la columna «Empezar» del pie. La cabecera ahora usa el `href` de cada elemento de Recursos y deja `#` solo para los pendientes.

## Blog (14 dic 2026)

`/blog/` sigue la estructura de la referencia: título grande con punto naranja, búsqueda y categorías, tarjeta destacada (2 columnas) con cuadrícula de 3, y bloque de suscripción. Los datos salen de `src/_data/blog.js` (7 artículos de ejemplo con las fotos de Pexels ya existentes; títulos, fechas y textos son marcadores por reemplazar). El filtro por categoría y la búsqueda (sin tildes) están en `src/assets/js/blog.js`. Cada artículo enlaza a `#` hasta que haya páginas de detalle. Evento nuevo: `suscripcion_blog`. Estilos en `site/14-blog.css`. Contacto pasó a usar la banda de cielo de Precios.

## Página de hoteles (14 dic 2026)

`/hoteles/` tiene estructura propia, distinta de Ventas y Agencias: hero centrado con un tablero ilustrativo de habitaciones (libre, reservada, ocupada, salida hoy, limpieza), «Un día en tu hotel» como línea de tiempo, tres tarjetas por equipo (Recepción, Housekeeping, Administración), banda oscura del motor de reservas con Niubiz e Izipay, el flujo estadía → SUNAT → tesorería → contabilidad, y un calendario de ocupación semanal. El hero muestra la animación hoteles-reserva-bisnes.gif (Disponibilidades y Nueva reserva).js`): al tocar una habitación avanza su estado y se actualizan los contadores de limpieza y salidas. Estilos en `linea/11-hoteles.css`. El tablero usa datos de ejemplo. Pendientes visibles: captura real del módulo, testimonios y la respuesta sobre Booking.com u otros canales (el brief dice que no hay channel manager). Decisión abierta: web y dominio aparte para Hoteles; de momento vive dentro de bisnes.pe.

## Agencias de viaje (14 dic 2026)

La antigua `/viajes-hoteles/` salía rota (usaba el estilo anterior sin la hoja `linea`). Se reemplazó por `/agencias-de-viaje/`, con la estructura de Ventas y Hoteles: cotización → reserva → cobro, contratos y paquetes, importación de Bookingmotor, mayoristas y minoristas. El menú, el pie y las tarjetas del Inicio apuntan ahora a `/hoteles/` y `/agencias-de-viaje/`. Pendiente por confirmar: captura de Travel, testimonios y si se conecta con otros sistemas de reservas.

## Fotos del desplegable Soluciones

- ERP: foto aportada por el equipo (originales en `docs/fotos-originales/`).
- Travel: Pexels, foto 7368300 (manos planificando un viaje sobre un mapa).
- Transportistas: Pexels, foto 6720527 (conductor revisando documentos).
- Recorte 640×400 y velo azul del 8 % por CSS para unificarlas.
- Hotel (actualizado): Pexels, foto 3771087 (recepcionista en un hotel boutique). La foto aportada por el equipo queda en `docs/fotos-originales/recepcion-hote.png`.

- Guía de facturación electrónica (21 dic 2026): se retiró de las páginas y del menú. El contenido queda en `docs/borradores/guia-facturacion-electronica.njk.txt` para convertirlo en artículo del blog cuando exista la plantilla de artículo (hoy todos los artículos del blog son «por publicar»).

- Campos de formulario (22 dic 2026): todos los campos salen de la macro `campo` (`src/_includes/components/campo.njk`, `{% from "components/campo.njk" import campo %}`), con tipos texto, correo, teléfono, select y textarea. Se usa en contacto, cotizar, registro, el formulario del Inicio y el boletín del blog. En el tema Twig la macro se traduce igual: recibe un solo objeto de opciones.
