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
