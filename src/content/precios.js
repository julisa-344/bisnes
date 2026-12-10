// Datos de la página Precios. Los componentes no contienen precios ni textos.
// Montos actuales de Bisnes (CLAUDE.md > Precios); pueden cambiar en 2027.

export const pagina = {
  titulo: 'Elige cómo quieres usar Bisnes',
  subtitulo:
    'Empieza con lo que necesitas y activa más funciones cuando tu negocio crezca. 30 días de prueba con reuniones de capacitación.',
  pregunta: '¿Qué tipo de negocio tienes?',
}

export const segmentos = [
  { id: 'comercio', label: 'Comercio y servicios' }, // por defecto
  { id: 'hoteles', label: 'Hoteles' },
  { id: 'agencias', label: 'Agencias de viaje' },
]

export const frecuencias = {
  mensual: 'Mensual',
  anual: 'Anual, 10 % menos',
  descuentoAnual: 0.1, // se aplica y se redondea al sol
}

export const comercio = {
  linea: 'Todos los planes incluyen facturación y contabilidad.',
  cta: { label: 'Probar 30 días', href: '#registro' },
  // Precios mensuales con contabilidad. Anual = round(precio × 0,9): 36, 90, 144, 234.
  // [CONFIRMAR CON EL EQUIPO] nombres de plan ("Plan 1" a "Plan 4") y límites de los planes 2 a 4.
  // Solo es real el plan de 40: 1 usuario y 50 comprobantes al mes.
  // Los límites de los demás son los de la página vigente de solo gestión comercial, provisionales.
  planes: [
    { id: 'p1', nombre: 'Plan 1', precio: 40,  usuarios: 1, comprobantes: 50 },
    { id: 'p2', nombre: 'Plan 2', precio: 100, usuarios: 2, comprobantes: 150 },  // [CONFIRMAR CON EL EQUIPO]
    { id: 'p3', nombre: 'Plan 3', precio: 160, usuarios: 3, comprobantes: 550 },  // [CONFIRMAR CON EL EQUIPO]
    { id: 'p4', nombre: 'Plan 4', precio: 260, usuarios: 5, comprobantes: 2500 }, // [CONFIRMAR CON EL EQUIPO]
  ],
  soloComercial: {
    abrir: 'Ver planes solo de gestión comercial',
    cerrar: 'Ocultar planes solo de gestión comercial',
    aclaracion: 'Gestión comercial, sin contabilidad',
    precios: [30, 80, 120, 200], // mismo orden que los planes de arriba
  },
  notas: [
    'Las funciones se activan cuando las necesitas.',
    'Montos actuales de Bisnes: pueden cambiar en 2027.',
  ],
}

// Hoteles y agencias: mismo componente, distinto contenido. Sin precios, montos ni rangos.
const demo = {
  titulo: 'Solicitar demo',
  aviso: 'Precio a medida: lo cotizamos según tu negocio.',
  campos: { negocio: 'Nombre de tu negocio', correo: 'Correo' },
  enviar: 'Solicitar demo',
  errorCorreo: 'Escribe un correo válido para continuar.',
  gracias: 'Gracias. Te escribiremos para coordinar la demo.',
}

export const verticales = {
  hoteles: {
    titulo: 'Bisnes para hoteles',
    frase: 'Gestión hotelera conectada con la facturación y la contabilidad.',
    viñetas: [
      'Reservas y disponibilidad',
      'Limpieza y restaurante',
      'Motor de reservas para vender en línea',
      'Todo lo de Bisnes: facturación, inventario y contabilidad',
    ],
    ...demo,
  },
  agencias: {
    titulo: 'Bisnes para agencias de viaje',
    frase: 'De la cotización a la factura en un solo sistema, para agencias mayoristas y minoristas.',
    viñetas: [
      'Cotizaciones y contratos',
      'Cuentas por cobrar y por pagar',
      'Facturación electrónica',
      'Todo lo de Bisnes: inventario y contabilidad',
    ],
    ...demo,
  },
}
