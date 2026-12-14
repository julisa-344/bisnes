(function () {
  var data = window.BISNES_PRECIOS, list = document.getElementById("planes");
  if (!data || !data.tres || !list) return;
  var tres = data.tres, texts = tres.textos, annual = false;
  var nf = new Intl.NumberFormat("es-PE"), pct = Math.round(data.descuentoAnual * 100);
  function el(tag, className, text) { var node = document.createElement(tag); if (className) node.className = className; if (text != null) node.textContent = text; return node; }
  function plural(count, singular, pluralForm) { return count + " " + (count === 1 ? singular : pluralForm); }
  function amount(value) { return data.moneda + " " + nf.format(value); }

  var chosen = {}, modulesOpen = false;
  function extraTotal() {
    return tres.modulos.reduce(function (sum, module) { return sum + (chosen[module.id] && module.precio !== null ? module.precio : 0); }, 0);
  }
  function quoteChosen() {
    return tres.modulos.some(function (module) { return chosen[module.id] && module.precio === null; });
  }
  function paintPrice(plan, priceNode, subNode) {
    var base = plan.mes + (plan.conModulos ? extraTotal() : 0);
    var monthly = annual ? Math.round(base * (1 - data.descuentoAnual)) : base;
    priceNode.textContent = amount(monthly);
    priceNode.appendChild(el("small", null, " /mes"));
    var note = annual
      ? "Pagas " + amount(Math.round(base * 12 * (1 - data.descuentoAnual))) + " al año (" + pct + "\u00a0% menos)"
      : "Con pago anual, " + pct + "\u00a0% menos";
    subNode.textContent = note + (plan.conModulos && quoteChosen() ? ". Más los módulos por cotización" : "");
  }
  function buildModules(plan, priceNode, subNode) {
    var panel = el("details", "plan__mods");
    panel.open = modulesOpen;
    panel.addEventListener("toggle", function () { modulesOpen = panel.open; });
    panel.appendChild(el("summary", null, texts.modulosTitulo));
    var options = el("div", "plan__opts");
    tres.modulos.forEach(function (module) {
      var row = el("label", "plan__opt");
      var box = el("input");
      box.type = "checkbox";
      box.checked = !!chosen[module.id];
      box.addEventListener("change", function () { chosen[module.id] = box.checked; paintPrice(plan, priceNode, subNode); });
      row.appendChild(box);
      row.appendChild(el("span", "plan__opt-n", module.nombre));
      row.appendChild(el("span", "plan__opt-p", module.precio === null ? texts.cotizacion : "+ " + amount(module.precio)));
      options.appendChild(row);
    });
    panel.appendChild(options);
    return panel;
  }

  function renderPlans() {
    list.replaceChildren();
    tres.planes.forEach(function (plan, planIndex) {
      var card = el("li", "plan rv");
      card.style.setProperty("--i", planIndex);
      if (plan.destacado) card.classList.add("plan--feat");
      card.appendChild(el("h3", "plan__name", plan.nombre));
      card.appendChild(el("p", "plan__tag", plan.para));
      var quote = plan.mes === null, price = el("p", "plan__price"), sub = el("p", "plan__sub");
      if (quote) {
        price.classList.add("plan__price--text");
        price.textContent = "A medida";
        sub.textContent = "Lo definimos juntos según tu operación";
      } else paintPrice(plan, price, sub);
      card.appendChild(price);
      card.appendChild(sub);
      var features = el("ul");
      if (typeof plan.usuarios === "number") {
        features.appendChild(el("li", null, plural(plan.usuarios, "usuario", "usuarios")));
        features.appendChild(el("li", null, plural(plan.almacenes, "almacén", "almacenes")));
      } else features.appendChild(el("li", null, "Usuarios y almacenes a medida"));
      features.appendChild(el("li", null, quote ? "Comprobantes sin tope fijo" : "Hasta " + nf.format(plan.comprobantes) + " comprobantes al mes"));
      plan.incluye.forEach(function (line) { features.appendChild(el("li", null, line)); });
      card.appendChild(features);
      if (plan.conModulos) card.appendChild(buildModules(plan, price, sub));
      var action = el("a", "btn btn--block " + (plan.destacado ? "btn--grad" : "btn--line"), quote ? "Agendar una reunión" : "Probar gratis " + data.pruebaDias + " días");
      action.href = quote ? "/cotizar/" : "/registro/";
      action.setAttribute("data-event", quote ? "solicitud_cotizacion" : "probar_gratis");
      action.setAttribute("data-location", "planes_" + plan.id);
      if (window.ykBtn) window.ykBtn(action);
      card.appendChild(action);
      list.appendChild(card);
    });
    if (window.ykReveal) window.ykReveal(list.children);
  }

  var billing = document.getElementById("billing-seg");
  if (billing) {
    [{ id: "m", label: "Mensual" }, { id: "a", label: "Anual (" + pct + " % menos)" }].forEach(function (option, optionIndex) {
      var button = el("button", null, option.label);
      button.type = "button";
      button.setAttribute("aria-pressed", optionIndex === 0 ? "true" : "false");
      button.addEventListener("click", function () {
        billing.querySelectorAll("button").forEach(function (other) { other.setAttribute("aria-pressed", "false"); });
        button.setAttribute("aria-pressed", "true");
        annual = option.id === "a";
        renderPlans();
      });
      billing.appendChild(button);
    });
  }

  var included = document.getElementById("incluye"), shared = data.modular && data.modular.textos;
  if (included && shared && shared.incluyeTodos) {
    included.appendChild(el("p", "incl__t", shared.incluyeTitulo));
    var sharedList = el("div", "incl__list");
    shared.incluyeTodos.forEach(function (line) {
      var item = el("span", "ck");
      item.innerHTML = '<svg class="i" aria-hidden="true"><use href="#i-check"/></svg>';
      item.appendChild(el("span", null, line));
      sharedList.appendChild(item);
    });
    included.appendChild(sharedList);
  }

  renderPlans();
})();
