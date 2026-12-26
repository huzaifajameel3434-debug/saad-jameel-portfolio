/* Saad Jameel portfolio — vanilla JS. */
(function () {
  "use strict";
  var data = window.loadPortfolioData();
  var S = data.settings;
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  /* ---------- Fill content from data ---------- */
  $("#heroRole").textContent = S.heroRole;
  $("#heroSub").textContent = S.heroSub;
  $("#aboutText").textContent = S.aboutText;
  $("#aboutText2").textContent = S.aboutText2;
  $("#contactText").textContent = S.contactText;
  $("#aboutImg").src = window.ASSETS.photo;
  /* CV PDF (~150KB) loads only on Download CV click, not on first paint */
  var cv = $("#cvBtn"), cvLoading = false;
  cv.addEventListener("click", function (e) {
    if (window.ASSETS.cv) { cv.href = window.ASSETS.cv; return; }
    e.preventDefault();
    if (cvLoading) return;
    cvLoading = true;
    var label = cv.textContent;
    cv.textContent = "Preparing CV…";
    var sc = document.createElement("script");
    sc.src = "js/assets-cv.js?v=perf1";
    sc.onload = function () {
      cvLoading = false;
      cv.textContent = label;
      if (window.ASSETS.cv) {
        var a = document.createElement("a");
        a.href = window.ASSETS.cv;
        a.download = "Saad-Jameel-CV.pdf";
        document.body.appendChild(a);
        a.click();
        a.remove();
      }
    };
    sc.onerror = function () { cvLoading = false; cv.textContent = "CV couldn't load — tap to retry"; };
    document.body.appendChild(sc);
  });

  var socialLinks = [
    ["Fiverr", S.fiverr], ["Instagram", S.instagram], ["WhatsApp", S.whatsapp],
    ["LinkedIn", S.linkedin], ["GitHub", S.github], ["Email", "mailto:" + S.email]
  ].filter(function (l) { return l[1]; });
  ["#socials", "#socials2"].forEach(function (sel) {
    $(sel).innerHTML = socialLinks.map(function (l) {
      var ext = l[1].indexOf("http") === 0 ? ' target="_blank" rel="noopener"' : "";
      return '<a href="' + esc(l[1]) + '"' + ext + ">" + esc(l[0]) + "</a>";
    }).join("");
  });

  /* Stack marquee: 3 rows, alternating direction, duplicated for loop */
  (function () {
    var rows = [[], [], []];
    data.skills.forEach(function (s, i) { rows[i % 3].push(s); });
    $("#stackMarquee").innerHTML = rows.map(function (row, r) {
      var items = row.concat(row, row, row).map(function (s) { return "<span>" + esc(s) + "</span>"; }).join("");
      return '<div class="marquee' + (r === 1 ? " rev" : "") + '">' + items + "</div>";
    }).join("");
  })();

  /* Services */
  $("#serviceList").innerHTML = data.services.map(function (s, i) {
    return '<div class="service reveal"><button class="service-head" aria-expanded="false">' +
      '<span class="service-num">0' + (i + 1) + '</span>' +
      '<span class="service-title">' + esc(s.title) + "</span>" +
      '<span class="service-arrow" aria-hidden="true">↗</span></button>' +
      '<div class="service-body"><p>' + esc(s.text) + "</p></div></div>";
  }).join("");
  $$(".service-head").forEach(function (head) {
    head.addEventListener("click", function () {
      var box = head.parentElement, body = $(".service-body", box), open = box.classList.toggle("open");
      head.setAttribute("aria-expanded", open);
      body.style.maxHeight = open ? body.scrollHeight + "px" : "0";
    });
  });

  /* Projects + filtering */
  function projectCard(p) {
    var img = p.image || window.ASSETS[p.imageKey] || "";
    var btn = p.live
      ? '<a class="btn btn-red" href="' + esc(p.live) + '" target="_blank" rel="noopener">Live Preview ↗</a>'
      : '<a class="btn btn-ghost" href="' + esc(S.whatsapp) + '?text=' + encodeURIComponent("Hi Saad, can I see the " + p.title + " demo?") + '" target="_blank" rel="noopener">Demo on request</a>';
    var gh = p.github ? ' <a class="btn btn-ghost" href="' + esc(p.github) + '" target="_blank" rel="noopener">GitHub</a>' : "";
    var cs = p.caseStudy ? '<button class="case-toggle" type="button" aria-expanded="false">Read case study <span aria-hidden="true">+</span></button>' +
      '<div class="case-study" hidden>' +
      "<h4>The challenge</h4><p>" + esc(p.caseStudy.challenge) + "</p>" +
      "<h4>What I built</h4><p>" + esc(p.caseStudy.built) + "</p>" +
      "<h4>Result</h4><p>" + esc(p.caseStudy.result) + "</p></div>" : "";
    var imgTag = img
      ? '<img src="' + img + '" alt="' + esc(p.title) + ' website screenshot" loading="lazy" decoding="async">'
      : '<img src="data:image/gif;base64,R0lGODlhAQABAAAAACw=" data-image-key="' + esc(p.imageKey || "") + '" alt="' + esc(p.title) + ' website screenshot" loading="lazy" decoding="async">';
    var domain = "";
    try { domain = p.live ? new URL(p.live).hostname : ""; } catch (e) { domain = ""; }
    var frameBar = '<div class="browser-bar" aria-hidden="true"><span class="browser-dots"><i></i><i></i><i></i></span>' +
      '<span class="browser-url">' + esc(domain || "demo on request") + "</span></div>";
    var overlay = p.live
      ? '<a class="project-overlay" href="' + esc(p.live) + '" target="_blank" rel="noopener" aria-label="View ' + esc(p.title) + ' live website"><span class="overlay-pill">View Live ↗</span></a>'
      : '<a class="project-overlay" href="' + esc(S.whatsapp) + '?text=' + encodeURIComponent("Hi Saad, can I see the " + p.title + " demo?") + '" target="_blank" rel="noopener" aria-label="Ask for the ' + esc(p.title) + ' demo on WhatsApp"><span class="overlay-pill">Ask for demo ↗</span></a>';
    return '<article class="project reveal in" data-cat="' + esc(p.category) + '" data-title="' + esc(p.title) + '">' +
      '<div class="project-img">' + frameBar + imgTag + overlay + "</div>" +
      "<div><p class=\"project-cat\">" + esc(p.category) + "</p>" +
      "<h3>" + esc(p.title) + (p.accent ? " <em>" + esc(p.accent) + "</em>" : "") + "</h3>" +
      "<p>" + esc(p.description) + "</p>" +
      '<div class="tags">' + (p.tags || []).map(function (t) { return "<span>" + esc(t) + "</span>"; }).join("") + "</div>" +
      cs +
      '<div class="project-cta">' + btn + gh + "</div></div></article>";
  }
  function renderProjects(filter) {
    var list = data.projects.filter(function (p) { return filter === "All" || p.category === filter; });
    $("#projectList").innerHTML = list.map(projectCard).join("");
    $("#projectEmpty").hidden = list.length > 0;
  }
  renderProjects("All");
  /* Project screenshots (~209KB) load only when Featured Work nears the viewport */
  var projectAssetsLoading = false;
  function fillProjectImages() {
    $$("#projectList img[data-image-key]").forEach(function (im) {
      var src = window.ASSETS[im.getAttribute("data-image-key")];
      if (src) { im.src = src; im.removeAttribute("data-image-key"); }
    });
  }
  function loadProjectAssets() {
    if (projectAssetsLoading) return;
    if (window.ASSETS.ecorce) { fillProjectImages(); return; }
    projectAssetsLoading = true;
    var sc = document.createElement("script");
    sc.src = "js/assets-projects.js?v=perf1";
    sc.onload = function () { projectAssetsLoading = false; fillProjectImages(); };
    sc.onerror = function () { projectAssetsLoading = false; };
    document.body.appendChild(sc);
  }
  if ("IntersectionObserver" in window) {
    var projectIO = new IntersectionObserver(function (entries) {
      if (entries.some(function (en) { return en.isIntersecting; })) {
        projectIO.disconnect();
        loadProjectAssets();
      }
    }, { rootMargin: "600px 0px" });
    projectIO.observe($("#projects"));
  } else {
    loadProjectAssets();
  }
  $("#projectList").addEventListener("click", function (e) {
    var t = e.target.closest(".case-toggle");
    if (!t) return;
    var box = t.nextElementSibling, open = box.hidden;
    box.hidden = !open;
    t.setAttribute("aria-expanded", open);
    t.innerHTML = open ? 'Hide case study <span aria-hidden="true">−</span>' : 'Read case study <span aria-hidden="true">+</span>';
  });
  $$(".chip[data-filter]").forEach(function (chip) {
    chip.addEventListener("click", function () {
      $$(".chip[data-filter]").forEach(function (c) { c.classList.remove("active"); c.setAttribute("aria-selected", "false"); });
      chip.classList.add("active"); chip.setAttribute("aria-selected", "true");
      /* FLIP: remember where each card is, re-render, then invert+play so
         surviving cards glide to their new spot and new ones fade/scale in.
         Falls back to the existing reveal replay when reduced-motion. */
      var first = {};
      if (!reduced) $$("#projectList .project").forEach(function (el) {
        first[el.getAttribute("data-title")] = el.getBoundingClientRect();
      });
      renderProjects(chip.dataset.filter);
      if (!reduced) {
        $$("#projectList .project").forEach(function (el, i) {
          var f = first[el.getAttribute("data-title")];
          var l = el.getBoundingClientRect();
          if (f && (Math.abs(f.top - l.top) > 2 || Math.abs(f.left - l.left) > 2)) {
            el.animate([
              { transform: "translate(" + (f.left - l.left) + "px," + (f.top - l.top) + "px)" },
              { transform: "translate(0,0)" }
            ], { duration: 620, easing: "cubic-bezier(.16,1,.3,1)", delay: i * 60 });
          } else if (!f) {
            el.animate([
              { opacity: 0, transform: "translateY(26px) scale(.98)" },
              { opacity: 1, transform: "translateY(0) scale(1)" }
            ], { duration: 560, easing: "cubic-bezier(.16,1,.3,1)", delay: i * 70, fill: "backwards" });
          }
        });
        var empty = $("#projectEmpty");
        if (!empty.hidden) empty.animate(
          [{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "none" }],
          { duration: 450, easing: "ease-out" });
      }
    });
  });

  /* ---------- Nav ---------- */
  var burger = $("#burger"), navLinks = $("#navLinks");
  function setMenu(open) {
    navLinks.classList.toggle("open", open);
    burger.classList.toggle("open", open);
    document.body.classList.toggle("menu-open", open);
    burger.setAttribute("aria-expanded", open);
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  burger.addEventListener("click", function () { setMenu(!navLinks.classList.contains("open")); });
  $$("#navLinks a").forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });
  addEventListener("resize", function () { if (innerWidth > 860) setMenu(false); });
  var sections = ["home", "demo", "about", "services", "projects", "faq", "play", "contact"];
  window.addEventListener("scroll", function () {
    var current = "home";
    sections.forEach(function (id) {
      var el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.45) current = id;
    });
    $$("#navLinks a").forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + current); });
  }, { passive: true });

  /* Reveal on scroll */
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  $$(".reveal").forEach(function (el) { io.observe(el); });

  /* ---------- Intro loader ---------- */
  (function intro() {
    var el = $("#intro"), word = $(".intro-word", el);
    function finish() {
      el.classList.add("done");
      try { sessionStorage.setItem("introSeen", "1"); } catch (e) {}
      setTimeout(function () { el.remove(); }, 750);
    }
    var seen = false;
    try { seen = sessionStorage.getItem("introSeen") === "1"; } catch (e) {}
    if (seen || reduced) { el.remove(); return; }
    el.addEventListener("click", finish);
    el.addEventListener("keydown", finish);
    function showWord(text, hold, next) {
      word.innerHTML = text.split("").map(function (ch) { return "<span>" + ch + "</span>"; }).join("");
      $$("span", word).forEach(function (s, i) { setTimeout(function () { s.classList.add("in"); }, 60 * i); });
      setTimeout(next, 60 * text.length + hold);
    }
    setTimeout(function () {
      showWord("SAAD", 650, function () {
        $$("span", word).forEach(function (s) { s.classList.remove("in"); });
        setTimeout(function () { showWord("PORTFOLIO", 750, finish); }, 320);
      });
    }, 1050);
    setTimeout(function () { if (document.body.contains(el)) finish(); }, 5200); /* safety */
  })();

  /* ---------- Starfield ---------- */
  (function stars() {
    var c = $("#starfield"), ctx = c.getContext("2d"), pts = [];
    var lastW = 0;
    function size() {
      if (Math.abs(innerWidth - lastW) < 2 && pts.length) { c.height = innerHeight; return; }
      lastW = innerWidth;
      c.width = innerWidth; c.height = innerHeight;
      pts = Array.from({ length: Math.min(innerWidth < 640 ? 38 : 160, innerWidth / 9) }, function () {
        return { x: Math.random() * c.width, y: Math.random() * c.height, r: Math.random() * 1.4 + .3, s: Math.random() * .18 + .04, tw: Math.random() * Math.PI * 2 };
      });
    }
    size(); addEventListener("resize", size);
    (function loop(t) {
      if (document.hidden) { if (!reduced) requestAnimationFrame(loop); return; }
      ctx.clearRect(0, 0, c.width, c.height);
      var light = document.documentElement.getAttribute("data-theme") === "light";
      ctx.fillStyle = light ? "#b45309" : "#cdd9ee";
      pts.forEach(function (p) {
        p.y -= p.s; if (p.y < -2) { p.y = c.height + 2; p.x = Math.random() * c.width; }
        ctx.globalAlpha = (.35 + .4 * Math.abs(Math.sin(t / 900 + p.tw))) * (light ? .45 : 1);
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fill();
      });
      ctx.globalAlpha = 1;
      if (!reduced) requestAnimationFrame(loop);
    })(0);
  })();

  /* ---------- Particle portrait ---------- */
  (function portrait() {
    var canvas = $("#portrait"), ctx = canvas.getContext("2d");
    var particles = [], mouse = { x: -9999, y: -9999 }, W = 0, H = 0, disperse = 0;
    var img = new Image();
    img.onload = build;
    img.src = window.ASSETS.photo;

    function build() {
      var rect = canvas.getBoundingClientRect();
      var dpr = Math.min(devicePixelRatio || 1, rect.width < 640 ? 1.25 : 2);
      W = rect.width; H = rect.height;
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      /* Sample the photo: crop head/shoulders/arms (top ~80%) */
      var cropW = img.width * 0.96, cropH = img.height * 0.80;
      var cropX = img.width * 0.02, cropY = 0;
      var scale = Math.min(W / cropW, H / cropH) * 1.04;
      var dw = cropW * scale, dh = cropH * scale;
      var ox = (W - dw) / 2, oy = (H - dh) / 2;
      var off = document.createElement("canvas");
      var step = W < 480 ? 6.2 : (W < 860 ? 5 : 3.4);
      off.width = Math.ceil(dw / step); off.height = Math.ceil(dh / step);
      var octx = off.getContext("2d");
      octx.drawImage(img, cropX, cropY, cropW, cropH, 0, 0, off.width, off.height);
      var px = octx.getImageData(0, 0, off.width, off.height).data;
      /* Luminance grid first: light mode needs a locally-averaged tone so
         bright hair strands surrounded by dark hair don't punch white
         holes in the silhouette (the washed-out light portrait bug). */
      var gw = off.width, gh = off.height, lums = new Float32Array(gw * gh);
      for (var gi = 0; gi < gw * gh; gi++) {
        var gp = gi * 4;
        lums[gi] = (px[gp] * .299 + px[gp + 1] * .587 + px[gp + 2] * .114) / 255;
      }
      particles = [];
      for (var y = 0; y < gh; y++) {
        for (var x = 0; x < gw; x++) {
          var lum = lums[y * gw + x];
          /* Photo background is near-black (lum ~0.02); 0.05 keeps the
             dark hair/shirt mass that 0.09 used to cut away, without
             pulling in background gradient speckles. Dark mode still
             only draws lum >= 0.09, exactly as before. */
          if (lum < 0.05) continue;
          var sum = 0, cnt = 0;
          for (var dy = -1; dy <= 1; dy++) for (var dx = -1; dx <= 1; dx++) {
            var nx = x + dx, ny = y + dy;
            if (nx < 0 || ny < 0 || nx >= gw || ny >= gh) continue;
            sum += lums[ny * gw + nx]; cnt++;
          }
          var tone = 0.65 * (sum / cnt) + 0.35 * lum;
          /* Halftone ink curve: skin (tone ~0.65) stays a light stipple,
             eyes/brows/shadow (tone ~0.2-0.35) go strong, hair/shirt
             (tone < 0.15) near-solid. Precomputed for the render loop. */
          var ink = Math.pow(Math.max(0, Math.min(1, (0.90 - tone) / 0.865)), 1.35);
          var hx = ox + x * step, hy = oy + y * step;
          particles.push({
            hx: hx, hy: hy,
            x: hx + (Math.random() - .5) * 260, y: hy - Math.random() * 220 - 40,
            vx: 0, vy: 0,
            r: (0.55 + lum * 1.5) * (W < 480 ? .85 : 1),
            a: 0.25 + lum * 0.75,
            warm: lum > 0.62,
            lum: lum,
            lr: step * (0.11 + 0.40 * Math.sqrt(ink)),
            la: 0.30 + 0.68 * ink
          });
        }
      }
    }
    var resizeT, lastPW = innerWidth;
    addEventListener("resize", function () {
      if (Math.abs(innerWidth - lastPW) < 2) return; /* mobile URL-bar show/hide */
      lastPW = innerWidth;
      clearTimeout(resizeT); resizeT = setTimeout(build, 220);
    });
    function setMouse(e) {
      var r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    }
    canvas.addEventListener("pointermove", function (e) { if (e.pointerType !== "touch") setMouse(e); });
    canvas.addEventListener("pointerdown", setMouse); /* tap = scatter burst */
    ["pointerup", "pointercancel", "pointerleave"].forEach(function (ev) {
      canvas.addEventListener(ev, function () {
        setTimeout(function () { mouse.x = -9999; mouse.y = -9999; }, 450);
      });
    });
    var portraitVisible = true;
    new IntersectionObserver(function (en) { portraitVisible = en[0].isIntersecting; }, { threshold: 0.02 }).observe(canvas);
    addEventListener("scroll", function () {
      var r = canvas.getBoundingClientRect();
      disperse = Math.max(0, Math.min(1, -r.top / (r.height * 0.85)));
    }, { passive: true });

    var lightPortrait = false;
    (function loop() {
      if (!portraitVisible || !W || document.hidden) { requestAnimationFrame(loop); return; }
      lightPortrait = document.documentElement.getAttribute("data-theme") === "light";
      ctx.clearRect(0, 0, W, H);
      for (var n = 0; n < particles.length; n++) {
        var p = particles[n];
        var tx = p.hx, ty = p.hy - disperse * (140 + (p.hy / Math.max(H, 1)) * 160);
        var dx = p.x - mouse.x, dy = p.y - mouse.y, d2 = dx * dx + dy * dy;
        if (d2 < 6400) { var d = Math.sqrt(d2) || 1, f = (80 - d) / 80 * 3.2; p.vx += dx / d * f; p.vy += dy / d * f; }
        p.vx += (tx - p.x) * 0.045; p.vy += (ty - p.y) * 0.045;
        p.vx *= 0.86; p.vy *= 0.86;
        p.x += p.vx; p.y += p.vy;
        if (lightPortrait) {
          /* Ink halftone on ivory: radius/alpha precomputed from the
             gamma ink curve in build() — face features read clearly,
             hair/shirt form a solid silhouette, skin stays light. */
          ctx.globalAlpha = p.la * (1 - disperse * 0.75);
          ctx.fillStyle = "#1c1917";
          ctx.beginPath(); ctx.arc(p.x, p.y, p.lr, 0, 7); ctx.fill();
        } else if (p.lum >= 0.09) { /* dark mode unchanged: same set as before */
          ctx.globalAlpha = p.a * (1 - disperse * 0.75);
          ctx.fillStyle = p.warm ? "#ffffff" : "#b9c8de";
          ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      requestAnimationFrame(loop);
    })();
  })();


  /* ---------- Testimonials (real only, empty by default) ---------- */
  (function testimonials() {
    var list = (data.testimonials || []).filter(function (t) { return t && t.quote && t.name; });
    var box = $("#testimonialList");
    var reviewsSec = $("#reviews"), guaranteeSec = $("#guarantee");
    if (!list.length) {
      /* No real reviews yet: hide CLIENT WORDS, show the guarantee strip.
         Adding a testimonial in admin brings CLIENT WORDS back automatically. */
      if (reviewsSec) reviewsSec.hidden = true;
      if (guaranteeSec) guaranteeSec.hidden = false;
      box.innerHTML = "";
      return;
    }
    if (reviewsSec) reviewsSec.hidden = false;
    if (guaranteeSec) guaranteeSec.hidden = true;
    box.innerHTML = '<div class="testimonial-grid">' + list.map(function (t) {
      var stars = "";
      var rating = Math.max(0, Math.min(5, Math.round(+t.rating || 5)));
      for (var i = 0; i < 5; i++) stars += i < rating ? "★" : "☆";
      return '<figure class="glass testimonial reveal in"><div class="stars" aria-label="' + rating + ' out of 5 stars">' + stars + "</div>" +
        "<blockquote>“" + esc(t.quote) + "”</blockquote>" +
        "<figcaption><strong>" + esc(t.name) + "</strong>" + (t.business ? "<span>" + esc(t.business) + "</span>" : "") + "</figcaption></figure>";
    }).join("") + "</div>";
  })();

  /* ---------- FAQ accordion ---------- */
  $$(".faq-body").forEach(function (body) {
    var inner = document.createElement("div");
    inner.className = "faq-inner";
    while (body.firstChild) inner.appendChild(body.firstChild);
    body.appendChild(inner);
  });
  $$(".faq-head").forEach(function (head) {
    head.addEventListener("click", function () {
      var box = head.parentElement, open = box.classList.toggle("open");
      head.setAttribute("aria-expanded", open);
    });
  });

  /* ---------- Intro video (lazy: video.js loads on first play) ---------- */
  (function introVideo() {
    var video = $("#introVideo"), playBtn = $("#videoPlay");
    if (!video || !playBtn) return;
    video.poster = window.ASSETS.photo;
    var loading = false;
    playBtn.addEventListener("click", function () {
      if (loading) return;
      function start() {
        if (!video.src && window.PORTFOLIO_VIDEO) video.src = window.PORTFOLIO_VIDEO;
        video.controls = true;
        playBtn.hidden = true;
        var pr = video.play();
        if (pr && pr.catch) pr.catch(function () { playBtn.hidden = false; });
      }
      if (window.PORTFOLIO_VIDEO) { start(); return; }
      loading = true;
      playBtn.querySelector("span:last-child").textContent = "Loading…";
      var sc = document.createElement("script");
      sc.src = "js/video.js?v=perf1";
      sc.onload = function () { loading = false; start(); };
      sc.onerror = function () {
        loading = false;
        playBtn.querySelector("span:last-child").textContent = "Video couldn't load — tap to retry";
      };
      document.body.appendChild(sc);
    });
    video.addEventListener("ended", function () { video.controls = false; playBtn.hidden = false; });
  })();

  /* ---------- Copy email ---------- */
  $("#copyEmail").addEventListener("click", function () {
    var btn = this;
    function done() { btn.textContent = "Copied ✓"; setTimeout(function () { btn.textContent = "Copy email"; }, 2000); }
    if (navigator.clipboard) navigator.clipboard.writeText(S.email).then(done, done);
    else done();
  });

  /* ---------- Forms: real email backend (FormSubmit) + local backup ---------- */
  var FORM_ENDPOINT = "https://formsubmit.co/ajax/" + S.email;
  function saveInquiry(entry) {
    try {
      var list = JSON.parse(localStorage.getItem("portfolioInquiries") || "[]");
      list.unshift(entry);
      localStorage.setItem("portfolioInquiries", JSON.stringify(list));
    } catch (ex) {}
  }
  function sendInquiry(payload) {
    return fetch(FORM_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(payload)
    }).then(function (res) {
      return res.json().catch(function () { return {}; }).then(function (body) {
        var ok = res.ok && (body.success === true || body.success === "true");
        if (!ok) throw new Error("form backend rejected");
        return body;
      });
    });
  }
  function setBusy(btn, busy, label) {
    btn.disabled = busy;
    btn.textContent = busy ? "Sending…" : label;
  }

  /* Free demo form */
  (function demoForm() {
    var f = $("#demoForm");
    if (!f) return;
    var waBtn = $("#demoWhatsApp");
    function waLink() {
      var business = f.business.value.trim(), type = f.type.value, msg = f.message.value.trim();
      var text = "Hi Saad, I want a free website demo for my business" +
        (business ? " (" + business + ")" : "") + ". Website type: " + type + "." +
        (msg ? " " + msg : "");
      waBtn.href = S.whatsapp + "?text=" + encodeURIComponent(text);
    }
    ["input", "change"].forEach(function (ev) { f.addEventListener(ev, waLink); });
    waLink();
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var business = f.business.value.trim(), whatsapp = f.whatsapp.value.trim(),
          type = f.type.value, msg = f.message.value.trim();
      var err = $("#demoError"), ok = $("#demoOk"), fallback = $("#demoFallback"), btn = $("#demoSubmit");
      ok.hidden = true; fallback.hidden = true;
      if (!business || whatsapp.replace(/\D/g, "").length < 7) {
        err.textContent = "Please add your business name and a valid WhatsApp number.";
        return;
      }
      err.textContent = "";
      saveInquiry({ name: business, email: "", whatsapp: whatsapp, type: type,
        message: "FREE DEMO request — " + type + (msg ? ": " + msg : ""), date: new Date().toISOString() });
      setBusy(btn, true, "Build my free demo");
      sendInquiry({
        name: business, whatsapp: whatsapp, website_type: type,
        message: msg || "(no extra message)",
        _subject: "FREE DEMO request — " + business,
        _template: "table", _captcha: "false"
      }).then(function () {
        f.reset(); waLink(); ok.hidden = false; if (window.portfolioCelebrate) window.portfolioCelebrate(ok);
      }).catch(function () {
        fallback.hidden = false;
        err.textContent = "Sending failed — your details are saved on this device, but please also tap WhatsApp below so I get it instantly.";
      }).finally(function () { setBusy(btn, false, "Build my free demo"); });
    });
  })();

  /* Contact form */
  $("#contactForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var f = e.target, name = f.name.value.trim(), email = f.email.value.trim(), msg = f.message.value.trim();
    var err = $("#formError"), ok = $("#formOk"), fallback = $("#formFallback"), btn = $("#contactSubmit");
    ok.hidden = true; fallback.hidden = true;
    if (!name || !msg || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      err.textContent = "Please fill your name, a valid email and a message.";
      return;
    }
    err.textContent = "";
    saveInquiry({ name: name, email: email, message: msg, date: new Date().toISOString() });
    setBusy(btn, true, "Send message");
    sendInquiry({
      name: name, email: email, message: msg,
      _subject: "New portfolio inquiry — Saad Jameel Portfolio",
      _template: "table", _captcha: "false"
    }).then(function () {
      f.reset(); ok.hidden = false; if (window.portfolioCelebrate) window.portfolioCelebrate(ok);
    }).catch(function () {
      fallback.hidden = false;
      err.textContent = "Sending failed — please use WhatsApp or email below so your message reaches me.";
    }).finally(function () { setBusy(btn, false, "Send message"); });
  });


  /* Free website audit form */
  (function auditForm() {
    var f = $("#auditForm");
    if (!f) return;
    var waBtn = $("#auditWhatsApp");
    function waLink() {
      var business = f.business.value.trim(), website = f.website.value.trim(), msg = f.message.value.trim();
      var text = "Hi Saad, please audit my website for free." +
        (business ? " Business: " + business + "." : "") +
        (website ? " Website: " + website + "." : "") +
        (msg ? " " + msg : "");
      waBtn.href = S.whatsapp + "?text=" + encodeURIComponent(text);
    }
    ["input", "change"].forEach(function (ev) { f.addEventListener(ev, waLink); });
    waLink();
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var business = f.business.value.trim(), website = f.website.value.trim(),
          contact = f.contact.value.trim(), msg = f.message.value.trim();
      var err = $("#auditError"), ok = $("#auditOk"), fallback = $("#auditFallback"), btn = $("#auditSubmit");
      ok.hidden = true; fallback.hidden = true;
      var siteOk = /^(https?:\/\/)?[^\s.]+\.[^\s]{2,}$/i.test(website);
      var contactOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact) || contact.replace(/\D/g, "").length >= 7;
      if (!business || !siteOk || !contactOk) {
        err.textContent = "Please add your business name, a valid website link, and your WhatsApp or email.";
        return;
      }
      err.textContent = "";
      saveInquiry({ name: business, email: contact.indexOf("@") > -1 ? contact : "", whatsapp: contact.indexOf("@") > -1 ? "" : contact,
        message: "FREE AUDIT request — " + website + (msg ? ": " + msg : ""), date: new Date().toISOString() });
      setBusy(btn, true, "Send my free audit");
      sendInquiry({
        name: business, website: website, contact: contact,
        message: msg || "(no extra message)",
        _subject: "Free Website Audit request — Saad Jameel Portfolio",
        _template: "table", _captcha: "false"
      }).then(function () {
        f.reset(); waLink(); ok.hidden = false; if (window.portfolioCelebrate) window.portfolioCelebrate(ok);
      }).catch(function () {
        fallback.hidden = false;
        err.textContent = "Sending failed — your details are saved on this device, but please also tap WhatsApp below so I get it instantly.";
      }).finally(function () { setBusy(btn, false, "Send my free audit"); });
    });
  })();

  /* Book a free call: modal + form (no Calendly — Saad confirms on WhatsApp) */
  (function bookCall() {
    var modal = $("#bookModal"), f = $("#bookForm");
    if (!modal || !f) return;
    var tz = "";
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) {}
    $("#bookTz").textContent = tz || "your local time";
    var dateInput = f.date;
    try { dateInput.min = new Date().toISOString().slice(0, 10); } catch (e) {}
    var lastFocus = null;
    function open() {
      lastFocus = document.activeElement;
      modal.hidden = false;
      document.body.classList.add("modal-open");
      var first = f.querySelector("input");
      if (first) first.focus();
    }
    function close() {
      modal.hidden = true;
      document.body.classList.remove("modal-open");
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }
    $$(".book-call-btn").forEach(function (b) { b.addEventListener("click", open); });
    $("#bookClose").addEventListener("click", close);
    modal.addEventListener("click", function (e) { if (e.target === modal) close(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !modal.hidden) close(); });
    var waBtn = $("#bookWhatsApp");
    function waLink() {
      var name = f.name.value.trim(), date = f.date.value, time = f.time.value, topic = f.topic.value;
      var text = "Hi Saad, I want to book a free call." +
        (name ? " I'm " + name + "." : "") +
        " Topic: " + topic + "." +
        (date ? " Preferred date: " + date + "." : "") +
        (time ? " Time: " + time + (tz ? " (" + tz + ")" : "") + "." : "");
      waBtn.href = S.whatsapp + "?text=" + encodeURIComponent(text);
    }
    ["input", "change"].forEach(function (ev) { f.addEventListener(ev, waLink); });
    waLink();
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = f.name.value.trim(), whatsapp = f.whatsapp.value.trim(),
          date = f.date.value, time = f.time.value, topic = f.topic.value;
      var err = $("#bookError"), ok = $("#bookOk"), fallback = $("#bookFallback"), btn = $("#bookSubmit");
      ok.hidden = true; fallback.hidden = true;
      if (!name || whatsapp.replace(/\D/g, "").length < 7 || !date || !time) {
        err.textContent = "Please add your name, WhatsApp number, and a preferred date and time.";
        return;
      }
      err.textContent = "";
      saveInquiry({ name: name, email: "", whatsapp: whatsapp,
        message: "CALL BOOKING — " + topic + " on " + date + " at " + time + (tz ? " (" + tz + ")" : ""),
        date: new Date().toISOString() });
      setBusy(btn, true, "Request this call");
      sendInquiry({
        name: name, whatsapp: whatsapp, topic: topic,
        preferred_date: date, preferred_time: time, timezone: tz || "(not detected)",
        message: "Free call request: " + topic + " on " + date + " at " + time + (tz ? " (" + tz + ")" : ""),
        _subject: "Call booking request — Saad Jameel Portfolio",
        _template: "table", _captcha: "false"
      }).then(function () {
        f.reset(); waLink(); ok.hidden = false; if (window.portfolioCelebrate) window.portfolioCelebrate(ok);
      }).catch(function () {
        fallback.hidden = false;
        err.textContent = "Sending failed — please tap WhatsApp below so your time is locked in.";
      }).finally(function () { setBusy(btn, false, "Request this call"); });
    });
  })();

  /* One-pager PDF: lazy-loads only on click, like the CV */
  (function onePager() {
    var btn = $("#onepagerBtn");
    if (!btn) return;
    var loading = false;
    btn.addEventListener("click", function () {
      if (window.ASSETS.onepager) { download(); return; }
      if (loading) return;
      loading = true;
      var label = btn.textContent;
      btn.textContent = "Preparing one-pager…";
      var sc = document.createElement("script");
      sc.src = "js/assets-onepager.js?v=perf1";
      sc.onload = function () {
        loading = false; btn.textContent = label;
        if (window.ASSETS.onepager) download();
      };
      sc.onerror = function () { loading = false; btn.textContent = "Couldn't load — tap to retry"; };
      document.body.appendChild(sc);
      function download() {
        var a = document.createElement("a");
        a.href = window.ASSETS.onepager;
        a.download = "Saad-Jameel-One-Pager.pdf";
        document.body.appendChild(a); a.click(); a.remove();
      }
    });
  })();

  /* ---------- Breakout game ---------- */
  (function game() {
    var canvas = $("#game"), ctx = canvas.getContext("2d");
    var W = 0, H = 0, blocks = [], score = 0, lives = 3, total = 0;
    var paddle = { w: 110, h: 10, x: 0 }, ball = { x: 0, y: 0, vx: 0, vy: 0, r: 7 };
    var playing = false, auto = true, keys = {}, running = false;
    if (!CanvasRenderingContext2D.prototype.roundRect) {
      CanvasRenderingContext2D.prototype.roundRect = function (x, y, w, h) { this.rect(x, y, w, h); return this; };
    }

    function buildBlocks() {
      blocks = [];
      var off = document.createElement("canvas");
      off.width = 460; off.height = 150;
      var o = off.getContext("2d");
      o.fillStyle = "#fff"; o.textAlign = "center"; o.textBaseline = "middle";
      o.font = "700 52px 'Space Grotesk', Arial";
      o.fillText("WEBSITES", 230, 38);
      o.fillText("THAT SHIP", 230, 102);
      var px = o.getImageData(0, 0, off.width, off.height).data;
      var bw = W * 0.86, bh = bw * (150 / 460), ox = (W - bw) / 2, oy = H * 0.08;
      var stepX = bw / 92, stepY = bh / 30;
      for (var gy = 0; gy < 30; gy++) for (var gx = 0; gx < 92; gx++) {
        var sx = Math.floor((gx + .5) / 92 * 460), sy = Math.floor((gy + .5) / 30 * 150);
        if (px[(sy * 460 + sx) * 4 + 3] > 120) {
          blocks.push({ x: ox + gx * stepX, y: oy + gy * stepY, w: stepX - 1.6, h: stepY - 1.6, alive: true });
        }
      }
      total = blocks.length;
    }
    function resetBall() {
      ball.x = W / 2; ball.y = H - 70;
      var a = (Math.random() * .7 - .35) - Math.PI / 2, sp = Math.max(3.6, Math.min(W, H) / 95);
      ball.vx = Math.cos(a) * sp; ball.vy = Math.sin(a) * sp;
    }
    function reset() {
      score = 0; lives = 3; buildBlocks(); resetBall();
      paddle.x = W / 2 - paddle.w / 2;
      $("#gameScore").textContent = "0"; $("#gameLives").textContent = "3";
      $("#gameHint").textContent = auto ? (matchMedia("(pointer:coarse)").matches ? "Tap and drag to play" : "Click or move to play") : "Break them all";
    }
    function size() {
      var r = canvas.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, r.width < 640 ? 1.25 : 2);
      W = r.width; H = r.height;
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      paddle.w = Math.max(88, W * (W < 640 ? 0.26 : 0.16));
      reset();
    }
    function takeControl() {
      if (auto) { auto = false; reset(); }
      playing = true;
      $("#gameHint").textContent = "Break them all";
    }
    canvas.addEventListener("pointermove", function (e) {
      takeControl();
      var r = canvas.getBoundingClientRect();
      paddle.x = Math.max(0, Math.min(W - paddle.w, e.clientX - r.left - paddle.w / 2));
    });
    canvas.addEventListener("pointerdown", takeControl);
    canvas.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") { takeControl(); keys[e.key] = true; e.preventDefault(); }
    });
    canvas.addEventListener("keyup", function (e) { keys[e.key] = false; });
    $("#gameReset").addEventListener("click", function () { auto = false; playing = true; reset(); canvas.focus(); });

    function step() {
      if (keys.ArrowLeft) paddle.x = Math.max(0, paddle.x - 8);
      if (keys.ArrowRight) paddle.x = Math.min(W - paddle.w, paddle.x + 8);
      if (auto) paddle.x += ((ball.x - paddle.w / 2) - paddle.x) * 0.14;
      ball.x += ball.vx; ball.y += ball.vy;
      if (ball.x < ball.r || ball.x > W - ball.r) ball.vx *= -1;
      if (ball.y < ball.r) ball.vy *= -1;
      var py = H - 34;
      if (ball.vy > 0 && ball.y + ball.r >= py && ball.y + ball.r <= py + paddle.h + 8 &&
          ball.x >= paddle.x - 4 && ball.x <= paddle.x + paddle.w + 4) {
        var rel = (ball.x - (paddle.x + paddle.w / 2)) / (paddle.w / 2);
        var sp = Math.hypot(ball.vx, ball.vy) * 1.012;
        var ang = rel * 1.05 - Math.PI / 2;
        ball.vx = Math.cos(ang) * sp; ball.vy = Math.sin(ang) * sp;
        ball.y = py - ball.r;
      }
      for (var i = 0; i < blocks.length; i++) {
        var b = blocks[i];
        if (!b.alive) continue;
        if (ball.x + ball.r > b.x && ball.x - ball.r < b.x + b.w && ball.y + ball.r > b.y && ball.y - ball.r < b.y + b.h) {
          b.alive = false; score++;
          $("#gameScore").textContent = score + " / " + total;
          var overlapX = Math.min(ball.x + ball.r - b.x, b.x + b.w - (ball.x - ball.r));
          var overlapY = Math.min(ball.y + ball.r - b.y, b.y + b.h - (ball.y - ball.r));
          if (overlapX < overlapY) ball.vx *= -1; else ball.vy *= -1;
          break;
        }
      }
      if (score >= total && total > 0) {
        $("#gameHint").textContent = "You broke it all. Respect.";
        buildBlocks(); score = 0; $("#gameScore").textContent = "0 / " + total;
      }
      if (ball.y - ball.r > H) {
        if (auto) { resetBall(); }
        else {
          lives--; $("#gameLives").textContent = lives;
          if (lives <= 0) { $("#gameHint").textContent = "Game over — hit Reset"; lives = 3; $("#gameLives").textContent = lives; buildBlocks(); score = 0; }
          resetBall();
        }
      }
    }
    function draw() {
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = document.documentElement.getAttribute("data-theme") === "light" ? "#292524" : "#e8edf5";
      blocks.forEach(function (b) { if (b.alive) { ctx.beginPath(); ctx.roundRect(b.x, b.y, b.w, b.h, 2); ctx.fill(); } });
      ctx.fillStyle = "#ff3b1f";
      ctx.beginPath(); ctx.roundRect(paddle.x, H - 34, paddle.w, paddle.h, 5); ctx.fill();
      ctx.shadowColor = "rgba(255,59,31,.8)"; ctx.shadowBlur = 16;
      ctx.beginPath(); ctx.arc(ball.x, ball.y, ball.r, 0, 7); ctx.fill();
      ctx.shadowBlur = 0;
    }
    new IntersectionObserver(function (entries) {
      running = entries[0].isIntersecting;
    }, { threshold: 0.15 }).observe(canvas);
    (function loop() {
      if (running && W) { step(); draw(); }
      requestAnimationFrame(loop);
    })();
    var rt, lastGW = innerWidth;
    addEventListener("resize", function () {
      if (Math.abs(innerWidth - lastGW) < 2) return; /* don't reset game on URL-bar resize */
      lastGW = innerWidth;
      clearTimeout(rt); rt = setTimeout(size, 220);
    });
    size();
  })();
})();
