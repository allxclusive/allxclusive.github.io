/* All Xclusive – website script (geen externe bibliotheken nodig).
   De optredens zelf staan in agenda.js. */

(function () {
  "use strict";

  /* ---------------- Menu op telefoon ---------------- */
  var menuBtn = document.getElementById("menuBtn");
  var sidebar = document.getElementById("sidebar");
  var overlay = document.getElementById("overlay");

  function setMenu(open) {
    sidebar.classList.toggle("open", open);
    overlay.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
  }
  menuBtn.addEventListener("click", function () { setMenu(!sidebar.classList.contains("open")); });
  overlay.addEventListener("click", function () { setMenu(false); });
  sidebar.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () { setMenu(false); });
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });

  /* ---------------- Fotocarrousel ---------------- */
  var carousel = document.getElementById("carousel");
  if (carousel) {
    var track = carousel.querySelector(".carousel-track");

    // Kerstfoto's (data-seizoen="kerst") staan in november en december vooraan,
    // de rest van het jaar achteraan.
    var maand = new Date().getMonth(); // 0 = januari, 10 = november, 11 = december
    if (maand !== 10 && maand !== 11) {
      track.querySelectorAll('img[data-seizoen="kerst"]').forEach(function (img) {
        img.loading = "lazy";
        track.appendChild(img);
      });
      var eerste = track.querySelector("img");
      if (eerste) eerste.loading = "eager";
    }

    var slides = track.querySelectorAll("img");
    var dotsBox = carousel.querySelector(".carousel-dots");
    var current = 0;
    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    slides.forEach(function (_, i) {
      var b = document.createElement("button");
      b.setAttribute("aria-label", "Foto " + (i + 1));
      b.addEventListener("click", function () { go(i); restart(); });
      dotsBox.appendChild(b);
    });
    var dots = dotsBox.querySelectorAll("button");

    function go(i) {
      current = (i + slides.length) % slides.length;
      track.scrollTo({ left: track.clientWidth * current, behavior: reduceMotion ? "auto" : "smooth" });
      mark();
    }
    function mark() {
      dots.forEach(function (d, i) { d.classList.toggle("active", i === current); });
    }
    track.addEventListener("scroll", function () {
      var i = Math.round(track.scrollLeft / track.clientWidth);
      if (i !== current) { current = i; mark(); }
    }, { passive: true });

    carousel.querySelector(".prev").addEventListener("click", function () { go(current - 1); restart(); });
    carousel.querySelector(".next").addEventListener("click", function () { go(current + 1); restart(); });

    var timer = null;
    function restart() {
      clearInterval(timer);
      if (!reduceMotion) timer = setInterval(function () { go(current + 1); }, 6000);
    }
    carousel.addEventListener("mouseenter", function () { clearInterval(timer); });
    carousel.addEventListener("mouseleave", restart);
    mark();
    restart();
  }

  /* ---------------- Agenda ---------------- */
  var AANTAL_RECENT = 3; // zoveel eerdere optredens zijn altijd zichtbaar

  var MAANDEN = ["januari", "februari", "maart", "april", "mei", "juni", "juli",
                 "augustus", "september", "oktober", "november", "december"];
  var DAGEN = ["Zondag", "Maandag", "Dinsdag", "Woensdag", "Donderdag", "Vrijdag", "Zaterdag"];

  function parseDatum(s) {
    var m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(String(s || "").trim());
    if (!m) return null;
    var d = new Date(+m[1], +m[2] - 1, +m[3]);
    return isNaN(d) ? null : d;
  }

  function datumTekst(ev) {
    if (ev.datumTekst) return ev.datumTekst;
    var d = ev._start;
    var t = DAGEN[d.getDay()] + " " + d.getDate() + " " + MAANDEN[d.getMonth()] + " " + d.getFullYear();
    if (ev._eind > ev._start) {
      var e = ev._eind;
      t += " t/m " + DAGEN[e.getDay()].toLowerCase() + " " + e.getDate() + " " + MAANDEN[e.getMonth()];
    }
    return t;
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  // Compacte regel voor eerdere optredens: datum, titel en plaats.
  function maakCompactItem(ev) {
    var card = el("article", "event past");

    var badge = el("div", "event-date");
    badge.appendChild(el("span", "day", ev._start.getDate()));
    badge.appendChild(el("span", "month", MAANDEN[ev._start.getMonth()].slice(0, 3)));
    card.appendChild(badge);

    var body = el("div");
    var titel = el("h4");
    if (ev.link) {
      var a = el("a", null, ev.titel || "Optreden");
      a.href = ev.link;
      a.target = "_blank";
      a.rel = "noopener";
      titel.appendChild(a);
    } else {
      titel.textContent = ev.titel || "Optreden";
    }
    body.appendChild(titel);
    body.appendChild(el("div", "when", datumTekst(ev) + (ev.plaats ? " · " + ev.plaats : "")));
    card.appendChild(body);
    return card;
  }

  function maakItem(ev, past) {
    if (past) return maakCompactItem(ev);
    var card = el("article", "event");

    var badge = el("div", "event-date");
    badge.appendChild(el("span", "day", ev._start.getDate()));
    badge.appendChild(el("span", "month", MAANDEN[ev._start.getMonth()].slice(0, 3)));
    badge.appendChild(el("span", "year", ev._start.getFullYear()));
    card.appendChild(badge);

    var body = el("div");
    body.appendChild(el("h4", null, ev.titel || "Optreden"));
    body.appendChild(el("div", "when", datumTekst(ev)));

    var meta = el("ul", "meta");
    function regel(label, waarde) {
      var li = el("li");
      if (label) { li.appendChild(el("span", "lbl", label + ": ")); }
      li.appendChild(document.createTextNode(waarde));
      meta.appendChild(li);
    }
    if (ev.plaats) regel("Locatie", ev.plaats);
    if (ev.tijd) regel("Tijd", ev.tijd);
    var info = Array.isArray(ev.info) ? ev.info : (ev.info ? [ev.info] : []);
    info.forEach(function (r) { regel(null, r); });
    if (meta.children.length) body.appendChild(meta);

    if (ev.link) {
      var a = el("a", "more", "Meer informatie");
      a.href = ev.link;
      a.target = "_blank";
      a.rel = "noopener";
      body.appendChild(a);
    }
    card.appendChild(body);
    return card;
  }

  function toonAgenda() {
    var komendBox = document.getElementById("agenda-komend");
    var geweestBox = document.getElementById("agenda-geweest");
    if (!komendBox) return;

    if (typeof AGENDA === "undefined" || !Array.isArray(AGENDA)) {
      komendBox.appendChild(el("p", "agenda-empty",
        "De agenda kon niet geladen worden. (Controleer agenda.js op een ontbrekende komma of aanhalingsteken.)"));
      return;
    }

    var vandaag = new Date();
    vandaag.setHours(0, 0, 0, 0);

    var lijst = [];
    AGENDA.forEach(function (ev) {
      if (!ev) return;
      var start = parseDatum(ev.datum);
      if (!start) { console.warn("Agenda: ongeldige datum, overgeslagen:", ev); return; }
      var eind = parseDatum(ev.tot) || start;
      ev._start = start; ev._eind = eind;
      lijst.push(ev);
    });

    var komend = lijst.filter(function (e) { return e._eind >= vandaag; })
                      .sort(function (a, b) { return a._start - b._start; });
    var geweest = lijst.filter(function (e) { return e._eind < vandaag; })
                       .sort(function (a, b) { return b._start - a._start; });

    if (komend.length) {
      komend.forEach(function (ev) { komendBox.appendChild(maakItem(ev, false)); });
    } else {
      var p = el("p", "agenda-empty", "Nieuwe optredens volgen binnenkort! Houd ook onze ");
      var fb = el("a", null, "Facebook");
      fb.href = "https://www.facebook.com/vocalgroupallxclusive";
      fb.target = "_blank";
      fb.rel = "noopener";
      p.appendChild(fb);
      p.appendChild(document.createTextNode(" en "));
      var ig = el("a", null, "Instagram");
      ig.href = "https://www.instagram.com/allxclusive2017/";
      ig.target = "_blank";
      ig.rel = "noopener";
      p.appendChild(ig);
      p.appendChild(document.createTextNode(" in de gaten."));
      komendBox.appendChild(p);
    }

    // Eerdere optredens: de laatste paar altijd zichtbaar,
    // de rest achter een knop, en daarbinnen per jaar inklapbaar.
    geweest.slice(0, AANTAL_RECENT).forEach(function (ev) {
      geweestBox.appendChild(maakItem(ev, true));
    });

    var rest = geweest.slice(AANTAL_RECENT);
    if (rest.length) {
      var archief = el("details", "archive");
      var knop = el("summary", "archive-btn");
      knop.appendChild(el("span", "when-closed", "Toon alle eerdere optredens (" + rest.length + " meer)"));
      knop.appendChild(el("span", "when-open", "Verberg eerdere optredens"));
      archief.appendChild(knop);

      var perJaar = {};
      var jaren = [];
      rest.forEach(function (ev) {
        var j = ev._start.getFullYear();
        if (!perJaar[j]) { perJaar[j] = []; jaren.push(j); }
        perJaar[j].push(ev);
      });
      jaren.forEach(function (j) {
        var blok = el("details", "year-group");
        var kop = el("summary", "past-year");
        kop.appendChild(document.createTextNode(String(j)));
        var n = perJaar[j].length;
        var alBovenaan = geweest.slice(0, AANTAL_RECENT).some(function (e) { return e._start.getFullYear() === j; });
        kop.appendChild(el("span", "count", (alBovenaan ? "nog " : "") + n + (n === 1 ? " optreden" : " optredens")));
        blok.appendChild(kop);
        perJaar[j].forEach(function (ev) { blok.appendChild(maakItem(ev, true)); });
        archief.appendChild(blok);
      });
      geweestBox.appendChild(archief);
    }

    // Eerstvolgend optreden bovenaan de pagina
    var next = document.getElementById("nextShow");
    if (next && komend.length) {
      var ev = komend[0];
      var txt = el("span");
      txt.appendChild(el("small", null, "Eerstvolgend optreden"));
      txt.appendChild(el("strong", null, ev.titel));
      txt.appendChild(el("div", null, datumTekst(ev) + (ev.plaats ? " · " + ev.plaats : "")));
      next.appendChild(txt);
      next.appendChild(el("span", "arrow", "→"));
      next.hidden = false;
    }
  }

  toonAgenda();

  /* ---------------- In de pers ---------------- */
  function toonPers() {
    var lijstBox = document.getElementById("pers-lijst");
    if (!lijstBox) return;
    var sectie = document.getElementById("pers");

    if (typeof PERS === "undefined" || !Array.isArray(PERS)) {
      lijstBox.appendChild(el("p", "agenda-empty",
        "De artikelen konden niet geladen worden. (Controleer pers.js op een ontbrekende komma of aanhalingsteken.)"));
      return;
    }

    var lijst = PERS.filter(function (a) { return a && a.titel && a.link; });
    lijst.forEach(function (a) { a._datum = parseDatum(a.datum); });
    lijst.sort(function (a, b) { return (b._datum || 0) - (a._datum || 0); });

    // Geen artikelen? Dan sectie en menu-item verbergen.
    if (!lijst.length) {
      sectie.hidden = true;
      var menuItem = document.querySelector('.sidebar a[href="#pers"]');
      if (menuItem) menuItem.parentNode.hidden = true;
      return;
    }

    lijst.forEach(function (a) {
      var kaart = el("article", "press-card" + (a.foto ? " has-photo" : ""));

      if (a.foto) {
        var fotoLink = el("a", "press-photo");
        fotoLink.href = a.link;
        fotoLink.target = "_blank";
        fotoLink.rel = "noopener";
        fotoLink.setAttribute("aria-label", "Lees het artikel: " + a.titel);
        var img = el("img");
        img.src = a.foto;
        img.alt = "";
        img.loading = "lazy";
        fotoLink.appendChild(img);
        kaart.appendChild(fotoLink);
      }

      var tekst = el("div", "press-body");
      var kop = el("div", "press-source");
      kop.appendChild(el("span", "press-badge", a.bron || "Artikel"));
      if (a._datum) {
        kop.appendChild(el("span", "press-date",
          a._datum.getDate() + " " + MAANDEN[a._datum.getMonth()] + " " + a._datum.getFullYear()));
      }
      tekst.appendChild(kop);
      tekst.appendChild(el("h4", null, a.titel));
      if (a.samenvatting) tekst.appendChild(el("p", null, a.samenvatting));
      var knop = el("a", "more", "Lees het artikel ↗");
      knop.href = a.link;
      knop.target = "_blank";
      knop.rel = "noopener";
      tekst.appendChild(knop);
      kaart.appendChild(tekst);
      lijstBox.appendChild(kaart);
    });
  }

  toonPers();
})();
