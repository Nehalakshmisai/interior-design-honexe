/**
 * Honexe Interior Studio
 * Cookie bar, multi-step form, scroll reveals, hash deep-links, same-page CTAs
 */

(function () {
  "use strict";

  var NAV_SCROLL_OFFSET = 80;

  if ("scrollRestoration" in history) {
    history.scrollRestoration = "manual";
  }

  /* ---------- Helpers ---------- */
  function scrollToWithOffset(id) {
    if (!id || id === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    var el = document.getElementById(id);
    if (!el) return;

    var target =
      el.querySelector(".section-title") ||
      el.querySelector("h2") ||
      el.querySelector("h1") ||
      el;

    var top =
      target.getBoundingClientRect().top +
      window.pageYOffset -
      NAV_SCROLL_OFFSET;
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
  }

  function revealNearby(id) {
    var section = document.getElementById(id);
    if (!section) return;
    section.querySelectorAll(".reveal").forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  /* ---------- Initial load: hash → section (new tab), else top ---------- */
  function handleInitialPosition() {
    var hash = (window.location.hash || "").replace("#", "");

    if (hash && document.getElementById(hash)) {
      /* Instant jump first to avoid flash at top, then refine */
      window.scrollTo(0, 0);
      requestAnimationFrame(function () {
        scrollToWithOffset(hash);
        revealNearby(hash);
      });
      setTimeout(function () {
        scrollToWithOffset(hash);
        revealNearby(hash);
      }, 80);
    } else {
      window.scrollTo(0, 0);
    }
  }

  handleInitialPosition();
  window.addEventListener("load", handleInitialPosition);

  /* ---------- Cookie bar ---------- */
  var cookieBar = document.getElementById("cookieBar");
  var cookieClose = document.getElementById("cookieClose");

  if (cookieClose && cookieBar) {
    cookieClose.addEventListener("click", function () {
      cookieBar.classList.add("hidden");
    });
  }

  /* ---------- Navbar scrolled state ---------- */
  var navbar = document.querySelector(".navbar-main");
  function updateNavbarShadow() {
    if (!navbar) return;
    navbar.classList.toggle("is-scrolled", window.scrollY > 12);
  }
  updateNavbarShadow();
  window.addEventListener("scroll", updateNavbarShadow, { passive: true });

  /* ---------- Scroll reveal (Intersection Observer) ---------- */
  function initReveals() {
    var items = document.querySelectorAll(".reveal");
    if (!items.length) return;

    if (!("IntersectionObserver" in window)) {
      items.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );

    items.forEach(function (el) {
      observer.observe(el);
    });
  }

  initReveals();

  /* ---------- Same-page smooth scroll (BOOK NOW, secondary, footer) ---------- */
  function bindSamePageScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
      /* Main nav opens in new tabs — skip those */
      if (link.getAttribute("target") === "_blank") return;

      var href = link.getAttribute("href");
      if (!href || href === "#") return;

      var id = href.slice(1);
      if (!document.getElementById(id)) return;

      link.addEventListener("click", function (e) {
        e.preventDefault();
        scrollToWithOffset(id);
        revealNearby(id);
        if (history.pushState) {
          history.pushState(null, "", href);
        }
      });
    });
  }

  bindSamePageScroll();

  /* ---------- Multi-step form ---------- */
  var form = document.getElementById("scheduleForm");
  if (!form) return;

  var steps = form.querySelectorAll(".form-step");
  var stepBadge = document.getElementById("stepBadge");
  var formTitle = document.getElementById("formTitle");
  var formSubtitle = document.getElementById("formSubtitle");
  var formLegal = document.getElementById("formLegal");
  var phoneInput = document.getElementById("phone");
  var phoneGroup = document.getElementById("phoneGroup");
  var phoneError = document.getElementById("phoneError");
  var resetBtn = document.getElementById("resetForm");
  var visitDate = document.getElementById("visitDate");

  var currentStep = 1;
  var totalSteps = 3;
  var isAnimating = false;

  var stepMeta = {
    1: {
      badge: "Step 1 of 3",
      title: "Schedule Visit",
      subtitle: "Book a free consultation with Honexe",
    },
    2: {
      badge: "Step 2 of 3",
      title: "Choose a slot",
      subtitle: "Pick your preferred appointment type, date and time",
    },
    3: {
      badge: "Step 3 of 3",
      title: "Project details",
      subtitle: "Help Honexe prepare for your visit",
    },
  };

  if (visitDate) {
    var today = new Date();
    var yyyy = today.getFullYear();
    var mm = String(today.getMonth() + 1).padStart(2, "0");
    var dd = String(today.getDate()).padStart(2, "0");
    visitDate.min = yyyy + "-" + mm + "-" + dd;
  }

  if (phoneInput) {
    phoneInput.addEventListener("input", function () {
      this.value = this.value.replace(/\D/g, "").slice(0, 10);
      clearPhoneError();
    });
  }

  function applyStepMeta(step) {
    var isSuccess = step === "success";
    if (stepBadge) stepBadge.style.display = isSuccess ? "none" : "";
    if (formTitle) formTitle.style.display = isSuccess ? "none" : "";
    if (formSubtitle) formSubtitle.style.display = isSuccess ? "none" : "";
    if (formLegal) formLegal.style.display = isSuccess ? "none" : "";

    if (!isSuccess && stepMeta[step]) {
      if (stepBadge) stepBadge.textContent = stepMeta[step].badge;
      if (formTitle) formTitle.textContent = stepMeta[step].title;
      if (formSubtitle) formSubtitle.textContent = stepMeta[step].subtitle;
    }
  }

  function showStep(step, animate) {
    if (animate === false) {
      steps.forEach(function (el) {
        var s = el.getAttribute("data-step");
        el.classList.remove("is-leaving");
        el.classList.toggle("active", String(s) === String(step));
      });
      applyStepMeta(step);
      currentStep = step === "success" ? "success" : Number(step);
      return;
    }

    if (isAnimating) return;
    var currentEl = form.querySelector(".form-step.active");
    var nextEl = form.querySelector('.form-step[data-step="' + step + '"]');
    if (!nextEl || currentEl === nextEl) {
      applyStepMeta(step);
      currentStep = step === "success" ? "success" : Number(step);
      return;
    }

    isAnimating = true;
    if (currentEl) {
      currentEl.classList.add("is-leaving");
      currentEl.classList.remove("active");
      setTimeout(function () {
        currentEl.classList.remove("is-leaving");
        nextEl.classList.add("active");
        applyStepMeta(step);
        currentStep = step === "success" ? "success" : Number(step);
        isAnimating = false;
      }, 260);
    } else {
      nextEl.classList.add("active");
      applyStepMeta(step);
      currentStep = step === "success" ? "success" : Number(step);
      isAnimating = false;
    }
  }

  function clearFieldErrors(stepEl) {
    stepEl.querySelectorAll(".is-invalid").forEach(function (el) {
      el.classList.remove("is-invalid");
    });
    clearPhoneError();
  }

  function clearPhoneError() {
    if (phoneGroup) phoneGroup.classList.remove("is-invalid");
    if (phoneError) {
      phoneError.textContent = "";
      phoneError.style.setProperty("display", "none", "important");
    }
  }

  function setPhoneError(message) {
    if (phoneGroup) phoneGroup.classList.add("is-invalid");
    if (phoneError) {
      phoneError.textContent = message;
      phoneError.style.setProperty("display", "block", "important");
    }
  }

  function validateStep(stepNum) {
    var stepEl = form.querySelector('.form-step[data-step="' + stepNum + '"]');
    if (!stepEl) return false;

    clearFieldErrors(stepEl);
    var valid = true;

    if (stepNum === 1) {
      var nameInput = document.getElementById("fullName");
      if (!nameInput.value.trim() || nameInput.value.trim().length < 2) {
        nameInput.classList.add("is-invalid");
        valid = false;
      }
      var phone = phoneInput.value.trim();
      if (!/^[6-9]\d{9}$/.test(phone)) {
        setPhoneError(
          phone.length === 0
            ? "Please enter your phone number."
            : "Enter a valid 10-digit Indian mobile number."
        );
        valid = false;
      }
    }

    if (stepNum === 2 || stepNum === 3) {
      stepEl.querySelectorAll("[required]").forEach(function (field) {
        if (!field.value.trim()) {
          field.classList.add("is-invalid");
          valid = false;
        } else {
          field.classList.remove("is-invalid");
        }
      });

      if (stepNum === 2 && visitDate && visitDate.value) {
        var selected = new Date(visitDate.value + "T00:00:00");
        var todayCheck = new Date();
        todayCheck.setHours(0, 0, 0, 0);
        if (selected < todayCheck) {
          visitDate.classList.add("is-invalid");
          valid = false;
        }
      }
    }

    return valid;
  }

  form.addEventListener("click", function (e) {
    var nextBtn = e.target.closest("[data-next]");
    var backBtn = e.target.closest("[data-back]");
    var submitBtn = e.target.closest("[data-submit]");

    if (nextBtn) {
      e.preventDefault();
      if (!validateStep(currentStep)) return;
      if (currentStep < totalSteps) showStep(currentStep + 1, true);
    }

    if (backBtn) {
      e.preventDefault();
      if (currentStep > 1) showStep(currentStep - 1, true);
    }

    if (submitBtn) {
      e.preventDefault();
      if (!validateStep(3)) return;
      showStep("success", true);
    }
  });

  form.addEventListener("change", function (e) {
    if (e.target.classList.contains("is-invalid") && e.target.value.trim()) {
      e.target.classList.remove("is-invalid");
    }
  });

  form.addEventListener("input", function (e) {
    if (e.target.id === "fullName" && e.target.value.trim().length >= 2) {
      e.target.classList.remove("is-invalid");
    }
  });

  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      form.reset();
      var whatsapp = document.getElementById("whatsappUpdates");
      if (whatsapp) whatsapp.checked = true;
      clearPhoneError();
      form.querySelectorAll(".is-invalid").forEach(function (el) {
        el.classList.remove("is-invalid");
      });
      showStep(1, true);
    });
  }
})();

/* ---------- Premium Project Gallery + Lightbox ---------- */
(function () {
  "use strict";

  var grid = document.getElementById("galleryGrid");
  if (!grid) return;

  var LABEL = {
    kitchen: "Kitchen",
    living: "Living",
    bedroom: "Bedroom",
    kids: "Kids Room",
    elevation: "Elevation",
    theater: "Home Theater",
    pooja: "Pooja",
    wardrobe: "Wardrobe",
    bar: "Bar Setup",
  };

  /* Skip modern bedroom.jpg (640x960) — keep consistent landscape frames */
  var PROJECTS = [
    { src: "images/kitchen/KITCHEN (1).jpg", cat: "kitchen", title: "Modular Kitchen" },
    { src: "images/kitchen/KITCHEN (2).jpg", cat: "kitchen", title: "Kitchen Design" },
    { src: "images/kitchen/KITCHEN (3).jpg", cat: "kitchen", title: "Gourmet Kitchen" },
    { src: "images/kitchen/KITCHEN (4).jpg", cat: "kitchen", title: "Kitchen Detail" },

    { src: "images/living_room/LIVING  (1).jpg", cat: "living", title: "Living Room" },
    { src: "images/living_room/LIVING  (2).jpg", cat: "living", title: "Lounge Living" },
    { src: "images/living_room/LIVING  (3).jpg", cat: "living", title: "Living Space" },
    { src: "images/living_main_hall/eliving  (1).jpg", cat: "living", title: "Main Hall" },
    { src: "images/living_main_hall/eliving  (2).jpg", cat: "living", title: "Family Living" },
    { src: "images/living_main_hall/eliving  (3).jpg", cat: "living", title: "Hall Interiors" },
    { src: "images/living_main_hall/eliving  (4).jpg", cat: "living", title: "Living Hall" },
    { src: "images/living_main_hall/eliving  (5).jpg", cat: "living", title: "Open Living" },
    { src: "images/living_main_hall/eliving  (6).jpg", cat: "living", title: "Living Concept" },
    { src: "images/living_main_hall/eliving  (7).jpg", cat: "living", title: "Elegant Living" },
    { src: "images/living_main_hall/eliving  (8).jpg", cat: "living", title: "Living Lounge" },
    { src: "images/living_main_hall/eliving  (9).jpg", cat: "living", title: "Hall Design" },
    { src: "images/living_main_hall/eliving  (10).jpg", cat: "living", title: "Premium Living" },
    { src: "images/living_main_hall/eliving  (11).jpg", cat: "living", title: "Living Detail" },
    { src: "images/living_main_hall/eliving  (12).jpg", cat: "living", title: "Contemporary Living" },
    { src: "images/living_main_hall/eliving  (13).jpg", cat: "living", title: "Living Corner" },
    { src: "images/living_main_hall/eliving  (14).jpg", cat: "living", title: "Hall Styling" },
    { src: "images/living_main_hall/eliving  (15).jpg", cat: "living", title: "Living Atmosphere" },
    { src: "images/living_main_hall/eliving  (16).jpg", cat: "living", title: "Grand Living" },
    { src: "images/living_main_hall/eliving  (17).jpg", cat: "living", title: "Living Finish" },

    { src: "images/guest_bedroom/GUEST BEDROOM (1).jpg", cat: "bedroom", title: "Guest Bedroom" },
    { src: "images/guest_bedroom/GUEST BEDROOM (2).jpg", cat: "bedroom", title: "Guest Suite" },
    { src: "images/guest_bedroom/GUEST BEDROOM (3).jpg", cat: "bedroom", title: "Guest Retreat" },
    { src: "images/master_bedroom/MASTER BEDROOM (1).jpg", cat: "bedroom", title: "Master Bedroom" },
    { src: "images/master_bedroom/MASTER BEDROOM (2).jpg", cat: "bedroom", title: "Master Suite" },
    { src: "images/master_bedroom/MASTER BEDROOM (3).jpg", cat: "bedroom", title: "Master Retreat" },
    { src: "images/modern_bedroom/modern bedroom (1).jpg", cat: "bedroom", title: "Modern Bedroom" },
    { src: "images/modern_bedroom/modern bedroom (2).jpg", cat: "bedroom", title: "Modern Suite" },
    { src: "images/modern_bedroom/modern bedroom (3).jpg", cat: "bedroom", title: "Modern Retreat" },

    { src: "images/kids_room/kids_room (1).jpg", cat: "kids", title: "Kids Room" },
    { src: "images/kids_room/kids_room (2).jpg", cat: "kids", title: "Kids Bedroom" },
    { src: "images/kids_room/kids_room (3).jpg", cat: "kids", title: "Kids Space" },

    { src: "images/elevation/elevation (1).jpg", cat: "elevation", title: "Elevation Design" },
    { src: "images/elevation/elevation (2).jpg", cat: "elevation", title: "Facade Elevation" },
    { src: "images/elevation/elevation (3).jpg", cat: "elevation", title: "Exterior Elevation" },
    { src: "images/elevation/elevation (4).jpg", cat: "elevation", title: "Home Elevation" },

    { src: "images/home_theater/HOME THEATER  (1).jpg", cat: "theater", title: "Home Theater" },
    { src: "images/home_theater/HOME THEATER  (2).jpg", cat: "theater", title: "Media Room" },
    { src: "images/home_theater/HOME THEATER  (3).jpg", cat: "theater", title: "Theater Lounge" },
    { src: "images/home_theater/HOME THEATER  (4).jpg", cat: "theater", title: "Cinema Room" },
    { src: "images/home_theater/HOME THEATER  (5).jpg", cat: "theater", title: "Theater Detail" },
    { src: "images/home_theater/HOME THEATER  (6).jpg", cat: "theater", title: "Entertainment Room" },
    { src: "images/home_theater/HOME THEATER  (7).jpg", cat: "theater", title: "Theater Finish" },

    { src: "images/meditation_pooja/meditation pooja (1).jpg", cat: "pooja", title: "Pooja Room" },
    { src: "images/meditation_pooja/meditation pooja (2).jpg", cat: "pooja", title: "Meditation Space" },
    { src: "images/meditation_pooja/meditation pooja (3).jpg", cat: "pooja", title: "Pooja Corner" },
    { src: "images/meditation_pooja/meditation pooja (4).jpg", cat: "pooja", title: "Sacred Space" },

    { src: "images/wardobes/wardobe (1).jpg", cat: "wardrobe", title: "Wardrobe Design" },
    { src: "images/wardobes/wardobe (2).jpg", cat: "wardrobe", title: "Walk-in Wardrobe" },

    { src: "images/open_bar_setup/OPEN BAR SETUP (1).jpg", cat: "bar", title: "Open Bar Setup" },
    { src: "images/open_bar_setup/OPEN BAR SETUP (2).jpg", cat: "bar", title: "Home Bar" },
    { src: "images/open_bar_setup/OPEN BAR SETUP (3).jpg", cat: "bar", title: "Bar Lounge" },
  ];

  var FEATURED = { 0: "wide", 4: "tall", 12: "wide", 25: "wide", 40: "tall" };

  var currentFilter = "all";
  var visibleIndexes = [];
  var lightboxIndex = 0;

  var lightbox = document.getElementById("lightbox");
  var lightboxImage = document.getElementById("lightboxImage");
  var lightboxLabel = document.getElementById("lightboxLabel");
  var lightboxCounter = document.getElementById("lightboxCounter");
  var galleryEmpty = document.getElementById("galleryEmpty");

  function encodeSrc(path) {
    return path
      .split("/")
      .map(function (part, i) {
        return i === 0 ? part : encodeURIComponent(part);
      })
      .join("/");
  }

  function renderGrid() {
    var html = "";
    PROJECTS.forEach(function (item, index) {
      var featured = FEATURED[index];
      var sizeClass = featured === "wide" ? " gallery-item--wide" : featured === "tall" ? " gallery-item--tall" : "";
      html +=
        '<button type="button" class="gallery-item' +
        sizeClass +
        '" data-cat="' +
        item.cat +
        '" data-index="' +
        index +
        '" aria-label="View ' +
        item.title +
        '">' +
        '<img src="' +
        encodeSrc(item.src) +
        '" alt="' +
        item.title +
        '" loading="lazy" />' +
        '<span class="gallery-item-overlay" aria-hidden="true"></span>' +
        '<span class="gallery-item-meta"><span>' +
        LABEL[item.cat] +
        "</span><strong>" +
        item.title +
        "</strong></span>" +
        "</button>";
    });
    grid.innerHTML = html;
    observeItems();
    applyFilter(currentFilter, true);
  }

  function observeItems() {
    var items = grid.querySelectorAll(".gallery-item");
    if (!("IntersectionObserver" in window)) {
      items.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -4% 0px" }
    );
    items.forEach(function (el) {
      io.observe(el);
    });
  }

  function applyFilter(filter, instant) {
    currentFilter = filter;
    visibleIndexes = [];
    var items = grid.querySelectorAll(".gallery-item");
    var shown = 0;

    items.forEach(function (el) {
      var cat = el.getAttribute("data-cat");
      var index = Number(el.getAttribute("data-index"));
      var match = filter === "all" || cat === filter;
      el.classList.toggle("is-hidden", !match);
      if (match) {
        visibleIndexes.push(index);
        shown += 1;
        if (!instant) {
          el.classList.remove("is-visible");
          requestAnimationFrame(function () {
            el.classList.add("is-visible");
          });
        }
      }
    });

    if (galleryEmpty) {
      galleryEmpty.classList.toggle("d-none", shown > 0);
    }
  }

  document.getElementById("galleryFilters").addEventListener("click", function (e) {
    var btn = e.target.closest(".gallery-filter");
    if (!btn) return;
    document.querySelectorAll(".gallery-filter").forEach(function (b) {
      b.classList.remove("is-active");
    });
    btn.classList.add("is-active");
    applyFilter(btn.getAttribute("data-filter"), false);
  });

  grid.addEventListener("click", function (e) {
    var item = e.target.closest(".gallery-item");
    if (!item || item.classList.contains("is-hidden")) return;
    openLightbox(Number(item.getAttribute("data-index")));
  });

  function openLightbox(projectIndex) {
    var pos = visibleIndexes.indexOf(projectIndex);
    if (pos < 0) pos = 0;
    lightboxIndex = pos;
    updateLightbox();
    lightbox.hidden = false;
    lightbox.setAttribute("aria-hidden", "false");
    requestAnimationFrame(function () {
      lightbox.classList.add("is-open");
    });
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.classList.remove("is-open");
    document.body.style.overflow = "";
    setTimeout(function () {
      lightbox.hidden = true;
      lightbox.setAttribute("aria-hidden", "true");
    }, 320);
  }

  function updateLightbox() {
    if (!visibleIndexes.length) return;
    var projectIndex = visibleIndexes[lightboxIndex];
    var item = PROJECTS[projectIndex];
    lightboxImage.src = encodeSrc(item.src);
    lightboxImage.alt = item.title;
    lightboxLabel.textContent = LABEL[item.cat] + " · " + item.title;
    lightboxCounter.textContent =
      lightboxIndex + 1 + " / " + visibleIndexes.length;
  }

  function stepLightbox(delta) {
    if (!visibleIndexes.length) return;
    lightboxIndex =
      (lightboxIndex + delta + visibleIndexes.length) % visibleIndexes.length;
    updateLightbox();
  }

  lightbox.addEventListener("click", function (e) {
    if (e.target.closest("[data-lightbox-close]")) closeLightbox();
  });
  document.getElementById("lightboxPrev").addEventListener("click", function (e) {
    e.stopPropagation();
    stepLightbox(-1);
  });
  document.getElementById("lightboxNext").addEventListener("click", function (e) {
    e.stopPropagation();
    stepLightbox(1);
  });

  document.addEventListener("keydown", function (e) {
    if (lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") stepLightbox(-1);
    if (e.key === "ArrowRight") stepLightbox(1);
  });

  renderGrid();
})();
