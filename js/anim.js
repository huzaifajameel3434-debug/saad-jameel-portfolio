/* Animation package (additive — existing intro/portrait/scroll/mouse
   animations untouched): card tilt+shine, button ripple, form-success
   confetti, back-to-top progress ring, section outline ghost words.
   Film grain, button shine, FAQ height, WhatsApp pulse are CSS-only.
   Everything motion-based is off for prefers-reduced-motion. */
(function () {
  "use strict";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia("(pointer: fine) and (hover: hover)").matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- 3. Card 3D tilt + shine (desktop fine pointer only) ----------
     Tilt is applied via CSS vars so it composes with the reveal transform
     and the Most-Popular card's elevated transform instead of fighting them.
     Project cards are re-rendered on filter, so this is delegated. */
  if (fine && !reduced) {
    var tiltSel = ".project-img, .price-card";
    var tiltEl = null, tiltRaf = null, tiltEvent = null;
    function applyTilt() {
      tiltRaf = null;
      if (!tiltEl || !tiltEvent) return;
      var r = tiltEl.getBoundingClientRect();
      if (!r.width || !r.height) return;
      var px = (tiltEvent.clientX - r.left) / r.width;   /* 0..1 */
      var py = (tiltEvent.clientY - r.top) / r.height;
      tiltEl.style.setProperty("--ry", ((px - 0.5) * 12).toFixed(2) + "deg");  /* max ~6deg */
      tiltEl.style.setProperty("--rx", ((0.5 - py) * 12).toFixed(2) + "deg");
      tiltEl.style.setProperty("--mx", (px * 100).toFixed(1) + "%");
      tiltEl.style.setProperty("--my", (py * 100).toFixed(1) + "%");
    }
    function resetTilt(el) {
      if (!el) return;
      el.classList.remove("tilting");
      el.style.removeProperty("--rx");
      el.style.removeProperty("--ry");
    }
    document.addEventListener("pointermove", function (e) {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      var el = e.target && e.target.closest ? e.target.closest(tiltSel) : null;
      if (el !== tiltEl) { resetTilt(tiltEl); tiltEl = el; if (el) el.classList.add("tilting"); }
      if (!el) return;
      tiltEvent = e;
      if (!tiltRaf) tiltRaf = requestAnimationFrame(applyTilt);
    }, { passive: true });
    document.addEventListener("pointerleave", function () { resetTilt(tiltEl); tiltEl = null; });
  }

  /* ---------- 4. Button ripple on click/tap (shine sweep is CSS) ---------- */
  if (!reduced) {
    var lastRipple = 0;
    document.addEventListener("pointerdown", function (e) {
      var btn = e.target && e.target.closest ? e.target.closest(".btn") : null;
      if (!btn || btn.disabled) return;
      var now = performance.now();
      if (now - lastRipple < 90) return; /* throttle rapid taps */
      lastRipple = now;
      var r = btn.getBoundingClientRect();
      var d = Math.max(r.width, r.height) * 2;
      var rip = document.createElement("span");
      rip.className = "btn-ripple";
      rip.setAttribute("aria-hidden", "true");
      rip.style.width = rip.style.height = d + "px";
      rip.style.left = (e.clientX - r.left - d / 2) + "px";
      rip.style.top = (e.clientY - r.top - d / 2) + "px";
      btn.appendChild(rip);
      setTimeout(function () { rip.remove(); }, 680);
    }, { passive: true });
  }

  /* ---------- 6. Form success confetti + animated checkmark ----------
     Called from app.js only on a real successful send. */
  window.portfolioCelebrate = function (okEl) {
    if (okEl && !okEl.querySelector(".success-check")) {
      var check = document.createElement("span");
      check.className = "success-check";
      check.setAttribute("aria-hidden", "true");
      check.textContent = "✓";
      okEl.insertBefore(check, okEl.firstChild);
    }
    if (reduced) return;
    var rect = okEl ? okEl.getBoundingClientRect() : null;
    var ox = rect ? rect.left + Math.min(60, rect.width / 2) : window.innerWidth / 2;
    var oy = rect ? rect.top : window.innerHeight / 2;
    var canvas = document.createElement("canvas");
    canvas.className = "confetti-canvas";
    canvas.setAttribute("aria-hidden", "true");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    document.body.appendChild(canvas);
    var ctx = canvas.getContext("2d");
    var colors = ["#ff3b1f", "#ff7a1a", "#22c55e", "#f7fbff", "#febc2e"];
    var parts = [];
    for (var i = 0; i < 90; i++) {
      var ang = -Math.PI / 2 + (Math.random() - 0.5) * 1.9;
      var sp = 5 + Math.random() * 8;
      parts.push({
        x: ox, y: oy,
        vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp,
        w: 5 + Math.random() * 6, h: 3 + Math.random() * 5,
        rot: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 0.3,
        color: colors[i % colors.length]
      });
    }
    var start = performance.now();
    (function frame(t) {
      var elapsed = t - start;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      parts.forEach(function (p) {
        p.vy += 0.22; p.vx *= 0.99; p.vy *= 0.99;
        p.x += p.vx; p.y += p.vy; p.rot += p.vr;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = Math.max(0, 1 - elapsed / 1500);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });
      if (elapsed < 1550) requestAnimationFrame(frame);
      else canvas.remove();
    })(start);
  };

  /* ---------- 7. Back-to-top progress ring (bottom-left) ----------
     An anchor to #top so the inertia scroll syncs/cancels exactly like
     every other in-page link, then native smooth scroll takes over. */
  var toTop = document.createElement("a");
  toTop.className = "to-top";
  toTop.href = "#top";
  toTop.setAttribute("aria-label", "Back to top");
  var CIRC = 2 * Math.PI * 24;
  toTop.innerHTML =
    '<svg viewBox="0 0 56 56" width="52" height="52" aria-hidden="true">' +
    '<circle class="to-top-track" cx="28" cy="28" r="24"></circle>' +
    '<circle class="to-top-ring" cx="28" cy="28" r="24" stroke-dasharray="' + CIRC.toFixed(1) +
    '" stroke-dashoffset="' + CIRC.toFixed(1) + '"></circle></svg>' +
    '<span class="to-top-arrow" aria-hidden="true">↑</span>';
  document.body.appendChild(toTop);
  var ring = toTop.querySelector(".to-top-ring");

  /* ---------- 10. Section background outline ghost words ---------- */
  var ghosts = [];
  [["#services", "SERVICES"], ["#projects", "WORK"], ["#contact", "CONTACT"]].forEach(function (pair) {
    var sec = $(pair[0]);
    if (!sec) return;
    var ghost = document.createElement("div");
    ghost.className = "ghost-word";
    ghost.setAttribute("aria-hidden", "true");
    ghost.textContent = pair[1];
    sec.insertBefore(ghost, sec.firstChild);
    ghosts.push({ el: ghost, sec: sec });
  });

  /* One rAF-throttled scroll loop for ring + ghost words */
  var ticking = false;
  function tick() {
    ticking = false;
    var y = window.scrollY, vh = window.innerHeight;
    var max = document.documentElement.scrollHeight - vh;
    var progress = max > 0 ? Math.max(0, Math.min(1, y / max)) : 0;
    ring.style.strokeDashoffset = (CIRC * (1 - progress)).toFixed(1);
    toTop.classList.toggle("show", y > 600);
    if (!reduced) {
      ghosts.forEach(function (g) {
        var r = g.sec.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) return;
        /* -1 (section below) .. 1 (section above): word drifts against scroll */
        var p = Math.max(-1, Math.min(1, ((vh / 2) - (r.top + r.height / 2)) / vh));
        g.el.style.setProperty("--gx", (p * -130).toFixed(1) + "px");
      });
    }
  }
  function requestTick() {
    if (!ticking) { ticking = true; requestAnimationFrame(tick); }
  }
  window.addEventListener("scroll", requestTick, { passive: true });
  window.addEventListener("resize", requestTick, { passive: true });
  requestTick();
})();
