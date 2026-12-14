/* Switch A/B de Precios en el Inicio: oculta una versión y muestra la otra, sin redirigir */
(function () {
  var ab = document.getElementById("ab"), sec = document.getElementById("precios"); if (!ab || !sec) return;
  var h = document.getElementById("h-pre"), p = h.parentNode.querySelector("p"), A = { h: h.innerHTML, p: p.textContent };
  var B = { h: "Elige cómo quieres <em>usar Bisnes</em>", p: "Empieza con lo que necesitas y crece cuando lo necesites. 30 días de prueba con capacitación." };
  var aEls = [document.querySelector("#precios .plans-bar"), document.getElementById("cfg"), document.getElementById("pricing-a-note")], bEl = document.getElementById("pricing-b");
  function setV(isB) {
    [].forEach.call(ab.querySelectorAll("button"), function (x) { x.setAttribute("aria-pressed", String((x.getAttribute("data-v") === "b") === isB)); });
    aEls.forEach(function (n) { if (n) n.hidden = isB; }); bEl.hidden = !isB; document.getElementById("bar-b").hidden = !isB;
    var band = document.querySelector("#precios .pricing__band"); band.style.paddingBottom = isB ? "17rem" : ""; bEl.style.marginTop = isB ? "-14rem" : "";
    var t = isB ? B : A; h.innerHTML = t.h; p.textContent = t.p;
  }
  setV(true);
  ab.addEventListener("click", function (e) {
    var b = e.target.closest("button[data-v]"); if (!b) return; setV(b.getAttribute("data-v") === "b");
    var r = sec.getBoundingClientRect(); if (r.top > innerHeight * .6 || r.bottom < innerHeight * .4) sec.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  });
})();
