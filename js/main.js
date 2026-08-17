(function () {
  "use strict";

  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");
  const form = document.getElementById("order-form");
  const formMessage = document.getElementById("form-message");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", function () {
      const isOpen = navLinks.classList.toggle("is-open");
      navToggle.classList.toggle("is-active", isOpen);
      navToggle.setAttribute("aria-expanded", isOpen);
      navToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    });

    navLinks.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navLinks.classList.remove("is-open");
        navToggle.classList.remove("is-active");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.setAttribute("aria-label", "Open menu");
      });
    });
  }

  if (form && formMessage) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      const name = form.querySelector("#name").value.trim();
      formMessage.textContent =
        "Thank you, " +
        name +
        "! Your inquiry has been received. We'll get back to you within 24 hours.";
      formMessage.classList.add("success");
      form.reset();

      setTimeout(function () {
        formMessage.textContent = "";
        formMessage.classList.remove("success");
      }, 8000);
    });
  }
})();
