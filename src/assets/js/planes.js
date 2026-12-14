/* Pinta los planes desde assets/data/precios.js (ningún precio en el HTML).
   Contenedores: #planes, #planes-seg (tipo de plan) y opcional #billing-seg (mensual / anual). */
(function () {
  var data = window.BISNES_PRECIOS, list = document.getElementById("planes");
  if (!data || !list) return;
  var seg = document.getElementById("planes-seg"), bill = document.getElementById("billing-seg");
  var nf = new Intl.NumberFormat("es-PE"), group = list.getAttribute("data-default") || data.grupos[0].id, annual = false;
  var pct = Math.round(data.descuentoAnual * 100);
  function el(t, c, x) { var n = document.createElement(t); if (c) n.className = c; if (x != null) n.textContent = x; return n; }
  function pl(n, a, b) { return n + " " + (n === 1 ? a : b); }
  function seg2(host, items, onPick, initial) {
    if (!host) return;
    items.forEach(function (it, i) {
      var b = el("button", null, it.label); b.type = "button"; b.setAttribute("aria-pressed", (initial ? it.id === initial : i === 0) ? "true" : "false");
      b.addEventListener("click", function () {
        host.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
        b.setAttribute("aria-pressed", "true"); onPick(it.id);
      });
      host.appendChild(b);
    });
  }
  function render() {
    var g = data.grupos.filter(function (x) { return x.id === group; })[0];
    list.replaceChildren();
    g.planes.forEach(function (p, idx) {
      var li = el("li", "plan rv");
      li.style.setProperty("--i", idx);
      if (idx === 1) li.classList.add("plan--feat");
      var head = el("div", "plan__head"), ic = el("span", "plan__ic");
      ic.innerHTML = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg>';
      head.appendChild(ic); head.appendChild(el("h3", null, pl(p.usuarios, "usuario", "usuarios"))); li.appendChild(head);
      var mes = annual ? Math.round(p.mes * (1 - data.descuentoAnual)) : p.mes;
      var price = el("p", "plan__price", data.moneda + " " + nf.format(mes)); price.appendChild(el("small", null, " /mes"));
      li.appendChild(price);
      li.appendChild(el("p", "plan__sub", annual
        ? "Pagas " + data.moneda + " " + nf.format(Math.round(p.mes * 12 * (1 - data.descuentoAnual))) + " al año (" + pct + "\u00a0% menos)"
        : "Pagando al año ahorras " + pct + "\u00a0%"));
      var ul = el("ul");
      ul.appendChild(el("li", null, pl(p.almacenes, "almacén", "almacenes")));
      /* Dato pendiente (null): no se muestra al público; solo en modo desarrollo (?dev) como marcador */
      if (p.comprobantes != null) ul.appendChild(el("li", null, "Hasta " + nf.format(p.comprobantes) + " comprobantes al mes"));

      else if (document.documentElement.hasAttribute("data-dev")) ul.appendChild(el("li", null, "Comprobantes: [por confirmar]"));
      g.incluye.forEach(function (t) { ul.appendChild(el("li", null, t)); });
      li.appendChild(ul);
      var a = el("a", "btn btn--block " + (idx === 1 ? "btn--grad" : "btn--line"), "Probar gratis " + data.pruebaDias + " días");
      a.href = "/registro/"; a.setAttribute("data-event", "probar_gratis"); a.setAttribute("data-location", "planes_" + group);
      if (window.ykBtn) window.ykBtn(a);
      li.appendChild(a); list.appendChild(li);
    });
    if (window.ykReveal) window.ykReveal(list.children);
  }
  seg2(seg, data.grupos.map(function (g) { return { id: g.id, label: g.nombre }; }), function (id) { group = id; render(); }, group);
  seg2(bill, [{ id: "m", label: "Mensual" }, { id: "a", label: "Anual (" + pct + "\u00a0% menos)" }], function (id) { annual = id === "a"; render(); });
  /* Línea de apoyo: «desde S/ X» sale del archivo de contenido (el texto del HTML es solo respaldo) */
  document.querySelectorAll("[data-min-price]").forEach(function (n) {
    var g = data.grupos.filter(function (x) { return x.id === n.getAttribute("data-min-price"); })[0];
    if (!g) return;
    var min = Math.min.apply(null, g.planes.map(function (p) { return p.mes; }));
    n.textContent = "Contabilidad incluida desde " + data.moneda + "\u00a0" + nf.format(min) + " al mes";
  });
  render();
})();
