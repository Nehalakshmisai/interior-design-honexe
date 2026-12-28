# -*- coding: utf-8 -*-
"""Generate Honexe multi-page website (Livspace-inspired)."""
import json
from pathlib import Path
from urllib.parse import quote

ROOT = Path(__file__).resolve().parent

CATEGORIES = [
    {"slug": "kitchen", "label": "Kitchen", "folder": "kitchen", "files": [
        "KITCHEN (1).jpg", "KITCHEN (2).jpg", "KITCHEN (3).jpg", "KITCHEN (4).jpg",
    ], "titles": ["Modern Modular Kitchen", "L-Shaped Kitchen", "Island Kitchen", "Premium Kitchen Finish"]},
    {"slug": "living-room", "label": "Living Room", "folder": "living_room", "files": [
        "LIVING  (1).jpg", "LIVING  (2).jpg", "LIVING  (3).jpg",
    ], "extra_folder": "living_main_hall", "extra_files": [
        f"eliving  ({i}).jpg" for i in range(1, 18)
    ], "titles_base": "Living Space Design"},
    {"slug": "master-bedroom", "label": "Master Bedroom", "folder": "master_bedroom", "files": [
        "MASTER BEDROOM (1).jpg", "MASTER BEDROOM (2).jpg", "MASTER BEDROOM (3).jpg",
    ], "titles": ["Master Suite", "Master Bedroom Retreat", "Luxury Master Bedroom"]},
    {"slug": "guest-bedroom", "label": "Guest Bedroom", "folder": "guest_bedroom", "files": [
        "GUEST BEDROOM (1).jpg", "GUEST BEDROOM (2).jpg", "GUEST BEDROOM (3).jpg",
    ], "titles": ["Guest Bedroom", "Warm Guest Suite", "Elegant Guest Room"]},
    {"slug": "kids-room", "label": "Kids Room", "folder": "kids_room", "files": [
        "kids_room (1).jpg", "kids_room (2).jpg", "kids_room (3).jpg",
    ], "titles": ["Playful Kids Room", "Kids Bedroom", "Creative Kids Space"]},
    {"slug": "elevation", "label": "Elevation", "folder": "elevation", "files": [
        "elevation (1).jpg", "elevation (2).jpg", "elevation (3).jpg", "elevation (4).jpg",
    ], "titles": ["Modern Elevation", "Facade Design", "Exterior Elevation", "Home Elevation"]},
    {"slug": "home-theater", "label": "Home Theater", "folder": "home_theater", "files": [
        f"HOME THEATER  ({i}).jpg" for i in range(1, 8)
    ], "titles_base": "Home Theater"},
    {"slug": "pooja-room", "label": "Pooja Room", "folder": "meditation_pooja", "files": [
        "meditation pooja (1).jpg", "meditation pooja (2).jpg",
        "meditation pooja (3).jpg", "meditation pooja (4).jpg",
    ], "titles": ["Pooja Room", "Meditation Space", "Sacred Corner", "Pooja Design"]},
    {"slug": "wardrobe", "label": "Wardrobe", "folder": "wardobes", "files": [
        "wardobe (1).jpg", "wardobe (2).jpg",
    ], "titles": ["Wardrobe Design", "Walk-in Wardrobe"]},
    {"slug": "open-bar-setup", "label": "Open Bar Setup", "folder": "open_bar_setup", "files": [
        "OPEN BAR SETUP (1).jpg", "OPEN BAR SETUP (2).jpg", "OPEN BAR SETUP (3).jpg",
    ], "titles": ["Open Bar Setup", "Home Bar Lounge", "Bar Counter Design"]},
]

# Also include modern bedroom under a combined bedrooms or separate - user listed Master and Guest.
# Add modern bedroom images to master or create modern - I'll add to master-bedroom page append
MODERN_BED = [
    "modern bedroom (1).jpg", "modern bedroom (2).jpg", "modern bedroom (3).jpg",
]

HERO_BG = "images/living_main_hall/eliving  (10).jpg"
HOME_CARDS = [
    {"href": "kitchen.html", "src": "images/kitchen/KITCHEN (1).jpg", "title": "Kitchen", "sub": "Modular kitchens"},
    {"href": "living-room.html", "src": "images/living_main_hall/eliving  (5).jpg", "title": "Living Room", "sub": "Inviting living spaces"},
    {"href": "master-bedroom.html", "src": "images/master_bedroom/MASTER BEDROOM (1).jpg", "title": "Master Bedroom", "sub": "Restful master suites"},
    {"href": "guest-bedroom.html", "src": "images/guest_bedroom/GUEST BEDROOM (1).jpg", "title": "Guest Bedroom", "sub": "Warm guest suites"},
    {"href": "kids-room.html", "src": "images/kids_room/kids_room (1).jpg", "title": "Kids Room", "sub": "Playful kids spaces"},
    {"href": "elevation.html", "src": "images/elevation/elevation (1).jpg", "title": "Elevation", "sub": "Striking facades"},
    {"href": "home-theater.html", "src": "images/home_theater/HOME THEATER  (1).jpg", "title": "Home Theater", "sub": "Cinema at home"},
    {"href": "pooja-room.html", "src": "images/meditation_pooja/meditation pooja (1).jpg", "title": "Pooja Room", "sub": "Sacred spaces"},
    {"href": "wardrobe.html", "src": "images/wardobes/wardobe (1).jpg", "title": "Wardrobe", "sub": "Smart storage"},
    {"href": "open-bar-setup.html", "src": "images/open_bar_setup/OPEN BAR SETUP (1).jpg", "title": "Open Bar Setup", "sub": "Home bar lounges"},
]

WA = "https://wa.me/918143432573?text=Hi%20Honexe%2C%20I%27d%20like%20to%20book%20a%20consultation"
LEAD_WA_NUMBER = "919494855188"
MAPS_URL = "https://maps.app.goo.gl/MimRw9bnycE5BKgH7?g_st=aw"
INSTAGRAM_URL = "https://www.instagram.com/honexe_interior_studio"
STUDIO_ADDRESS = "Pillar Center, Four, Gurukrupa Rd, opp. Vijayawada, Kamakoti Nagar, V D Puram, Vijayawada, Andhra Pradesh 520012"
STUDIO_HOURS = "Monday – Sunday, 10:00 AM – 10:00 PM"


def enc(path):
    parts = path.replace("\\", "/").split("/")
    return "/".join(parts[:1] + [quote(p) for p in parts[1:]])


def head(title, desc):
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>{title}</title>
  <meta name="description" content="{desc}" />
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet" />
  <link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" rel="stylesheet" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=Playfair+Display:wght@600;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="styles.css" />
  <link rel="stylesheet" href="premium.css" />
  <link rel="stylesheet" href="pages.css" />
  <link rel="stylesheet" href="loader.css" />
  <link rel="icon" type="image/jpg" href="images/favicon.jpg" />
</head>
<body>
  <div id="siteLoader" class="site-loader is-active" aria-live="polite" aria-busy="true">
    <div class="site-loader-inner">
      <div class="site-loader-ring" aria-hidden="true"></div>
      <img src="images/logo.png" alt="Honexe Interior Studio" class="site-loader-logo" />
      <p class="site-loader-text" id="siteLoaderText">Loading…</p>
    </div>
  </div>
"""


def mega_menu():
    mid = (len(CATEGORIES) + 1) // 2
    col1 = CATEGORIES[:mid]
    col2 = CATEGORIES[mid:]
    def col(items):
        return "\n".join(
            f'                <a class="mega-link" href="{c["slug"]}.html">{c["label"]}</a>'
            for c in items
        )
    return f"""            <div class="dropdown-menu mega-menu p-3">
              <div class="row g-2">
                <div class="col-6">
{col(col1)}
                </div>
                <div class="col-6">
{col(col2)}
                </div>
              </div>
              <div class="mega-footer mt-2 pt-2">
                <a href="projects.html">View all projects →</a>
              </div>
            </div>"""


def nav(active):
    def item(href, label):
        cls = "nav-link nav-link-main" + (" active" if active == href else "")
        ac = ' aria-current="page"' if active == href else ""
        # Home, Visit Us, Offerings, Projects — always same tab
        return f'          <li class="nav-item"><a class="{cls}" href="{href}"{ac}>{label}</a></li>'

    design_active = ""
    if active == "design-ideas.html" or any(active == f'{c["slug"]}.html' for c in CATEGORIES):
        design_active = " active"

    return f"""  <nav class="navbar navbar-expand-lg navbar-main">
    <div class="container">
      <a class="navbar-brand" href="index.html">
        <img src="images/logo.png" alt="Honexe Interior Studio" class="navbar-logo" />
        <span>
          <span class="logo-text">Honexe</span>
          <span class="logo-tagline">Interior &amp; Exterior</span>
        </span>
      </a>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav" aria-controls="mainNav" aria-expanded="false" aria-label="Toggle navigation">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="mainNav">
        <ul class="navbar-nav mx-lg-auto mb-2 mb-lg-0">
{item("index.html", "Home")}
          <li class="nav-item dropdown">
            <a class="nav-link nav-link-main dropdown-toggle{design_active}" href="design-ideas.html" role="button" data-bs-toggle="dropdown" data-bs-auto-close="outside" aria-expanded="false">Design Ideas</a>
{mega_menu()}
          </li>
{item("offerings.html", "Offerings")}
{item("projects.html", "Projects")}
{item("visit-us.html", "Visit Us")}
        </ul>
        <div class="d-flex align-items-center gap-2 nav-actions">
          <a href="tel:8143432573" class="icon-btn" aria-label="Call us"><i class="bi bi-telephone"></i></a>
          <a href="index.html#schedule" class="btn btn-cta">BOOK NOW</a>
        </div>
      </div>
    </div>
  </nav>
"""


def lead_form_markup(uid, submit_label="SUBMIT"):
    """Single-step lead form — same fields on Home, Visit Us, and consult modal."""
    return f"""            <form class="lead-form" id="{uid}Form" data-lead-form novalidate>
              <div class="mb-3">
                <label for="{uid}Name" class="form-label">Full Name</label>
                <input type="text" class="form-control" id="{uid}Name" name="fullName" placeholder="Enter your name" autocomplete="name" required />
                <div class="invalid-feedback">Please enter your name.</div>
              </div>
              <div class="mb-3">
                <label for="{uid}Phone" class="form-label">Phone Number</label>
                <div class="phone-group" data-phone-group>
                  <span class="phone-prefix"><span class="flag-in">🇮🇳</span> +91</span>
                  <input type="tel" class="form-control" id="{uid}Phone" name="phone" placeholder="10-digit mobile number" maxlength="10" inputmode="numeric" required />
                </div>
                <div class="invalid-feedback d-block" data-phone-error style="display:none!important"></div>
              </div>
              <div class="mb-3">
                <label for="{uid}Needs" class="form-label">Tell Us Your Design Needs</label>
                <textarea class="form-control" id="{uid}Needs" name="designNeeds" rows="5" placeholder="e.g. Bedroom design, modular kitchen, full home interiors…" required></textarea>
                <div class="invalid-feedback">Please tell us what you’d like designed.</div>
              </div>
              <button type="submit" class="btn btn-cta btn-cta-lg">{submit_label}</button>
            </form>"""


def lead_form_card(uid, title, subtitle, submit_label="SUBMIT"):
    return f"""          <div class="form-card" id="{uid}">
            <h2>{title}</h2>
            <p class="form-subtitle">{subtitle}</p>
{lead_form_markup(uid, submit_label)}
            <p class="form-legal">By submitting this form, you agree to our privacy policy &amp; terms.</p>
          </div>"""


def consult_modal():
    return f"""
  <!-- Talk to a designer modal -->
  <div class="modal fade" id="consultModal" tabindex="-1" aria-labelledby="consultModalLabel" aria-hidden="true">
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content consult-modal">
        <div class="modal-header border-0 pb-0">
          <div>
            <h2 class="modal-title" id="consultModalLabel">Talk to a designer</h2>
            <p class="consult-sub mb-0">Get similar interiors for your home</p>
          </div>
          <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
        </div>
        <div class="modal-body pt-3">
{lead_form_markup("consult", "BOOK CONSULTATION")}
          <p class="form-legal mt-3 mb-0">By submitting this form, you agree to the <a href="visit-us.html">privacy policy</a> &amp; terms.</p>
        </div>
      </div>
    </div>
  </div>
"""


def lead_success_modal():
    return """
  <div class="modal fade" id="leadSuccessModal" tabindex="-1" aria-labelledby="leadSuccessLabel" aria-hidden="true">
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content lead-success-modal">
        <div class="modal-body text-center py-4 px-4">
          <div class="lead-success-icon" aria-hidden="true"><i class="bi bi-check-circle-fill"></i></div>
          <h2 class="h4 mt-3 mb-2" id="leadSuccessLabel">Form submitted</h2>
          <p class="text-muted mb-4">Thank you! Your details have been received. Our team will contact you shortly.</p>
          <button type="button" class="btn btn-cta" data-bs-dismiss="modal">Done</button>
        </div>
      </div>
    </div>
  </div>
"""


def wa_float():
    return f"""  <a class="whatsapp-float" href="{WA}" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
    <i class="bi bi-whatsapp"></i>
  </a>
"""


def footer(extra=""):
    return f"""  <footer class="site-footer" id="privacy">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <img src="images/logo.png" alt="Honexe Interior Studio" class="footer-logo" />
          <span class="logo-text d-block">Honexe Interior Studio</span>
          <p class="footer-slogan">Interior &amp; Exterior · A Good design for every corner</p>
          <div class="footer-social">
            <a href="{INSTAGRAM_URL}" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><i class="bi bi-instagram"></i></a>
            <a href="{MAPS_URL}" target="_blank" rel="noopener noreferrer" aria-label="Google Maps"><i class="bi bi-geo-alt-fill"></i></a>
            <a href="tel:8143432573" aria-label="Call us"><i class="bi bi-telephone-fill"></i></a>
          </div>
        </div>
        <div class="footer-col">
          <h4>Quick links</h4>
          <nav class="footer-links">
            <a href="index.html">Home</a>
            <a href="design-ideas.html">Design Ideas</a>
            <a href="offerings.html">Offerings</a>
            <a href="projects.html">Projects</a>
            <a href="visit-us.html">Visit Us</a>
            <a href="how-it-works.html">How it works</a>
            <a href="faqs.html">FAQs</a>
          </nav>
        </div>
        <div class="footer-col">
          <h4>Visit the studio</h4>
          <p class="footer-address">
            <a href="{MAPS_URL}" target="_blank" rel="noopener noreferrer">{STUDIO_ADDRESS}</a>
          </p>
        </div>
        <div class="footer-col">
          <h4>Contact</h4>
          <p><a href="tel:8143432573">8143432573</a></p>
          <p><a href="tel:9032519554">9032519554</a></p>
          <p><a href="mailto:honexeinteriorstudio@gmail.com">honexeinteriorstudio@gmail.com</a></p>
          <p><a href="{INSTAGRAM_URL}" target="_blank" rel="noopener noreferrer"><i class="bi bi-instagram"></i> @honexe_interior_studio</a></p>
        </div>
      </div>
      <div class="footer-bottom">
        <p class="mb-0">&copy; 2026 Honexe Interior Studio. All rights reserved.</p>
      </div>
    </div>
  </footer>
{consult_modal()}
{lead_success_modal()}
{wa_float()}
  <script>
    window.HONEXE_LEAD_WA = "{LEAD_WA_NUMBER}";
    window.HONEXE_LEAD_ENDPOINT = "http://localhost:3789/api/lead";
  </script>
  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
  <script src="common.js"></script>
  <script src="form.js"></script>
  <script src="consult.js"></script>
{extra}</body>
</html>
"""


def page_hero(eyebrow, h1, p, photo_class=None, bg_image=None):
    classes = "page-hero"
    shade = ""
    style = ""
    if photo_class or bg_image:
        classes = "page-hero page-hero--photo"
        if photo_class:
            classes += f" {photo_class}"
        shade = '    <div class="page-hero-shade" aria-hidden="true"></div>\n'
        if bg_image:
            style = f' style="--page-hero-bg: url(\'{enc(bg_image)}\')"'
    return f"""  <header class="{classes}"{style}>
{shade}    <div class="container">
      <p class="page-hero-eyebrow">{eyebrow}</p>
      <h1>{h1}</h1>
      <p>{p}</p>
    </div>
  </header>
"""


def write(name, content):
    (ROOT / name).write_text(content, encoding="utf-8")
    print("wrote", name)


def category_images(cat):
    items = []
    files = cat["files"]
    titles = cat.get("titles")
    for i, f in enumerate(files):
        src = f'images/{cat["folder"]}/{f}'
        title = titles[i] if titles and i < len(titles) else f'{cat.get("titles_base", cat["label"])} {i+1}'
        items.append((src, title))
    if cat.get("extra_folder"):
        for i, f in enumerate(cat["extra_files"]):
            src = f'images/{cat["extra_folder"]}/{f}'
            items.append((src, f'{cat.get("titles_base", cat["label"])} {len(items)+1}'))
    if cat["slug"] == "master-bedroom":
        for i, f in enumerate(MODERN_BED):
            items.append((f"images/modern_bedroom/{f}", f"Modern Bedroom {i+1}"))
    return items


def build_category_page(cat):
    imgs = category_images(cat)
    cards = []
    for i, (src, title) in enumerate(imgs):
        delay = (i % 4) + 1
        cards.append(f"""        <div class="col-sm-6 col-lg-4">
          <article class="idea-card reveal reveal-delay-{delay}">
            <button type="button" class="idea-card-media idea-lightbox-trigger" data-index="{i}" aria-label="View {title}">
              <img src="{enc(src)}" alt="{title}" loading="lazy" data-full="{enc(src)}" />
            </button>
            <div class="idea-card-body">
              <h3>{title}</h3>
              <p>{cat["label"]} design by Honexe Interior Studio</p>
              <button type="button" class="btn btn-cta btn-sm idea-cta" data-bs-toggle="modal" data-bs-target="#consultModal" data-idea="{title}">Get Similar Interiors</button>
            </div>
          </article>
        </div>""")
    banner_src = imgs[0][0] if imgs else HERO_BG
    body = page_hero(
        "Design Ideas",
        cat["label"],
        f"Browse {cat['label'].lower()} designs — click any image to view full size.",
        photo_class="page-hero--category",
        bg_image=banner_src,
    ) + f"""
  <section class="section">
    <div class="container">
      <div class="row g-4" id="ideaGallery" data-lightbox-gallery>
{chr(10).join(cards)}
      </div>
      <div class="mt-5 text-center reveal">
        <a href="projects.html" class="btn btn-back">View all projects</a>
      </div>
    </div>
  </section>
  <div class="lightbox" id="ideaLightbox" hidden>
    <div class="lightbox-backdrop" data-lightbox-close></div>
    <button type="button" class="lightbox-close" data-lightbox-close aria-label="Close">&times;</button>
    <button type="button" class="lightbox-nav lightbox-prev" id="ideaLbPrev" aria-label="Previous"><i class="bi bi-chevron-left"></i></button>
    <button type="button" class="lightbox-nav lightbox-next" id="ideaLbNext" aria-label="Next"><i class="bi bi-chevron-right"></i></button>
    <div class="lightbox-content">
      <img src="" alt="" id="ideaLbImage" />
      <div class="lightbox-caption"><span id="ideaLbLabel"></span><span id="ideaLbCounter"></span></div>
    </div>
  </div>
"""
    write(
        f'{cat["slug"]}.html',
        head(f'{cat["label"]} – Honexe Interior Studio', f'{cat["label"]} interior design ideas by Honexe.')
        + nav(f'{cat["slug"]}.html')
        + body
        + footer('  <script src="idea-lightbox.js"></script>\n'),
    )


# ---------- HOME ----------
# Duplicate track for seamless auto-scroll
def home_slide(c):
    return f"""          <a class="home-idea-card marquee-card" href="{c['href']}">
            <div class="home-idea-media"><img src="{enc(c['src'])}" alt="{c['title']}" loading="lazy" /></div>
            <div class="home-idea-body">
              <h3>{c['title']}</h3>
              <p>{c['sub']}</p>
              <span class="link-more">Explore designs →</span>
            </div>
          </a>"""

home_track = "\n".join(home_slide(c) for c in HOME_CARDS)
home_cards_html = f"""      <div class="popular-marquee reveal" id="popularMarquee">
        <div class="marquee-viewport" id="marqueeViewport">
          <div class="marquee-track" id="marqueeTrack">
{home_track}
{home_track}
          </div>
        </div>
        <div class="marquee-controls">
          <button type="button" class="marquee-btn" id="marqueePrev" aria-label="Scroll left"><i class="bi bi-chevron-left"></i></button>
          <button type="button" class="marquee-btn" id="marqueeNext" aria-label="Scroll right"><i class="bi bi-chevron-right"></i></button>
        </div>
      </div>"""

HOME = f"""  <section class="hero hero-photo" id="home" style="--hero-photo: url('{enc(HERO_BG)}')">
    <div class="hero-photo-overlay" aria-hidden="true"></div>
    <div class="container">
      <div class="row align-items-center g-4">
        <div class="col-lg-6">
          <span class="hero-eyebrow">Honexe Interior Studio</span>
          <h1 class="hero-heading">Get hassle-free interior designs with Honexe Interior Studio</h1>
          <p class="hero-sub">We create beautiful Interior &amp; Exterior designs for every corner of your home</p>
          <p class="hero-slogan">“A Good design for every corner”</p>
          <div class="mt-4 d-flex flex-wrap gap-2">
            <a href="projects.html" class="btn btn-cta">View Projects</a>
            <a href="design-ideas.html" class="btn btn-back">Design Ideas</a>
          </div>
        </div>
        <div class="col-lg-5 offset-lg-1">
{lead_form_card("schedule", "Schedule Visit", "Book a free consultation with Honexe", "SUBMIT")}
        </div>
      </div>
    </div>
  </section>

  <section class="section section-alt">
    <div class="container">
      <h2 class="section-title text-center reveal">Popular Design Ideas</h2>
      <p class="section-desc text-center mx-auto reveal reveal-delay-1">Swipe through every room — auto-glides smoothly, or use the arrows anytime.</p>
{home_cards_html}
    </div>
  </section>

  <section class="section" id="testimonials">
    <div class="container">
      <h2 class="section-title reveal">What our customers say</h2>
      <p class="section-desc reveal reveal-delay-1">Real stories from homeowners who designed with Honexe.</p>
      <div class="row g-4">
        <div class="col-md-4">
          <div class="testimonial-card reveal reveal-delay-1">
            <div class="stars">★★★★★</div>
            <span class="quote-mark">“</span>
            <blockquote>Hats off to the entire team at Honexe. They finished ahead of time and every corner looks beautiful.</blockquote>
            <div class="author">Rohit &amp; Shveta</div>
            <div class="location">Hyderabad</div>
          </div>
        </div>
        <div class="col-md-4">
          <div class="testimonial-card reveal reveal-delay-2">
            <div class="stars">★★★★★</div>
            <span class="quote-mark">“</span>
            <blockquote>Our experience with Honexe was wonderful — the designers understood our Interior &amp; Exterior vision.</blockquote>
            <div class="author">Swati &amp; Gaurav</div>
            <div class="location">Vijayawada</div>
          </div>
        </div>
        <div class="col-md-4">
          <div class="testimonial-card reveal reveal-delay-3">
            <div class="stars">★★★★★</div>
            <span class="quote-mark">“</span>
            <blockquote>We reached out to Honexe and they designed the house that we really wanted.</blockquote>
            <div class="author">Puja Bhatia</div>
            <div class="location">Guntur</div>
          </div>
        </div>
      </div>
      <div class="mt-5"><div class="cta-band reveal"><h2>Ready to design every corner?</h2><p>Book a free consultation today.</p><a href="#schedule" class="btn btn-cta">BOOK NOW</a></div></div>
    </div>
  </section>
"""

write(
    "index.html",
    head("Honexe Interior Studio – Home", "Honexe Interior Studio – A Good design for every corner.")
    + nav("index.html")
    + HOME
    + footer('  <script src="carousel.js"></script>\n'),
)

# Design ideas hub – photo tiles
hub_cards = []
for i, c in enumerate(CATEGORIES):
    imgs = category_images(c)
    cover = enc(imgs[0][0]) if imgs else enc(HERO_BG)
    hub_cards.append(f"""        <div class="col-sm-6 col-lg-4 col-xl-3">
          <a class="hub-photo-card reveal reveal-delay-{(i % 4) + 1}" href="{c['slug']}.html">
            <div class="hub-photo-media"><img src="{cover}" alt="{c['label']}" loading="lazy" /></div>
            <div class="hub-photo-body">
              <h3>{c['label']}</h3>
              <span>Explore designs <i class="bi bi-arrow-right"></i></span>
            </div>
          </a>
        </div>""")
DESIGN = page_hero(
    "Inspiration",
    "Design Ideas",
    "Explore kitchens, living rooms, bedrooms and more — styled by Honexe.",
    photo_class="page-hero--ideas",
    bg_image="images/living_room/LIVING  (2).jpg",
) + f"""
  <section class="section">
    <div class="container">
      <div class="row g-4">
{chr(10).join(hub_cards)}
      </div>
      <div class="mt-5 text-center reveal"><a href="projects.html" class="btn btn-cta">Browse full project gallery</a></div>
    </div>
  </section>
"""
write("design-ideas.html", head("Design Ideas – Honexe", "Interior design ideas by room.") + nav("design-ideas.html") + DESIGN + footer())

# Other existing pages (simplified keepers)
OFFER = page_hero(
    "What we offer",
    "Crafted for every corner",
    "Modular kitchens, full-home interiors, renovations and exteriors — designed with warmth and precision.",
    "page-hero--offerings",
) + """
  <section class="section"><div class="container">
    <p class="section-desc text-center mx-auto reveal mb-4">Hover or tap a card to flip and see what’s included.</p>
    <div class="row g-4">
      <div class="col-md-6 col-lg-4">
        <div class="offer-flip reveal" data-offer-card tabindex="0">
          <div class="offer-flip-inner">
            <div class="offer-flip-face offer-flip-front">
              <div class="service-card-icon"><i class="bi bi-grid-1x2"></i></div>
              <h3>Modular Interiors</h3>
              <p class="service-teaser">Kitchen, wardrobe and storage tailored to your space.</p>
              <span class="offer-flip-hint">Hover to flip <i class="bi bi-arrow-repeat"></i></span>
            </div>
            <div class="offer-flip-face offer-flip-back">
              <h3>Modular Interiors</h3>
              <p>Precision-built modules for kitchens, wardrobes and storage — measured to your home, finished in premium materials, and installed with clean edge detailing so every unit feels custom without the wait.</p>
              <ul>
                <li>Space-efficient layouts</li>
                <li>Durable hardware &amp; finishes</li>
                <li>Easy maintenance design</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div class="col-md-6 col-lg-4">
        <div class="offer-flip reveal reveal-delay-1" data-offer-card tabindex="0">
          <div class="offer-flip-inner">
            <div class="offer-flip-face offer-flip-front">
              <div class="service-card-icon"><i class="bi bi-house-heart"></i></div>
              <h3>Full Home Interiors</h3>
              <p class="service-teaser">Every nook and corner, end to end.</p>
              <span class="offer-flip-hint">Hover to flip <i class="bi bi-arrow-repeat"></i></span>
            </div>
            <div class="offer-flip-face offer-flip-back">
              <h3>Full Home Interiors</h3>
              <p>A complete interior journey — concept, materials, project management and styling — so living, dining, bedrooms and utility zones feel cohesive from the entrance to the last corner.</p>
              <ul>
                <li>Unified design language</li>
                <li>Room-by-room planning</li>
                <li>Turn-key coordination</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div class="col-md-6 col-lg-4">
        <div class="offer-flip reveal reveal-delay-2" data-offer-card tabindex="0">
          <div class="offer-flip-inner">
            <div class="offer-flip-face offer-flip-front">
              <div class="service-card-icon"><i class="bi bi-cup-hot"></i></div>
              <h3>Kitchen Design</h3>
              <p class="service-teaser">Smart modular kitchens for how you cook and live.</p>
              <span class="offer-flip-hint">Hover to flip <i class="bi bi-arrow-repeat"></i></span>
            </div>
            <div class="offer-flip-face offer-flip-back">
              <h3>Kitchen Design</h3>
              <p>Work-triangle planning, soft-close storage, thoughtful lighting and appliance zones — kitchens that look elegant and work hard for daily cooking, hosting and clean-up.</p>
              <ul>
                <li>L-shape, island &amp; parallel options</li>
                <li>Smart storage solutions</li>
                <li>Countertop &amp; finish guidance</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div class="col-md-6 col-lg-4">
        <div class="offer-flip reveal" data-offer-card tabindex="0">
          <div class="offer-flip-inner">
            <div class="offer-flip-face offer-flip-front">
              <div class="service-card-icon"><i class="bi bi-lamp"></i></div>
              <h3>Bedroom &amp; Living</h3>
              <p class="service-teaser">Elegant spaces around your lifestyle.</p>
              <span class="offer-flip-hint">Hover to flip <i class="bi bi-arrow-repeat"></i></span>
            </div>
            <div class="offer-flip-face offer-flip-back">
              <h3>Bedroom &amp; Living</h3>
              <p>Calm bedrooms and inviting living rooms with layered lighting, soft textures and furniture concepts that balance comfort, storage and a polished Honexe aesthetic.</p>
              <ul>
                <li>Mood &amp; material boards</li>
                <li>Furniture &amp; layout concepts</li>
                <li>Lighting &amp; accent detailing</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div class="col-md-6 col-lg-4">
        <div class="offer-flip reveal reveal-delay-1" data-offer-card tabindex="0">
          <div class="offer-flip-inner">
            <div class="offer-flip-face offer-flip-front">
              <div class="service-card-icon"><i class="bi bi-tools"></i></div>
              <h3>Renovations</h3>
              <p class="service-teaser">A brand new look with expert renovation.</p>
              <span class="offer-flip-hint">Hover to flip <i class="bi bi-arrow-repeat"></i></span>
            </div>
            <div class="offer-flip-face offer-flip-back">
              <h3>Renovations</h3>
              <p>Refresh dated spaces with planned civil, finishes and décor updates — sequenced carefully so disruption stays minimal while the home transforms into something you’ll love again.</p>
              <ul>
                <li>Assessment &amp; scope clarity</li>
                <li>Phased site execution</li>
                <li>Finish upgrades that last</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div class="col-md-6 col-lg-4">
        <div class="offer-flip reveal reveal-delay-2" data-offer-card tabindex="0">
          <div class="offer-flip-inner">
            <div class="offer-flip-face offer-flip-front">
              <div class="service-card-icon"><i class="bi bi-building"></i></div>
              <h3>Exterior Design</h3>
              <p class="service-teaser">Thoughtful elevation and outdoor styling.</p>
              <span class="offer-flip-hint">Hover to flip <i class="bi bi-arrow-repeat"></i></span>
            </div>
            <div class="offer-flip-face offer-flip-back">
              <h3>Exterior Design</h3>
              <p>Facade composition, material contrast and outdoor character that make a strong first impression — elevations designed to feel modern, warm and timeless for your street presence.</p>
              <ul>
                <li>Elevation concepts</li>
                <li>Material &amp; colour palettes</li>
                <li>Outdoor styling cues</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="mt-5"><div class="cta-band reveal"><h2>Get similar interiors</h2><p>Talk to a Honexe designer today.</p><button type="button" class="btn btn-cta" data-bs-toggle="modal" data-bs-target="#consultModal">BOOK CONSULTATION</button></div></div>
  </div></section>
"""
write("offerings.html", head("Offerings – Honexe", "Our interior offerings.") + nav("offerings.html") + OFFER + footer())

# Projects category cards (cover = first image)
proj_cards = []
proj_data = {}
for i, cat in enumerate(CATEGORIES):
    imgs = category_images(cat)
    cover = enc(imgs[0][0]) if imgs else ""
    proj_data[cat["slug"]] = [{"src": enc(s), "title": t} for s, t in imgs]
    delay = (i % 4) + 1
    proj_cards.append(f"""        <div class="col-sm-6 col-lg-4 col-xl-3">
          <button type="button" class="project-cat-card reveal reveal-delay-{delay}" data-cat="{cat['slug']}" aria-expanded="false">
            <div class="project-cat-media"><img src="{cover}" alt="{cat['label']}" loading="lazy" /></div>
            <div class="project-cat-body">
              <h3>{cat['label']}</h3>
              <p>{len(imgs)} designs</p>
              <span class="project-cat-cta">View photos <i class="bi bi-chevron-down"></i></span>
            </div>
          </button>
        </div>""")

proj_json = json.dumps(proj_data)

PROJ = page_hero(
    "Portfolio",
    "Spaces that inspire",
    "Explore real Honexe projects — kitchens, living rooms, bedrooms and more, curated for you.",
    "page-hero--projects",
) + f"""
  <section class="section"><div class="container">
    <h2 class="section-title text-center reveal">5 easy steps</h2>
    <p class="section-desc text-center mx-auto reveal reveal-delay-1">A clear path from first conversation to moving into your finished home.</p>
    <div class="row g-4 mb-5 steps-row">
      <div class="col-6 col-md">
        <div class="step-item step-item--rich reveal">
          <div class="step-icon" aria-hidden="true"><i class="bi bi-people"></i></div>
          <div class="step-num">1</div>
          <h3>Meet designer</h3>
          <p>Share ideas and get a quote.</p>
        </div>
      </div>
      <div class="col-6 col-md">
        <div class="step-item step-item--rich reveal reveal-delay-1">
          <div class="step-icon" aria-hidden="true"><i class="bi bi-calendar2-check"></i></div>
          <div class="step-num">2</div>
          <h3>Book</h3>
          <p>Confirm scope and booking.</p>
        </div>
      </div>
      <div class="col-6 col-md">
        <div class="step-item step-item--rich reveal reveal-delay-2">
          <div class="step-icon" aria-hidden="true"><i class="bi bi-gear-wide-connected"></i></div>
          <div class="step-num">3</div>
          <h3>Execute</h3>
          <p>Production and site work begin.</p>
        </div>
      </div>
      <div class="col-6 col-md">
        <div class="step-item step-item--rich reveal reveal-delay-3">
          <div class="step-icon" aria-hidden="true"><i class="bi bi-hammer"></i></div>
          <div class="step-num">4</div>
          <h3>Install</h3>
          <p>Watch your home come alive.</p>
        </div>
      </div>
      <div class="col-6 col-md">
        <div class="step-item step-item--rich reveal reveal-delay-4">
          <div class="step-icon" aria-hidden="true"><i class="bi bi-house-check"></i></div>
          <div class="step-num">5</div>
          <h3>Move in</h3>
          <p>Enjoy every corner.</p>
        </div>
      </div>
    </div>
  </div></section>
  <section class="section section-alt" id="projectCategories">
    <div class="container">
      <h2 class="section-title text-center reveal">Project Categories</h2>
      <p class="section-desc text-center mx-auto reveal reveal-delay-1">Tap a card to expand its gallery below — stay on this page.</p>
      <div class="row g-4">
{chr(10).join(proj_cards)}
      </div>
      <div class="project-expand d-none" id="projectExpand">
        <div class="project-expand-bar">
          <h3 id="projectExpandTitle">Category</h3>
          <button type="button" class="btn btn-back btn-sm" id="projectExpandClose">Close</button>
        </div>
        <div class="row g-3" id="projectExpandGrid"></div>
      </div>
    </div>
  </section>
  <div class="lightbox" id="projectLightbox" hidden>
    <div class="lightbox-backdrop" data-lightbox-close></div>
    <button type="button" class="lightbox-close" data-lightbox-close>&times;</button>
    <button type="button" class="lightbox-nav lightbox-prev" id="projLbPrev"><i class="bi bi-chevron-left"></i></button>
    <button type="button" class="lightbox-nav lightbox-next" id="projLbNext"><i class="bi bi-chevron-right"></i></button>
    <div class="lightbox-content"><img src="" alt="" id="projLbImage" /><div class="lightbox-caption"><span id="projLbLabel"></span><span id="projLbCounter"></span></div></div>
  </div>
  <script>window.PROJECT_CATALOG = {proj_json};</script>
"""
write(
    "projects.html",
    head("Projects – Honexe", "Project categories and galleries.")
    + nav("projects.html")
    + PROJ
    + footer('  <script src="projects-expand.js"></script>\n'),
)

VISIT = page_hero(
    "Let’s connect",
    "Visit our studio",
    "Book a consultation or drop by — we’re here to design every corner of your home.",
    "page-hero--visit",
) + f"""
  <section class="section"><div class="container">
    <div class="row justify-content-center">
      <div class="col-lg-8">
        <div class="location-card reveal">
          <h3>Honexe Interior Studio</h3>
          <div class="info-row"><i class="bi bi-geo-alt-fill"></i><div><strong>Address</strong><p><a class="maps-link" href="{MAPS_URL}" target="_blank" rel="noopener noreferrer">{STUDIO_ADDRESS}</a></p></div></div>
          <div class="info-row"><i class="bi bi-clock-fill"></i><div><strong>Hours</strong><p>{STUDIO_HOURS}</p></div></div>
          <div class="info-row"><i class="bi bi-telephone-fill"></i><div><strong>Phone</strong><p><a href="tel:8143432573">8143432573</a> | <a href="tel:9032519554">9032519554</a></p></div></div>
          <div class="info-row"><i class="bi bi-envelope-fill"></i><div><strong>Email</strong><p><a href="mailto:honexeinteriorstudio@gmail.com">honexeinteriorstudio@gmail.com</a></p></div></div>
          <div class="info-row"><i class="bi bi-instagram"></i><div><strong>Instagram</strong><p><a href="{INSTAGRAM_URL}" target="_blank" rel="noopener noreferrer">@honexe_interior_studio</a></p></div></div>
          <div class="visit-actions mt-3">
            <a class="btn btn-cta" href="{MAPS_URL}" target="_blank" rel="noopener noreferrer"><i class="bi bi-map"></i> Open in Google Maps</a>
            <a class="btn btn-back" href="{INSTAGRAM_URL}" target="_blank" rel="noopener noreferrer"><i class="bi bi-instagram"></i> Instagram</a>
          </div>
        </div>
      </div>
    </div>
  </div></section>
"""
write("visit-us.html", head("Visit Us – Honexe", "Contact Honexe.") + nav("visit-us.html") + VISIT + footer())

for name, title, body in [
    ("services.html", "Services", page_hero("End-to-end", "Honexe Services", "Ceiling, paint, plumbing, civil, flooring, electrical.") + """
  <section class="section"><div class="container">
    <span class="service-pill reveal"><i class="bi bi-check-circle-fill"></i> False ceiling</span>
    <span class="service-pill reveal"><i class="bi bi-check-circle-fill"></i> Painting</span>
    <span class="service-pill reveal"><i class="bi bi-check-circle-fill"></i> Plumbing</span>
    <span class="service-pill reveal"><i class="bi bi-check-circle-fill"></i> Civil work</span>
    <span class="service-pill reveal"><i class="bi bi-check-circle-fill"></i> Flooring</span>
    <span class="service-pill reveal"><i class="bi bi-check-circle-fill"></i> Electrical work</span>
    <div class="warranty-box reveal mt-4"><i class="bi bi-shield-check"></i><div><strong>Quality you can trust</strong><p>Durable materials and skilled workmanship.</p></div></div>
  </div></section>"""),
    ("how-it-works.html", "How it works", page_hero("Process", "How it works", "Five clear steps with Honexe.") + """
  <section class="section"><div class="container"><div class="row g-4">
    <div class="col-md"><div class="step-item reveal"><div class="step-num">1</div><h3>Meet</h3><p>Share ideas, get a quote.</p></div></div>
    <div class="col-md"><div class="step-item reveal reveal-delay-1"><div class="step-num">2</div><h3>Book</h3><p>Confirm booking.</p></div></div>
    <div class="col-md"><div class="step-item reveal reveal-delay-2"><div class="step-num">3</div><h3>Execute</h3><p>Site work begins.</p></div></div>
    <div class="col-md"><div class="step-item reveal reveal-delay-3"><div class="step-num">4</div><h3>Install</h3><p>Home comes alive.</p></div></div>
    <div class="col-md"><div class="step-item reveal reveal-delay-4"><div class="step-num">5</div><h3>Move in</h3><p>Enjoy every corner.</p></div></div>
  </div></div></section>"""),
    ("faqs.html", "FAQs", page_hero("Help", "FAQs &amp; Price Guide", "Answers and indicative pricing.") + """
  <section class="section"><div class="container"><div class="accordion" id="faqAccordion">
    <div class="accordion-item reveal"><h3 class="accordion-header"><button class="accordion-button" data-bs-toggle="collapse" data-bs-target="#faq1">Why do I need an interior designer?</button></h3>
    <div id="faq1" class="accordion-collapse collapse show" data-bs-parent="#faqAccordion"><div class="accordion-body">Designers plan layout, materials and finishes so your home works beautifully.</div></div></div>
    <div class="accordion-item reveal"><h3 class="accordion-header"><button class="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#faq2">How much does it cost?</button></h3>
    <div id="faq2" class="accordion-collapse collapse" data-bs-parent="#faqAccordion"><div class="accordion-body">
      <ul class="price-list"><li><span>1 BHK</span><span class="price">From ₹1.99L*</span></li>
      <li><span>2 BHK</span><span class="price">From ₹3.57L*</span></li>
      <li><span>3 BHK</span><span class="price">From ₹4.23L*</span></li>
      <li><span>4 BHK</span><span class="price">From ₹4.81L*</span></li>
      <li><span>Modular Kitchen</span><span class="price">From ₹1.32L*</span></li></ul>
      <p class="small mb-0">*Indicative modular prices for new homes.</p>
    </div></div></div>
  </div></div></section>"""),
]:
    write(name, head(f"{title} – Honexe", title) + nav(name) + body + footer())

for cat in CATEGORIES:
    build_category_page(cat)

print("Done. Categories:", len(CATEGORIES))
