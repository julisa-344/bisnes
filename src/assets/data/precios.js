/* Contenido de precios: ÚNICA fuente. Los precios pueden subir en 2027:
   se editan aquí y nada más. Fuente: Brief-Bisnes-para-Code (4 dic 2026).
   null = dato pendiente de confirmar (se muestra marcador, no se inventa). */
window.BISNES_PRECIOS = {
  moneda: "S/",
  descuentoAnual: 0.10,
  pruebaDias: 30,
  grupos: [
    {
      id: "comercial",
      nombre: "Solo Gestión Comercial",
      planes: [
        { usuarios: 1, almacenes: 1, comprobantes: 50,   mes: 30 },
        { usuarios: 2, almacenes: 2, comprobantes: 150,  mes: 80 },
        { usuarios: 3, almacenes: 3, comprobantes: 550,  mes: 120 },
        { usuarios: 5, almacenes: 5, comprobantes: 2500, mes: 200 }
      ],
      incluye: ["Ventas ilimitadas"]
    },
    {
      id: "contable",
      nombre: "Gestión Comercial y Contable",
      planes: [
        { usuarios: 1, almacenes: 1, comprobantes: null, mes: 40 },
        { usuarios: 3, almacenes: 3, comprobantes: null, mes: 100 },
        { usuarios: 5, almacenes: 5, comprobantes: null, mes: 160 },
        { usuarios: 8, almacenes: 8, comprobantes: null, mes: 260 }
      ],
      incluye: ["Contabilidad incluida"]
    }
  ]
};

/* Modelo modular (propuesta): plan base + módulos a elección. Mismos precios que la página vigente, presentados distinto.
   - Plan base = grupos[0] ("Solo Gestión Comercial").
   - Contabilidad se suma por nivel: 30+10=40, 80+20=100, 120+40=160, 200+60=260 (coincide con "Gestión Comercial y Contable").
   - cotizacion:true = sin precio público; se cotiza (decisión abierta con el equipo: precio de Transporte, Hotel y E-commerce).
   - PENDIENTE: la página vigente da otros usuarios al plan con contabilidad (1, 3, 5, 8) que al plan base (1, 2, 3, 5); confirmar cuál aplica al sumar el módulo. */
window.BISNES_PRECIOS.modular = {
  /* Orden: Contabilidad, Transporte (TMS), Hotel Manager, Agencias de viaje, E-commerce.
     tipo: "precio fijo" (usa `precio`, un valor por nivel del plan base) o "por cotización" (sin precio). */
  modulos: [
    { id: "contabilidad", nombre: "Contabilidad", desc: "Plan de cuentas, asientos y PLE.", tipo: "precio fijo",
      /* [CONFIRMAR CON EL EQUIPO: ¿S/20 fijo o varía por plan?] Hoy varía por nivel: 10, 20, 40, 60. */
      precio: [10, 20, 40, 60], icono: "calc" },
    { id: "transporte",   nombre: "Transporte (TMS)", desc: "Guías de remisión y liquidación de conductores.", tipo: "por cotización", icono: "truck" },
    { id: "hotel",        nombre: "Hotel Manager", desc: "Reservas, check-in, calendario y tarifas.", tipo: "por cotización", icono: "hotel" },
    { id: "agencias",     nombre: "Agencias de viaje (Travel)", desc: "Cotizaciones, contratos y cuentas por cobrar y pagar.", tipo: "por cotización", icono: "plane" },
    { id: "ecommerce",    nombre: "E-commerce", desc: "Vende en línea desde el mismo sistema.", tipo: "por cotización", icono: "cart" }
  ],
  /* Textos del paso 1 y del resumen (los componentes no llevan texto). */
  textos: {
    /* [CONFIRMAR CON EL EQUIPO: ¿qué es ilimitado, ventas o comprobantes?] Se quitó "con ventas ilimitadas":
       contradice los límites de comprobantes de cada plan. */
    paso1: "Facturación electrónica, inventario y tesorería. Elige según tus usuarios.",
    /* [CONFIRMAR CON EL EQUIPO: contenido exacto de cada plan.] Lo listado sale del producto verificado en el código
       (facturación SUNAT/Nubefact/Bizlinks, inventario con lotes y series, tesorería) y de la prueba de 30 días. */
    incluyeTitulo: "Todos los planes incluyen",
    incluyeTodos: ["Facturación electrónica (SUNAT, Nubefact o Bizlinks)", "Inventario con lotes y series", "Tesorería: caja y bancos", "30 días de prueba gratis"],
    masCotizados: "Más los módulos por cotización.",
    ctaCotizar: "Solicitar cotización",
    soloBase: "Probar gratis 30 días solo con el plan base",
    nota: "Sin compromiso."
  }
};

/* Versión B de Precios (precios-b.html). Solo textos: las cifras salen de `grupos[0]` (plan base) y del módulo
   Contabilidad de `modular.modulos`, las mismas que usa la versión actual. */
window.BISNES_PRECIOS.b = {
  linea: "Todos los planes incluyen facturación y contabilidad.",
  /* [CONFIRMAR CON EL EQUIPO: el precio de cada tarjeta es plan base + Contabilidad (30+10, 80+20, 120+40, 200+60 = 40, 100, 160, 260);
     usuarios, almacenes y comprobantes son los del plan base, pero la página vigente da 1, 3, 5 y 8 usuarios al plan con contabilidad.] */
  nota: "Las funciones se activan cuando las necesitas.",
  soloAbrir: "Ver planes solo de gestión comercial", soloCerrar: "Ocultar planes solo de gestión comercial", soloAclara: "Gestión comercial, sin contabilidad",
  demo: {
    titulo: "Solicitar demo", aviso: "Precio a medida: lo cotizamos según tu negocio.",
    negocio: "Nombre de tu negocio", correo: "Correo", enviar: "Solicitar demo",
    error: "Escribe un correo válido para continuar.", gracias: "Gracias. Te escribiremos para coordinar la demo."
  },
  verticales: {
    hoteles: { titulo: "Bisnes para hoteles", frase: "Gestión hotelera conectada con la facturación y la contabilidad.",
      puntos: ["Reservas y disponibilidad", "Limpieza y restaurante", "Motor de reservas para vender en línea", "Todo lo de Bisnes: facturación, inventario y contabilidad"] },
    agencias: { titulo: "Bisnes para agencias de viaje", frase: "De la cotización a la factura en un solo sistema, para agencias mayoristas y minoristas.",
      puntos: ["Cotizaciones y contratos", "Cuentas por cobrar y por pagar", "Facturación electrónica", "Todo lo de Bisnes: inventario y contabilidad"] }
  }
};

/* Planes de la página Precios: tres niveles. [PLACEHOLDER: cifras inventadas para la maqueta; confirmar con el equipo antes de publicar]
   - Básico y Crecimiento: topes fijos, sin cobro sorpresa; al llegar al tope se avisa para subir de plan.
   - Empresa: sin precio público; el excedente se conversa en la reunión.
   - Los módulos se añaden desde Crecimiento, con los precios del plan de S/ 120 de la página vigente. precio: null = por cotización. */
window.BISNES_PRECIOS.tres = {
  planes: [
    { id: "basico", nombre: "Básico", para: "Para ordenar tu negocio desde el primer día", mes: 35, usuarios: 1, almacenes: 1, comprobantes: 100,
      incluye: ["Ventas y compras", "Soporte por correo"] },
    { id: "crecimiento", nombre: "Crecimiento", para: "Para negocios que facturan a diario", mes: 120, usuarios: 5, almacenes: 3, comprobantes: 1000, destacado: true, conModulos: true,
      incluye: ["Todo lo del plan Básico", "Soporte por WhatsApp"] },
    { id: "empresa", nombre: "Empresa", para: "Para operaciones grandes o a medida", mes: null, usuarios: "A medida", almacenes: "A medida", comprobantes: null,
      incluye: ["Todo lo del plan Crecimiento", "Puedes superar el tope: se cobra solo el excedente", "Cotización armada contigo en una reunión"] }
  ],
  /* Precios de módulos del plan de S/ 120 de la página vigente (Pro). Agencias de viaje no figura allí: se cotiza. */
  modulos: [
    { id: "contabilidad", nombre: "Contabilidad", desc: "Plan de cuentas, asientos y PLE.", precio: 40 },
    { id: "transporte", nombre: "Transporte (TMS)", desc: "Guías de remisión y liquidación de conductores.", precio: 35 },
    { id: "hotel", nombre: "Hotel Manager", desc: "Reservas, check-in, calendario y tarifas.", precio: 35 },
    { id: "ecommerce", nombre: "E-commerce", desc: "Vende en línea desde el mismo sistema.", precio: 50 },
    { id: "agencias", nombre: "Agencias de viaje", desc: "Cotizaciones, contratos y cuentas por cobrar y pagar.", precio: null }
  ],
  textos: {
    modulosTitulo: "Suma módulos a tu plan",
    cotizacion: "Por cotización",
    topes: "Si llegas al tope de comprobantes, te avisamos para que cambies de plan. Sin cargos sorpresa."
  }
};
