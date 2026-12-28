/**
 * Design Ideas category pages – image lightbox
 */
(function () {
  "use strict";

  var gallery = document.querySelector("[data-lightbox-gallery]");
  var lightbox = document.getElementById("ideaLightbox");
  var lbImg = document.getElementById("ideaLbImage");
  var lbLabel = document.getElementById("ideaLbLabel");
  var lbCounter = document.getElementById("ideaLbCounter");
  if (!gallery || !lightbox) return;

  var items = [];
  var index = 0;

  function collect() {
    items = [];
    gallery.querySelectorAll(".idea-lightbox-trigger img").forEach(function (img) {
      items.push({
        src: img.getAttribute("data-full") || img.src,
        title: img.alt || "Design",
      });
    });
  }

  collect();

  gallery.addEventListener("click", function (e) {
    var trigger = e.target.closest(".idea-lightbox-trigger");
    if (!trigger) return;
    e.preventDefault();
    collect();
    index = Number(trigger.getAttribute("data-index")) || 0;
    open();
  });

  function open() {
    update();
    lightbox.hidden = false;
    requestAnimationFrame(function () {
      lightbox.classList.add("is-open");
    });
    document.body.style.overflow = "hidden";
  }

  function close() {
    lightbox.classList.remove("is-open");
    document.body.style.overflow = "";
    setTimeout(function () {
      lightbox.hidden = true;
    }, 300);
  }

  function update() {
    var item = items[index];
    if (!item) return;
    lbImg.src = item.src;
    lbImg.alt = item.title;
    lbLabel.textContent = item.title;
    lbCounter.textContent = index + 1 + " / " + items.length;
  }

  function step(d) {
    if (!items.length) return;
    index = (index + d + items.length) % items.length;
    update();
  }

  lightbox.addEventListener("click", function (e) {
    if (e.target.closest("[data-lightbox-close]")) close();
  });
  var prev = document.getElementById("ideaLbPrev");
  var next = document.getElementById("ideaLbNext");
  if (prev) prev.addEventListener("click", function (e) { e.stopPropagation(); step(-1); });
  if (next) next.addEventListener("click", function (e) { e.stopPropagation(); step(1); });
  document.addEventListener("keydown", function (e) {
    if (lightbox.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });
})();
