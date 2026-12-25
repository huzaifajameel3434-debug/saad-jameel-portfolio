/* Default portfolio data. The site reads localStorage 'portfolioData' overrides
   (saved from admin.html) and falls back to these defaults. */
window.DEFAULT_DATA = {
  settings: {
    heroRole: "Web Developer",
    heroSub: "I build fast, modern websites for businesses — business sites, e-commerce stores and custom web experiences that turn visitors into customers.",
    aboutText: "I'm a freelance web developer based in Pakistan, working with clients locally and worldwide. I build business, e-commerce and custom websites with HTML, CSS, JavaScript and React — using AI-assisted development to ship faster without cutting quality.",
    aboutText2: "My recent work includes live e-commerce stores and demo websites for bakeries and cake brands. I care about clean design, mobile-first layouts, and websites that actually help a business get inquiries and sales.",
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
      title: "POSTURA",
      accent: "ergonomic store",
      category: "Development",
      description: "A live e-commerce store for ergonomic products — product catalogue, bundles, journal, admin panel and a mobile-first shopping experience.",
      caseStudy: {
        challenge: "An ergonomic-products store needed to look premium and trustworthy, with room to manage a growing catalogue without touching code.",
        built: "Full e-commerce store: product catalogue and bundles, premium product pages, journal, search and wishlist, plus an admin panel for products and orders.",
        result: "Live store with 30 products published, mobile-first shopping experience and SEO-ready structure."
      },
      tags: ["E-commerce", "Admin panel", "SEO"],
      imageKey: "postura",
      image: "",
      live: "https://getpostura.vercel.app",
      github: ""
    },
    {
      title: "Brotherz&Co",
      accent: "fitness store",
      category: "Development",
      description: "Fitness e-commerce website with product listings, cart and a bold brand look built for supplements and gym gear.",
      caseStudy: {
        challenge: "A fitness brand selling supplements and gym gear needed an online store that matched its bold identity and worked smoothly on phones.",
        built: "E-commerce website with product catalogue, product pages, cart experience and a strong dark brand look.",
        result: "Live fitness store customers can browse and shop from any device."
      },
      tags: ["E-commerce", "Responsive", "Branding"],
      imageKey: "brotherz",
      image: "",
      live: "https://brotherzcofitness.vercel.app",
      github: ""
    },
    {
      title: "SOSO Bakery",
      accent: "website demo",
      category: "Development",
      description: "Demo website for a bakery — menu showcase, warm food-first design and WhatsApp ordering flow. Built as a client demo.",
      caseStudy: {
        challenge: "A bakery in Langa needed a simple way for customers to see the menu and order without a complicated checkout.",
        built: "Warm, food-first demo website with menu showcase and a WhatsApp ordering flow — customers pick items and order in chat.",
        result: "Demo ready for the owner to review, built around muffins, scones and WhatsApp orders."
      },
      tags: ["Business website", "Demo", "WhatsApp"],
      imageKey: "soso",
      image: "",
      live: "",
      github: ""
    },
    {
      title: "Alenz O'Cakes",
      accent: "website demo",
      category: "Development",
      description: "Demo website for a cake brand — elegant gallery, flavour showcase and inquiry flow for custom cake orders.",
      caseStudy: {
        challenge: "A Dubai cake brand needed an elegant online presence to show custom cakes and turn viewers into enquiries.",
        built: "Demo website with cake gallery, flavour showcase and a WhatsApp enquiry flow for custom orders.",
        result: "Demo ready for review, designed to make ordering a custom cake feel easy."
      },
      tags: ["Business website", "Demo", "Gallery"],
      imageKey: "alenz",
      image: "",
      live: "",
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
  return data;
};
