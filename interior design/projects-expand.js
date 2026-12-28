/**
 * Projects page – expand category photos on the same page
 */
(function () {
  "use strict";

  var catalog = window.PROJECT_CATALOG || {};
  var expand = document.getElementById("projectExpand");
  var grid = document.getElementById("projectExpandGrid");
  var titleEl = document.getElementById("projectExpandTitle");
  var closeBtn = document.getElementById("projectExpandClose");
  var lightbox = document.getElementById("projectLightbox");
  var lbImg = document.getElementById("projLbImage");
  var lbLabel = document.getElementById("projLbLabel");
  var lbCounter = document.getElementById("projLbCounter");
  if (!expand || !grid) return;

  var currentItems = [];
  var lbIndex = 0;
  var activeCard = null;

  function labels() {
    var map = {};
    document.querySelectorAll(".project-cat-card").forEach(function (btn) {
      var h = btn.querySelector("h3");
      map[btn.getAttribute("data-cat")] = h ? h.textContent : btn.getAttribute("data-cat");
    });
    return map;
  }

  var labelMap = labels();

  function renderExpand(slug) {
    currentItems = catalog[slug] || [];
    titleEl.textContent = labelMap[slug] || slug;
    grid.innerHTML = currentItems
      .map(function (item, i) {
        return (
          '<div class="col-6 col-md-4 col-lg-3">' +
          '<button type="button" class="project-thumb" data-index="' +
          i +
          '">' +
          '<img src="' +
          item.src +
          '" alt="' +
          item.title +
          '" loading="lazy" />' +
          "<span>" +
          item.title +
          "</span></button></div>"
        );
      })
      .join("");
    expand.classList.remove("d-none");
    expand.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  document.querySelectorAll(".project-cat-card").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var slug = btn.getAttribute("data-cat");
      document.querySelectorAll(".project-cat-card").forEach(function (b) {
        b.classList.remove("is-active");
        b.setAttribute("aria-expanded", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-expanded", "true");
      activeCard = btn;
      renderExpand(slug);
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", function () {
      expand.classList.add("d-none");
      if (activeCard) {
        activeCard.classList.remove("is-active");
        activeCard.setAttribute("aria-expanded", "false");
      }
    });
  }

  grid.addEventListener("click", function (e) {
    var thumb = e.target.closest(".project-thumb");
    if (!thumb) return;
    openLb(Number(thumb.getAttribute("data-index")));
  });

  function openLb(i) {
    if (!currentItems.length || !lightbox) return;
    lbIndex = i;
    updateLb();
    lightbox.hidden = false;
    requestAnimationFrame(function () {
      lightbox.classList.add("is-open");
    });
    document.body.style.overflow = "hidden";
  }

  function closeLb() {
    if (!lightbox) return;
    lightbox.classList.remove("is-open");
    document.body.style.overflow = "";
    setTimeout(function () {
      lightbox.hidden = true;
    }, 300);
  }

  function updateLb() {
    var item = currentItems[lbIndex];
    if (!item) return;
    lbImg.src = item.src;
    lbImg.alt = item.title;
    lbLabel.textContent = item.title;
    lbCounter.textContent = lbIndex + 1 + " / " + currentItems.length;
  }

  function step(d) {
    if (!currentItems.length) return;
    lbIndex = (lbIndex + d + currentItems.length) % currentItems.length;
    updateLb();
  }

  if (lightbox) {
    lightbox.addEventListener("click", function (e) {
      if (e.target.closest("[data-lightbox-close]")) closeLb();
    });
  }
  var prev = document.getElementById("projLbPrev");
  var next = document.getElementById("projLbNext");
  if (prev) prev.addEventListener("click", function (e) { e.stopPropagation(); step(-1); });
  if (next) next.addEventListener("click", function (e) { e.stopPropagation(); step(1); });
  document.addEventListener("keydown", function (e) {
    if (!lightbox || lightbox.hidden) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });
})();
