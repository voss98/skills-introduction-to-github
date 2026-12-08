/* Ridgeline Chiropractic & Wellness — site behaviour (no dependencies) */
(function () {
  "use strict";

  /* Booking requests are stored in Supabase (table: public.booking_requests).
     The publishable key only allows inserting new requests; it cannot read them. */
  var SUPABASE_URL = "https://fbysnoenpekivaortxmk.supabase.co";
  var SUPABASE_KEY = "sb_publishable_Q4BnRrngSwpuE3rhWtVozg_Mk8qN7PX";
  var PHONE = "(555) 014-2200";
  var TZ = "America/New_York";

  /* ---------- Mobile navigation ---------- */
  var menuBtn = document.querySelector(".menu-btn");
  var nav = document.getElementById("site-nav");
  if (menuBtn && nav) {
    var setOpen = function (open) {
      menuBtn.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("is-open", open);
    };
    menuBtn.addEventListener("click", function () { setOpen(menuBtn.getAttribute("aria-expanded") !== "true"); });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) setOpen(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") setOpen(false); });
  }

  /* ---------- Vertebrae rail: marks which section you're in ---------- */
  var spine = document.querySelector(".spine");
  if (spine && "IntersectionObserver" in window) {
    var links = Array.prototype.slice.call(spine.querySelectorAll("a"));
    var sections = links.map(function (a) { return document.querySelector(a.getAttribute("href")); });
    var spineObserver = new IntersectionObserver(function () {
      var mid = window.innerHeight * 0.45, current = 0;
      sections.forEach(function (s, i) { if (s && s.getBoundingClientRect().top <= mid) current = i; });
      links.forEach(function (a, i) {
        a.setAttribute("aria-current", String(i === current));
        a.classList.toggle("is-past", i < current);
      });
      var sec = sections[current];
      spine.classList.toggle("on-dark", !!(sec && sec.classList.contains("dark")));
    }, { threshold: [0, 0.25, 0.5, 0.75, 1], rootMargin: "-40% 0px -50% 0px" });
    sections.forEach(function (s) { if (s) spineObserver.observe(s); });
  }

  /* ---------- Reviews ---------- */
  document.querySelectorAll("[data-reviews]").forEach(function (root) {
    var items = Array.prototype.slice.call(root.querySelectorAll(".review"));
    var count = root.querySelector(".reviews__count");
    var i = 0;
    function show(n) {
      i = (n + items.length) % items.length;
      items.forEach(function (el, k) {
        el.classList.toggle("is-active", k === i);
        el.setAttribute("aria-hidden", String(k !== i));
      });
      if (count) count.textContent = (i + 1) + " / " + items.length;
    }
    root.querySelector("[data-prev]").addEventListener("click", function () { show(i - 1); });
    root.querySelector("[data-next]").addEventListener("click", function () { show(i + 1); });
    root.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") show(i - 1);
      if (e.key === "ArrowRight") show(i + 1);
    });
    show(0);
  });

  /* ---------- Office hours: today's row and open/closed status ----------
     Rows carry data-day (0 = Sunday) and data-hours ("08:30-12:00,14:30-18:00").
     Status badges carry data-week: a JSON array of 7 such strings, Sunday first. */
  function nowInTZ() {
    try {
      var parts = new Intl.DateTimeFormat("en-US", { timeZone: TZ, weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date());
      var get = function (t) { return parts.find(function (p) { return p.type === t; }).value; };
      var days = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
      return { day: days[get("weekday")], min: (parseInt(get("hour"), 10) % 24) * 60 + parseInt(get("minute"), 10) };
    } catch (e) {
      var d = new Date();
      return { day: d.getDay(), min: d.getHours() * 60 + d.getMinutes() };
    }
  }
  function toMin(t) { var p = t.split(":"); return +p[0] * 60 + +p[1]; }
  function fmt(t) {
    var m = toMin(t), h = Math.floor(m / 60), mm = m % 60, suf = h < 12 ? "am" : "pm";
    h = h % 12 || 12;
    return h + (mm ? ":" + String(mm).padStart(2, "0") : "") + suf;
  }
  function ranges(s) { return (s || "").split(",").filter(Boolean).map(function (r) { return r.split("-"); }); }
  var now = nowInTZ();

  document.querySelectorAll("table.hours tr[data-day]").forEach(function (row) {
    if (!row.getAttribute("data-hours")) row.classList.add("is-closed");
    if (+row.getAttribute("data-day") === now.day) row.classList.add("is-today");
  });

  document.querySelectorAll("[data-week]").forEach(function (el) {
    var week;
    try { week = JSON.parse(el.getAttribute("data-week")); } catch (e) { return; }
    var today = ranges(week[now.day]);
    var open = today.some(function (r) { return now.min >= toMin(r[0]) && now.min < toMin(r[1]); });
    var text;
    if (open) {
      var r = today.filter(function (r) { return now.min < toMin(r[1]); })[0];
      text = "Open until " + fmt(r[1]);
    } else {
      var later = today.filter(function (r) { return now.min < toMin(r[0]); })[0];
      if (later) text = "Opens at " + fmt(later[0]);
      else {
        for (var k = 1; k <= 7; k++) {
          var d = (now.day + k) % 7, rs = ranges(week[d]);
          if (rs.length) {
            text = "Opens " + (k === 1 ? "tomorrow" : ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][d]) + " at " + fmt(rs[0][0]);
            break;
          }
        }
      }
    }
    el.textContent = text || "Closed";
    el.classList.toggle("status--open", open);
    el.hidden = false;
  });

  /* ---------- Booking form ---------- */
  var form = document.querySelector("[data-booking-form]");
  if (form) {
    var status = form.querySelector(".form__status");
    var submit = form.querySelector("button[type=submit]");
    var messages = {
      name: "Enter your name so we know who to ask for.",
      email: "Enter an email address like name@example.com.",
      phone: "Enter a phone number we can call, or leave it blank."
    };

    function setError(input, msg) {
      var err = document.getElementById(input.id + "-error");
      input.setAttribute("aria-invalid", msg ? "true" : "false");
      if (err) err.textContent = msg || "";
    }
    function validate() {
      var first = null;
      ["name", "email", "phone"].forEach(function (n) {
        var input = form.elements[n];
        var ok = input.checkValidity() && (n !== "name" || input.value.trim().length >= 2);
        setError(input, ok ? "" : messages[n]);
        if (!ok && !first) first = input;
      });
      return first;
    }
    ["name", "email", "phone"].forEach(function (n) {
      form.elements[n].addEventListener("blur", function () { if (this.value) validate(); });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      status.textContent = "";
      status.className = "form__status";
      var bad = validate();
      if (bad) { bad.focus(); return; }
      if (form.elements.website.value) return; // spam trap filled in: silently ignore

      var data = new FormData(form);
      var clean = function (v) { v = (v || "").toString().trim(); return v ? v : null; };
      var payload = {
        name: clean(data.get("name")),
        phone: clean(data.get("phone")),
        email: clean(data.get("email")),
        office: data.get("office"),
        visit_type: data.get("visit_type"),
        preferred_time: clean(data.get("preferred_time")),
        message: clean(data.get("message"))
      };

      submit.setAttribute("aria-busy", "true");
      submit.disabled = true;
      submit.textContent = "Sending request…";

      fetch(SUPABASE_URL + "/rest/v1/booking_requests", {
        method: "POST",
        headers: { "Content-Type": "application/json", apikey: SUPABASE_KEY, Prefer: "return=minimal" },
        body: JSON.stringify(payload)
      }).then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        var done = document.getElementById("booking-done");
        var first = payload.name.split(" ")[0];
        done.querySelector("[data-first-name]").textContent = first;
        form.closest(".form-card").querySelector(".form-card__body").hidden = true;
        done.hidden = false;
        done.focus();
      }).catch(function () {
        status.textContent = "Your request didn't send. Check your connection and try again, or call us at " + PHONE + ".";
        status.className = "form__status form__status--error";
      }).then(function () {
        submit.removeAttribute("aria-busy");
        submit.disabled = false;
        submit.textContent = "Send request";
      });
    });
  }

  /* ---------- Footer year ---------- */
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
