const pending = "enlace por definir";

export default {
  producto: {
    label: "Producto",
    id: "dd-producto",
    columns: [
      { title: "Vender", items: [
        { label: "Ventas y facturación electrónica", hint: "Cotiza, factura y emite guías", href: "/ventas/" },
        { label: "Punto de venta", hint: "Venta rápida en mostrador", href: "/#modulos" },
      ] },
      { title: "Comprar y almacenar", items: [
        { label: "Compras e importaciones", hint: "Ordena, recibe y registra", href: "/#modulos" },
        { label: "Inventario y almacenes", hint: "Stock, kardex y valorización", href: "/#modulos" },
      ] },
      { title: "Finanzas", items: [
        { label: "Caja y bancos", hint: "Pagos, cobros y cajas", href: "/#modulos" },
        { label: "Contabilidad y SUNAT", hint: "Asientos automáticos y libros", href: "/#modulos" },
        { label: "Reportes del negocio", hint: "Ventas, rentabilidad y rankings", href: "/#modulos" },
      ] },
      { title: "Gestión y web", items: [
        { label: "Empresa, usuarios y permisos", hint: "Sucursales, roles y control", href: "/#modulos" },
        { label: "Página web", hint: "Sitio, blog y formularios", href: "/#modulos" },
      ] },
    ],
    all: { label: "Ver todas las funcionalidades →", href: "/#modulos" },
  },
  rubros: {
    label: "Soluciones por rubro",
    id: "dd-soluciones",
    items: [
      { label: "Comercio y distribución", hint: "Sucursales, almacenes y listas de precios", href: "/comercio/" },
      { label: "Hoteles", hint: "Reservas, housekeeping y motor de reservas", href: "/hoteles/", rubro: true },
      { label: "Agencias de viajes", hint: "Contratos, paquetes y reservas", href: "/agencias-de-viaje/", rubro: true },
      { label: "Transporte de carga", hint: "Guías transportista y liquidaciones", href: "/cotizar/", rubro: true, noCurrent: true },
    ],
  },
  precios: { label: "Precios", href: "/precios/", currentOn: ["/precios/", "/precios-b/"] },
  recursos: {
    label: "Recursos",
    id: "dd-recursos",
    items: [
      { label: "Blog", hint: "Novedades y guías", href: "/blog/" },
      { label: "Guía de facturación electrónica", hint: "Paso a paso con SUNAT y OSE", pending },
      { label: "Consulta de comprobantes", hint: "Para los clientes de tu negocio", pending },
      { label: "Contacto", hint: "Habla con el equipo", href: "/contacto/" },
    ],
  },
  acceso: { login: "/login/", registro: "/registro/", cotizar: "/cotizar/" },
  footer: [
    { title: "Para tu negocio", links: [
      { label: "Comercio y servicios", href: "/comercio/" },
      { label: "Hoteles", href: "/hoteles/" },
      { label: "Agencias de viaje", href: "/agencias-de-viaje/" },
      { label: "Precios", href: "/precios/" },
    ] },
    { title: "Empezar", links: [
      { label: "Probar gratis 30 días", href: "/registro/" },
      { label: "Solicitar cotización", href: "/cotizar/" },
      { label: "Iniciar sesión", href: "/login/" },
      { label: "Contacto", href: "/contacto/" },
    ] },
  ],
};
