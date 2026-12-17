/* =====================================================================
   app.js — renders content from window.SITE_CONFIG and powers the
   calculator, range filters, FAQ accordion and mobile navigation.
   You shouldn't need to edit this file to rebrand the template.
   ===================================================================== */
(function () {
  "use strict";

  var C = window.SITE_CONFIG || {};
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  function get(path) {
    return path.split(".").reduce(function (o, k) { return o && o[k] !== undefined ? o[k] : undefined; }, C);
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  var brand = C.brand || {}, contact = C.contact || {}, features = C.features || {};

  /* ---------------- Theme ---------------- */
  function applyTheme() {
    var t = C.theme || {}, r = document.documentElement.style;
    var map = {
      espresso: "--espresso", espressoSoft: "--espresso-soft", linen: "--linen", linenDeep: "--linen-deep",
      brass: "--brass", brassDark: "--brass-dark", brassLight: "--brass-light", muted: "--muted",
      fontHeading: "--font-heading", fontBody: "--font-body"
    };
    Object.keys(map).forEach(function (k) { if (t[k]) r.setProperty(map[k], t[k]); });
  }

  /* ---------------- Simple text / link bindings ---------------- */
  function bindText() {
    $$("[data-bind]").forEach(function (el) {
      var v = get(el.getAttribute("data-bind"));
      if (v !== undefined) el.textContent = v;
    });
    if (contact.phoneTel) $$("[data-phone-link]").forEach(function (a) { a.href = "tel:" + contact.phoneTel; });
    if (contact.email) $$("[data-email-link]").forEach(function (a) { a.href = "mailto:" + contact.email; });
    var waBase = "https://wa.me/" + (contact.whatsappNumber || "");
    var greet = "Hi " + (brand.shortName || brand.name || "") + ", I'd like to book a free home measure.";
    ["#footer-wa", "#sb-wa"].forEach(function (s) { var a = $(s); if (a) a.href = waBase + "?text=" + encodeURIComponent(greet); });
    $("#year").textContent = new Date().getFullYear();
  }

  /* ---------------- Feature switches ---------------- */
  function applyFeatures() {
    $$("[data-feature]").forEach(function (el) {
      var f = el.getAttribute("data-feature");
      if (features[f] === false) el.hidden = true;
    });
    // Hide nav links that point at hidden sections
    $$(".nav a").forEach(function (a) {
      var target = $(a.getAttribute("href"));
      if (target && target.hidden) a.hidden = true;
    });
  }

  /* ---------------- Preview banner ---------------- */
  function renderPreview() {
    var b = $("#preview-banner"), p = C.preview || {};
    if (!b) return;
    if (p.show === false) { b.hidden = true; var fp = $("#footer-preview"); if (fp) fp.hidden = true; return; }
    b.textContent = p.text || "WINJO Digital Template Preview — example data only.";
  }

  /* ---------------- SVG floor patterns (no images needed) ---------------- */
  var uid = 0;
  function shade(hex, amt) {
    var h = String(hex || "#B08A5E").replace("#", "");
    if (h.length === 3) h = h.split("").map(function (c) { return c + c; }).join("");
    var n = parseInt(h, 16), r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    var f = function (v) { return Math.max(0, Math.min(255, Math.round(amt < 0 ? v * (1 + amt) : v + (255 - v) * amt))); };
    return "#" + [f(r), f(g), f(b)].map(function (v) { return ("0" + v.toString(16)).slice(-2); }).join("");
  }
  // Deterministic pseudo random so patterns look the same on every load
  function rng(seed) { var s = seed || 7; return function () { s = (s * 9301 + 49297) % 233280; return s / 233280; }; }

  function patternMarkup(id, type, colour) {
    var c0 = colour, c1 = shade(colour, -0.08), c2 = shade(colour, 0.08), c3 = shade(colour, -0.18), line = shade(colour, -0.28);
    var rand = rng(id.length * 17 + 3);
    var tones = [c0, c1, c2, shade(colour, 0.04), shade(colour, -0.04)];
    var body = "", w = 240, h = 180, i, j;

    if (type === "herringbone") {
      // Draw rotated planks on a diagonal grid
      var L = 44, W = 11, parts = [];
      for (var y = -80; y < h + 80; y += W) {
        for (var x = -80; x < w + 80; x += W) {
          var k = Math.round((x + y) / W);
          var horiz = ((Math.round(x / W) + Math.round(y / W)) % 2) === 0;
        }
      }
      // Simpler, robust herringbone: rows of V shapes made of two rectangles
      parts = [];
      var pw = 14, pl = 56;
      var step = pw * Math.SQRT2;
      for (j = -4; j < 14; j++) {
        for (i = -4; i < 12; i++) {
          var bx = i * pl * Math.SQRT2 / 1 + (j % 2) * (pl * Math.SQRT2 / 2);
          var by = j * pw * Math.SQRT2;
          var t = tones[Math.floor(rand() * tones.length)];
          parts.push('<rect x="' + bx.toFixed(1) + '" y="' + by.toFixed(1) + '" width="' + pl + '" height="' + pw + '" fill="' + t + '" stroke="' + line + '" stroke-width=".6" transform="rotate(45 ' + bx.toFixed(1) + ' ' + by.toFixed(1) + ')"/>');
          var bx2 = bx, by2 = by + pw * Math.SQRT2;
          var t2 = tones[Math.floor(rand() * tones.length)];
          parts.push('<rect x="' + bx2.toFixed(1) + '" y="' + by2.toFixed(1) + '" width="' + pl + '" height="' + pw + '" fill="' + t2 + '" stroke="' + line + '" stroke-width=".6" transform="rotate(-45 ' + bx2.toFixed(1) + ' ' + by2.toFixed(1) + ')"/>');
        }
      }
      body = '<rect width="' + w + '" height="' + h + '" fill="' + c0 + '"/>' + parts.join("");
    } else if (type === "plank" || type === "plank-wide") {
      var ph = type === "plank-wide" ? 36 : 24, pl2 = type === "plank-wide" ? 150 : 110, rows = [];
      rows.push('<rect width="' + w + '" height="' + h + '" fill="' + c0 + '"/>');
      for (j = 0, y = 0; y < h; j++, y += ph) {
        var off = -((j * 47) % pl2);
        for (x = off; x < w; x += pl2) {
          var tt = tones[Math.floor(rand() * tones.length)];
          rows.push('<rect x="' + x + '" y="' + y + '" width="' + pl2 + '" height="' + ph + '" fill="' + tt + '" stroke="' + line + '" stroke-width=".7"/>');
          // subtle grain lines
          for (var g = 1; g < 3; g++) {
            var gy = y + (ph * g) / 3 + (rand() - .5) * 3;
            rows.push('<path d="M' + x + ' ' + gy.toFixed(1) + ' Q ' + (x + pl2 / 2) + ' ' + (gy + (rand() - .5) * 3).toFixed(1) + ' ' + (x + pl2) + ' ' + gy.toFixed(1) + '" stroke="' + shade(colour, -0.14) + '" stroke-width=".5" fill="none" opacity=".55"/>');
          }
        }
      }
      body = rows.join("");
    } else if (type === "carpet") {
      var dots = ['<rect width="' + w + '" height="' + h + '" fill="' + c0 + '"/>'];
      for (i = 0; i < 2600; i++) {
        var dx = rand() * w, dy = rand() * h, dark = rand() > .5;
        dots.push('<circle cx="' + dx.toFixed(1) + '" cy="' + dy.toFixed(1) + '" r="' + (0.5 + rand() * .7).toFixed(2) + '" fill="' + (dark ? shade(colour, -0.22) : shade(colour, 0.2)) + '" opacity=".55"/>');
      }
      body = dots.join("");
    } else if (type === "tile" || type === "marble") {
      var ts = 60, tiles = ['<rect width="' + w + '" height="' + h + '" fill="' + line + '"/>'];
      for (y = 0; y < h; y += ts) {
        for (x = 0; x < w; x += ts) {
          var tc = tones[Math.floor(rand() * tones.length)];
          tiles.push('<rect x="' + (x + 1.5) + '" y="' + (y + 1.5) + '" width="' + (ts - 3) + '" height="' + (ts - 3) + '" fill="' + tc + '"/>');
          if (type === "marble") {
            for (var m = 0; m < 3; m++) {
              var sx = x + rand() * ts, sy = y + rand() * ts;
              tiles.push('<path d="M' + sx.toFixed(1) + ' ' + sy.toFixed(1) + ' q 12 ' + ((rand() - .5) * 20).toFixed(1) + ' 26 ' + ((rand() - .5) * 16).toFixed(1) + ' t 28 ' + ((rand() - .5) * 18).toFixed(1) + '" stroke="' + shade(colour, -0.16) + '" stroke-width="' + (0.5 + rand()).toFixed(2) + '" fill="none" opacity=".45"/>');
            }
          } else {
            for (m = 0; m < 18; m++) {
              tiles.push('<circle cx="' + (x + rand() * ts).toFixed(1) + '" cy="' + (y + rand() * ts).toFixed(1) + '" r="' + (0.6 + rand() * 1.6).toFixed(2) + '" fill="' + (rand() > .5 ? shade(colour, -0.12) : shade(colour, 0.12)) + '" opacity=".5"/>');
            }
          }
        }
      }
      body = tiles.join("");
    } else {
      body = '<rect width="' + w + '" height="' + h + '" fill="' + c0 + '"/>';
    }
    return '<pattern id="' + id + '" patternUnits="userSpaceOnUse" width="' + w + '" height="' + h + '">' + body + '</pattern>';
  }

  function swatchSVG(type, colour, cls) {
    var id = "pat-" + (++uid);
    return '<svg class="' + (cls || "") + '" viewBox="0 0 240 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">' +
      '<defs>' + patternMarkup(id, type, colour) + '</defs>' +
      '<rect width="240" height="180" fill="url(#' + id + ')"/></svg>';
  }

  /* ---------------- Photos ---------------- */
  function renderImages() {
    var I = C.images || {};
    var hero = $("#hero-image");
    if (hero && I.hero && I.hero.src) {
      hero.src = I.hero.src;
      if (I.hero.alt) hero.alt = I.hero.alt;
      var lab = $(".hero-photo .sample-label");
      if (lab && I.hero.label) lab.innerHTML = "<span>" + esc(I.hero.label) + "</span><strong>" + esc(I.hero.caption || "") + "</strong>";
    }
    var g = $("#gallery-grid");
    if (g && I.gallery && I.gallery.length) {
      g.innerHTML = I.gallery.map(function (im) {
        return '<figure class="gallery-item"><img src="' + esc(im.src) + '" alt="' + esc(im.alt || "") + '">' +
          (im.caption ? "<figcaption>" + esc(im.caption) + "</figcaption>" : "") + "</figure>";
      }).join("");
    }
  }

  function renderHeroPatterns() {
    var defs = $("#hero-patterns");
    if (!defs) return;
    var items = (C.ranges && C.ranges.items) || [];
    var find = function (name, fallbackType, fallbackColour) {
      var it = items.filter(function (x) { return x.name === name; })[0];
      return it ? { type: it.pattern, colour: it.colours[0] } : { type: fallbackType, colour: fallbackColour };
    };
    var floor = find("Classic Oak Herringbone", "herringbone", "#B98A55");
    var s1 = find("Walnut Engineered", "plank-wide", "#5E3F2B");
    var s2 = find("Coastal Oak", "plank", "#C9A579");
    var s3 = find("Ivory Marble Porcelain", "marble", "#E8E3DB");
    defs.innerHTML =
      patternMarkup("floor-hero", floor.type, floor.colour) +
      patternMarkup("sw-hero-1", s1.type, s1.colour) +
      patternMarkup("sw-hero-2", s2.type, s2.colour) +
      patternMarkup("sw-hero-3", s3.type, s3.colour);
  }

  /* ---------------- Hero ---------------- */
  function renderHero() {
    var h = C.hero || {};
    if (h.eyebrow) $("#hero-eyebrow").textContent = h.eyebrow;
    if (h.headline) $("#hero-headline").textContent = h.headline;
    if (h.headlineAccent) $("#hero-accent").textContent = h.headlineAccent;
    if (h.sub) $("#hero-sub").textContent = h.sub;
    if (h.primaryCta) $("#hero-primary").textContent = h.primaryCta;
    if (h.secondaryCta) $("#hero-secondary").textContent = h.secondaryCta;
    if (h.points) $("#hero-points").innerHTML = h.points.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("");
  }

  /* ---------------- Trust bar ---------------- */
  var ICONS = {
    measure: '<path d="M3 8h18v8H3z"/><path d="M7 8v3M11 8v4M15 8v3M19 8v4"/>',
    samples: '<rect x="4" y="4" width="10" height="16" rx="1.5"/><path d="M14 6.5 19 8l-3 12-3-.8"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 12 9 5 9-5"/><path d="m3 16 9 5 9-5"/>',
    shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>'
  };
  function renderTrust() {
    var g = $("#trust-grid");
    if (!g || !C.trust) return;
    g.innerHTML = C.trust.map(function (t) {
      return '<div class="trust-item"><span class="trust-icon"><svg viewBox="0 0 24 24" aria-hidden="true">' + (ICONS[t.icon] || ICONS.shield) + '</svg></span>' +
        '<div><strong>' + esc(t.title) + '</strong><span>' + esc(t.text) + '</span></div></div>';
    }).join("");
  }

  /* ---------------- Range explorer ---------------- */
  function renderRanges() {
    var R = C.ranges || {}, tabs = $("#range-tabs"), grid = $("#range-grid");
    if (!tabs || !grid || !R.items) return;
    var filters = R.filters || [{ id: "all", label: "All" }];
    var labelFor = {};
    filters.forEach(function (f) { labelFor[f.id] = f.label; });
    tabs.innerHTML = filters.map(function (f, i) {
      return '<button type="button" class="tab" role="tab" id="tab-' + esc(f.id) + '" data-filter="' + esc(f.id) + '" aria-selected="' + (i === 0) + '" aria-controls="range-grid" tabindex="' + (i === 0 ? 0 : -1) + '">' + esc(f.label) + "</button>";
    }).join("");

    function draw(filter) {
      var list = R.items.filter(function (it) { return filter === "all" || it.category === filter; });
      grid.innerHTML = list.map(function (it) {
        var chips = (it.colours || []).map(function (c) { return '<span class="chip" style="background:' + esc(c) + '"></span>'; }).join("");
        return '<article class="range-card"><div class="range-swatch">' + swatchSVG(it.pattern, (it.colours || [])[0]) + '</div>' +
          '<div class="range-body"><span class="range-type">' + esc(it.type) + '</span><h3>' + esc(it.name) + '</h3>' +
          '<div class="range-meta"><span>' + esc(it.finish) + '</span><span class="chips" aria-label="Available tones">' + chips + '</span></div>' +
          '<a class="range-link" href="#calculator" data-pick-type="' + esc(it.category) + '">See this as a sample →</a></div></article>';
      }).join("") || '<p>No ranges in this category yet.</p>';
      grid.setAttribute("aria-labelledby", "tab-" + filter);
    }
    function select(btn) {
      $$(".tab", tabs).forEach(function (t) { var on = t === btn; t.setAttribute("aria-selected", on); t.tabIndex = on ? 0 : -1; });
      draw(btn.getAttribute("data-filter"));
    }
    tabs.addEventListener("click", function (e) { var b = e.target.closest(".tab"); if (b) select(b); });
    tabs.addEventListener("keydown", function (e) {
      var all = $$(".tab", tabs), idx = all.indexOf(document.activeElement);
      if (idx < 0) return;
      var n = e.key === "ArrowRight" ? idx + 1 : e.key === "ArrowLeft" ? idx - 1 : e.key === "Home" ? 0 : e.key === "End" ? all.length - 1 : -1;
      if (n < 0 && n !== 0) return;
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft" && e.key !== "Home" && e.key !== "End") return;
      e.preventDefault();
      n = (n + all.length) % all.length;
      all[n].focus(); select(all[n]);
    });
    draw("all");
  }

  /* ---------------- Process / why / reviews / areas / faq ---------------- */
  function renderProcess() {
    var g = $("#process-grid");
    if (!g || !C.process) return;
    g.innerHTML = C.process.map(function (p, i) {
      return '<li><span class="process-num">0' + (i + 1) + '</span><h3>' + esc(p.title) + '</h3><p>' + esc(p.text) + '</p></li>';
    }).join("");
  }
  function renderWhy() {
    var g = $("#why-list");
    if (!g || !C.whyUs) return;
    g.innerHTML = C.whyUs.map(function (w) { return '<div class="why-item"><h3>' + esc(w.title) + '</h3><p>' + esc(w.text) + '</p></div>'; }).join("");
  }
  function renderReviews() {
    var g = $("#reviews-grid");
    if (!g || !C.reviews) return;
    g.innerHTML = C.reviews.map(function (r) {
      return '<figure class="review"><div class="stars" aria-label="Example 5 star review">★★★★★</div><blockquote>“' + esc(r.quote) + '”</blockquote>' +
        '<figcaption><strong>' + esc(r.name) + '</strong> · ' + esc(r.place) + '</figcaption></figure>';
    }).join("");
  }
  function renderAreas() {
    var g = $("#areas-list");
    if (!g || !C.areas) return;
    g.innerHTML = C.areas.map(function (a) { return "<li>" + esc(a) + "</li>"; }).join("");
  }
  function renderFaq() {
    var g = $("#faq-list");
    if (!g || !C.faqs) return;
    g.innerHTML = C.faqs.map(function (f, i) {
      return '<div class="faq-item"><h3><button type="button" class="faq-q" aria-expanded="false" aria-controls="faq-a-' + i + '" id="faq-q-' + i + '"><span>' + esc(f.q) + '</span><span class="faq-icon" aria-hidden="true"></span></button></h3>' +
        '<div class="faq-a" id="faq-a-' + i + '" role="region" aria-labelledby="faq-q-' + i + '" hidden><p>' + esc(f.a) + '</p></div></div>';
    }).join("");
    g.addEventListener("click", function (e) {
      var b = e.target.closest(".faq-q");
      if (!b) return;
      var open = b.getAttribute("aria-expanded") === "true";
      b.setAttribute("aria-expanded", String(!open));
      $("#" + b.getAttribute("aria-controls")).hidden = open;
    });
  }
  function renderFooter() {
    var f = C.footer || {};
    if (f.blurb) $("#footer-blurb").textContent = f.blurb;
    if (f.credit) $("#footer-credit").textContent = f.credit;
  }

  /* ---------------- SEO ---------------- */
  function applySeo() {
    var s = C.seo || {};
    if (s.title) document.title = s.title;
    var md = $('meta[name="description"]');
    if (md && s.description) md.setAttribute("content", s.description);
    var canon = $('link[rel="canonical"]');
    if (canon && brand.url) canon.href = brand.url.replace(/\/?$/, "/");

    var biz = {
      "@context": "https://schema.org",
      "@type": "HomeAndConstructionBusiness",
      "name": brand.name,
      "description": s.description,
      "url": brand.url,
      "telephone": contact.phoneTel,
      "email": contact.email,
      "priceRange": s.priceRange,
      "address": { "@type": "PostalAddress", "addressLocality": contact.locality, "addressRegion": contact.region, "addressCountry": contact.country || "GB" },
      "areaServed": (C.areas || []).map(function (a) { return { "@type": "City", "name": a }; }),
      "makesOffer": ((C.ranges && C.ranges.items) || []).map(function (it) { return it.type; }).filter(function (v, i, arr) { return arr.indexOf(v) === i; }).map(function (t) {
        return { "@type": "Offer", "itemOffered": { "@type": "Service", "name": t + " supply and fit" } };
      })
    };
    var faq = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": (C.faqs || []).map(function (f) { return { "@type": "Question", "name": f.q, "acceptedAnswer": { "@type": "Answer", "text": f.a } }; })
    };
    var b = $("#ld-business"), q = $("#ld-faq");
    if (b && brand.name) b.textContent = JSON.stringify(biz);
    if (q && C.faqs) q.textContent = JSON.stringify(faq);
  }

  /* ---------------- Calculator ---------------- */
  function initCalculator() {
    var form = $("#calc-form");
    if (!form || features.calculator === false) return;
    var K = C.calculator || {};
    var waste = typeof K.wastagePercent === "number" ? K.wastagePercent : 10;
    var state = { step: 1, length: null, width: null, floor: null, prep: null, ufh: false };
    var lenEl = $("#room-length"), widEl = $("#room-width");
    $("#wastage-label").textContent = "+ " + waste + "% wastage";
    if (K.underfloorHeatingLabel) $("#ufh-label").textContent = K.underfloorHeatingLabel;

    var fmt = function (n) { return n.toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " m²"; };

    function readDims() {
      var l = parseFloat(lenEl.value), w = parseFloat(widEl.value);
      state.length = isFinite(l) && l > 0 && l <= 100 ? l : null;
      state.width = isFinite(w) && w > 0 && w <= 100 ? w : null;
      var ok = state.length !== null && state.width !== null;
      if (ok) {
        var base = state.length * state.width, extra = base * waste / 100;
        $("#area-base").textContent = fmt(base);
        $("#area-waste").textContent = fmt(extra);
        $("#area-total").textContent = fmt(base + extra);
      } else {
        $("#area-base").textContent = $("#area-waste").textContent = $("#area-total").textContent = "— m²";
      }
      return ok;
    }
    lenEl.addEventListener("input", readDims);
    widEl.addEventListener("input", readDims);

    // Flooring choices
    var fc = $("#floor-choices");
    fc.innerHTML = (K.flooringTypes || []).map(function (t) {
      return '<button type="button" class="choice" role="radio" aria-checked="false" data-id="' + esc(t.id) + '"><span class="choice-swatch">' + swatchSVG(t.pattern, t.colour) + '</span><span><strong>' + esc(t.name) + '</strong><small>' + esc(t.note) + '</small></span></button>';
    }).join("");
    var pc = $("#prep-choices");
    pc.innerHTML = (K.subfloorOptions || []).map(function (t) {
      return '<button type="button" class="choice" role="radio" aria-checked="false" data-id="' + esc(t.id) + '"><span class="choice-dot" aria-hidden="true"></span><span><strong>' + esc(t.name) + '</strong><small>' + esc(t.note) + '</small></span></button>';
    }).join("");

    function pick(group, id, key) {
      $$(".choice", group).forEach(function (c) { c.setAttribute("aria-checked", String(c.getAttribute("data-id") === id)); });
      state[key] = id;
    }
    fc.addEventListener("click", function (e) { var b = e.target.closest(".choice"); if (b) { pick(fc, b.getAttribute("data-id"), "floor"); hideErr(2); } });
    pc.addEventListener("click", function (e) { var b = e.target.closest(".choice"); if (b) { pick(pc, b.getAttribute("data-id"), "prep"); hideErr(3); } });
    $("#ufh").addEventListener("change", function (e) { state.ufh = e.target.checked; });

    // Keyboard support for radio groups
    [fc, pc].forEach(function (group) {
      group.addEventListener("keydown", function (e) {
        if (!/^Arrow(Left|Right|Up|Down)$/.test(e.key)) return;
        var items = $$(".choice", group), i = items.indexOf(document.activeElement);
        if (i < 0) return;
        e.preventDefault();
        var n = (i + (e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length;
        items[n].focus(); items[n].click();
      });
    });

    // Range card "See this as a sample" preselects a matching flooring type
    var catMap = { lvt: "click-spc", herringbone: "herringbone-lvt", wood: "engineered-wood", carpet: "carpet", tiling: "porcelain" };
    document.addEventListener("click", function (e) {
      var a = e.target.closest("[data-pick-type]");
      if (!a) return;
      var id = catMap[a.getAttribute("data-pick-type")];
      if (id && $('.choice[data-id="' + id + '"]', fc)) pick(fc, id, "floor");
    });

    function nameOf(list, id) { var x = (list || []).filter(function (t) { return t.id === id; })[0]; return x ? x.name : "—"; }
    function summaryHTML() {
      var base = (state.length || 0) * (state.width || 0);
      var rows = [
        ["Room size", state.length && state.width ? state.length + " m × " + state.width + " m" : "—"],
        ["Room area", fmt(base)],
        ["Estimated to order (incl. " + waste + "% wastage)", fmt(base * (1 + waste / 100))],
        ["Flooring", nameOf(K.flooringTypes, state.floor)],
        ["Subfloor", nameOf(K.subfloorOptions, state.prep)],
        ["Underfloor heating", state.ufh ? "Yes" : "No"]
      ];
      return "<dl>" + rows.map(function (r) { return "<dt>" + esc(r[0]) + "</dt><dd>" + esc(r[1]) + "</dd>"; }).join("") + "</dl>";
    }
    function summaryText() {
      var base = (state.length || 0) * (state.width || 0);
      var lines = [
        "Free home measure request — " + (brand.name || ""),
        "Name: " + ($("#c-name").value.trim() || "—"),
        "Phone: " + ($("#c-phone").value.trim() || "—"),
        "Postcode: " + ($("#c-postcode").value.trim().toUpperCase() || "—"),
        "Room size: " + (state.length || "—") + " m × " + (state.width || "—") + " m (" + base.toFixed(2) + " m²)",
        "Estimated to order incl. " + waste + "% wastage: " + (base * (1 + waste / 100)).toFixed(2) + " m²",
        "Flooring: " + nameOf(K.flooringTypes, state.floor),
        "Subfloor: " + nameOf(K.subfloorOptions, state.prep),
        "Underfloor heating: " + (state.ufh ? "Yes" : "No")
      ];
      var day = $("#c-day").value.trim(), notes = $("#c-notes").value.trim();
      if (day) lines.push("Preferred day: " + day);
      if (notes) lines.push("Notes: " + notes);
      return lines.join("\n");
    }
    function waHref() { return "https://wa.me/" + (contact.whatsappNumber || "") + "?text=" + encodeURIComponent(summaryText()); }
    function updateWa() { $("#wa-send").href = waHref(); $("#wa-done").href = waHref(); }
    ["#c-name", "#c-phone", "#c-postcode", "#c-day", "#c-notes"].forEach(function (s) {
      $(s).addEventListener("input", function (e) { updateWa(); if (e.target.value.trim()) e.target.setAttribute("aria-invalid", "false"); });
    });
    [lenEl, widEl].forEach(function (el) { el.addEventListener("input", function () { if (el.value.trim()) el.setAttribute("aria-invalid", "false"); }); });

    function showErr(n, msg) { var e = $("#err-" + n); e.textContent = msg; e.hidden = false; }
    function hideErr(n) { var e = $("#err-" + n); if (e) e.hidden = true; }

    function validate(n) {
      if (n === 1) {
        var ok = readDims();
        lenEl.setAttribute("aria-invalid", String(state.length === null));
        widEl.setAttribute("aria-invalid", String(state.width === null));
        if (!ok) { showErr(1, "Please enter the room length and width in metres (for example 4.2)."); return false; }
      }
      if (n === 2 && !state.floor) { showErr(2, "Please choose a flooring type. If you're not sure, pick the closest and we'll advise at the visit."); return false; }
      if (n === 3 && !state.prep) { showErr(3, "Please choose a subfloor option — “Not sure” is fine."); return false; }
      if (n === 4) {
        var missing = ["#c-name", "#c-phone", "#c-postcode"].filter(function (s) {
          var el = $(s), bad = !el.value.trim();
          el.setAttribute("aria-invalid", String(bad));
          return bad;
        });
        var phone = $("#c-phone").value.replace(/[^\d]/g, "");
        if (!missing.length && phone.length < 10) { $("#c-phone").setAttribute("aria-invalid", "true"); showErr(4, "Please enter a valid phone number."); return false; }
        if (missing.length) { showErr(4, "Please add your name, phone number and postcode."); $(missing[0]).focus(); return false; }
      }
      hideErr(n);
      return true;
    }

    function go(step) {
      state.step = step;
      $$(".calc-panel", form).forEach(function (p) { p.classList.toggle("is-active", p.getAttribute("data-panel") === String(step)); });
      $$(".calc-steps li").forEach(function (li) {
        var s = +li.getAttribute("data-step");
        li.classList.toggle("is-active", s === step);
        li.classList.toggle("is-done", step === "done" || s < step);
        if (s === step) li.setAttribute("aria-current", "step"); else li.removeAttribute("aria-current");
      });
      if (step === 4) { $("#calc-summary").innerHTML = summaryHTML(); updateWa(); }
      var panel = $('.calc-panel[data-panel="' + step + '"]', form);
      var focusTarget = step === "done" ? panel : $("input, .choice", panel);
      if (focusTarget) focusTarget.focus({ preventScroll: true });
      var top = $("#calculator").getBoundingClientRect().top;
      if (top < 0 || top > window.innerHeight * 0.5) $("#calculator").scrollIntoView({ behavior: "smooth", block: "start" });
    }

    form.addEventListener("click", function (e) {
      if (e.target.closest("[data-next]")) { if (validate(state.step)) go(state.step + 1); }
      if (e.target.closest("[data-prev]")) { go(state.step - 1); }
    });
    function leadPayload() {
      var base = (state.length || 0) * (state.width || 0);
      return {
        name: $("#c-name").value.trim(),
        phone: $("#c-phone").value.trim(),
        postcode: $("#c-postcode").value.trim().toUpperCase(),
        preferredDay: $("#c-day").value.trim(),
        notes: $("#c-notes").value.trim(),
        roomLength: state.length,
        roomWidth: state.width,
        roomArea: Math.round(base * 100) / 100,
        estimatedOrder: Math.round(base * (1 + waste / 100) * 100) / 100,
        wastagePercent: waste,
        flooring: nameOf(K.flooringTypes, state.floor),
        subfloor: nameOf(K.subfloorOptions, state.prep),
        underfloorHeating: state.ufh,
        business: brand.name || "",
        page: location.href,
        _hp: $("#c-hp") ? $("#c-hp").value : ""
      };
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (state.step !== 4) return;
      if (!validate(4)) return;
      var btn = $('[data-panel="4"] button[type="submit"]', form);
      var first = $("#c-name").value.trim().split(" ")[0];
      btn.disabled = true;
      btn.textContent = "Sending\u2026";
      var endpoint = (C.enquiry && C.enquiry.endpoint) || "/api/enquiry";
      fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(leadPayload())
      }).then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok && j.ok !== false, body: j }; });
      }).catch(function () {
        return { ok: false, body: {} };
      }).then(function (res) {
        btn.disabled = false;
        btn.textContent = "Request Free Home Measure";
        $("#done-summary").innerHTML = summaryHTML();
        var done = $('[data-panel="done"] h3', form);
        if (res.ok) {
          done.textContent = "Thank you \u2014 your request has been received";
          $("#done-text").textContent = res.body.mode === "demo"
            ? "Thanks, " + first + ". This is a template preview in demo mode, so the request was checked but no email was sent. Once the email settings are added, requests like this arrive in the business inbox. You can also send the summary on WhatsApp."
            : "Thanks, " + first + ". We'll be in touch shortly to arrange your free home measure. If you'd like a faster reply, send the summary on WhatsApp or give us a call.";
        } else {
          done.textContent = "Sorry \u2014 we couldn't send your request";
          $("#done-text").textContent = (res.body && res.body.error ? res.body.error + " " : "") + "Please try again, or send your summary on WhatsApp or call us using the buttons below.";
        }
        updateWa();
        go("done");
      });
    });
    $("#wa-send").addEventListener("click", function (e) {
      if (!validate(1) || !validate(2) || !validate(3) || !validate(4)) { e.preventDefault(); return; }
      updateWa();
    });
    $("#calc-restart").addEventListener("click", function () {
      form.reset();
      state = { step: 1, length: null, width: null, floor: null, prep: null, ufh: false };
      $$(".choice", form).forEach(function (c) { c.setAttribute("aria-checked", "false"); });
      readDims();
      go(1);
    });
  }

  /* ---------------- Navigation ---------------- */
  function initNav() {
    var t = $("#nav-toggle"), nav = $("#nav");
    if (!t || !nav) return;
    t.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      t.setAttribute("aria-expanded", String(open));
      t.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") { nav.classList.remove("is-open"); t.setAttribute("aria-expanded", "false"); }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) { nav.classList.remove("is-open"); t.setAttribute("aria-expanded", "false"); t.focus(); }
    });
  }

  function initSticky() {
    if (features.stickyBar !== false && $("#sticky-bar")) document.body.classList.add("has-sticky");
  }

  /* ---------------- Boot ---------------- */
  applyTheme();
  bindText();
  renderPreview();
  renderHero();
  renderImages();
  renderHeroPatterns();
  renderTrust();
  renderRanges();
  renderProcess();
  renderWhy();
  renderReviews();
  renderAreas();
  renderFaq();
  renderFooter();
  applyFeatures();
  applySeo();
  initCalculator();
  initNav();
  initSticky();
})();
