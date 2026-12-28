/**
 * Home – Popular Design Ideas smooth auto-slide + arrow controls
 */
(function () {
  "use strict";

  var viewport = document.getElementById("marqueeViewport");
  var track = document.getElementById("marqueeTrack");
  var prev = document.getElementById("marqueePrev");
  var next = document.getElementById("marqueeNext");
  if (!viewport || !track) return;

  var offset = 0;
  var speed = 0.55;
  var paused = false;
  var animating = false;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function halfWidth() {
    return track.scrollWidth / 2;
  }

  function cardStep() {
    var card = track.querySelector(".marquee-card");
    if (!card) return 280;
    var styles = window.getComputedStyle(track);
    var gap = parseFloat(styles.gap || styles.columnGap) || 20;
    return card.getBoundingClientRect().width + gap;
  }

  function apply() {
    var half = halfWidth();
    if (half > 0) {
      while (offset >= half) offset -= half;
      while (offset < 0) offset += half;
    }
    track.style.transform = "translate3d(" + -offset + "px, 0, 0)";
  }

  function tick() {
    if (!paused && !animating && !reduce) {
      offset += speed;
      apply();
    }
    requestAnimationFrame(tick);
  }

  function step(dir) {
    if (animating) return;
    paused = true;
    animating = true;
    var start = offset;
    var distance = cardStep() * dir;
    var target = start + distance;
    var duration = 480;
    var t0 = null;

    function ease(t) {
      return 1 - Math.pow(1 - t, 3);
    }

    function frame(now) {
      if (t0 === null) t0 = now;
      var p = Math.min(1, (now - t0) / duration);
      offset = start + distance * ease(p);
      apply();
      if (p < 1) {
        requestAnimationFrame(frame);
      } else {
        offset = target;
        apply();
        animating = false;
        clearTimeout(step._t);
        step._t = setTimeout(function () {
          paused = false;
        }, 900);
      }
    }

    requestAnimationFrame(frame);
  }

  if (prev) prev.addEventListener("click", function () { step(-1); });
  if (next) next.addEventListener("click", function () { step(1); });

  viewport.addEventListener("mouseenter", function () { paused = true; });
  viewport.addEventListener("mouseleave", function () {
    if (!animating) paused = false;
  });
  viewport.addEventListener("touchstart", function () { paused = true; }, { passive: true });
  viewport.addEventListener("touchend", function () {
    clearTimeout(step._touch);
    step._touch = setTimeout(function () {
      if (!animating) paused = false;
    }, 1400);
  }, { passive: true });

  window.addEventListener("resize", function () { apply(); });

  if (!reduce) requestAnimationFrame(tick);
  else apply();
})();
