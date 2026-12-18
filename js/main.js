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

  /* ---------- HALO — current PhD project (static + live GitHub milestones) ---------- */
  (function () {
    var P = D.research.project;
    var host = document.getElementById("halo");
    if (!P || !host) return;
    host.classList.add("reveal");

    var head = el("div", "halo__head");
    head.appendChild(el("span", "halo__eyebrow", "Current PhD project"));
    var nameEl = el("h3", "halo__name");
    nameEl.appendChild(el("span", "halo__abbr", esc(P.name)));
    nameEl.appendChild(el("span", "halo__full", esc(P.fullName)));
    head.appendChild(nameEl);
    head.appendChild(el("p", "halo__desc", esc(P.tagline)));
    var tags = el("ul", "tags halo__tags");
    P.highlights.forEach(function (h) { tags.appendChild(el("li", null, esc(h))); });
    head.appendChild(tags);
    var repo = el("a", "halo__repo");
    repo.href = P.repo; repo.target = "_blank"; repo.rel = "noopener";
    repo.innerHTML =
      '<svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true">' +
      '<path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>' +
      '<span>View on GitHub</span>';
    head.appendChild(repo);

    var road = el("div", "halo__roadmap");
    var rhead = el("div", "halo__roadmap-head");
    rhead.appendChild(el("span", "found-title", "Roadmap"));
    var liveEl = el("span", "halo__live");
    rhead.appendChild(liveEl);
    road.appendChild(rhead);
    var ol = el("ol", "halo-tl");
    road.appendChild(ol);

    host.appendChild(head);
    host.appendChild(road);

    function statusLabel(s) { return s === "done" ? "Done" : s === "active" ? "In progress" : "Planned"; }

    function renderMilestones(list, isLive) {
      ol.innerHTML = "";
      list.forEach(function (m) {
        var li = el("li", "halo-ms halo-ms--" + m.status);
        var top = el("div", "halo-ms__top");
        top.appendChild(el("span", "halo-ms__phase", esc(m.phase)));
        top.appendChild(el("span", "halo-ms__status", statusLabel(m.status)));
        li.appendChild(top);
        li.appendChild(el("h4", "halo-ms__title", esc(m.title)));
        if (m.detail) li.appendChild(el("p", "halo-ms__detail", esc(m.detail)));
        var meta = el("div", "halo-ms__meta");
        if (m.due) meta.appendChild(el("span", null, "Target " + esc(m.due)));
        if (m.progress) meta.appendChild(el("span", "halo-ms__prog", esc(m.progress) + " issues"));
        if (m.due || m.progress) li.appendChild(meta);
        ol.appendChild(li);
      });
      liveEl.textContent = isLive ? "live from GitHub" : "";
    }

    renderMilestones(P.milestones, false);

    // Best-effort live refresh from the public GitHub Milestones API.
    var MON = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    fetch("https://api.github.com/repos/" + P.owner + "/" + P.repoName + "/milestones?state=all&per_page=100",
          { headers: { Accept: "application/vnd.github+json" } })
      .then(function (r) { return r.ok ? r.json() : Promise.reject(); })
      .then(function (data) {
        if (!Array.isArray(data) || !data.length) return;
        var mapped = data.map(function (m) {
          var parts = String(m.title).split(/\s+[—–-]\s+/); // split only on spaced dashes
          var phase = parts.shift();
          var num = (phase.match(/\d+/) || ["99"])[0];
          var due = "";
          if (m.due_on) { var d = new Date(m.due_on); due = MON[d.getUTCMonth()] + " " + d.getUTCFullYear(); }
          var total = (m.open_issues || 0) + (m.closed_issues || 0);
          return {
            _num: +num, phase: phase, title: parts.join(" — ") || m.title,
            detail: m.description || "", state: m.state, due: due || null,
            progress: total ? (m.closed_issues + " / " + total) : null,
          };
        }).sort(function (a, b) { return a._num - b._num; });

        var seenActive = false;
        mapped.forEach(function (m) {
          if (m.state === "closed") m.status = "done";
          else if (!seenActive) { m.status = "active"; seenActive = true; }
          else m.status = "planned";
        });
        renderMilestones(mapped, true);
      })
      .catch(function () { /* keep the static roadmap */ });
  })();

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
  // Upcoming talk (optional) — a one-line banner above the featured talks
  var up = D.speaking.upcoming;
  var upWrap = $("#talk-upcoming");
  if (up && upWrap) {
    upWrap.appendChild(el("span", "talk-upcoming__label", "Up next"));
    upWrap.appendChild(el("span", "talk-upcoming__text", esc(up.venue + (up.location ? " · " + up.location : ""))));
    if (up.date) upWrap.appendChild(el("span", "talk-upcoming__when", esc(up.date)));
    upWrap.hidden = false;
  }

  // Featured talks — accepts one object or a list, newest first
  var features = [].concat(D.speaking.featured || []);
  var featHost = $("#talk-features");
  features.forEach(function (feat) {
    var featWrap = el("article", "talk-feature reveal" + (feat.imageStyle === "slides" ? " talk-feature--slides" : ""));

    if (feat.images && feat.images.length) {
      var gallery = el("div", "talk-feature__media");
      feat.images.forEach(function (im) {
        var img = el("img");
        img.src = im.src; img.alt = im.alt; img.loading = "lazy";
        gallery.appendChild(img);
      });
      featWrap.appendChild(gallery);
    }

    var featBody = el("div", "talk-feature__body");
    var meta = el("div", "talk-feature__meta");
    meta.appendChild(el("span", "talk__venue", esc(feat.venue)));
    if (feat.date) meta.appendChild(el("span", "talk__date", esc(feat.date)));
    featBody.appendChild(meta);
    featBody.appendChild(el("h3", "talk-feature__title", esc(feat.title)));
    featBody.appendChild(el("p", "talk__note", esc(feat.note)));
    var featTags = el("ul", "tags");
    (feat.tags || []).forEach(function (t) { featTags.appendChild(el("li", null, esc(t))); });
    featBody.appendChild(featTags);
    featWrap.appendChild(featBody);
    featHost.appendChild(featWrap);
  });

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

  /* ---------- Analytics: outbound click tracking (GoatCounter) ----------
   * Fires an event whenever a visitor clicks a link that leaves the site
   * (writing cards, socials, CTAs), so I can see which content gets clicks. */
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
    if (!a) return;
    if (!/^https?:\/\//i.test(a.getAttribute("href") || "")) return;
    var u;
    try { u = new URL(a.href); } catch (_) { return; }
    if (u.hostname === location.hostname) return; // ignore internal links
    if (!(window.goatcounter && window.goatcounter.count)) return; // analytics not loaded
    var sec = a.closest("section");
    var where = sec ? (sec.id || "section") : (a.closest("header") ? "nav" : a.closest("footer") ? "footer" : "page");
    var label = (a.textContent || "").replace(/\s+/g, " ").trim().slice(0, 80);
    window.goatcounter.count({
      path: "out:" + u.hostname + u.pathname,
      title: "→ " + (label || u.hostname) + " (" + where + ")",
      event: true
    });
  }, { capture: true });
})();
