(function () {
  var data = window.BISNES_PRECIOS, host = document.getElementById("comparativa");
  if (!data || !data.tres || !host) return;
  var plans = data.tres.planes, modules = data.tres.modulos, shared = data.modular.textos;
  var nf = new Intl.NumberFormat("es-PE"), discount = Math.round(data.descuentoAnual * 100);
  var check = '<svg class="i" aria-hidden="true"><use href="#i-check"/></svg>';

  function money(value) { return data.moneda + " " + nf.format(value); }
  function cell(content) { return typeof content === "string" ? { text: content } : content; }

  var groups = [
    { title: "Precio", rows: [
      { label: "Precio mensual", values: plans.map(function (plan) { return plan.mes === null ? "A medida" : money(plan.mes); }) },
      { label: "Con pago anual, por mes", values: plans.map(function (plan) { return plan.mes === null ? "A medida" : money(Math.round(plan.mes * (1 - data.descuentoAnual))); }), hint: discount + " % menos" }
    ] },
    { title: "Capacidad", rows: [
      { label: "Usuarios", values: plans.map(function (plan) { return String(plan.usuarios); }) },
      { label: "Almacenes", values: plans.map(function (plan) { return String(plan.almacenes); }) },
      { label: "Comprobantes al mes", values: plans.map(function (plan) { return plan.comprobantes === null ? "Sin tope fijo" : nf.format(plan.comprobantes); }) },
      { label: "Al llegar al tope", values: ["Aviso para cambiar de plan", "Aviso para cambiar de plan", "Se cobra solo el excedente"] }
    ] },
    { title: "Soporte", rows: [
      { label: "Atención", values: ["Por correo", "Por WhatsApp", "Por WhatsApp"] }
    ] },
    { title: "Incluido en todos los planes", rows: shared.incluyeTodos.map(function (line) {
      return { label: line, values: plans.map(function () { return { check: true }; }) };
    }) },
    { title: "Módulos adicionales", rows: modules.map(function (module) {
      return { label: module.nombre, values: [
        { none: true },
        module.precio === null ? "Por cotización" : "+ " + money(module.precio),
        "Por cotización"
      ] };
    }) }
  ];

  var html = '<table class="cmp__table"><caption class="sr-only">Comparación de planes de Bisnes</caption><thead><tr><td></td>';
  plans.forEach(function (plan) { html += '<th scope="col"' + (plan.destacado ? ' class="is-feat"' : "") + ">" + plan.nombre + "</th>"; });
  html += "</tr></thead>";
  groups.forEach(function (group) {
    html += '<tbody><tr class="cmp__group"><th scope="colgroup" colspan="' + (plans.length + 1) + '">' + group.title + "</th></tr>";
    group.rows.forEach(function (row) {
      html += '<tr><th scope="row">' + row.label + (row.hint ? ' <span class="cmp__hint">(' + row.hint + ")</span>" : "") + "</th>";
      row.values.forEach(function (value, index) {
        var feat = plans[index].destacado ? ' class="is-feat"' : "";
        if (value && value.check) html += "<td" + feat + ">" + check + '<span class="sr-only">Incluido</span></td>';
        else if (value && value.none) html += "<td" + feat + '><span aria-hidden="true">—</span><span class="sr-only">No disponible</span></td>';
        else html += "<td" + feat + ">" + cell(value).text + "</td>";
      });
      html += "</tr>";
    });
    html += "</tbody>";
  });
  html += "</table>";
  host.innerHTML = html;
})();
