/* Ridgeline Chiropractic & Wellness — site behaviour (no dependencies) */
(function () {
  "use strict";

  /* ---------- Mobile navigation ---------- */
  var menuBtn = document.querySelector(".menu-btn");
  var nav = document.getElementById("site-nav");
  if (menuBtn && nav) {
    var setOpen = function (open) {
      menuBtn.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("is-open", open);
    };
    menuBtn.addEventListener("click", function () {
      setOpen(menuBtn.getAttribute("aria-expanded") !== "true");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setOpen(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setOpen(false);
    });
  }

  /* ---------- Testimonial carousel ---------- */
  document.querySelectorAll("[data-carousel]").forEach(function (root) {
    var slides = Array.prototype.slice.call(root.querySelectorAll(".quote"));
    var dotsWrap = root.querySelector(".dots");
    var live = root.querySelector(".quotes__track");
    if (!slides.length) return;
    var index = 0;
    var timer = null;
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    var dots = slides.map(function (_, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.setAttribute("aria-label", "Show review " + (i + 1) + " of " + slides.length);
      b.addEventListener("click", function () { go(i, true); });
      dotsWrap.appendChild(b);
      return b;
    });

    function go(i, user) {
      index = (i + slides.length) % slides.length;
      slides.forEach(function (s, n) {
        var on = n === index;
        s.classList.toggle("is-active", on);
        s.setAttribute("aria-hidden", String(!on));
      });
      dots.forEach(function (d, n) { d.setAttribute("aria-current", String(n === index)); });
      if (user) restart();
    }
    function restart() {
      if (reduce) return;
      clearInterval(timer);
      timer = setInterval(function () { go(index + 1); }, 7000);
    }

    root.querySelector("[data-prev]").addEventListener("click", function () { go(index - 1, true); });
    root.querySelector("[data-next]").addEventListener("click", function () { go(index + 1, true); });
    root.addEventListener("mouseenter", function () { clearInterval(timer); });
    root.addEventListener("mouseleave", restart);
    root.addEventListener("focusin", function () { clearInterval(timer); });
    if (live) live.setAttribute("aria-live", "polite");

    go(0);
    restart();
  });

  /* ---------- Office hours: highlight today + open/closed status ----------
     Each <tr> carries data-day (0 = Sunday) and data-hours, e.g. "08:30-11:30,15:00-18:00".
     Times are evaluated in the practice's time zone. */
  var TZ = "America/New_York";
  function nowInTZ() {
    try {
      var parts = new Intl.DateTimeFormat("en-US", {
        timeZone: TZ, weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false
      }).formatToParts(new Date());
      var get = function (t) { return parts.find(function (p) { return p.type === t; }).value; };
      var days = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
      return { day: days[get("weekday")], minutes: (parseInt(get("hour"), 10) % 24) * 60 + parseInt(get("minute"), 10) };
    } catch (e) {
      var d = new Date();
      return { day: d.getDay(), minutes: d.getHours() * 60 + d.getMinutes() };
    }
  }
  function toMin(t) { var p = t.split(":"); return parseInt(p[0], 10) * 60 + parseInt(p[1], 10); }

  var now = nowInTZ();
  document.querySelectorAll("table.hours").forEach(function (table) {
    var openNow = false;
    table.querySelectorAll("tr[data-day]").forEach(function (row) {
      var hours = row.getAttribute("data-hours") || "";
      if (!hours) row.classList.add("is-closed");
      if (parseInt(row.getAttribute("data-day"), 10) === now.day) {
        row.classList.add("is-today");
        hours.split(",").filter(Boolean).forEach(function (range) {
          var r = range.split("-");
          if (now.minutes >= toMin(r[0]) && now.minutes < toMin(r[1])) openNow = true;
        });
      }
    });
    var badge = table.id && document.querySelector('[data-status-for="' + table.id + '"]');
    if (badge) {
      badge.textContent = openNow ? "Open now" : "Closed now";
      badge.className = "status " + (openNow ? "status--open" : "status--closed");
      badge.hidden = false;
    }
  });

  /* ---------- Contact form → opens the visitor's email app, pre-filled ---------- */
  var form = document.querySelector("[data-contact-form]");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var msg = form.querySelector(".form__msg");
      if (!form.checkValidity()) { form.reportValidity(); return; }
      var data = new FormData(form);
      var lines = [
        "Name: " + data.get("name"),
        "Phone: " + (data.get("phone") || "—"),
        "Email: " + data.get("email"),
        "Preferred office: " + data.get("office"),
        "Reason for visit: " + data.get("reason"),
        "",
        data.get("message") || ""
      ];
      var to = form.getAttribute("data-to");
      var subject = "New patient inquiry — " + data.get("name");
      window.location.href = "mailto:" + to + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(lines.join("\n"));
      if (msg) msg.textContent = "Opening your email app… If nothing happens, email us at " + to + ".";
    });
  }

  /* ---------- Reveal on scroll ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* ---------- Footer year ---------- */
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
