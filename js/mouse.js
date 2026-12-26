/* Mouse animation + dark/light theme toggle.
   Cursor effects: desktop pointer:fine + hover only, off for touch/reduced-motion. */
(function () {
  "use strict";
  var root = document.documentElement;
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Theme toggle (choice persisted, applied pre-paint in <head>) ---------- */
  var toggle = document.getElementById("themeToggle");
  function currentTheme() { return root.getAttribute("data-theme") === "light" ? "light" : "dark"; }
  function syncToggle() {
    if (!toggle) return;
    var light = currentTheme() === "light";
    toggle.setAttribute("aria-pressed", light ? "true" : "false");
    toggle.setAttribute("aria-label", light ? "Switch to dark mode" : "Switch to light mode");
    toggle.title = light ? "Dark mode" : "Light mode";
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", light ? "#faf6ef" : "#050505");
  }
  if (toggle) {
    syncToggle();
    toggle.addEventListener("click", function () {
      var next = currentTheme() === "light" ? "dark" : "light";
      function apply() {
        root.setAttribute("data-theme", next);
        try { localStorage.setItem("portfolioTheme", next); } catch (e) {}
        syncToggle();
        document.dispatchEvent(new CustomEvent("portfolio-theme", { detail: { theme: next } }));
      }
      /* Circle reveal from the toggle via View Transitions; instant
         switch where unsupported or reduced-motion is preferred. */
      if (reduced || !document.startViewTransition) { apply(); return; }
      var r = toggle.getBoundingClientRect();
      var x = r.left + r.width / 2, y = r.top + r.height / 2;
      var radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      var transition = document.startViewTransition(apply);
      transition.ready.then(function () {
        document.documentElement.animate(
          { clipPath: ["circle(0px at " + x + "px " + y + "px)",
                       "circle(" + radius + "px at " + x + "px " + y + "px)"] },
          { duration: 650, easing: "cubic-bezier(.16,1,.3,1)", pseudoElement: "::view-transition-new(root)" }
        );
      }).catch(function () { /* transition skipped: theme already applied */ });
    });
  }

  /* ---------- Mouse animation (fine pointer only) ---------- */
  var fine = window.matchMedia("(pointer: fine) and (hover: hover)").matches;
  if (!fine || reduced) return;
  root.classList.add("has-cursor");

  var dot = document.createElement("div"); dot.className = "cursor-dot"; dot.setAttribute("aria-hidden", "true");
  var ring = document.createElement("div"); ring.className = "cursor-ring"; ring.setAttribute("aria-hidden", "true");
  var ringLabel = document.createElement("span"); ringLabel.className = "cursor-label"; ring.appendChild(ringLabel);
  var spot = document.createElement("div"); spot.className = "cursor-spotlight"; spot.setAttribute("aria-hidden", "true");
  document.body.appendChild(spot);
  document.body.appendChild(ring);
  document.body.appendChild(dot);

  var mx = innerWidth / 2, my = innerHeight / 2;      /* mouse target */
  var dx = mx, dy = my, rx = mx, ry = my, sx = mx, sy = my; /* lerped positions */
  var seen = false, down = false, hoverState = "";    /* "", "link", "view", "text" */
  var lastSpark = 0, sparks = 0, lastX = mx, lastY = my, lastT = 0;

  function spawnSpark(x, y, vx, vy) {
    if (sparks >= 22) return;
    sparks++;
    var s = document.createElement("span");
    s.className = "cursor-spark";
    s.style.left = x + "px"; s.style.top = y + "px";
    if (Math.random() < 0.4) s.classList.add("orange");
    document.body.appendChild(s);
    var driftX = -vx * 0.06 + (Math.random() - 0.5) * 26;
    var driftY = -vy * 0.06 + 14 + Math.random() * 22;
    var anim = s.animate([
      { transform: "translate(-50%,-50%) scale(1)", opacity: 0.95 },
      { transform: "translate(calc(-50% + " + driftX + "px), calc(-50% + " + driftY + "px)) scale(0)", opacity: 0 }
    ], { duration: 520 + Math.random() * 260, easing: "cubic-bezier(.16,1,.3,1)" });
    anim.onfinish = function () { s.remove(); sparks--; };
  }

  document.addEventListener("pointermove", function (e) {
    if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
    var now = performance.now();
    var vx = e.clientX - lastX, vy = e.clientY - lastY;
    var speed = Math.hypot(vx, vy);
    mx = e.clientX; my = e.clientY; seen = true;
    /* Spark trail only on fast movement, throttled */
    if (speed > 26 && now - lastSpark > 30 && now - lastT < 120) {
      lastSpark = now;
      spawnSpark(mx, my, vx, vy);
    }
    lastX = mx; lastY = my; lastT = now;
  }, { passive: true });

  document.addEventListener("pointerdown", function () { down = true; });
  document.addEventListener("pointerup", function () { down = false; });
  document.addEventListener("mouseleave", function () { seen = false; });

  /* Hover states: expand over interactive, VIEW label over project images, hide over text fields */
  document.addEventListener("mouseover", function (e) {
    var t = e.target;
    if (!t.closest) return;
    if (t.closest("input, textarea, select, [contenteditable]")) hoverState = "text";
    else if (t.closest(".project-img")) hoverState = "view";
    else if (t.closest("a, button, .chip, .service-head, .faq-head, label, [role='button']")) hoverState = "link";
    else hoverState = "";
    ringLabel.textContent = hoverState === "view" ? "VIEW" : "";
  }, { passive: true });

  (function loop() {
    dx += (mx - dx) * 0.42; dy += (my - dy) * 0.42;
    rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16;
    sx += (mx - sx) * 0.07; sy += (my - sy) * 0.07;
    var ringScale = down ? 0.72 : hoverState === "view" ? 2.15 : hoverState === "link" ? 1.65 : 1;
    var dotScale = down ? 0.6 : hoverState === "link" || hoverState === "view" ? 0.45 : 1;
    var visible = seen && hoverState !== "text";
    dot.style.opacity = visible ? "1" : "0";
    ring.style.opacity = visible ? "1" : "0";
    spot.style.opacity = seen ? "" : "0";
    dot.style.transform = "translate(" + dx + "px," + dy + "px) translate(-50%,-50%) scale(" + dotScale + ")";
    ring.style.transform = "translate(" + rx + "px," + ry + "px) translate(-50%,-50%) scale(" + ringScale + ")";
    ring.classList.toggle("is-view", hoverState === "view");
    ring.classList.toggle("is-link", hoverState === "link");
    spot.style.transform = "translate(" + sx + "px," + sy + "px) translate(-50%,-50%)";
    requestAnimationFrame(loop);
  })();

  /* ---------- Magnetic main CTA buttons ---------- */
  var magnets = document.querySelectorAll(
    ".hero-cta .btn, .price-card .btn, .project-cta .btn, #cvBtn, .testimonial-empty .btn, .brand"
  );
  Array.prototype.forEach.call(magnets, function (el) {
    el.classList.add("magnetic");
    el.addEventListener("pointermove", function (e) {
      var r = el.getBoundingClientRect();
      var relX = e.clientX - (r.left + r.width / 2);
      var relY = e.clientY - (r.top + r.height / 2);
      el.style.transition = "transform .18s ease-out, box-shadow .25s, background .25s, border-color .25s";
      el.style.transform = "translate(" + relX * 0.28 + "px," + relY * 0.34 + "px)";
    });
    el.addEventListener("pointerleave", function () {
      el.style.transition = "transform .55s cubic-bezier(.2,1.4,.3,1), box-shadow .25s, background .25s, border-color .25s";
      el.style.transform = "";
    });
  });
})();
