/* Default portfolio data. The site reads localStorage 'portfolioData' overrides
   (saved from admin.html) and falls back to these defaults.
   DATA_VERSION 4 (2026-12-26): projects are only the ones Saad gives —
   ÉCORCE Parfums + PowerHouse Gym + POSTURA; older saved project lists are
   migrated away, while settings/skills/services/testimonials and inquiries
   are preserved. Projects added in admin on v4 survive (version matches). */
window.DATA_VERSION = 4;
window.DEFAULT_DATA = {
  settings: {
    heroRole: "Web Developer",
    heroSub: "I build fast, modern websites for businesses — business sites, e-commerce stores and custom web experiences that turn visitors into customers.",
    aboutText: "I'm a freelance web developer based in Pakistan, working with clients locally and worldwide. I build business, e-commerce and custom websites with HTML, CSS, JavaScript and React — using AI-assisted development to ship faster without cutting quality.",
    aboutText2: "I build business, e-commerce and luxury brand websites — clean design, mobile-first layouts, and pages that actually help a business get inquiries and sales.",
    contactText: "Have a business that needs a website, or a store that needs a redesign? Tell me about it — I usually reply the same day.",
    email: "saadjameel2208@gmail.com",
    whatsapp: "https://wa.me/923277377973",
    fiverr: "https://www.fiverr.com/mrwebdevvv",
    instagram: "https://instagram.com/mrwebdevv",
    linkedin: "",
    github: ""
  },
  skills: [
    "HTML5", "CSS3", "JavaScript", "React", "Node.js", "REST APIs",
    "Git", "GitHub", "Responsive Design", "E-commerce", "WordPress",
    "SEO", "Google Ads", "Social Media Marketing", "Digital Strategy",
    "AI-Assisted Development", "Vercel"
  ],
  services: [
    { title: "Business Websites", text: "A clean, fast, mobile-first website for your business — services, gallery, contact and WhatsApp built in, so customers can find you and reach you in one tap." },
    { title: "E-commerce Stores", text: "Online stores with product pages, cart and checkout flow, designed to look premium and make buying easy on any phone." },
    { title: "Website Redesign", text: "Your old or slow website, rebuilt modern: better design, faster loading, clearer content and a layout that works on mobile first." },
    { title: "AI-Assisted Web Development", text: "Modern development workflow using AI tools to build and iterate faster — custom features, animations and admin panels without agency timelines." },
    { title: "SEO & Digital Growth", text: "Search-friendly structure, meta tags, sitemaps and performance basics, plus guidance on Google Ads and social media to bring visitors in." }
  ],
  projects: [
    {
      title: "ÉCORCE",
      accent: "Parfums",
      category: "Development",
      description: "A luxury perfume e-commerce experience — cinematic preloader, floating fragrance bottles, a burgundy seal hero, fullscreen menu, fragrance story with buy section, notes journey and gallery.",
      caseStudy: {
        challenge: "A perfume brand needed a cinematic, luxury feel online — not a plain shop grid.",
        built: "An ivory, burgundy and gold experience: preloader counter, 10 floating fragrance bottles, burgundy seal hero, fullscreen menu, fragrance story with buy section, notes journey and gallery.",
        result: "Live on Vercel with smooth scroll motion and a mobile-friendly layout."
      },
      tags: ["E-commerce", "Luxury Branding", "Animation", "Responsive"],
      imageKey: "ecorce",
      image: "",
      live: "https://ecorce-perfume-website.vercel.app",
      github: "https://github.com/huzaifajameel3434-debug/ecorce-perfume-website"
    },
    {
      title: "PowerHouse",
      accent: "Gym",
      category: "Development",
      description: "A cinematic gym website — dark hero with giant POWER letters and a red neon circle, programs, membership plans, trainers, facilities, reviews and WhatsApp contact.",
      caseStudy: {
        challenge: "A normal gym needed a website that feels powerful, not a plain template.",
        built: "A cinematic dark hero with scroll chapters, plus complete normal-gym sections: programs, monthly, quarterly and yearly plans, trainers, facilities, reviews, a join form and WhatsApp contact.",
        result: "Live on Vercel and mobile-friendly — members can explore plans and join in a few taps."
      },
      tags: ["Gym Website", "Membership Plans", "Animation", "WhatsApp Booking"],
      imageKey: "powerhouse",
      image: "",
      live: "https://powerhouse-gym-website.vercel.app/",
      github: "https://github.com/huzaifajameel3434-debug/powerhouse-gym-website"
    },
    {
      title: "POSTURA",
      accent: "Store",
      category: "Development",
      description: "A premium ergonomic e-commerce store — product catalogue, collections, journal, fit finder, cart and wishlist, with a full admin panel.",
      caseStudy: {
        challenge: "An ergonomic comfort brand needed a premium store that feels considered, not a generic shop.",
        built: "An elegant storefront with collections, 30 live products, a journal, fit finder, wishlist and cart, and a full admin panel to manage products.",
        result: "Live on Vercel, mobile-friendly and ready to sell."
      },
      tags: ["E-commerce", "Admin Panel", "Product Catalogue", "Responsive"],
      imageKey: "postura",
      image: "",
      live: "https://getpostura.vercel.app/",
      github: ""
    }
  ],
  /* Real client testimonials only — add via admin when a client gives a review.
     Empty by design: the site shows an honest "first reviews coming" state. */
  testimonials: []
};

/* Merge stored overrides over defaults (shared by site + admin). */
window.loadPortfolioData = function () {
  var data = JSON.parse(JSON.stringify(window.DEFAULT_DATA));
  try {
    var raw = localStorage.getItem("portfolioData");
    if (raw) {
      var saved = JSON.parse(raw);
      if (saved.version !== window.DATA_VERSION) {
        /* Migrate: replace saved projects with current defaults, keep the rest */
        saved.projects = JSON.parse(JSON.stringify(window.DEFAULT_DATA.projects));
        if (saved.settings && /^My recent work includes/.test(saved.settings.aboutText2 || "")) {
          saved.settings.aboutText2 = window.DEFAULT_DATA.settings.aboutText2;
        }
        saved.version = window.DATA_VERSION;
        try { localStorage.setItem("portfolioData", JSON.stringify(saved)); } catch (e2) {}
      }
      if (saved.settings) Object.assign(data.settings, saved.settings);
      if (Array.isArray(saved.skills) && saved.skills.length) data.skills = saved.skills;
      if (Array.isArray(saved.services) && saved.services.length) data.services = saved.services;
      if (Array.isArray(saved.projects)) {
        data.projects = saved.projects;
        /* Backfill case studies for projects saved before they existed */
        data.projects.forEach(function (proj) {
          if (!proj.caseStudy) {
            var def = window.DEFAULT_DATA.projects.filter(function (d) { return d.title === proj.title; })[0];
            if (def && def.caseStudy) proj.caseStudy = def.caseStudy;
          }
        });
      }
      if (Array.isArray(saved.testimonials)) data.testimonials = saved.testimonials;
    }
  } catch (e) { /* corrupted storage -> defaults */ }
  data.version = window.DATA_VERSION;
  return data;
};
