(function () {
  var toggle = document.querySelector(".menu-toggle");
  var menu = document.getElementById("primary-nav-list");
  var yearEl = document.getElementById("yr");

  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  if (!toggle || !menu) return;

  function setMenu(open) {
    menu.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  }

  toggle.addEventListener("click", function () {
    var isOpen = menu.classList.contains("open");
    setMenu(!isOpen);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && menu.classList.contains("open")) {
      setMenu(false);
      toggle.focus();
    }
  });
})();
