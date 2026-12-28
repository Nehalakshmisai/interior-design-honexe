(function () {
  var showcase = document.getElementById("cinemaShowcase");
  if (!showcase) return;

  var slides = Array.prototype.slice.call(showcase.querySelectorAll(".cinema-slide"));
  var captions = Array.prototype.slice.call(showcase.querySelectorAll(".cinema-caption"));
  var dots = Array.prototype.slice.call(showcase.querySelectorAll(".cinema-dot"));
  var progressBar = document.getElementById("cinemaProgressBar");

  var count = slides.length;
  if (!count) return;

  var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var ticking = false;

  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  function smoothstep(edge0, edge1, x) {
    var t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
    return t * t * (3 - 2 * t);
  }

  function render() {
    ticking = false;
    if (reducedMotion) {
      slides.forEach(function (s, i) { s.style.opacity = i === 0 ? "1" : "0"; });
      captions.forEach(function (c, i) { c.style.opacity = i === 0 ? "1" : "0"; c.style.transform = "translateY(0)"; });
      return;
    }

    var rect = showcase.getBoundingClientRect();
    var scrollable = Math.max(1, showcase.offsetHeight - window.innerHeight);
    var progress = clamp(-rect.top / scrollable, 0, 1);

    if (progressBar) {
      progressBar.style.width = (progress * 100).toFixed(2) + "%";
    }

    // Continuous slide index from 0 to count - 1
    var pos = progress * (count - 1);
    var activeIndex = Math.round(pos);

    slides.forEach(function (slide, i) {
      var dist = pos - i; // 0 when centered, negative approaching, positive leaving
      var opacity = 1 - smoothstep(0.18, 0.92, Math.abs(dist));
      // Keep first slide visible at start and last at end
      if (i === 0 && pos <= 0) opacity = 1;
      if (i === count - 1 && pos >= count - 1) opacity = 1;

      var img = slide.querySelector("img");
      var scale = 1.04 + clamp((dist + 1) * 0.5, 0, 1) * 0.1;
      var panX = (i % 2 === 0 ? -1 : 1) * dist * 1.4;

      slide.style.opacity = opacity.toFixed(3);
      slide.style.zIndex = opacity > 0.01 ? String(i + 1) : "0";
      if (img) {
        img.style.transform = "scale(" + scale.toFixed(4) + ") translateX(" + panX.toFixed(2) + "%)";
      }
    });

    captions.forEach(function (cap, i) {
      var dist = Math.abs(pos - i);
      var opacity = 1 - smoothstep(0.16, 0.48, dist);
      var shiftY = (pos - i) * -36;
      if (i === 0 && pos <= 0) { opacity = 1; shiftY = 0; }
      if (i === count - 1 && pos >= count - 1) { opacity = 1; shiftY = 0; }

      cap.style.opacity = opacity.toFixed(3);
      cap.style.transform = "translateY(" + shiftY.toFixed(1) + "px)";
      cap.style.pointerEvents = opacity > 0.5 ? "auto" : "none";
    });

    dots.forEach(function (dot, i) {
      dot.classList.toggle("is-active", i === activeIndex);
    });
  }

  function requestRender() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(render);
    }
  }

  dots.forEach(function (dot) {
    dot.addEventListener("click", function () {
      var idx = parseInt(dot.getAttribute("data-slide-index"), 10);
      if (isNaN(idx)) return;
      var scrollable = Math.max(0, showcase.offsetHeight - window.innerHeight);
      var targetY = showcase.offsetTop + (scrollable * idx) / (count - 1);
      window.scrollTo({ top: targetY, behavior: "smooth" });
    });
  });

  window.addEventListener("scroll", requestRender, { passive: true });
  window.addEventListener("resize", requestRender, { passive: true });
  render();
})();
