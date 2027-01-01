/* Default portfolio data. The site reads localStorage 'portfolioData' overrides
   (saved from admin.html) and falls back to these defaults.
   DATA_VERSION 10 (2027-01-02): projects are only the ones Saad gives —
   ÉCORCE Parfums + PowerHouse Gym + POSTURA + Velvet Pour + Carevia + Bite Club — and services
   are only Business Websites, E-commerce Stores and Website Redesign.
   Older saved project/service lists are migrated away, while settings/
   skills/testimonials and inquiries are preserved. */
window.DATA_VERSION = 10;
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
    { title: "Website Redesign", text: "Your old or slow website, rebuilt modern: better design, faster loading, clearer content and a layout that works on mobile first." }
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
    },
    {
      title: "Velvet Pour",
      accent: "Matcha & Coffee",
      category: "Development",
      description: "A matcha and coffee club website — full-screen drink slider with liquid splash transitions, giant flavour typography, floating splash glasses, menu, ritual, ingredients, a drink quiz, gallery and FAQ.",
      caseStudy: {
        challenge: "A café menu needed to feel as layered and colourful as the drinks themselves, not a plain list.",
        built: "Eight signature pours in a full-screen slider: each drink floods the screen with its own liquid colour splash, giant MATCHA / BERRY / MOCHA typography behind a floating splash glass, plus menu cards, story, ritual steps, ingredients, a Find Your Pour quiz, gallery and FAQ.",
        result: "Live on Vercel, drag/swipe friendly and mobile-responsive."
      },
      tags: ["Café Website", "Drink Slider", "Animation", "Responsive"],
      imageKey: "velvet",
      image: "",
      live: "https://velvet-pour-website.vercel.app",
      github: "https://github.com/huzaifajameel3434-debug/velvet-pour-website"
    },
    {
      title: "Carevia",
      accent: "Medical Clinic",
      category: "Development",
      description: "A premium medical clinic website — ECG heartbeat preloader, specialty tabs for dentistry, cardiology, pediatrics and joints, doctor profiles, a live appointment board and an online booking form.",
      caseStudy: {
        challenge: "A clinic needed to feel trustworthy and calm online, while making it effortless to find a doctor and book a visit.",
        built: "An ivory and royal-blue experience: ECG preloader, \"Healthcare You Can Trust\" hero with stats, a dark well-being panel with health tracking and smart diagnostics, auto-playing specialty tabs, four doctor profiles, a \"See Someone Sooner\" appointment board, services, booking form with confirmation and FAQ.",
        result: "Live on Vercel, mobile-friendly, with booking that preselects the doctor, specialty and time slot."
      },
      tags: ["Clinic Website", "Online Booking", "Animation", "Responsive"],
      imageKey: "carevia",
      image: "",
      live: "https://carevia-medical-clinic.vercel.app",
      github: "https://github.com/huzaifajameel3434-debug/carevia-medical-clinic"
    },
    {
      title: "Bite Club",
      accent: "Food",
      category: "Development",
      description: "A bold fast-food website — full-screen slider for pizza, burger, nuggets, fries and shake with giant typography, floating food, colour-flood transitions, menu, combos, a craving quiz, gallery, FAQ and a working cart.",
      caseStudy: {
        challenge: "A fast-food menu needed to hit as hard as the cravings — bold colour, huge food, zero boring list energy.",
        built: "Five full-screen slides, each flooding the screen with its own colour: giant PIZZA / BURGER / CRUNCH / FRIES / SHAKE typography behind floating food cutouts and ingredients, swipe and drag controls, colour menu cards, combo deals, story, ingredients, a Find Your Bite quiz, gallery, FAQ and a cart drawer with fly-to-cart animation.",
        result: "Live on Vercel, mobile-responsive, with add-to-cart, quantity and totals working end to end."
      },
      tags: ["Restaurant Website", "Food Slider", "Cart", "Responsive"],
      imageKey: "biteclub",
      image: "",
      live: "https://bite-club-website-seven.vercel.app",
      github: "https://github.com/huzaifajameel3434-debug/bite-club-website"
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
        /* Migrate: replace saved projects + services with current defaults */
        saved.projects = JSON.parse(JSON.stringify(window.DEFAULT_DATA.projects));
        saved.services = JSON.parse(JSON.stringify(window.DEFAULT_DATA.services));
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
