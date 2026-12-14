/* Cómo empezar como recorrido: el paso más cercano al centro de la pantalla se activa, el escenario fijo muestra su vista previa
   (y la reproduce cada vez que se activa) y el riel de la izquierda se llena con el avance. */
(function (yk) {
  var root = document.getElementById("path");
  if (!root) return;
  var steps = [].slice.call(root.querySelectorAll(".s3x__step"));
  var scenes = [].slice.call(root.querySelectorAll(".s3x__scene"));
  var list = root.querySelector(".s3x__steps");
  var badge = root.querySelector(".s3x__badge b");
  var active = -1;
  root.classList.add("is-anim");

  function activate(index) {
    if (index === active) return;
    active = index;
    steps.forEach(function (step, stepIndex) {
      step.classList.toggle("is-on", stepIndex === index);
      step.classList.toggle("is-done", stepIndex < index);
    });
    scenes.forEach(function (scene, sceneIndex) {
      var isCurrent = sceneIndex === index;
      scene.classList.toggle("is-on", isCurrent);
      scene.classList.remove("is-play");
      if (isCurrent) { void scene.offsetWidth; scene.classList.add("is-play"); }
    });
    badge.textContent = index + 1;
  }

  yk.onScrollFrame(function () {
    var middle = innerHeight * 0.55;
    var listRect = list.getBoundingClientRect();
    list.style.setProperty("--p", yk.clamp((middle - listRect.top) / listRect.height, 0, 1).toFixed(3));
    var rootRect = root.getBoundingClientRect();
    if (rootRect.bottom <= 0 || rootRect.top >= innerHeight) return;
    activate(yk.closestIndex(steps, function (step) {
      var rect = step.getBoundingClientRect();
      return rect.top + rect.height / 2 - middle;
    }));
  });
})(window.yk);
