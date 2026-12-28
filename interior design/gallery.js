/* Gallery */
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

  /* Skip modern bedroom.jpg (640x960) â€” keep consistent landscape frames */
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
    lightboxLabel.textContent = LABEL[item.cat] + " Â· " + item.title;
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
