// Textos de la home. Títulos ≤ 8 palabras, apoyo ≤ 20. Borradores a validar.
export const header = {
  brand: 'Bisnes',
  links: [
    { label: 'Características', href: '#caracteristicas' },
    { label: 'Precios', href: '#precios' },
    { label: 'Contáctenos', href: '#contacto' },
  ],
  login: { label: 'Ya soy cliente', href: '#' }, // TODO: URL real del login
}

export const hero = {
  title: 'Factura, vende y controla todo en Bisnes',
  support:
    'Facturación electrónica, inventario, tesorería y contabilidad en un solo sistema peruano.',
  paths: [
    {
      kind: 'trial',
      label: 'Probar gratis 30 días',
      note: 'Para comercio y servicios',
      href: '#registro',
    },
    {
      kind: 'quote',
      label: 'Solicitar cotización',
      note: 'Para agencias de viajes y hoteles',
      href: '#contacto',
    },
  ],
  // Módulos reales del menú de la app (CLAUDE.md > Producto)
  chips: [
    'Facturación electrónica',
    'Tesorería',
    'Contabilidad',
    'Punto de ventas',
    'Agencia de viajes',
    'Hoteles',
    'Transportes',
    'Reportes',
  ],
  shotPlaceholder: 'Marcador: captura real del tablero de Bisnes',
}
