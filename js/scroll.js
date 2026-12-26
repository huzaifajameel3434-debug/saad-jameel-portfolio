/* Premium scrolling animations — vanilla, transform/opacity only.
   Opt-in via html.js-anim (set pre-paint in index.html, skipped for
   prefers-reduced-motion). No-JS / reduced-motion = fully visible page. */
(function () {
  "use strict";
  if (!document.documentElement.classList.contains("js-anim")) return;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var mobile = window.matchMedia("(max-width: 860px)").matches;

  /* ---------- Scroll progress bar ---------- */
  var bar = document.createElement("div");
  bar.className = "scroll-progress";
  bar.setAttribute("aria-hidden", "true");
  document.body.appendChild(bar);

  /* ---------- Glow orbs in key sections ---------- */
  ["#demo", "#projects", "#contact"].forEach(function (sel, i) {
    var sec = $(sel);
    if (!sec) return;
    var orb = document.createElement("div");
    orb.className = "glow-orb " + (i % 2 ? "orb-l" : "orb-r");
    orb.setAttribute("aria-hidden", "true");
    sec.appendChild(orb);
  });
  var orbs = $$(".glow-orb");

  /* ---------- Big-heading word mask reveal ---------- */
  function splitHeading(el) {
    var label = el.textContent.replace(/\s+/g, " ").trim();
    if (!label) return;
    el.setAttribute("aria-label", label);
    var parentChrome = el.classList.contains("chrome");
    var wrap = document.createElement("span");
    wrap.setAttribute("aria-hidden", "true");
    var wordIndex = 0;
    function addWord(word, extraClass) {
      var mask = document.createElement("span");
      mask.className = "mask-word";
      var inner = document.createElement("span");
      inner.className = "mask-inner" + (extraClass ? " " + extraClass : (parentChrome ? " chrome" : ""));
      inner.textContent = word;
      inner.style.setProperty("--d", (wordIndex++ * 0.09) + "s");
      mask.appendChild(inner);
      wrap.appendChild(mask);
      wrap.appendChild(document.createTextNode(" "));
    }
    function walk(node, extraClass) {
      Array.prototype.slice.call(node.childNodes).forEach(function (child) {
        if (child.nodeType === 3) {
          child.textContent.split(/\s+/).filter(Boolean).forEach(function (w) { addWord(w, extraClass); });
        } else if (child.nodeName === "BR") {
          wrap.appendChild(document.createElement("br"));
        } else if (child.nodeType === 1) {
          walk(child, child.className || extraClass);
        }
      });
    }
    walk(el, "");
    el.innerHTML = "";
    el.appendChild(wrap);
    el.classList.remove("reveal");
    el.classList.add("split-heading");
  }
  $$(".giant, .contact-title").forEach(splitHeading);

  /* ---------- Stagger groups ---------- */
  $$(".demo-steps li, .facts li").forEach(function (el) { el.classList.add("reveal"); });
  [".process-card", ".price-card", ".faq", ".service", ".project", ".guarantee-card", ".trust-card",
   ".demo-steps li", ".facts li"].forEach(function (sel) {
    var byParent = new Map();
    $$(sel).forEach(function (el) {
      var siblings = byParent.get(el.parentElement) || [];
      el.style.setProperty("--d", Math.min(siblings.length * 0.1, 0.5) + "s");
      siblings.push(el);
      byParent.set(el.parentElement, siblings);
    });
  });

  /* ---------- Reveal observer (once-only + fallback) ---------- */
  var pending = new Set();
  function reveal(el) {
    if (!pending.has(el) && el.classList.contains("in")) return;
    pending.delete(el);
    el.classList.add("in");
    if (io) io.unobserve(el);
    setTimeout(function () { el.classList.add("anim-done"); }, 1500);
    if (el.classList.contains("project")) {
      var img = $(".project-img img", el);
      if (img) setTimeout(function () { img.classList.add("parallax-on"); }, 1250);
    }
  }
  var io = ("IntersectionObserver" in window) ? new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) reveal(e.target); });
  }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }) : null;

  function watch(el) {
    if (el.classList.contains("in")) { /* e.g. project cards rendered visible */
      var img = el.classList.contains("project") ? $(".project-img img", el) : null;
      if (img) setTimeout(function () { img.classList.add("parallax-on"); }, 1250);
      return;
    }
    pending.add(el);
    if (io) io.observe(el); else reveal(el);
  }
  /* Project cards render pre-revealed by app.js: re-arm below-fold ones
     so the clip reveal actually plays when scrolled to */
  $$(".project.in").forEach(function (el) {
    if (el.getBoundingClientRect().top > window.innerHeight * 0.85) el.classList.remove("in");
  });
  $$(".reveal, .split-heading").forEach(watch);

  /* Fallback: anything at/above the viewport must never stay hidden */
  function fallbackCheck() {
    pending.forEach(function (el) {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.98) reveal(el);
    });
  }
  setTimeout(fallbackCheck, 4000);

  /* Project filter re-renders cards: keep parallax wired on new nodes */
  var projectList = $("#projectList");
  if (projectList && "MutationObserver" in window) {
    new MutationObserver(function () {
      $$(".project", projectList).forEach(function (el) {
        el.classList.remove("in", "anim-done"); /* replay clip reveal on filter */
        var img = $(".project-img img", el);
        if (img) img.classList.remove("parallax-on");
        watch(el);
      });
      collectParallax();
      requestTick();
    }).observe(projectList, { childList: true });
  }

  /* ---------- Count-up (real numbers already on the page only) ---------- */
  function countUp(el) {
    var raw = el.textContent.trim();
    var m = raw.match(/^(\D*)(\d+)(\D*)$/);
    if (!m) return;
    var prefix = m[1], target = parseInt(m[2], 10), suffix = m[3];
    var pad = m[2].length > 1 && m[2][0] === "0" ? m[2].length : 0;
    var start = null, dur = 950;
    function frame(t) {
      if (!start) start = t;
      var p = Math.min((t - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      var val = String(Math.round(target * eased));
      if (pad) while (val.length < pad) val = "0" + val;
      el.textContent = prefix + val + suffix;
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
  if ("IntersectionObserver" in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { countUp(e.target); cio.unobserve(e.target); }
      });
    }, { threshold: 0.6 });
    $$(".process-num, .price strong").forEach(function (el) { cio.observe(el); });
  }

  /* ---------- Parallax + progress + marquee velocity (one rAF loop) ---------- */
  var heroTitle = $("#heroTitle");
  var parallaxImgs = [];
  function collectParallax() {
    parallaxImgs = $$(".project-img img").map(function (img) {
      return { el: img, amt: mobile ? 14 : 26 };
    });
    var aboutImg = $("#aboutImg");
    if (aboutImg) parallaxImgs.push({ el: aboutImg, amt: mobile ? 12 : 18 });
  }
  collectParallax();

  var marqueeAnims = [];
  $$(".marquee").forEach(function (m) {
    if (m.getAnimations) marqueeAnims = marqueeAnims.concat(m.getAnimations());
  });

  var ticking = false, lastY = window.scrollY, lastT = performance.now(), rate = 1;
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  function tick(now) {
    ticking = false;
    var y = window.scrollY, vh = window.innerHeight;
    var max = document.documentElement.scrollHeight - vh;
    bar.style.transform = "scaleX(" + (max > 0 ? clamp(y / max, 0, 1) : 0) + ")";

    if (heroTitle && y < vh * 1.2) {
      heroTitle.style.transform = "translateY(" + (y * 0.22).toFixed(1) + "px)";
      heroTitle.style.opacity = String(clamp(1 - (y / (vh * 0.95)) * 0.4, 0.55, 1));
    }

    parallaxImgs.forEach(function (item) {
      var r = item.el.getBoundingClientRect();
      if (r.bottom < -80 || r.top > vh + 80) return;
      var progress = clamp(((r.top + r.height / 2) - vh / 2) / vh, -1, 1);
      item.el.style.setProperty("--py", (-progress * item.amt).toFixed(1) + "px");
    });

    orbs.forEach(function (orb) {
      var r = orb.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) return;
      var offset = clamp(((vh / 2) - (r.top + r.height / 2)) * 0.08, -60, 60);
      orb.style.setProperty("--oy", offset.toFixed(1) + "px");
    });

    /* Marquee reacts to scroll velocity, then settles back to normal */
    var dt = Math.max(now - lastT, 1);
    var velocity = Math.abs(y - lastY) / dt; /* px per ms */
    lastY = y; lastT = now;
    var target = clamp(1 + velocity * 1.6, 1, 4);
    rate += (target - rate) * 0.12;
    if (Math.abs(rate - 1) < 0.02) rate = 1;
    marqueeAnims.forEach(function (a) { a.playbackRate = rate; });

    fallbackCheck();
    if (rate !== 1) requestTick(); /* keep decaying after scroll stops */
  }
  function requestTick() {
    if (!ticking) { ticking = true; requestAnimationFrame(tick); }
  }
  window.addEventListener("scroll", requestTick, { passive: true });
  window.addEventListener("resize", function () {
    mobile = window.matchMedia("(max-width: 860px)").matches;
    collectParallax();
    requestTick();
  }, { passive: true });
  requestTick();

  /* ---------- Smooth inertia scroll (desktop fine-pointer only) ----------
     Wheel-delta lerp via rAF + instant scrollTo: no transform/virtual
     scroll, so fixed nav, progress bar, reveals and parallax (all driven
     by real scroll events) keep working. Native scroll is untouched for
     touch, keyboard, scrollbar drag, anchor links, typing in form fields,
     the game shell, open mobile menu and the intro overlay. */
  (function inertia() {
    var fine = window.matchMedia("(pointer: fine) and (hover: hover)").matches;
    if (!fine) return;
    var target = window.scrollY, current = window.scrollY, raf = null;
    function maxY() { return Math.max(0, document.documentElement.scrollHeight - window.innerHeight); }
    function stop() { if (raf) cancelAnimationFrame(raf); raf = null; }
    function sync() { stop(); target = current = window.scrollY; }
    function frame() {
      raf = null;
      var diff = target - current;
      if (Math.abs(diff) < 0.6) {
        current = target;
        window.scrollTo({ top: current, behavior: "instant" });
        return;
      }
      current += diff * 0.11;
      window.scrollTo({ top: current, behavior: "instant" });
      raf = requestAnimationFrame(frame);
    }
    window.addEventListener("wheel", function (e) {
      if (e.ctrlKey || e.metaKey) return; /* pinch/ctrl zoom stays native */
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return; /* horizontal scroll stays native */
      var t = e.target;
      if (t && t.closest && t.closest(".game-shell, input, textarea, select, [contenteditable]")) { sync(); return; }
      var ae = document.activeElement;
      if (ae && /^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName)) { sync(); return; }
      if (document.body.classList.contains("menu-open") || document.getElementById("intro")) { sync(); return; }
      var delta = e.deltaY;
      if (e.deltaMode === 1) delta *= 16;              /* lines -> px */
      else if (e.deltaMode === 2) delta *= window.innerHeight; /* pages */
      delta = clamp(delta, -260, 260);
      if (!raf) { current = window.scrollY; target = current; }
      target = clamp(target + delta, 0, maxY());
      e.preventDefault();
      if (!raf) raf = requestAnimationFrame(frame);
    }, { passive: false });
    /* Anything that scrolls natively re-syncs the lerp origin */
    window.addEventListener("scroll", function () {
      if (!raf) { target = current = window.scrollY; }
    }, { passive: true });
    document.addEventListener("click", function (e) {
      var a = e.target && e.target.closest ? e.target.closest('a[href^="#"]') : null;
      if (a) sync(); /* anchor smooth-scroll runs natively */
    }, true);
    window.addEventListener("keydown", function (e) {
      if (/^(ArrowUp|ArrowDown|PageUp|PageDown|Home|End| )$/.test(e.key)) sync();
    });
    window.addEventListener("resize", sync, { passive: true });
  })();
})();
