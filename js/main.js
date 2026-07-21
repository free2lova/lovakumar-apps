(function () {
  "use strict";

  var toggle = document.querySelector(".nav-toggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      var isOpen = document.body.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
  }

  var navLinks = document.querySelectorAll(".nav-links a");
  var currentPage = (window.location.pathname.split("/").pop() || "index.html").replace(/\.html$/, "");
  navLinks.forEach(function (link) {
    var linkPage = link.getAttribute("href").replace(/\.html$/, "").replace(/^\.?\//, "");
    if (linkPage === currentPage || (currentPage === "" && linkPage === "index")) {
      link.setAttribute("aria-current", "page");
    }
  });

  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
})();
