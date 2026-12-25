/* Owner admin — edits persist in localStorage ('portfolioData'). */
(function () {
  "use strict";
  var data = window.loadPortfolioData();
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  function persist(msgEl) {
    localStorage.setItem("portfolioData", JSON.stringify(data));
    if (msgEl) { msgEl.textContent = "Saved ✓ — refresh the site to see changes."; setTimeout(function () { msgEl.textContent = ""; }, 3500); }
  }

  /* ---------- Projects ---------- */
  function renderProjects() {
    $("#projectEditors").innerHTML = data.projects.map(function (p, i) {
      var cats = ["Development", "Marketing", "SEO"].map(function (c) {
        return '<option' + (p.category === c ? " selected" : "") + ">" + c + "</option>";
      }).join("");
      return '<div class="item" data-i="' + i + '">' +
        '<div class="item-head"><strong>' + esc(p.title || "Untitled") + '</strong>' +
        '<button class="danger del-project" type="button">Delete</button></div>' +
        '<div class="grid2">' +
        '<label>Title<input class="p-title" value="' + esc(p.title) + '"></label>' +
        '<label>Accent word (italic)<input class="p-accent" value="' + esc(p.accent) + '"></label>' +
        '<label>Category<select class="p-category">' + cats + "</select></label>" +
        '<label>Tags (comma separated)<input class="p-tags" value="' + esc((p.tags || []).join(", ")) + '"></label>' +
        '<label>Live link (empty = demo on request)<input class="p-live" value="' + esc(p.live) + '" placeholder="https://…"></label>' +
        '<label>GitHub link<input class="p-github" value="' + esc(p.github) + '" placeholder="https://github.com/…"></label>' +
        "</div>" +
        '<label>Image URL (leave empty to keep current screenshot)<input class="p-image" value="' + esc(p.image) + '" placeholder="https://…/image.jpg"></label>' +
        '<label>Description<textarea class="p-desc" rows="2">' + esc(p.description) + "</textarea></label>" +
        '<label>Case study — the challenge<textarea class="p-case-challenge" rows="2">' + esc(p.caseStudy && p.caseStudy.challenge) + "</textarea></label>" +
        '<label>Case study — what I built<textarea class="p-case-built" rows="2">' + esc(p.caseStudy && p.caseStudy.built) + "</textarea></label>" +
        '<label>Case study — result<textarea class="p-case-result" rows="2">' + esc(p.caseStudy && p.caseStudy.result) + "</textarea></label>" +
        "</div>";
    }).join("") || "<p style='color:var(--muted)'>No projects yet.</p>";

    $$(".del-project").forEach(function (btn) {
      btn.addEventListener("click", function () {
        collectProjects();
        data.projects.splice(+btn.closest(".item").dataset.i, 1);
        renderProjects();
      });
    });
  }
  function collectProjects() {
    $$("#projectEditors .item").forEach(function (item) {
      var p = data.projects[+item.dataset.i];
      if (!p) return;
      p.title = $(".p-title", item).value.trim();
      p.accent = $(".p-accent", item).value.trim();
      p.category = $(".p-category", item).value;
      p.tags = $(".p-tags", item).value.split(",").map(function (t) { return t.trim(); }).filter(Boolean);
      p.live = $(".p-live", item).value.trim();
      p.github = $(".p-github", item).value.trim();
      p.image = $(".p-image", item).value.trim();
      p.description = $(".p-desc", item).value.trim();
      var cc = $(".p-case-challenge", item).value.trim(), cb = $(".p-case-built", item).value.trim(), cr = $(".p-case-result", item).value.trim();
      p.caseStudy = (cc || cb || cr) ? { challenge: cc, built: cb, result: cr } : null;
    });
  }
  renderProjects();
  $("#addProject").addEventListener("click", function () {
    collectProjects();
    data.projects.push({ title: "New Project", accent: "", category: "Development", description: "", tags: [], imageKey: "", image: "", live: "", github: "", caseStudy: null });
    renderProjects();
  });
  $("#saveProjects").addEventListener("click", function () { collectProjects(); persist($("#savedProjects")); });

  /* ---------- Skills ---------- */
  $("#skillsText").value = data.skills.join("\n");
  $("#saveSkills").addEventListener("click", function () {
    data.skills = $("#skillsText").value.split("\n").map(function (s) { return s.trim(); }).filter(Boolean);
    persist($("#savedSkills"));
  });

  /* ---------- Settings ---------- */
  var fields = ["heroRole", "email", "whatsapp", "fiverr", "instagram", "linkedin", "github", "heroSub", "aboutText", "aboutText2", "contactText"];
  fields.forEach(function (f) { $("#set-" + f).value = data.settings[f] || ""; });
  $("#saveSettings").addEventListener("click", function () {
    fields.forEach(function (f) { data.settings[f] = $("#set-" + f).value.trim(); });
    persist($("#savedSettings"));
  });


  /* ---------- Testimonials ---------- */
  if (!Array.isArray(data.testimonials)) data.testimonials = [];
  function renderTestimonials() {
    $("#testimonialEditors").innerHTML = data.testimonials.map(function (t, i) {
      var ratings = [5, 4, 3, 2, 1].map(function (r) {
        return '<option value="' + r + '"' + (+t.rating === r ? " selected" : "") + ">" + r + " star" + (r > 1 ? "s" : "") + "</option>";
      }).join("");
      return '<div class="item" data-i="' + i + '">' +
        '<div class="item-head"><strong>' + esc(t.name || "New testimonial") + '</strong>' +
        '<button class="danger del-testimonial" type="button">Delete</button></div>' +
        '<div class="grid2">' +
        '<label>Client name<input class="t-name" value="' + esc(t.name) + '"></label>' +
        '<label>Business<input class="t-business" value="' + esc(t.business) + '"></label>' +
        '<label>Rating<select class="t-rating">' + ratings + "</select></label>" +
        "</div>" +
        '<label>Quote (exact words from the client)<textarea class="t-quote" rows="3">' + esc(t.quote) + "</textarea></label>" +
        "</div>";
    }).join("") || "<p style='color:var(--muted)'>No testimonials yet — site shows the honest empty state.</p>";
    $$(".del-testimonial").forEach(function (btn) {
      btn.addEventListener("click", function () {
        collectTestimonials();
        data.testimonials.splice(+btn.closest(".item").dataset.i, 1);
        renderTestimonials();
      });
    });
  }
  function collectTestimonials() {
    $$("#testimonialEditors .item").forEach(function (item) {
      var t = data.testimonials[+item.dataset.i];
      if (!t) return;
      t.name = $(".t-name", item).value.trim();
      t.business = $(".t-business", item).value.trim();
      t.rating = +$(".t-rating", item).value;
      t.quote = $(".t-quote", item).value.trim();
    });
  }
  renderTestimonials();
  $("#addTestimonial").addEventListener("click", function () {
    collectTestimonials();
    data.testimonials.push({ name: "", business: "", quote: "", rating: 5 });
    renderTestimonials();
  });
  $("#saveTestimonials").addEventListener("click", function () { collectTestimonials(); persist($("#savedTestimonials")); });

  /* ---------- Inquiries ---------- */
  function renderInquiries() {
    var list = [];
    try { list = JSON.parse(localStorage.getItem("portfolioInquiries") || "[]"); } catch (e) {}
    $("#inquiryList").innerHTML = list.length ? list.map(function (q, i) {
      return '<div class="item"><div class="item-head"><strong>' + esc(q.name) + " · " + esc(q.email || q.whatsapp || "") + "</strong>" +
        '<button class="danger del-inquiry" data-i="' + i + '" type="button">Delete</button></div>' +
        "<p style='color:var(--muted)'>" + esc(q.message) + "</p>" +
        "<p style='color:#666;font-size:.8rem;margin-top:.5rem'>" + esc(new Date(q.date).toLocaleString()) + "</p></div>";
    }).join("") : "<p style='color:var(--muted)'>No inquiries yet. Messages sent from the contact form on this browser will appear here.</p>";
    $$(".del-inquiry").forEach(function (btn) {
      btn.addEventListener("click", function () {
        list.splice(+btn.dataset.i, 1);
        localStorage.setItem("portfolioInquiries", JSON.stringify(list));
        renderInquiries();
      });
    });
  }
  renderInquiries();

  /* ---------- Backup ---------- */
  $("#exportBtn").addEventListener("click", function () {
    collectProjects(); collectTestimonials();
    var blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "portfolio-data.json";
    a.click();
    URL.revokeObjectURL(a.href);
  });
  $("#importFile").addEventListener("change", function () {
    var file = this.files[0];
    if (!file) return;
    file.text().then(function (text) {
      try {
        var imported = JSON.parse(text);
        if (!imported.settings || !Array.isArray(imported.projects)) throw new Error("bad file");
        data = imported;
        persist($("#savedBackup"));
        setTimeout(function () { location.reload(); }, 600);
      } catch (e) { $("#savedBackup").textContent = "Import failed — not a valid portfolio JSON."; }
    });
  });
  $("#resetBtn").addEventListener("click", function () {
    if (!confirm("Reset all portfolio edits to defaults?")) return;
    localStorage.removeItem("portfolioData");
    location.reload();
  });
})();
