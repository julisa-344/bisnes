/* Precios, versión B: un solo selector (tipo de negocio) y precios visibles desde el primer vistazo.
   Cifras: window.BISNES_PRECIOS (grupos[0] = plan base; modular.modulos[0] = Contabilidad). Textos: BISNES_PRECIOS.b. */
(function () {
  var data = window.BISNES_PRECIOS, T = data && data.b, host = document.getElementById("panel-b"), segHost = document.getElementById("seg-negocio");
  if (!T || !host || !segHost) return;
  var base = data.grupos[0].planes, conta = data.modular.modulos.filter(function (m) { return m.id === "contabilidad"; })[0];
  var nf = new Intl.NumberFormat("es-PE"), pct = Math.round(data.descuentoAnual * 100);
  var state = { seg: "comercio", annual: false, solo: false };
  var SEGS = [{ id: "comercio", label: "Comercio y servicios" }, { id: "hoteles", label: "Hoteles" }, { id: "agencias", label: "Agencias de viaje" }];

  function el(t, c, x) { var n = document.createElement(t); if (c) n.className = c; if (x != null) n.textContent = x; return n; }
  function btn(n, text) { if (window.ykBtn) window.ykBtn(n, text); return n; }
  function pl(n, a, b) { return n + " " + (n === 1 ? a : b); }
  function money(n) { return data.moneda + " " + nf.format(n); }
  function disc(n) { return state.annual ? Math.round(n * (1 - data.descuentoAnual)) : n; }
  function group(host2, label, items, current, onPick) {
    host2.replaceChildren();
    items.forEach(function (it) {
      var b = el("button", null, it.label); b.type = "button"; b.setAttribute("aria-pressed", String(it.id === current));
      b.addEventListener("click", function () { onPick(it.id); });
      host2.appendChild(b);
    });
  }

  /* ---- Comercio y servicios ---- */
  var USER_ICO = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg>';
  function tile(tag, p, mes, withCta, i) {
    var t = el(tag, "opt"); t.style.gap = ".8rem";
    var top = el("span", "opt__top"), ic = el("span", "mx__ic"); ic.innerHTML = USER_ICO;
    top.appendChild(ic); top.appendChild(el("b", null, pl(p.usuarios, "usuario", "usuarios"))); t.appendChild(top);
    var pr = el("span", "opt__price"); pr.appendChild(el("span", "opt__amt", money(disc(mes)))); pr.appendChild(el("small", null, " /mes")); t.appendChild(pr);
    if (withCta) {
      t.appendChild(el("span", "opt__det", pl(p.almacenes, "almacén", "almacenes") + (p.comprobantes != null ? " · hasta " + nf.format(p.comprobantes) + " comprobantes al mes" : "")));
      var a = btn(el("a", "btn btn--block btn--sm " + (i === 1 ? "btn--grad" : "btn--line")), "Probar gratis " + data.pruebaDias + " días");
      a.href = "registro.html"; a.setAttribute("data-event", "probar_gratis"); a.setAttribute("data-location", "precios_b_plan_" + (i + 1));
      a.style.marginTop = "auto"; t.appendChild(a);
    }
    return t;
  }
  function billing() {
    var h = document.getElementById("bill-b"); if (!h) return;
    h.replaceChildren(); h.hidden = state.seg !== "comercio"; if (h.hidden) return;
    var bill = el("div", "bill");
    var lm = el("span", state.annual ? "bill__l" : "bill__l is-on", "Mensual");
    var sw = el("button", "bill__sw"); sw.type = "button"; sw.setAttribute("role", "switch"); sw.setAttribute("aria-checked", String(state.annual)); sw.setAttribute("aria-label", "Pagar al año");
    var la = el("span", state.annual ? "bill__l is-on" : "bill__l", "Anual "); 
    sw.addEventListener("click", function () { state.annual = !state.annual; render(); var f = h.querySelector("button"); if (f) f.focus(); });
    bill.append(lm, sw, la);
    h.appendChild(bill);
  }
  function comercio() {
    var box = el("div"), incl = ["Facturación y contabilidad incluidas"];
    var list = el("ul", "plans");
    base.forEach(function (p, i) {
      var mes = p.mes + conta.precio[Math.min(i, conta.precio.length - 1)]; /* plan base + Contabilidad */
      var li = el("li", "plan" + (i === 1 ? " plan--feat" : ""));
      var head = el("div", "plan__head"), ic = el("span", "plan__ic"); ic.innerHTML = USER_ICO;
      head.appendChild(ic); head.appendChild(el("h3", null, pl(p.usuarios, "usuario", "usuarios"))); li.appendChild(head);
      var price = el("p", "plan__price", money(disc(mes))); price.appendChild(el("small", null, " /mes")); li.appendChild(price);
      if (state.annual) li.appendChild(el("p", "plan__sub", "Pagas " + money(Math.round(mes * 12 * (1 - data.descuentoAnual))) + " al año"));
      var ul = el("ul");
      ul.appendChild(el("li", null, pl(p.almacenes, "almacén", "almacenes")));
      if (p.comprobantes != null) ul.appendChild(el("li", null, "Hasta " + nf.format(p.comprobantes) + " comprobantes al mes"));
      incl.forEach(function (t) { ul.appendChild(el("li", null, t)); });
      li.appendChild(ul);
      var a = btn(el("a", "btn btn--block " + (i === 1 ? "btn--grad" : "btn--line")), "Probar gratis " + data.pruebaDias + " días");
      a.href = "registro.html"; a.setAttribute("data-event", "probar_gratis"); a.setAttribute("data-location", "precios_b_plan_" + (i + 1));
      li.appendChild(a); list.appendChild(li);
    });
    box.appendChild(list);

    /* Planes solo de gestión comercial (sin contabilidad): precios base de la versión A */
    var wrap = el("div"); wrap.style.cssText = "display:grid;justify-items:center;gap:1rem;margin-top:1.75rem";
    var t = el("button", "link", state.solo ? T.soloCerrar : T.soloAbrir); t.type = "button";
    t.style.cssText = "background:none;border:0;cursor:pointer;font:inherit;color:var(--color-blue)";
    t.setAttribute("aria-expanded", String(state.solo)); t.setAttribute("aria-controls", "solo-comercial");
    var panel = el("section", "cfg__card"); panel.id = "solo-comercial"; panel.hidden = !state.solo; panel.style.cssText = "width:100%;padding:1.25rem";
    t.addEventListener("click", function () { state.solo = !state.solo; panel.hidden = !state.solo; t.textContent = state.solo ? T.soloCerrar : T.soloAbrir; t.setAttribute("aria-expanded", String(state.solo)); });
    var cap = el("p", null, T.soloAclara); cap.style.cssText = "margin:0 0 1rem;font-weight:500;color:var(--text-soft)"; panel.appendChild(cap);
    var row = el("ul", "opts"); row.style.cssText = "grid-template-columns:repeat(auto-fit,minmax(13rem,1fr));list-style:none;padding:0;margin:0";
    base.forEach(function (p) {
      var li = el("li"); li.style.display = "grid";
      var a = tile("a", p, p.mes, false); a.href = "registro.html"; a.style.textDecoration = "none";
      a.setAttribute("data-event", "probar_gratis"); a.setAttribute("data-location", "precios_b_solo_comercial_" + p.usuarios);
      var go = el("span", "opt__det", "Probar gratis " + data.pruebaDias + " días"); go.style.cssText = "color:var(--color-blue);font-weight:500"; a.appendChild(go);
      li.appendChild(a); row.appendChild(li);
    });
    panel.appendChild(row); wrap.appendChild(t); wrap.appendChild(panel); box.appendChild(wrap);
    return box;
  }

  /* ---- Hoteles y agencias (mismo componente, distinto contenido) ---- */
  /* PUNTO DE CONEXIÓN: reemplazar por el envío real (previsto HighLevel). No hay endpoint definido: no se inventa ninguno. */
  window.ykEnviarDemo = window.ykEnviarDemo || function (datos) { return Promise.resolve({ ok: true }); };

  function vertical(id) {
    var v = T.verticales[id], D = T.demo, box = el("div", "formgrid");
    var info = el("article", "plan");
    info.appendChild(el("h2", null, v.titulo)); info.appendChild(el("p", "plan__sub", v.frase));
    var ul = el("ul"); v.puntos.forEach(function (t) { ul.appendChild(el("li", null, t)); }); info.appendChild(ul);
    info.appendChild(el("p", null, D.aviso)).style.fontWeight = "500";
    var card = el("div", "formcard"), form = el("form"); form.noValidate = true;
    form.style.marginTop = "0";
    form.appendChild(el("h3", null, D.titulo));
    function field(idn, label, type, auto) {
      var f = el("div", "field"), l = el("label", null, label); l.htmlFor = idn;
      var i = el("input"); i.id = idn; i.name = idn; i.type = type; i.autocomplete = auto;
      f.appendChild(l); f.appendChild(i); form.appendChild(f); return i;
    }
    var neg = field("demo-negocio", D.negocio, "text", "organization"), cor = field("demo-correo", D.correo, "email", "email");
    var err = el("p", null, D.error); err.id = "demo-error"; err.setAttribute("role", "alert"); err.hidden = true; err.style.color = "var(--color-red)"; err.style.margin = "0";
    cor.parentNode.appendChild(err);
    var send = btn(el("button", "btn btn--primary btn--lg btn--block"), D.enviar); send.type = "submit"; form.appendChild(send);
    var ok = el("p", "sent is-on", D.gracias); ok.setAttribute("role", "status");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cor.value.trim())) {
        err.hidden = false; cor.setAttribute("aria-invalid", "true"); cor.setAttribute("aria-describedby", "demo-error"); cor.focus(); return;
      }
      err.hidden = true; cor.removeAttribute("aria-invalid");
      window.ykEnviarDemo({ segmento: id, negocio: neg.value.trim(), correo: cor.value.trim() }).then(function () {
        card.replaceChildren(ok); ok.setAttribute("tabindex", "-1"); ok.focus();
      });
    });
    card.appendChild(form); box.appendChild(info); box.appendChild(card);
    return box;
  }

  function render() {
    group(segHost, "", SEGS, state.seg, function (id) { if (id === state.seg) return; state.seg = id; render(); var f = segHost.querySelector("button[aria-pressed=true]"); if (f) f.focus(); });
    billing();
    host.replaceChildren(state.seg === "comercio" ? comercio() : vertical(state.seg)); /* al cambiar de segmento el formulario se reinicia */
  }
  render();
})();
