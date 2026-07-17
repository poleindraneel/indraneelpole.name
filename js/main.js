/* Indraneel Pole — portfolio interactions & rendering */
(function () {
  "use strict";
  var D = window.SITE_DATA;
  if (!D) return;

  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var el = function (tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  };
  var esc = function (s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  };
  var isMarathi = function (s) { return /[ऀ-ॿ]/.test(s); };

  /* ---------- date helpers (durations computed from today) ---------- */
  var MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  function parseYM(s) { var p = String(s).split("-"); return { y: +p[0], m: +p[1] }; } // m: 1–12
  function nowYM() { var d = new Date(); return { y: d.getFullYear(), m: d.getMonth() + 1 }; }
  function fmtYM(s) { var t = parseYM(s); return MONTHS[t.m - 1] + " " + t.y; }
  function before(a, b) { return a.y < b.y || (a.y === b.y && a.m < b.m); }
  // Inclusive month count, matching LinkedIn's convention (both endpoints count).
  function monthsInclusive(a, b) { return (b.y - a.y) * 12 + (b.m - a.m) + 1; }
  function durationLabel(months) {
    if (months < 1) months = 1;
    var y = Math.floor(months / 12), m = months % 12, out = [];
    if (y) out.push(y + " yr" + (y > 1 ? "s" : ""));
    if (m) out.push(m + " mo" + (m > 1 ? "s" : ""));
    return out.join(" ") || "1 mo";
  }
  function rolePeriod(r) { return fmtYM(r.start) + " — " + (r.end ? fmtYM(r.end) : "Present"); }
  function orgDuration(org) {
    var earliest = parseYM(org.roles[0].start);
    org.roles.forEach(function (r) { var s = parseYM(r.start); if (before(s, earliest)) earliest = s; });
    var end, ongoing = org.roles.some(function (r) { return !r.end; });
    if (ongoing) { end = nowYM(); }
    else {
      end = parseYM(org.roles[0].end);
      org.roles.forEach(function (r) { var e = parseYM(r.end); if (before(end, e)) end = e; });
    }
    return durationLabel(monthsInclusive(earliest, end));
  }

  /* ---------- NOW strip ---------- */
  var nowList = $("#now-list");
  D.now.forEach(function (t) { nowList.appendChild(el("li", null, esc(t))); });

  /* ---------- Timeline ---------- */
  var tl = $("#timeline");
  D.experience.forEach(function (org) {
    var wrap = el("div", "tl-org reveal");
    var head = el("div", "tl-org__head");
    head.appendChild(el("h3", "tl-org__name", esc(org.org)));
    head.appendChild(el("p", "tl-org__meta", esc(orgDuration(org) + " · " + org.location)));
    wrap.appendChild(head);

    var roles = el("div", "tl-roles");
    org.roles.forEach(function (r) {
      var role = el("div", "tl-role");
      var top = el("div", "tl-role__top");
      top.appendChild(el("span", "tl-role__title", esc(r.title)));
      top.appendChild(el("span", "tl-role__period", esc(rolePeriod(r))));
      role.appendChild(top);
      role.appendChild(el("p", "tl-role__text", esc(r.text)));
      roles.appendChild(role);
    });
    wrap.appendChild(roles);
    tl.appendChild(wrap);
  });

  /* ---------- Research ---------- */
  $("#research-program").textContent = D.research.program;
  $("#research-school").textContent = D.research.school;
  $("#research-text").textContent = D.research.text;
  var themes = $("#research-themes");
  D.research.themes.forEach(function (t) { themes.appendChild(el("li", null, esc(t))); });

  /* ---------- Education ---------- */
  var edu = $("#education");
  D.education.forEach(function (e) {
    var li = el("li");
    li.appendChild(el("span", "edu__degree", esc(e.degree)));
    li.appendChild(el("span", "edu__school", esc(e.school)));
    li.appendChild(el("span", "edu__period", esc(e.period)));
    edu.appendChild(li);
  });

  /* ---------- Certifications ---------- */
  var certs = $("#certifications");
  D.certifications.forEach(function (c) { certs.appendChild(el("li", null, esc(c))); });

  /* ---------- Languages ---------- */
  var langs = $("#languages");
  D.languages.forEach(function (l) {
    var li = el("li");
    li.appendChild(el("span", null, esc(l.name)));
    li.appendChild(el("span", "langs__level", esc(l.level)));
    langs.appendChild(li);
  });

  /* ---------- Skills ---------- */
  var skills = $("#skills");
  D.skills.forEach(function (g) {
    var grp = el("div", "skill-group");
    grp.appendChild(el("h4", null, esc(g.group)));
    var ul = el("ul");
    g.items.forEach(function (i) { ul.appendChild(el("li", null, esc(i))); });
    grp.appendChild(ul);
    skills.appendChild(grp);
  });

  /* ---------- Writing (dual hub) ---------- */
  var panel = $("#panel-writing");
  var moreLink = $("#writing-more");
  var tabs = document.querySelectorAll(".tab");

  function renderTrack(track) {
    var items = D.writing[track] || [];
    panel.innerHTML = "";
    items.forEach(function (a) {
      var mr = track === "marathi";
      var card = el("a", "card");
      card.href = a.url;
      card.target = "_blank";
      card.rel = "noopener";

      var top = el("div", "card__top");
      var src = el("span", "card__source", esc(a.source));
      if (isMarathi(a.source)) src.setAttribute("lang", "mr");
      top.appendChild(src);
      top.appendChild(el("span", "card__date", esc(a.date)));
      card.appendChild(top);

      var title = el("h3", "card__title", esc(a.title));
      if (mr || isMarathi(a.title)) title.setAttribute("lang", "mr");
      card.appendChild(title);

      var ex = el("p", "card__excerpt", esc(a.excerpt));
      if (mr || isMarathi(a.excerpt)) ex.setAttribute("lang", "mr");
      card.appendChild(ex);

      card.appendChild(el("span", "card__link", 'Read <span aria-hidden="true">→</span>'));
      panel.appendChild(card);
    });
  }

  function setTrack(track) {
    tabs.forEach(function (t) {
      var on = t.getAttribute("data-track") === track;
      t.classList.toggle("is-active", on);
      t.setAttribute("aria-selected", on ? "true" : "false");
      if (on) panel.setAttribute("aria-labelledby", t.id);
    });
    // switch the live accent to match the track
    var root = document.documentElement.style;
    if (track === "marathi") {
      root.setProperty("--accent", "var(--saffron)");
      root.setProperty("--accent-soft", "var(--saffron-soft)");
      moreLink.href = D.profile.links.substack;
      moreLink.setAttribute("lang", "mr");
    } else {
      root.setProperty("--accent", "var(--teal)");
      root.setProperty("--accent-soft", "var(--teal-soft)");
      moreLink.href = D.profile.links.medium;
      moreLink.removeAttribute("lang");
    }
    renderTrack(track);
  }

  tabs.forEach(function (t) {
    t.addEventListener("click", function () { setTrack(t.getAttribute("data-track")); });
  });
  setTrack(location.hash === "#mr" ? "marathi" : "tech");

  /* ---------- Speaking ---------- */
  var feat = D.speaking.featured;
  var featWrap = $("#talk-feature");
  featWrap.classList.add("reveal");

  var gallery = el("div", "talk-feature__media");
  feat.images.forEach(function (im) {
    var img = el("img");
    img.src = im.src; img.alt = im.alt; img.loading = "lazy";
    gallery.appendChild(img);
  });
  featWrap.appendChild(gallery);

  var featBody = el("div", "talk-feature__body");
  featBody.appendChild(el("span", "talk__venue", esc(feat.venue)));
  featBody.appendChild(el("h3", "talk-feature__title", esc(feat.title)));
  featBody.appendChild(el("p", "talk__note", esc(feat.note)));
  var featTags = el("ul", "tags");
  (feat.tags || []).forEach(function (t) { featTags.appendChild(el("li", null, esc(t))); });
  featBody.appendChild(featTags);
  featWrap.appendChild(featBody);

  var moreList = $("#talks-more");
  D.speaking.more.forEach(function (s) {
    var li = el("li", "talk-mini");
    li.appendChild(el("span", "talk-mini__venue", esc(s.venue)));
    li.appendChild(el("h4", "talk-mini__title", esc(s.title)));
    li.appendChild(el("p", "talk-mini__note", esc(s.note)));
    moreList.appendChild(li);
  });

  /* ---------- Contact ---------- */
  var email = D.profile.email;
  var emailEl = $("#contact-email");
  emailEl.textContent = email;
  emailEl.href = "mailto:" + email;

  var socials = $("#socials");
  var L = D.profile.links;
  [
    ["LinkedIn", L.linkedin],
    ["Medium", L.medium],
    ["Substack", L.substack],
    ["X / Twitter", L.twitter],
    ["developers.de", L.developersde],
  ].forEach(function (pair) {
    var a = el("a", null, esc(pair[0]));
    a.href = pair[1]; a.target = "_blank"; a.rel = "noopener";
    socials.appendChild(el("li")).appendChild(a);
  });

  /* ---------- Nav: scroll state + mobile toggle ---------- */
  var nav = $("#nav");
  var onScroll = function () { nav.classList.toggle("is-scrolled", window.scrollY > 8); };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  var toggle = $(".nav__toggle");
  var links = $(".nav__links");
  toggle.addEventListener("click", function () {
    var open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
  links.addEventListener("click", function (e) {
    if (e.target.tagName === "A") {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });

  /* ---------- Reveal on scroll ---------- */
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll(".reveal").forEach(function (n) { io.observe(n); });
  } else {
    document.querySelectorAll(".reveal").forEach(function (n) { n.classList.add("is-in"); });
  }
})();
