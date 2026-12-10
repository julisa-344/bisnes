/* Eventos de conversión + conmutador de tipografía. Sin dependencias. */
(function () {
  /* Entrada al aparecer: IntersectionObserver añade .is-in una sola vez. Expuesto para el contenido dinámico. */
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } });
  }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }) : null;
  window.ykReveal = function (nodes) {
    Array.prototype.forEach.call(nodes, function (n) {
      if (!n.hasAttribute("data-reveal")) n.setAttribute("data-reveal", "");
      if (io) io.observe(n); else n.classList.add("is-in");
    });
  };
  window.ykReveal(document.querySelectorAll("[data-reveal]"));

  /* Cualquier elemento con data-event envía el evento a dataLayer y a Clarity si existen.
     Eventos previstos: probar_gratis, solicitud_cotizacion (y cuenta_creada, al confirmar el registro). */
  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-event]");
    if (!t) return;
    var name = t.getAttribute("data-event");
    var where = t.getAttribute("data-location") || "";
    (window.dataLayer = window.dataLayer || []).push({ event: name, location: where });
    if (typeof window.clarity === "function") window.clarity("event", name);
  });

  /* Vista de diseño: alternar Righteous+Montserrat / Figtree (solo para revisar) */
  var root = document.documentElement;
  document.querySelectorAll("[data-set-type]").forEach(function (b) {
    b.addEventListener("click", function () {
      var v = b.getAttribute("data-set-type");
      if (v === "manual") root.removeAttribute("data-type"); else root.setAttribute("data-type", v);
      document.querySelectorAll("[data-set-type]").forEach(function (x) {
        x.setAttribute("aria-pressed", String(x === b));
      });
    });
  });
})();
