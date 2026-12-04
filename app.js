/* ============================================================================
   GOLDING EVENTI — app.js
   Rende tutti i contenuti da data.js. Nessun testo fisso qui: si modifica tutto
   in data.js. Logica: link contatti, indicatore ufficio (Europe/Rome),
   form preventivo -> WhatsApp, mappa, JSON-LD.
   ========================================================================== */
(function () {
  "use strict";
  var D = window.DATA;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var el = function (t, c, h) { var e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; };

  /* ---------- helpers contatti ---------- */
  function telHref() { return "tel:+" + String(D.contact.whatsapp).replace(/\D/g, ""); }
  function waUrl(text) {
    return "https://wa.me/" + String(D.contact.whatsapp).replace(/\D/g, "") +
      (text ? "?text=" + encodeURIComponent(text) : "");
  }
  var waDefault = "Ciao Golding, vorrei informazioni per un evento.";

  /* ---------- HERO ---------- */
  $("#heroGroup").textContent = D.brand.group || "";
  $("#heroHook").textContent = D.brand.hook || "";
  $("#heroPlace").textContent = "Villa con piscina per ricevimenti · " + D.contact.city + " (" + D.contact.province + ")";
  $("#heroCall").href = telHref();

  /* ---------- ICONE (SVG a tratto, coerenti) ---------- */
  var S = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">';
  var ICONS = {
    pool: S + '<path d="M3 14.5c1.6 0 1.6-1.2 3.2-1.2s1.6 1.2 3.3 1.2 1.6-1.2 3.2-1.2 1.6 1.2 3.3 1.2 1.6-1.2 2-1.2"/><path d="M3 18.5c1.6 0 1.6-1.2 3.2-1.2s1.6 1.2 3.3 1.2 1.6-1.2 3.2-1.2 1.6 1.2 3.3 1.2 1.6-1.2 2-1.2"/><path d="M8 11V5.2A1.7 1.7 0 0 1 11.3 5M14.5 11V5.2A1.7 1.7 0 0 1 17.8 5"/></svg>',
    lights: S + '<path d="M3 5c4 3 14 3 18 0"/><path d="M6.2 6.1 6 9M10.2 7 10 10M14 7l-.2 3M18 6.1 17.8 9"/><circle cx="6" cy="10.4" r="1.2"/><circle cx="10" cy="11.3" r="1.2"/><circle cx="14" cy="11.3" r="1.2"/><circle cx="18" cy="10.4" r="1.2"/></svg>',
    night: S + '<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z"/><path d="M16.5 4.5l.5 1.3 1.3.5-1.3.5-.5 1.3-.5-1.3L14.7 6l1.3-.5Z"/></svg>',
    chef: S + '<path d="M4 18.5h16"/><path d="M5 15.5a7 7 0 0 1 14 0Z"/><path d="M12 8.5V6.3"/><circle cx="12" cy="5" r="1.1"/></svg>',
  };
  function svgIco(name) { var w = el("span", "ico-svg"); w.innerHTML = ICONS[name] || ICONS.pool; return w; }

  /* ---------- EVENTI (lista editoriale) ---------- */
  (function () {
    var g = $("#eventsGrid");
    D.eventTypes.forEach(function (ev, i) {
      var c = el("article", "event-card reveal");
      c.appendChild(el("span", "ev-num", ("0" + (i + 1)).slice(-2)));
      var body = el("div", "ev-body");
      body.appendChild(el("h3", null, ev.label));
      body.appendChild(el("p", null, ev.desc));
      c.appendChild(body);
      g.appendChild(c);
    });
  })();

  /* ---------- PISCINA (spaces) ---------- */
  (function () {
    var ul = $("#poolPoints");
    D.spaces.forEach(function (s) {
      var li = el("li", "reveal");
      var ic = el("span", "pp-ico"); ic.appendChild(svgIco(s.icon));
      li.appendChild(ic);
      var box = el("div");
      box.appendChild(el("strong", null, s.title));
      box.appendChild(el("span", "t", s.text));
      li.appendChild(box);
      ul.appendChild(li);
    });
  })();

  /* ---------- BANQUETING ---------- */
  (function () {
    $("#banquetingIntro").textContent = D.banquetingIntro;
    var g = $("#menuGrid");
    D.banqueting.forEach(function (cat) {
      var c = el("article", "menu-card reveal");
      var h = el("h3", null, cat.category);
      if (cat.note) h.appendChild(el("span", "m-note", cat.note));
      c.appendChild(h);
      var ul = el("ul");
      cat.items.forEach(function (it) { ul.appendChild(el("li", null, it)); });
      c.appendChild(ul);
      g.appendChild(c);
    });
  })();

  /* ---------- GALLERY ---------- */
  (function () {
    var g = $("#galleryGrid");
    D.gallery.forEach(function (im) {
      var fig = el("figure", "reveal" + (im.feat ? " feat" : ""));
      var img = el("img");
      img.src = im.src; img.alt = im.alt; img.loading = "lazy"; img.decoding = "async";
      img.width = im.w; img.height = im.h;
      fig.appendChild(img);
      g.appendChild(fig);
    });
  })();

  /* ---------- FORM: opzioni tipo evento ---------- */
  (function () {
    var sel = $("#qf-tipo");
    D.eventTypes.forEach(function (ev) {
      var o = el("option"); o.value = ev.label; o.textContent = ev.label; sel.appendChild(o);
    });
    var o = el("option"); o.value = "Altro"; o.textContent = "Altro"; sel.appendChild(o);
  })();

  /* ---------- CONTATTI ---------- */
  (function () {
    var addr = D.contact.address + ", " + D.contact.cap + " " + D.contact.city + " (" + D.contact.province + ")";
    $("#ciAddress").textContent = addr + " — " + D.contact.areaNote;
    var ph = $("#ciPhone"); ph.textContent = D.contact.phoneDisplay; ph.href = telHref();
    $("#ciWhatsapp").href = waUrl(waDefault);
    var em = $("#ciEmail"); em.textContent = D.contact.email; em.href = "mailto:" + D.contact.email;
    $("#footGroup").textContent = D.brand.group || "";
    $("#footerAddr").textContent = addr;

    // social
    var cs = $("#contactSocial");
    if (D.social.instagram) { var a = el("a", null, "Instagram"); a.href = "https://instagram.com/" + D.social.instagram; a.target = "_blank"; a.rel = "noopener"; cs.appendChild(a); }
    if (D.social.facebook) { var f = el("a", null, "Facebook"); f.href = "https://facebook.com/" + D.social.facebook; f.target = "_blank"; f.rel = "noopener"; cs.appendChild(f); }
    if (D.social.tiktok) { var t = el("a", null, "TikTok"); t.href = "https://tiktok.com/@" + D.social.tiktok; t.target = "_blank"; t.rel = "noopener"; cs.appendChild(t); }

    // mappa keyless
    $("#mapFrame").src = "https://maps.google.com/maps?q=" + encodeURIComponent(D.contact.mapQuery) + "&z=15&output=embed";
  })();

  /* ---------- STICKY BAR ---------- */
  $("#sbCall").href = telHref();
  $("#sbWhatsapp").href = waUrl(waDefault);

  /* ---------- ORARI UFFICIO (Europe/Rome) ---------- */
  function romeNow() {
    var parts = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Rome", hour12: false,
      weekday: "short", hour: "2-digit", minute: "2-digit"
    }).formatToParts(new Date());
    var map = {}, wd = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    parts.forEach(function (p) { map[p.type] = p.value; });
    return { dow: wd[map.weekday], min: (+map.hour) * 60 + (+map.minute) };
  }
  function toMin(hhmm) { var a = hhmm.split(":"); return (+a[0]) * 60 + (+a[1]); }
  function isOfficeOpen() {
    var now = romeNow(), ranges = (D.hours.office && D.hours.office[now.dow]) || [];
    for (var i = 0; i < ranges.length; i++) {
      var s = toMin(ranges[i][0]), e = toMin(ranges[i][1]);
      if (e > s) { if (now.min >= s && now.min < e) return true; }        // normale
      else { if (now.min >= s || now.min < e) return true; }              // oltre mezzanotte
    }
    return false;
  }
  (function () {
    var open = isOfficeOpen();
    var dot = $("#statusDot"), txt = $("#statusText"), hrs = $("#ciHours");
    if (open) {
      dot.className = "dot open";
      txt.textContent = "Ufficio aperto — ti rispondiamo subito";
    } else {
      dot.className = "dot closed";
      txt.textContent = "Su appuntamento — scrivici su WhatsApp";
    }
    hrs.textContent = (open ? "Ufficio aperto ora. " : "") + (D.hours.appointmentNote || "Visite su appuntamento.");
  })();

  /* ---------- FORM PREVENTIVO -> WHATSAPP ---------- */
  (function () {
    var form = $("#quoteForm"), confirm = $("#formConfirm");

    // blocca date passate (ora di Roma)
    var r = romeNow();
    var today = new Date();
    var isoRome = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Rome", year: "numeric", month: "2-digit", day: "2-digit" }).format(today);
    $("#qf-data").min = isoRome;

    function setErr(id, msg) {
      var field = $("#" + id).closest(".field");
      var small = field.querySelector('.err[data-for="' + id + '"]');
      if (msg) { field.classList.add("invalid"); if (small) small.textContent = msg; }
      else { field.classList.remove("invalid"); if (small) small.textContent = ""; }
      return !msg;
    }

    function validate() {
      var ok = true;
      var nome = $("#qf-nome").value.trim();
      var tipo = $("#qf-tipo").value;
      var inv = $("#qf-invitati").value;
      var data = $("#qf-data").value;
      var tel = $("#qf-tel").value.trim();

      ok &= setErr("qf-nome", nome.length >= 2 ? "" : "Inserisci il tuo nome e cognome.");
      ok &= setErr("qf-tipo", tipo ? "" : "Scegli il tipo di evento.");

      var n = parseInt(inv, 10);
      if (!inv || isNaN(n)) ok &= setErr("qf-invitati", "Indica il numero di invitati.");
      else if (n < 10 || n > 500) ok &= setErr("qf-invitati", "Da 10 a 500 invitati.");
      else ok &= setErr("qf-invitati", "");

      if (!data) ok &= setErr("qf-data", "Scegli la data dell'evento.");
      else if (data < isoRome) ok &= setErr("qf-data", "La data non può essere nel passato.");
      else ok &= setErr("qf-data", "");

      var digits = tel.replace(/\D/g, "");
      ok &= setErr("qf-tel", digits.length >= 8 ? "" : "Inserisci un numero di telefono valido.");

      return !!ok;
    }

    // togli errore mentre si corregge
    ["qf-nome", "qf-tipo", "qf-invitati", "qf-data", "qf-tel"].forEach(function (id) {
      var n = $("#" + id);
      n.addEventListener("input", function () { if (n.closest(".field").classList.contains("invalid")) validate(); });
      n.addEventListener("change", function () { if (n.closest(".field").classList.contains("invalid")) validate(); });
    });

    function fmtDate(iso) { var a = iso.split("-"); return a[2] + "/" + a[1] + "/" + a[0]; }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!validate()) {
        var firstBad = form.querySelector(".field.invalid");
        if (firstBad) firstBad.scrollIntoView({ behavior: "smooth", block: "center" });
        return;
      }
      var nome = $("#qf-nome").value.trim();
      var tipo = $("#qf-tipo").value;
      var inv = $("#qf-invitati").value;
      var data = fmtDate($("#qf-data").value);
      var tel = $("#qf-tel").value.trim();
      var note = $("#qf-note").value.trim();

      var msg = "Ciao Golding, vorrei richiedere un preventivo.\n" +
        "• Nome: " + nome + "\n" +
        "• Evento: " + tipo + "\n" +
        "• Invitati: " + inv + "\n" +
        "• Data: " + data + "\n" +
        "• Telefono: " + tel +
        (note ? "\n• Note: " + note : "");

      window.open(waUrl(msg), "_blank");

      confirm.hidden = false;
      confirm.textContent = "Ti stiamo aprendo WhatsApp — premi invio per inviare la richiesta. " +
        "Ti ricontatteremo con un preventivo personalizzato. (La prenotazione non è ancora confermata.)";
      confirm.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  })();

  /* ---------- MENU MOBILE ---------- */
  (function () {
    var btn = $("#navToggle");
    var menu = el("nav", "mobile-menu");
    menu.setAttribute("aria-label", "Menu");
    ["Eventi|#eventi", "La piscina|#piscina", "Banqueting|#banqueting", "Gallery|#gallery", "Chi siamo|#about", "Contatti|#contatti", "Preventivo|#preventivo|cta"]
      .forEach(function (s) {
        var p = s.split("|"); var a = el("a", p[2] === "cta" ? "nav-cta" : null, p[0]); a.href = p[1]; menu.appendChild(a);
      });
    document.body.appendChild(menu);
    function close() { menu.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); btn.setAttribute("aria-label", "Apri menu"); document.body.style.overflow = ""; }
    btn.addEventListener("click", function () {
      var open = !menu.classList.contains("open");
      menu.classList.toggle("open", open);
      btn.setAttribute("aria-expanded", String(open));
      btn.setAttribute("aria-label", open ? "Chiudi menu" : "Apri menu");
      document.body.style.overflow = open ? "hidden" : "";
    });
    menu.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", close); });
  })();

  /* ---------- HEADER SOLID ON SCROLL ---------- */
  (function () {
    var h = $(".site-header");
    function onScroll() { h.classList.toggle("solid", window.scrollY > 40); }
    onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
  })();

  /* ---------- REVEAL ON SCROLL ---------- */
  (function () {
    var els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("in"); }); return; }
    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: .12, rootMargin: "0px 0px -8% 0px" });
    els.forEach(function (e) { io.observe(e); });
  })();

  /* ---------- JSON-LD (da data.js) ---------- */
  (function () {
    var days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    var ohs = [];
    Object.keys(D.hours.office).forEach(function (k) {
      (D.hours.office[k] || []).forEach(function (r) {
        ohs.push({ "@type": "OpeningHoursSpecification", "dayOfWeek": days[+k], "opens": r[0], "closes": r[1] });
      });
    });
    var ld = {
      "@context": "https://schema.org",
      "@type": "Restaurant",
      "name": "Golding Eventi",
      "description": D.seo.description,
      "image": D.seo.url + "assets/img/og-golding.jpg",
      "url": D.seo.url,
      "telephone": "+" + String(D.contact.whatsapp).replace(/\D/g, ""),
      "priceRange": D.seo.priceRange,
      "servesCuisine": D.seo.cuisine,
      "address": {
        "@type": "PostalAddress",
        "streetAddress": D.contact.address,
        "addressLocality": D.contact.city,
        "addressRegion": D.contact.province,
        "postalCode": D.contact.cap,
        "addressCountry": "IT"
      },
      "geo": { "@type": "GeoCoordinates", "latitude": D.contact.geo.lat, "longitude": D.contact.geo.lng },
      "openingHoursSpecification": ohs,
      "amenityFeature": [
        { "@type": "LocationFeatureSpecification", "name": "Piscina", "value": true },
        { "@type": "LocationFeatureSpecification", "name": "Spazi esterni per cerimonie", "value": true },
        { "@type": "LocationFeatureSpecification", "name": "Banqueting interno", "value": true }
      ]
    };
    var sameAs = [];
    if (D.social.instagram) sameAs.push("https://instagram.com/" + D.social.instagram);
    if (D.social.facebook) sameAs.push("https://facebook.com/" + D.social.facebook);
    if (sameAs.length) ld.sameAs = sameAs;

    var s = document.createElement("script");
    s.type = "application/ld+json";
    s.textContent = JSON.stringify(ld);
    document.head.appendChild(s);
  })();

})();
