(function () {
  var cfg = window.PARTNERPATH_CONFIG || {};
  var email = cfg.contactEmail || "contact@example.com";
  var inquiry = (cfg.inquiryUrl || "").trim();

  // Point every "Get Started" button at the inquiry destination
  document.querySelectorAll("[data-cta='inquiry']").forEach(function (el) {
    if (inquiry) {
      el.href = inquiry;
      el.target = "_blank";
      el.rel = "noopener";
    } else {
      el.href = "mailto:" + email + "?subject=" + encodeURIComponent("PartnerPath partnership inquiry");
    }
  });

  // Fill contact email everywhere
  document.querySelectorAll("[data-email]").forEach(function (el) {
    el.textContent = email;
    if (el.tagName === "A") el.href = "mailto:" + email;
  });

  // Year
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // Mobile menu
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".nav-links");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Subtle reveal on scroll
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("in"); });
  }
})();
