const categories = ["Novedades", "Guías", "Contabilidad", "Hoteles y agencias"];

const posts = [

    { cat: "Guías", date: "12 dic, 2026", read: "4 min", age: "2 días", featured: true, popular: 1, title: "Cómo emitir una factura electrónica paso a paso", excerpt: "Del registro del cliente al envío a SUNAT, sin salir del sistema.", img: "venta-mostrador-pexels", alt: "Cliente pagando en el mostrador de una tienda" },
    { cat: "Novedades", date: "10 dic, 2026", title: "Planes de Bisnes: cómo elegir el adecuado", excerpt: "Usuarios, almacenes y comprobantes al mes.", img: "comercio-almacen-pexels", alt: "Hombre con una tableta revisando un almacén" },
    { cat: "Contabilidad", date: "8 dic, 2026", age: "1 semana", popular: 3, title: "PLE y SIRE: qué son y cómo prepararlos cada mes", excerpt: "Los libros electrónicos y la comparación con la propuesta de SUNAT.", img: "comercio-botica-pexels", alt: "Mujer trabajando en una botica" },
    { cat: "Guías", date: "5 dic, 2026", title: "Nota de crédito: cuándo se emite y cómo registrarla", excerpt: "Anulaciones, devoluciones y descuentos posteriores a la venta.", img: "venta-despacho-pexels", alt: "Repartidor retirando paquetes de una camioneta" },
    { cat: "Guías", date: "2 dic, 2026", title: "Inventario con lotes y series: cuándo conviene", excerpt: "Trazabilidad, vencimientos y kardex por lote.", img: "comercio-bodega-pexels", alt: "Bodega de abarrotes" },
    { cat: "Hoteles y agencias", date: "28 nov, 2026", title: "De la cotización a la factura en una agencia de viajes", excerpt: "Contratos, cuentas por cobrar y pagar, contabilidad y facturación en un solo flujo.", img: "comercio-almacen-pexels", alt: "Hombre con una tableta revisando un almacén" },
    { cat: "Hoteles y agencias", date: "24 nov, 2026", age: "3 semanas", popular: 2, title: "Housekeeping: coordinar la limpieza y las salidas del día", excerpt: "Habitaciones, tareas y estados en tiempo real para recepción y limpieza.", img: "venta-mostrador-pexels", alt: "Cliente pagando en el mostrador de una tienda" },
];

export default {
  categories,
  posts,
  popular: posts.filter((post) => post.popular).sort((first, second) => first.popular - second.popular),
};
