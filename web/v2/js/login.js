/* Iniciar sesión: inclinación de la escena con el puntero, campo de puntos y formulario del prototipo. */
(function (yk) {
  var show = document.getElementById("lg-show");
  var orb = document.getElementById("orb");
  var finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;

  if (show && orb && finePointer && !yk.reduceMotion) {
    show.addEventListener("pointermove", function (event) {
      var rect = show.getBoundingClientRect();
      var offsetX = (event.clientX - rect.left) / rect.width - 0.5;
      var offsetY = (event.clientY - rect.top) / rect.height - 0.5;
      orb.style.setProperty("--ry", (offsetX * 20).toFixed(2) + "deg");
      orb.style.setProperty("--rx", (-28 + offsetY * 10).toFixed(2) + "deg");
    });
    show.addEventListener("pointerleave", function () {
      orb.style.removeProperty("--ry");
      orb.style.removeProperty("--rx");
    });
  }

  initDots(document.getElementById("lg-dots"), show);
  initForm(document.getElementById("login-form"));

  /* Puntos que derivan unidos por líneas tenues; se apartan del puntero y se pausan fuera de vista */
  function initDots(canvas, host) {
    if (!canvas || !host) return;
    var context = canvas.getContext("2d");
    var palette = ["255,255,255", "255,255,255", "0,80,184"];
    var pointer = { x: -9999, y: -9999 };
    var dots = [], width = 0, height = 0, frameId = 0, running = false, visible = true;
    var LINK = 110, PUSH = 140;

    function resize() {
      var rect = host.getBoundingClientRect(), ratio = Math.min(devicePixelRatio || 1, 2);
      width = rect.width; height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * ratio));
      canvas.height = Math.max(1, Math.floor(height * ratio));
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      var count = yk.clamp(Math.floor((width * height) / 30000), 10, 28);
      dots = [];
      for (var index = 0; index < count; index++) {
        dots.push({ x: Math.random() * width, y: Math.random() * height, vx: (Math.random() - 0.5) * 0.18, vy: (Math.random() - 0.5) * 0.18,
          radius: 0.9 + Math.random() * 1.6, color: palette[Math.floor(Math.random() * palette.length)] });
      }
      draw(false);
    }

    function move(dot) {
      dot.x += dot.vx; dot.y += dot.vy;
      if (dot.x < -10) dot.x = width + 10; else if (dot.x > width + 10) dot.x = -10;
      if (dot.y < -10) dot.y = height + 10; else if (dot.y > height + 10) dot.y = -10;
      var deltaX = dot.x - pointer.x, deltaY = dot.y - pointer.y, distanceSq = deltaX * deltaX + deltaY * deltaY;
      if (distanceSq > 0 && distanceSq < PUSH * PUSH) {
        var distance = Math.sqrt(distanceSq), force = ((PUSH - distance) / PUSH) * 0.7;
        dot.x += (deltaX / distance) * force; dot.y += (deltaY / distance) * force;
      }
    }

    function draw(animate) {
      context.clearRect(0, 0, width, height);
      dots.forEach(function (dot) {
        if (animate) move(dot);
        context.beginPath();
        context.arc(dot.x, dot.y, dot.radius, 0, Math.PI * 2);
        context.fillStyle = "rgba(" + dot.color + ",.7)";
        context.fill();
      });
      for (var first = 0; first < dots.length; first++) {
        for (var second = first + 1; second < dots.length; second++) {
          var deltaX = dots[first].x - dots[second].x, deltaY = dots[first].y - dots[second].y, distanceSq = deltaX * deltaX + deltaY * deltaY;
          if (distanceSq >= LINK * LINK) continue;
          context.strokeStyle = "rgba(255,255,255," + ((1 - Math.sqrt(distanceSq) / LINK) * 0.35).toFixed(3) + ")";
          context.lineWidth = 1;
          context.beginPath();
          context.moveTo(dots[first].x, dots[first].y);
          context.lineTo(dots[second].x, dots[second].y);
          context.stroke();
        }
      }
    }

    function loop() { draw(true); frameId = requestAnimationFrame(loop); }

    function sync() {
      var shouldRun = !yk.reduceMotion && visible && !document.hidden;
      if (shouldRun && !running) { running = true; frameId = requestAnimationFrame(loop); }
      else if (!shouldRun && running) { running = false; cancelAnimationFrame(frameId); }
    }

    new ResizeObserver(resize).observe(host);
    new IntersectionObserver(function (entries) { visible = entries[0].isIntersecting; sync(); }).observe(host);
    document.addEventListener("visibilitychange", sync);
    if (finePointer) {
      host.addEventListener("pointermove", function (event) {
        var rect = host.getBoundingClientRect();
        pointer.x = event.clientX - rect.left; pointer.y = event.clientY - rect.top;
      });
      host.addEventListener("pointerleave", function () { pointer.x = -9999; pointer.y = -9999; });
    }
    resize();
    sync();
  }

  /* Prototipo: valida, muestra la carga y avisa que el acceso real aún no está conectado */
  function initForm(form) {
    if (!form) return;
    var user = document.getElementById("lg-user");
    var pass = document.getElementById("lg-pass");
    var eye = document.getElementById("lg-eye");
    var status = document.getElementById("lg-status");
    var submit = document.getElementById("lg-submit");
    var touched = { user: false, pass: false };

    function userError() { return user.value.trim() ? "" : "Ingresa tu correo o usuario."; }
    function passError() { return pass.value ? "" : "Ingresa tu contraseña."; }

    function show(input, message) {
      var field = input.closest(".lg-field"), error = document.getElementById(input.getAttribute("aria-describedby"));
      field.classList.toggle("is-error", Boolean(message));
      error.hidden = !message;
      error.textContent = message;
      if (message) input.setAttribute("aria-invalid", "true"); else input.removeAttribute("aria-invalid");
    }

    user.addEventListener("blur", function () { touched.user = true; show(user, userError()); });
    pass.addEventListener("blur", function () { touched.pass = true; show(pass, passError()); });
    user.addEventListener("input", function () { if (touched.user) show(user, userError()); });
    pass.addEventListener("input", function () { if (touched.pass) show(pass, passError()); });

    eye.addEventListener("click", function () {
      var visiblePassword = pass.type === "password";
      pass.type = visiblePassword ? "text" : "password";
      eye.setAttribute("aria-pressed", String(visiblePassword));
      eye.setAttribute("aria-label", visiblePassword ? "Ocultar contraseña" : "Mostrar contraseña");
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (submit.getAttribute("aria-busy") === "true") return;
      touched.user = touched.pass = true;
      var userMessage = userError(), passMessage = passError();
      show(user, userMessage);
      show(pass, passMessage);
      status.textContent = "";
      if (userMessage) { user.focus(); return; }
      if (passMessage) { pass.focus(); return; }

      submit.setAttribute("aria-busy", "true");
      window.ykBtn(submit, "Ingresando…");
      setTimeout(function () {
        submit.removeAttribute("aria-busy");
        window.ykBtn(submit, "Ingresar");
        status.textContent = "Prototipo: aquí se conecta el acceso al sistema Bisnes.";
      }, 1400);
    });
  }
})(window.yk);
