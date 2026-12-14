# Brief de investigación: rediseño web Bisnes (4 dic 2026)

Resumen de lo que está en el proyecto «Bisnes» de claude.ai, para trabajar el diseño sin acceso a esos documentos. Los datos de competidores y las cifras que dijo el equipo no están verificados.

## Objetivo
Rediseñar bisnes.pe (web de Bisnes, el ERP en la nube de Yarkan para pymes del Perú) para que más empresas prueben o coticen el sistema, y entregar el template en código. Persona que ejecuta: una diseñadora.

## Dos caminos de conversión
- **Comercio y servicios** (bodegas, boticas, ferreterías, spas, etc.): autoservicio. Acción: «Probar gratis 30 días».
- **Agencias de viaje y hoteles**: venta asesorada, precio por cotización. Acción: «Solicitar cotización».
- El equipo propone una web genérica primero, landings por rubro después, y más adelante webs aparte para Bisnes Travel y Bisnes Hotels (idea abierta, no decisión).

## La web actual, según Microsoft Clarity (15 días, corte del 2 dic)
- 343 sesiones, 177 usuarios únicos, 1,22 páginas por sesión, 18 s de tiempo activo, 84 % PC y 16 % móvil.
- **Inicio:** el 76 % de los clics es «Iniciar sesión» (166 de 218). En 90 días el dato es cercano al 73 %. Es decir, el sitio funciona como acceso de clientes actuales, no como captación.
- El visitante promedio llega solo al 23 % del Inicio. Industrias, hexágonos, seguridad y logos casi no se ven (2 a 6 clics por elemento).
- **Precios:** la atención se concentra en el primer 15 %; los botones «Probar gratis» quedan en o bajo el pliegue; la tabla completa y las preguntas frecuentes casi no se ven.
- **Características:** el 65 % del tiempo está en el 0 a 5 % de una página de unos 16.000 px.
- **Rendimiento:** Inicio con LCP de 3 s y CLS de 0,14; INP del sitio de 460 ms. Metas: LCP ≤ 2,5 s, CLS ≤ 0,1, INP ≤ 200 ms.
- Viajes y hoteles casi no aparecen en la web; el punto de venta figura como «pronto» aunque ya existe. No hay prueba social visible ni programa para contadores.
- No hay eventos de conversión configurados.

## Producto: lo que existe (verificado en el código)
- Facturación electrónica (SUNAT directo, Nubefact y Bizlinks), comercio (compras, ventas, inventario con lotes y series), tesorería, contabilidad (PLE, SIRE en beta, exportación a Siscont), reportes, punto de venta, tienda virtual, varias empresas por usuario.
- **Transporte:** GRE transportista, liquidación de conductores, registro MTC.
- **Hoteles:** PMS (reservas, check-in y check-out, calendario, housekeeping, tarifas) y motor de reservas propio con Niubiz e Izipay.
- **Travel:** agencias mayoristas y minoristas; importa reservas de Bookingmotor (sistema externo).
- Integraciones: Niubiz, Izipay, consulta de RUC y DNI.
## Producto: lo que NO existe (no prometerlo en la web)
Planilla y RRHH (fuera del radar 2026-27), CRM propio (se integrará HighLevel por API), proyectos, channel manager de hoteles, API pública, webhooks, rol de contador, libro de reclamaciones.

## Precios vigentes (página Precios; pueden subir en 2027, mantenerlos en un archivo de contenido y no escritos a mano)
- **Solo Gestión Comercial:** S/30, 80, 120 y 200 al mes (1, 2, 3 y 5 usuarios y almacenes; hasta 50, 150, 550 y 2.500 comprobantes; ventas ilimitadas).
- **Gestión Comercial y Contable:** S/40, 100, 160 y 260 (1, 3, 5 y 8 usuarios y almacenes).
- Anual con 10 % de descuento. Prueba de 30 días.
- La página «Planes» (base + módulos) está desarrollada pero no lanzada.

## Competencia (resumen)
- Bisnes es el más barato con contabilidad incluida: contra KELUA (S/249 con contabilidad), iGEA (S/240), Alegra (S/105 a S/353), Nubefact (S/70 solo facturación).
- Pierden ventas sobre todo contra Nubefact y Alegra; también SmartClic y otro competidor con mucho marketing y un sistema básico.
- Bisnes no tiene rival local que mezcle hoteles o agencias con contabilidad SUNAT. Cloudbeds (hoteles) no tiene contabilidad.
- SmartClic ofrece prueba de 15 días, mensaje por problema del dueño del negocio, recomendador de plan y garantías explícitas; usa urgencia artificial (cuenta regresiva), que no queremos copiar.

## Lo que dijeron usuario y equipo
- **Usuario (n = 1, perfil técnico):** la facturación ya es barata; se elige por lo que viene con ella. El contador decide parte de la compra y usa SIRE. El inventario cambia por rubro. La prueba de 30 días engancha si carga su negocio, pero necesita guía.
- **Equipo (de palabra):** la competencia invirtió en marketing y Bisnes en producto, por eso la web debe mostrar el producto. Tras el registro, atención al cliente agenda reuniones de capacitación durante los 30 días. Yarkan usa Bisnes al 100 %.
- No usar cifras de clientes (276 y 1.695) en la web hasta confirmarlas.

## Marca
- Azul #0076B8 y naranja #F1A000 (el naranja debe estar siempre), imagotipo sin cambios. Texto oscuro #003049 sobre naranja (el blanco da 2,1:1).
- Manual de 2021: Righteous para títulos y Montserrat para texto. El producto hoy usa Figtree (app), Outfit (portal) y Jost (yarkan.com). Tipografía oficial: decisión abierta; usar tokens conmutables.
- Credenciales que cuenta el equipo: SUNAT, AWS, CCL, Bizlinks, ISO 27001. En el código solo aparece Bizlinks como OSE y PSE; falta confirmar vigencia y permiso de uso de los logos.

## Reglas de contenido
Un mensaje y una acción por sección; títulos de máximo 8 palabras y apoyo de máximo 20; español claro; sin cifras, logos ni testimonios inventados (usar marcadores visibles); sin fotos de stock; capturas reales del sistema.

## Preguntas abiertas con el equipo
Montos de cada módulo y cuándo se lanza «Planes»; rol de contador; marca y dominio aparte para Travel y Hotels; dónde vive y quién edita bisnes.pe (no está en los repositorios de la app); stack de entrega del template; permiso de logos; dónde están las capturas reales del producto.
