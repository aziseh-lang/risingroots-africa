/* RisingRoots Africa: shared site script (no dependencies) */
(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.remove("no-js");
  root.classList.add("js");

  var lang = (root.getAttribute("lang") || "en").toLowerCase();
  var isFr = lang.indexOf("fr") === 0;

  /* Interface text. Add French strings here when the French site is built. */
  var UI = {
    en: {
      tba: "Date to be announced",
      tbaShort: "TBA",
      noUpcoming: "Our next Rise Session will be announced soon. Join our WhatsApp community to hear first.",
      types: { "rise-session": "Rise Session", gathering: "Community gathering", outreach: "Outreach", launch: "Program launch" },
      placeholder: "PLACEHOLDER",
      linkPending: "[PLACEHOLDER: link to be added]"
    },
    fr: {
      tba: "Date à confirmer",
      tbaShort: "À venir",
      noUpcoming: "[PLACEHOLDER: texte en français]",
      types: { "rise-session": "Rise Session", gathering: "Rencontre communautaire", outreach: "Sensibilisation", launch: "Lancement" },
      placeholder: "PLACEHOLDER",
      linkPending: "[PLACEHOLDER: lien à ajouter]"
    }
  };
  var t = isFr ? UI.fr : UI.en;

  /* ---------- Mobile navigation ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    var setOpen = function (open) {
      toggle.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("is-open", open);
    };
    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        setOpen(false);
        toggle.focus();
      }
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setOpen(false);
    });
  }

  /* ---------- Footer year ---------- */
  var year = document.querySelectorAll("[data-year]");
  for (var y = 0; y < year.length; y++) year[y].textContent = String(new Date().getFullYear());

  /* ---------- Events ---------- */
  function parseDate(s) {
    if (!s) return null;
    var p = s.split("-");
    if (p.length !== 3) return null;
    var d = new Date(+p[0], +p[1] - 1, +p[2]);
    return isNaN(d.getTime()) ? null : d;
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  /* Text starting with [PLACEHOLDER is shown with the yellow review marker */
  function textNode(tag, cls, text) {
    var n = el(tag, cls);
    if (/^\s*\[PLACEHOLDER/i.test(text)) n.appendChild(el("span", "ph", text));
    else n.textContent = text;
    return n;
  }

  function field(ev, key) {
    if (isFr && ev.fr && ev.fr[key]) return ev.fr[key];
    return ev[key] || "";
  }

  function renderEvent(ev, isPast, showImage) {
    var d = parseDate(ev.date);
    var li = el("li", "event" + (isPast ? " event--past" : "") + (d ? "" : " event--tbc") + (showImage && ev.image ? " event--with-image" : ""));

    var badge = el("div", "event__date");
    if (d) {
      badge.appendChild(el("span", "event__day", String(d.getDate())));
      badge.appendChild(el("span", "event__month", d.toLocaleDateString(lang, { month: "short" })));
      badge.appendChild(el("span", "event__year", String(d.getFullYear())));
    } else {
      badge.appendChild(el("span", "event__month", t.tbaShort));
    }
    li.appendChild(badge);

    var body = el("div", "event__body");
    var typeLine = el("span", "event__type", t.types[ev.type] || "");
    if (ev.placeholder) {
      typeLine.appendChild(document.createTextNode(" "));
      typeLine.appendChild(el("span", "ph", t.placeholder));
    }
    body.appendChild(typeLine);
    body.appendChild(el("h4", null, field(ev, "title")));

    var meta = el("ul", "event__meta");
    var dateText = field(ev, "when") || (d
      ? d.toLocaleDateString(lang, { weekday: "short", day: "numeric", month: "long", year: "numeric" })
      : t.tba);
    [dateText, field(ev, "time"), field(ev, "format"), field(ev, "location"), field(ev, "audience")]
      .filter(Boolean)
      .forEach(function (m) { meta.appendChild(el("li", null, m)); });
    body.appendChild(meta);

    var desc = field(ev, "description");
    if (desc) body.appendChild(textNode("p", "event__desc", desc));

    if (!isPast) {
      if (ev.link && /^(https?:|mailto:)/i.test(ev.link)) {
        var a = el("a", "event__link", field(ev, "linkLabel") || "Learn more");
        a.href = ev.link;
        if (/^https?:/i.test(ev.link)) { a.target = "_blank"; a.rel = "noopener"; }
        body.appendChild(a);
      } else if (ev.linkPlaceholder) {
        var p = el("p", "event__link-row");
        var pa = el("a", "event__link", field(ev, "linkLabel") || "Learn more");
        pa.href = "#";
        pa.setAttribute("data-placeholder", "");
        p.appendChild(pa);
        p.appendChild(document.createTextNode(" "));
        p.appendChild(el("span", "ph", t.linkPending));
        body.appendChild(p);
      }
    }

    if (showImage && ev.image) {
      var fig = el("div", "event__image");
      var img = el("img");
      img.src = ev.image;
      img.alt = field(ev, "imageAlt") || "";
      img.loading = "lazy";
      fig.appendChild(img);
      body.appendChild(fig);
    }
    li.appendChild(body);
    return li;
  }

  var events = Array.isArray(window.RRA_EVENTS) ? window.RRA_EVENTS : [];
  var today = new Date();
  today.setHours(0, 0, 0, 0);

  var upcoming = events
    .filter(function (e) { var d = parseDate(e.date); return !d || d >= today; })
    .sort(function (a, b) {
      var da = parseDate(a.date), db = parseDate(b.date);
      if (!da) return 1;
      if (!db) return -1;
      return da - db;
    });
  var past = events
    .filter(function (e) { var d = parseDate(e.date); return d && d < today; })
    .sort(function (a, b) { return parseDate(b.date) - parseDate(a.date); });

  var targets = document.querySelectorAll("[data-events]");
  for (var i = 0; i < targets.length; i++) {
    var target = targets[i];
    var which = target.getAttribute("data-events");
    var limit = parseInt(target.getAttribute("data-limit"), 10) || 99;
    var list = (which === "past" ? past : upcoming).slice(0, limit);
    target.textContent = "";

    if (!list.length) {
      if (which === "past") {
        var group = target.closest(".events-group");
        if (group) group.hidden = true;
      } else {
        target.appendChild(el("li", "events-empty", t.noUpcoming));
      }
      continue;
    }
    var showImages = target.hasAttribute("data-images");
    for (var j = 0; j < list.length; j++) target.appendChild(renderEvent(list[j], which === "past", showImages));
  }
  /* ---------- Contact form ----------
     If the form has a data-endpoint (for example a Formspree address), it is
     sent there. With no endpoint it opens the visitor's email app with the
     message filled in, so it works before any form service is set up. */
  var form = document.querySelector("[data-contact-form]");
  if (form) {
    var status = form.querySelector(".form-status");
    var topic = form.elements.topic;
    var wanted = new URLSearchParams(window.location.search).get("topic");
    if (topic && wanted) {
      for (var o = 0; o < topic.options.length; o++) {
        if (topic.options[o].value === wanted) { topic.selectedIndex = o; break; }
      }
    }
    var show = function (kind, msg) {
      status.hidden = false;
      status.className = "form-status form-status--" + kind;
      status.textContent = msg;
    };
    var setInvalid = function (field, bad) {
      if (bad) field.setAttribute("aria-invalid", "true");
      else field.removeAttribute("aria-invalid");
    };
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (form.elements.website && form.elements.website.value) return; /* honeypot */
      var name = form.elements.name, email = form.elements.email, message = form.elements.message;
      var okName = name.value.trim().length > 0;
      var okEmail = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.value.trim());
      var okMsg = message.value.trim().length > 0;
      setInvalid(name, !okName); setInvalid(email, !okEmail); setInvalid(message, !okMsg);
      if (!(okName && okEmail && okMsg)) {
        show("error", "Please add your name, a valid email address and a message.");
        (!okName ? name : !okEmail ? email : message).focus();
        return;
      }
      var endpoint = form.getAttribute("data-endpoint");
      var subject = "Website message: " + (topic ? topic.value : "General");
      var body = message.value.trim() + "\n\nFrom: " + name.value.trim() + " (" + email.value.trim() + ")";
      if (!endpoint) {
        window.location.href = "mailto:" + form.getAttribute("data-mailto") +
          "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
        show("ok", "Your email app should open with your message ready to send. If it does not, write to " + form.getAttribute("data-mailto") + ".");
        return;
      }
      var btn = form.querySelector("button[type=submit]");
      btn.disabled = true;
      show("ok", "Sending...");
      fetch(endpoint, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(form) })
        .then(function (r) {
          if (!r.ok) throw new Error("bad response");
          form.reset();
          show("ok", "Thank you. Your message has been sent and we will reply as soon as we can.");
        })
        .catch(function () {
          show("error", "We could not send your message. Please email " + form.getAttribute("data-mailto") + " instead.");
        })
        .then(function () { btn.disabled = false; });
    });
  }
  /* ---------- Google Forms feed ----------
     Fills every [data-forms-list] with the open forms from the Drive folder.
     Shows [data-forms-show] areas and hides [data-forms-fallback] areas when
     at least one form exists. Uses textContent only, and accepts only Google
     Forms addresses. If anything fails, the page keeps its normal content. */
  var feed = window.RRA_FORMS_FEED;
  var lists = document.querySelectorAll("[data-forms-list]");
  if (feed && lists.length) {
    var CACHE_KEY = "rra_forms_v1", CACHE_MS = 5 * 60 * 1000;
    var isGoogleForm = function (u) {
      return typeof u === "string" && /^https:\/\/(docs\.google\.com\/forms\/|forms\.gle\/)/.test(u);
    };
    var paint = function (forms) {
      if (!forms.length) return;
      for (var a = 0; a < lists.length; a++) {
        var ul = lists[a];
        ul.textContent = "";
        forms.forEach(function (f) {
          var li = el("li", "form-item");
          var link = el("a", "btn btn--accent", f.title);
          link.href = f.url;
          link.target = "_blank";
          link.rel = "noopener";
          li.appendChild(link);
          if (f.description) li.appendChild(el("p", null, f.description));
          ul.appendChild(li);
        });
      }
      document.querySelectorAll("[data-forms-show]").forEach(function (n) { n.hidden = false; });
      document.querySelectorAll("[data-forms-fallback]").forEach(function (n) { n.hidden = true; });
    };
    var clean = function (d) {
      var list = d && Array.isArray(d.forms) ? d.forms : [];
      return list.filter(function (f) { return f && typeof f.title === "string" && f.title && isGoogleForm(f.url); }).slice(0, 12);
    };
    var cached = null;
    try { cached = JSON.parse(sessionStorage.getItem(CACHE_KEY) || "null"); } catch (e) { cached = null; }
    if (cached && Date.now() - cached.at < CACHE_MS) {
      paint(clean({ forms: cached.forms }));
    } else {
      fetch(feed, { headers: { Accept: "application/json" } })
        .then(function (r) { if (!r.ok) throw new Error("bad response"); return r.json(); })
        .then(function (d) {
          var forms = clean(d);
          try { sessionStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), forms: forms })); } catch (e) {}
          paint(forms);
        })
        .catch(function () { if (cached) paint(clean({ forms: cached.forms })); });
    }
  }
})();
