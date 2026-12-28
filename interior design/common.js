/**
 * Honexe – shared site behavior (all pages)
 */
(function () {
  "use strict";

  if ("scrollRestoration" in history) {
    history.scrollRestoration = "manual";
  }

  /* Branded logo loader */
  var loaderEl = document.getElementById("siteLoader");
  var loaderText = document.getElementById("siteLoaderText");

  window.HonexeLoader = {
    show: function (message) {
      if (!loaderEl) return;
      if (loaderText) loaderText.textContent = message || "Loading…";
      loaderEl.classList.add("is-active");
      loaderEl.setAttribute("aria-busy", "true");
    },
    hide: function () {
      if (!loaderEl) return;
      loaderEl.classList.remove("is-active");
      loaderEl.setAttribute("aria-busy", "false");
    },
  };

  window.addEventListener("load", function () {
    setTimeout(function () {
      window.HonexeLoader.hide();
    }, 280);
  });

  /* Navbar shadow */
  var navbar = document.querySelector(".navbar-main");
  function updateNavbarShadow() {
    if (!navbar) return;
    navbar.classList.toggle("is-scrolled", window.scrollY > 12);
  }
  updateNavbarShadow();
  window.addEventListener("scroll", updateNavbarShadow, { passive: true });

  /* Scroll reveals + elegant text drop-in */
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var revealItems = document.querySelectorAll(".reveal");
  var textDropTargets = document.querySelectorAll(
    ".page-hero, .cta-band, .gallery-header, h2.section-title:not(.reveal), h3.section-title:not(.reveal)"
  );

  /* Auto-tag important sub-headings that lack reveal/text-drop */
  document.querySelectorAll(
    ".feature-card h3, .service-card h3, .step-item h3, .location-card h3, .idea-card-body h3, .project-cat-body h3, .hub-photo-body h3"
  ).forEach(function (el) {
    if (!el.classList.contains("reveal") && !el.classList.contains("text-drop")) {
      el.classList.add("text-drop");
    }
  });

  var textDrops = document.querySelectorAll(".text-drop");

  function showAllMotion() {
    revealItems.forEach(function (el) {
      el.classList.add("is-visible");
    });
    textDrops.forEach(function (el) {
      el.classList.add("is-in");
      el.classList.add("is-visible");
    });
    textDropTargets.forEach(function (el) {
      el.classList.add("is-in");
    });
  }

  if (reduceMotion || !("IntersectionObserver" in window)) {
    showAllMotion();
  } else {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          el.classList.add("is-visible");
          el.classList.add("is-in");
          observer.unobserve(el);
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );

    revealItems.forEach(function (el) {
      observer.observe(el);
    });
    textDrops.forEach(function (el) {
      observer.observe(el);
    });
    textDropTargets.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* Offerings flip cards – tap to flip on touch / narrow screens */
  var offerCards = document.querySelectorAll("[data-offer-card]");
  if (offerCards.length) {
    offerCards.forEach(function (card) {
      card.addEventListener("click", function () {
        var isTouch =
          window.matchMedia("(hover: none)").matches ||
          window.matchMedia("(max-width: 991.98px)").matches;
        if (!isTouch) return;
        var flipped = card.classList.contains("is-flipped");
        offerCards.forEach(function (other) {
          other.classList.remove("is-flipped");
        });
        if (!flipped) card.classList.add("is-flipped");
      });
      card.addEventListener("keydown", function (e) {
        if (e.key !== "Enter" && e.key !== " ") return;
        e.preventDefault();
        card.classList.toggle("is-flipped");
      });
    });
  }

  /* Smooth scroll for in-page anchors only (e.g. #schedule) */
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    if (link.getAttribute("target") === "_blank") return;
    var href = link.getAttribute("href");
    if (!href || href === "#") return;
    var id = href.slice(1);
    var el = document.getElementById(id);
    if (!el) return;
    link.addEventListener("click", function (e) {
      e.preventDefault();
      var target =
        el.querySelector(".section-title") ||
        el.querySelector("h1") ||
        el.querySelector("h2") ||
        el;
      var top =
        target.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    });
  });

  /* Deep-link: index.html#schedule */
  window.addEventListener("load", function () {
    var hash = (location.hash || "").replace("#", "");
    if (!hash) return;
    var el = document.getElementById(hash);
    if (!el) return;
    setTimeout(function () {
      var target = el.querySelector(".section-title") || el;
      var top = target.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    }, 100);
  });
})();

