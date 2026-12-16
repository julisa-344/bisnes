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
        { label: "Compras e importaciones", hint: "Ordena, recibe y registra", href: "/compras/" },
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
    label: "Soluciones",
    id: "dd-soluciones",
    items: [
      { label: "Bisnes ERP", hint: "Comercio, distribución y servicios", href: "/comercio/", image: "/assets/img/fotos/menu-erp-foto.jpg" },
      { label: "Bisnes Hotel", hint: "ERP y PMS: reservas, housekeeping y motor de reservas", href: "/hoteles/", image: "/assets/img/fotos/menu-hotel-foto.jpg", rubro: true, external: true, pending: "dominio por definir" },
      { label: "Bisnes Travel", hint: "ERP con motor de reservas: contratos, paquetes y reservas", href: "/agencias-de-viaje/", image: "/assets/img/fotos/menu-travel-foto.jpg", rubro: true, external: true, pending: "dominio por definir" },
      { label: "Bisnes Transportistas", hint: "Guías de transportista y liquidaciones", href: "/cotizar/", image: "/assets/img/fotos/menu-transportistas-foto.jpg", rubro: true, external: true, noCurrent: true, pending: "dominio por definir" },
    ],
  },
  precios: { label: "Precios", href: "/precios/", currentOn: ["/precios/", "/precios-b/"] },
  recursos: {
    label: "Recursos",
    id: "dd-recursos",
    items: [
      { label: "Blog", hint: "Novedades y guías", href: "/blog/" },
      { label: "Guía de facturación electrónica", hint: "Paso a paso con SUNAT y OSE", href: "/guia-facturacion-electronica/" },
      { label: "Consulta de comprobantes", hint: "Para los clientes de tu negocio", href: "/consulta-comprobantes/" },
      { label: "Contacto", hint: "Habla con el equipo", href: "/contacto/" },
    ],
  },
  acceso: { login: "/login/", registro: "/registro/", cotizar: "/cotizar/" },
  footer: [
    { title: "Productos", links: [
      { label: "Bisnes ERP", href: "/comercio/" },
      { label: "Bisnes Hotel", href: "/hoteles/", external: true },
      { label: "Bisnes Travel", href: "/agencias-de-viaje/", external: true },
      { label: "Bisnes Transportistas", href: "/cotizar/", external: true },
      { label: "Precios", href: "/precios/" },
    ] },
    { title: "Funcionalidades", links: [
      { label: "Ventas y facturación electrónica", href: "/ventas/" },
      { label: "Punto de venta", href: "/#modulos" },
      { label: "Compras e importaciones", href: "/compras/" },
      { label: "Inventario y almacenes", href: "/#modulos" },
      { label: "Caja y bancos", href: "/#modulos" },
      { label: "Contabilidad y SUNAT", href: "/#modulos" },
      { label: "Reportes del negocio", href: "/#modulos" },
    ] },
    { title: "Recursos", links: [
      { label: "Blog", href: "/blog/" },
      { label: "Guía de facturación electrónica", href: "/guia-facturacion-electronica/" },
      { label: "Consulta de comprobantes", href: "/consulta-comprobantes/" },
      { label: "Contacto", href: "/contacto/" },
    ] },
    { title: "Empezar", links: [
      { label: "Probar gratis 30 días", href: "/registro/" },
      { label: "Solicitar cotización", href: "/cotizar/" },
      { label: "Iniciar sesión", href: "/login/" },
    ] },
    { title: "Legal", links: [
      { label: "Política de privacidad", pending },
      { label: "Términos y condiciones", pending },
      { label: "Política de cookies", pending },
      { label: "Libro de reclamaciones", pending },
    ] },
  ],
};
