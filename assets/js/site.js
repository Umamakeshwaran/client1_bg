(function () {
  "use strict";
  var d = Store.get();

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function fmtDate(iso) {
    var dt = new Date(iso + "T00:00:00");
    return isNaN(dt) ? iso : dt.toLocaleDateString("en-IN", { weekday: "short", day: "2-digit", month: "short", year: "numeric" });
  }
  function fmtTime(t) {
    if (!t) return "";
    var p = t.split(":"), h = +p[0], m = p[1];
    return ((h % 12) || 12) + ":" + m + " " + (h < 12 ? "AM" : "PM");
  }
  function set(id, text) { var el = document.getElementById(id); if (el) el.textContent = text; }
  function put(id, html) { var el = document.getElementById(id); if (el) el.innerHTML = html; }

  var p = d.profile;
  set("hero-title", p.headline);
  set("intro", p.intro);
  set("office-line", p.office + " · " + p.constituency);
  set("birthplace", p.birthplace);
  set("education", p.education);
  set("profession", p.profession);
  var photo = document.getElementById("photo");
  if (photo) { photo.src = p.photo; photo.alt = p.photoAlt; }

  put("priorities", d.priorities.map(function (x, i) {
    return '<div class="row"><span class="num" aria-hidden="true">' + String(i + 1).padStart(2, "0") +
      '</span><div><h3>' + esc(x.title) + '</h3><p style="margin:0;opacity:.85">' + esc(x.text) + '</p></div></div>';
  }).join(""));

  put("timeline", d.timeline.map(function (x) {
    return '<li><small>' + esc(x.year) + '</small><p style="margin:0">' + esc(x.text) + '</p></li>';
  }).join(""));

  put("event-list", d.events.slice().sort(function (a, b) { return a.date < b.date ? -1 : 1; }).map(function (e) {
    return '<li><small>' + esc(fmtDate(e.date)) + ' · ' + esc(fmtTime(e.time)) + '</small><h3>' + esc(e.title) +
      '</h3><p style="margin:0;color:var(--muted)">' + esc(e.venue) + '. ' + esc(e.details) + '</p></li>';
  }).join(""));

  put("news-list", d.announcements.slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; }).slice(0, 3).map(function (a) {
    return '<article class="news"><small>' + esc(fmtDate(a.date)) + '</small><h3>' + esc(a.title) + '</h3><p>' + esc(a.body) + '</p></article>';
  }).join(""));

  var c = d.contact;
  var ph = document.getElementById("phone");
  if (ph) { ph.textContent = c.phone; ph.href = "tel:" + c.phoneLink; }
  var em = document.getElementById("email");
  if (em) { em.textContent = c.email; em.href = "mailto:" + c.email; }
  set("contact-note", c.note);

  var form = document.getElementById("contact-form");
  if (form) form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    set("form-status", "Thank you. This is a preview, so your message was not sent. Please call or email the office for now.");
  });
})();
