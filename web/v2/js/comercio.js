/* Lo que tu comercio necesita: carrusel de rubros. El rubro activo es el que queda pegado al borde izquierdo del carril;
   el contador, la descripción y la barra de la izquierda lo siguen. Las flechas avanzan de a una tarjeta.
   Avanza solo cada 5 s mientras está a la vista y vuelve al inicio al llegar al último; se pausa con el cursor sobre las fotos
   o con el foco en la sección, y se detiene cuando la persona usa las flechas o desliza. Con movimiento reducido no avanza solo. */
(function (yk) {
  var track = document.getElementById("com-track");
  if (!track) return;
  var AUTO_DELAY = 5000;
  var section = track.closest("section");
  var cards = [].slice.call(track.querySelectorAll(".com2__card"));
  var counter = document.getElementById("com-n"), description = document.getElementById("com-desc"), bar = document.getElementById("com-bar");
  var prev = document.getElementById("com-prev"), next = document.getElementById("com-next");
  var active = -1, auto = !yk.reduceMotion, visible = false, paused = false, timer = 0;

  function show(index) {
    if (index === active) return;
    active = index;
    cards.forEach(function (card, cardIndex) { card.classList.toggle("is-on", cardIndex === index); });
    counter.textContent = String(index + 1).padStart(2, "0");
    description.textContent = cards[index].getAttribute("data-desc");
    bar.style.transform = "scaleX(" + (index + 1) / cards.length + ")";
    prev.disabled = index === 0;
    next.disabled = index === cards.length - 1;
  }
  function go(index) {
    var target = cards[yk.clamp(index, 0, cards.length - 1)];
    track.scrollTo({ left: target.offsetLeft - cards[0].offsetLeft, behavior: yk.reduceMotion ? "auto" : "smooth" });
  }

  function schedule() {
    clearTimeout(timer);
    if (!auto || !visible || paused) return;
    timer = setTimeout(function () { go(active === cards.length - 1 ? 0 : active + 1); schedule(); }, AUTO_DELAY);
  }
  function stop() { auto = false; clearTimeout(timer); }
  function pause() { paused = true; clearTimeout(timer); }
  function resume() { paused = false; schedule(); }

  prev.addEventListener("click", function () { stop(); go(active - 1); });
  next.addEventListener("click", function () { stop(); go(active + 1); });
  track.addEventListener("touchstart", stop, { passive: true });
  track.addEventListener("wheel", function (event) { if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) stop(); }, { passive: true });
  track.addEventListener("pointerenter", function (event) { if (event.pointerType === "mouse") pause(); });
  track.addEventListener("pointerleave", resume);
  section.addEventListener("focusin", pause);
  section.addEventListener("focusout", resume);
  new IntersectionObserver(function (entries) { visible = entries[0].isIntersecting; schedule(); }, { threshold: 0.5 }).observe(track);

  yk.onScrollFrame(function () {
    var left = track.getBoundingClientRect().left;
    show(yk.closestIndex(cards, function (card) { return card.getBoundingClientRect().left - left; }));
  }, track);
})(window.yk);
