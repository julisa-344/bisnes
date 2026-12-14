(function () {
  var search = document.getElementById("blog-q");
  var chips = document.getElementById("blog-chips");
  var grid = document.getElementById("blog-grid");
  var empty = document.getElementById("blog-empty");
  var pager = document.getElementById("blog-pager");
  if (!search || !chips || !grid || !pager) return;

  var PAGE_SIZE = 6;
  var posts = Array.prototype.slice.call(grid.querySelectorAll(".post"));
  var category = "";
  var page = 1;

  function normalize(text) {
    return text.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  }

  function pageButton(label, target, options) {
    var button = document.createElement("button");
    button.type = "button";
    button.className = "chip pager__btn";
    button.textContent = label;
    button.setAttribute("data-page", target);
    if (options.current) button.setAttribute("aria-current", "page");
    if (options.aria) button.setAttribute("aria-label", options.aria);
    if (options.disabled) button.disabled = true;
    return button;
  }

  function renderPager(total) {
    pager.textContent = "";
    pager.hidden = total <= 1;
    if (total <= 1) return;
    pager.appendChild(pageButton("‹", page - 1, { aria: "Página anterior", disabled: page === 1 }));
    for (var number = 1; number <= total; number += 1) {
      pager.appendChild(pageButton(String(number), number, { current: number === page, aria: "Página " + number }));
    }
    pager.appendChild(pageButton("›", page + 1, { aria: "Página siguiente", disabled: page === total }));
  }

  function apply() {
    var query = normalize(search.value.trim());
    var matches = posts.filter(function (post) {
      var matchesCategory = !category || post.getAttribute("data-cat") === category;
      var matchesQuery = !query || normalize(post.textContent).indexOf(query) !== -1;
      return matchesCategory && matchesQuery;
    });
    var total = Math.max(1, Math.ceil(matches.length / PAGE_SIZE));
    if (page > total) page = total;
    var start = (page - 1) * PAGE_SIZE;
    posts.forEach(function (post) {
      var index = matches.indexOf(post);
      post.hidden = index < start || index >= start + PAGE_SIZE;
    });
    empty.hidden = matches.length !== 0;
    renderPager(matches.length ? total : 0);
  }

  chips.addEventListener("click", function (event) {
    var chip = event.target.closest(".chip");
    if (!chip) return;
    category = chip.getAttribute("data-cat");
    page = 1;
    chips.querySelectorAll(".chip").forEach(function (other) {
      other.setAttribute("aria-pressed", other === chip ? "true" : "false");
    });
    apply();
  });
  search.addEventListener("input", function () {
    page = 1;
    apply();
  });
  pager.addEventListener("click", function (event) {
    var button = event.target.closest("[data-page]");
    if (!button || button.disabled) return;
    page = Number(button.getAttribute("data-page"));
    apply();
    grid.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
  });
  apply();
})();
