(function () {
  "use strict";

  /* ---------- helpers ---------- */
  var $  = function (s, sc) { return (sc || document).querySelector(s); };
  var $$ = function (s, sc) { return Array.prototype.slice.call((sc || document).querySelectorAll(s)); };
  var reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fineHover = matchMedia("(hover: hover) and (pointer: fine)").matches;
  var data = window.__BRAND__ || {};

  function safe(fn, name) { try { fn(); } catch (e) { console.warn("[" + name + "]", e); } }

  /* ---------- header solidify on scroll ---------- */
  function initHeader() {
    var header = $("[data-header]");
    if (!header) return;
    var onScroll = function () {
      if (window.scrollY > 24) header.classList.add("solid");
      else header.classList.remove("solid");
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- mobile nav ---------- */
  function initNav() {
    var toggle = $("#navToggle"), nav = $("#nav");
    if (!toggle || !nav) return;
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    $$("a", nav).forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- smooth-scroll anchors (native, with nav offset) ---------- */
  function initSmoothScroll() {
    document.addEventListener("click", function (e) {
      var a = e.target.closest('a[href^="#"]');
      if (!a) return;
      var id = a.getAttribute("href");
      if (!id || id === "#") return;
      var el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      var offset = 72;
      window.scrollTo({
        top: el.getBoundingClientRect().top + window.scrollY - offset,
        behavior: reduced ? "auto" : "smooth"
      });
    });
  }

  /* ---------- scroll reveals (IO, low threshold + 6s safety) ---------- */
  function initReveals() {
    var items = $$(".reveal");
    if (!items.length) return;
    if (!("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
      });
    }, { threshold: 0.04, rootMargin: "0px 0px -4% 0px" });
    items.forEach(function (el) { io.observe(el); });

    // Mandatory safety net
    setTimeout(function () {
      $$(".reveal:not(.is-visible)").forEach(function (el) {
        if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add("is-visible");
      });
    }, 6000);
  }

  /* ---------- custom cursor ---------- */
  function initCursor() {
    if (!fineHover) return;
    var cursor = $(".cursor"), dot = $(".cursor-dot"), ring = $(".cursor-ring");
    if (!cursor || !dot || !ring) return;
    var mx = 0, my = 0, rx = 0, ry = 0, first = false;
    window.addEventListener("mousemove", function (e) {
      mx = e.clientX; my = e.clientY;
      dot.style.transform = "translate3d(" + mx + "px," + my + "px,0)";
      if (!first) { first = true; rx = mx; ry = my; cursor.classList.add("is-ready"); }
    });
    function loop() {
      rx += (mx - rx) * 0.18; ry += (my - ry) * 0.18;
      ring.style.transform = "translate3d(" + rx + "px," + ry + "px,0)";
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);

    // hover state via mouseover/mouseout (testable, bubbling)
    document.addEventListener("mouseover", function (e) {
      if (e.target.closest("[data-hover], a, button")) cursor.classList.add("is-hover");
    });
    document.addEventListener("mouseout", function (e) {
      if (e.target.closest("[data-hover], a, button")) cursor.classList.remove("is-hover");
    });
  }

  /* ---------- tilt on cards ---------- */
  function initTilt() {
    if (!fineHover) return;
    $$("[data-tilt]").forEach(function (card) {
      if (card.dataset.tiltBound) return;
      card.dataset.tiltBound = "1";
      var MAX = 6;
      card.addEventListener("mousemove", function (e) {
        var r = card.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - 0.5;
        var py = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = "perspective(900px) rotateY(" + (px * MAX) + "deg) rotateX(" + (-py * MAX) + "deg) translateY(-4px)";
        card.style.boxShadow = "0 26px 60px rgba(196,112,75,0.18)";
      });
      card.addEventListener("mouseleave", function () {
        card.style.transform = "";
        card.style.boxShadow = "";
      });
    });
  }

  /* ---------- FAQ accordion ---------- */
  function initFAQ() {
    var qs = $$(".faq-q");
    qs.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var expanded = btn.getAttribute("aria-expanded") === "true";
        qs.forEach(function (o) {
          if (o !== btn) { o.setAttribute("aria-expanded", "false"); o.nextElementSibling.style.maxHeight = null; }
        });
        if (expanded) { btn.setAttribute("aria-expanded", "false"); btn.nextElementSibling.style.maxHeight = null; }
        else { btn.setAttribute("aria-expanded", "true"); var p = btn.nextElementSibling; p.style.maxHeight = p.scrollHeight + "px"; }
      });
    });
  }

  /* ---------- model CTA pre-selects the form dropdown ---------- */
  function initModelSelect() {
    var sel = $("#modelo");
    if (!sel) return;
    $$("[data-model]").forEach(function (link) {
      link.addEventListener("click", function () {
        var v = link.getAttribute("data-model");
        for (var i = 0; i < sel.options.length; i++) {
          if (sel.options[i].value === v) { sel.selectedIndex = i; break; }
        }
      });
    });
  }

  /* ---------- form submit (Formspree, AJAX, inline confirmation) ---------- */
  function initForm() {
    var form = $("#waitlist"), success = $("#formSuccess");
    if (!form) return;
    if (data.formEndpoint) form.setAttribute("action", data.formEndpoint);
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      var btn = form.querySelector('button[type="submit"]');
      if (btn) { btn.disabled = true; btn.textContent = "Enviando…"; }
      fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } })
        .then(function (res) {
          if (res.ok) { form.style.display = "none"; if (success) success.classList.add("active"); }
          else { throw new Error("bad response"); }
        })
        .catch(function () {
          if (btn) { btn.disabled = false; btn.textContent = "Reservar mi lugar"; }
          alert("No pudimos enviar tu registro. Revisa tu conexión e inténtalo de nuevo.");
        });
    });
  }

  /* ---------- hero / phone parallax (GSAP, gated) ---------- */
  function initParallax() {
    if (reduced || !window.gsap || !window.ScrollTrigger) return;
    $$("[data-parallax]").forEach(function (el) {
      gsap.to(el, {
        yPercent: -8,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.6 }
      });
    });
  }

  /* ---------- boot ---------- */
  function boot() {
    safe(initHeader, "initHeader");
    safe(initNav, "initNav");
    safe(initSmoothScroll, "initSmoothScroll");
    safe(initReveals, "initReveals");
    safe(initCursor, "initCursor");
    safe(initTilt, "initTilt");
    safe(initFAQ, "initFAQ");
    safe(initModelSelect, "initModelSelect");
    safe(initForm, "initForm");

    if (window.gsap && window.ScrollTrigger) {
      try { gsap.registerPlugin(ScrollTrigger); } catch (e) {}
      safe(initParallax, "initParallax");
    }
    document.documentElement.classList.add("is-ready");
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
