/* Configurador modular: plan base + módulos. Todo sale de assets/data/precios.js (ningún precio en el HTML).
   Contenedores: #cfg y opcional #billing-seg (mensual / anual). */
(function () {
  var data = window.BISNES_PRECIOS, root = document.getElementById("cfg");
  if (!data || !data.modular || !root) return;
  var tx = data.modular.textos, base = data.grupos[0].planes, mods = data.modular.modulos, nf = new Intl.NumberFormat("es-PE"), pct = Math.round(data.descuentoAnual * 100);
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var state = { tier: Math.min(1, base.length - 1), on: {}, annual: false };
  var ICON = {
    calc: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h2M12 12h2M8 16h2M12 16h2"/>',
    truck: '<path d="M2 6h11v10H2zM13 9h4l3 3v4h-7"/><circle cx="6" cy="17" r="1.8"/><circle cx="17" cy="17" r="1.8"/>',
    hotel: '<path d="M3 18V6M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="11" r="1.5"/>',
    cart: '<path d="M3 4h2l2 11h11l2-8H7"/><circle cx="9" cy="19" r="1.2"/><circle cx="17" cy="19" r="1.2"/>',
    plane: '<path d="M3 13l18-9-6 17-3-7z"/><path d="M12 14l9-10"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>'
  };
  function el(t, c, x) { var n = document.createElement(t); if (c) n.className = c; if (x != null) n.textContent = x; return n; }
  function ico(k) { var s = el("span", "mx__ic"); s.innerHTML = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">' + ICON[k] + "</svg>"; return s; }
  function check(text) { var li = el("span", "ck"); li.innerHTML = '<svg class="i" aria-hidden="true"><use href="#i-check"/></svg>'; li.appendChild(el("span", null, text)); return li; }
  function pl(n, a, b) { return n + " " + (n === 1 ? a : b); }
  function money(n) { return data.moneda + " " + nf.format(n); }
  function disc(n) { return state.annual ? Math.round(n * (1 - data.descuentoAnual)) : n; }
  function esCot(m) { return m.tipo === "por cotización"; }
  function sumaMod(m) { return !esCot(m) && m.precio ? m.precio[Math.min(state.tier, m.precio.length - 1)] : 0; }

  /* ---- estructura ---- */
  root.replaceChildren();
  var main = el("div", "cfg__main"), sum = el("aside", "cfg__sum");
  sum.setAttribute("aria-label", "Resumen de tu plan"); sum.setAttribute("aria-live", "polite");
  /* paso 1 */
  var s1 = el("section", "cfg__card");
  var h1 = el("h3", "cfg__h"); h1.appendChild(el("span", "cfg__n", "1")); h1.appendChild(document.createTextNode("Elige tu plan base"));
  s1.appendChild(h1);
  s1.appendChild(el("p", "cfg__sub", tx.paso1));
  var opts = el("div", "opts"); opts.setAttribute("role", "radiogroup"); opts.setAttribute("aria-label", "Plan base");
  var optEls = base.map(function (p, i) {
    var b = el("button", "opt"); b.type = "button"; b.setAttribute("role", "radio");
    var top = el("span", "opt__top"); top.appendChild(ico("user")); top.appendChild(el("b", null, pl(p.usuarios, "usuario", "usuarios")));
    b.appendChild(top);
    var pr = el("span", "opt__price"); pr.appendChild(el("span", "opt__amt")); pr.appendChild(el("small", null, " /mes")); b.appendChild(pr);
    var det = el("span", "opt__det");
    [pl(p.almacenes, "almacén", "almacenes")].concat(p.comprobantes != null ? ["Hasta " + nf.format(p.comprobantes) + " comprobantes al mes"] : []).forEach(function (line) { det.appendChild(check(line)); });
    b.appendChild(det);
    b.addEventListener("click", function () { state.tier = i; update(); });
    b.addEventListener("keydown", function (e) {
      var d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
      if (d) { e.preventDefault(); state.tier = (i + d + base.length) % base.length; update(); optEls[state.tier].focus(); }
    });
    opts.appendChild(b); return b;
  });
  s1.appendChild(opts);
  if (tx.incluyeTodos) {
    var inc = el("div", "incl"); inc.appendChild(el("p", "incl__t", tx.incluyeTitulo));
    var incList = el("div", "incl__list"); tx.incluyeTodos.forEach(function (line) { incList.appendChild(check(line)); });
    inc.appendChild(incList); s1.appendChild(inc);
  }
  main.appendChild(s1);
  /* paso 2 */
  var s2 = el("section", "cfg__card");
  var h2 = el("h3", "cfg__h"); h2.appendChild(el("span", "cfg__n", "2")); h2.appendChild(document.createTextNode("Agrega módulos si los necesitas"));
  s2.appendChild(h2);
  s2.appendChild(el("p", "cfg__sub", "Suma solo lo que tu negocio usa. Puedes agregar o quitar módulos después."));
  var list = el("div", "mlist");
  var modEls = mods.map(function (m) {
    var b = el("button", "mod2"); b.type = "button"; b.setAttribute("role", "switch"); b.setAttribute("aria-label", m.nombre + (esCot(m) ? ", por cotización" : ""));
    b.appendChild(ico(m.icono));
    var t = el("span", "mod2__t"); t.appendChild(el("b", null, m.nombre)); t.appendChild(el("small", null, m.desc)); b.appendChild(t);
    var pr = el("span", "mod2__price"); b.appendChild(pr);
    b.appendChild(el("span", "sw")).appendChild(el("i"));
    b.addEventListener("click", function () { state.on[m.id] = !state.on[m.id]; update(); });
    list.appendChild(b); return { b: b, pr: pr, m: m };
  });
  s2.appendChild(list); main.appendChild(s2);
  /* resumen */
  sum.appendChild(el("p", "sum__k", "Tu plan"));
  var lines = el("ul", "sum__lines"); sum.appendChild(lines);
  var tot = el("p", "sum__tot"); var amt = el("span", "sum__amt"); tot.appendChild(amt); tot.appendChild(el("small", null, " /mes")); sum.appendChild(tot);
  var sub = el("p", "sum__sub"); sum.appendChild(sub);
  var cot = el("p", "sum__cot"); sum.appendChild(cot);
  var cta = el("a", "btn btn--ink btn--lg btn--block"); sum.appendChild(cta);
  var solo = el("a", "link", tx.soloBase); solo.href = "/registro/"; solo.style.display = "none";
  solo.setAttribute("data-event", "probar_gratis"); solo.setAttribute("data-location", "configurador_solo_base");
  var soloW = el("p", "sum__fine"); soloW.appendChild(solo); sum.appendChild(soloW);
  sum.appendChild(el("p", "sum__fine", tx.nota));
  root.appendChild(main); root.appendChild(sum);

  /* ---- actualización ---- */
  var shown = 0, raf = 0;
  function tween(to) {
    if (reduce) { shown = to; amt.textContent = money(to); return; }
    cancelAnimationFrame(raf);
    var from = shown, t0 = performance.now();
    (function step(now) {
      var k = Math.min(1, (now - t0) / 450), e = 1 - Math.pow(1 - k, 3);
      shown = Math.round(from + (to - from) * e); amt.textContent = money(shown);
      if (k < 1) raf = requestAnimationFrame(step);
    })(t0);
  }
  function update() {
    var p = base[state.tier], total = p.mes, quote = [];
    optEls.forEach(function (b, i) {
      b.setAttribute("aria-checked", String(i === state.tier)); b.tabIndex = i === state.tier ? 0 : -1;
      b.querySelector(".opt__amt").textContent = money(disc(base[i].mes));
    });
    lines.replaceChildren();
    var l0 = el("li"); l0.appendChild(el("span", null, "Plan base · " + pl(p.usuarios, "usuario", "usuarios"))); l0.appendChild(el("b", null, money(disc(p.mes)))); lines.appendChild(l0);
    modEls.forEach(function (o) {
      var on = !!state.on[o.m.id]; o.b.setAttribute("aria-checked", String(on));
      if (esCot(o.m)) o.pr.textContent = "Por cotización"; else o.pr.textContent = "+ " + money(disc(sumaMod(o.m))) + " /mes";
      o.b.classList.toggle("is-on", on);
      if (!on) return;
      var li = el("li"); li.appendChild(el("span", null, o.m.nombre));
      if (esCot(o.m)) { li.appendChild(el("b", "sum__q", "Por cotización")); quote.push(o.m.nombre); }
      else { li.appendChild(el("b", null, "+ " + money(disc(sumaMod(o.m))))); total += sumaMod(o.m); }
      lines.appendChild(li);
    });
    var totalMes = disc(total);
    tween(totalMes);
    sub.textContent = state.annual ? "Pagas " + money(Math.round(total * 12 * (1 - data.descuentoAnual))) + " al año (" + pct + " % menos)" : "Pagando al año ahorras " + pct + " %";
    if (quote.length) {
      cot.textContent = tx.masCotizados; cot.style.display = ""; solo.style.display = "";
      window.ykBtn(cta, tx.ctaCotizar); cta.href = "/cotizar/"; /* conexión: formulario de contacto existente (cotizar.html) */
      cta.setAttribute("data-event", "solicitud_cotizacion"); cta.setAttribute("data-location", "configurador");
    } else {
      cot.style.display = "none"; solo.style.display = "none"; window.ykBtn(cta, "Probar gratis " + data.pruebaDias + " días"); cta.href = "/registro/";
      cta.setAttribute("data-event", "probar_gratis"); cta.setAttribute("data-location", "configurador");
    }
  }
  /* mensual / anual */
  var bill = document.getElementById("billing-seg");
  if (bill) {
    [["m", "Mensual"], ["a", "Anual (" + pct + " % menos)"]].forEach(function (it, i) {
      var b = el("button", null, it[1]); b.type = "button"; b.setAttribute("aria-pressed", i === 0 ? "true" : "false");
      b.addEventListener("click", function () {
        bill.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
        b.setAttribute("aria-pressed", "true"); state.annual = it[0] === "a"; update();
      });
      bill.appendChild(b);
    });
  }
  update();
})();
