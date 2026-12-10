/* Pinta las tarjetas de plan desde content/precios.js (sin precios en el HTML). */
(function () {
  var data = window.BISNES_PRECIOS;
  var list = document.getElementById("planes");
  var seg = document.getElementById("planes-seg");
  if (!data || !list || !seg) return;

  var nf = new Intl.NumberFormat("es-PE");
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function plural(n, one, many) { return n + " " + (n === 1 ? one : many); }

  function render(groupId) {
    var g = data.grupos.filter(function (x) { return x.id === groupId; })[0];
    list.replaceChildren();
    g.planes.forEach(function (p) {
      var li = el("li", "yk-card yk-plan");
      li.appendChild(el("h3", "yk-plan__name", plural(p.usuarios, "usuario", "usuarios")));
      var price = el("p", "yk-plan__price", data.moneda + " " + nf.format(p.mes));
      price.appendChild(el("small", null, " /mes"));
      li.appendChild(price);
      var year = Math.round(p.mes * 12 * (1 - data.descuentoAnual));
      li.appendChild(el("p", "yk-plan__year",
        "Pago anual: " + data.moneda + " " + nf.format(year) + " (" + Math.round(data.descuentoAnual * 100) + " % menos)"));
      var ul = el("ul");
      ul.appendChild(el("li", null, plural(p.almacenes, "almacén", "almacenes")));
      ul.appendChild(el("li", null, p.comprobantes == null
        ? "Comprobantes: [por confirmar]"
        : "Hasta " + nf.format(p.comprobantes) + " comprobantes al mes"));
      g.incluye.forEach(function (t) { ul.appendChild(el("li", null, t)); });
      li.appendChild(ul);
      var a = el("a", "yk-btn yk-btn--primary yk-btn--block", "Probar gratis " + data.pruebaDias + " días");
      a.href = "#registro";   /* URL real de registro: pendiente */
      a.setAttribute("data-event", "probar_gratis");
      a.setAttribute("data-location", "precios_" + groupId);
      li.appendChild(a);
      li.style.setProperty("--i", String(list.children.length));
      list.appendChild(li);
    });
    if (window.ykReveal) window.ykReveal(list.children);
  }

  data.grupos.forEach(function (g, i) {
    var b = el("button", null, g.nombre);
    b.type = "button";
    b.setAttribute("aria-pressed", i === 0 ? "true" : "false");
    b.addEventListener("click", function () {
      seg.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
      b.setAttribute("aria-pressed", "true");
      render(g.id);
    });
    seg.appendChild(b);
  });
  render(data.grupos[0].id);
})();
