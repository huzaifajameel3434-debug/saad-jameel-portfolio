# Saad Jameel — Portfolio

Cinematic personal portfolio for **Saad Jameel**, freelance web developer based in Pakistan.
Black design, chrome metallic typography, red accent — with an animated intro, a particle
portrait, a playable breakout game and an owner admin panel.

No build step. Pure HTML / CSS / vanilla JavaScript, deployable as-is on Vercel.

## Features

- **Intro loader** — glowing dot → `SAAD` assembles → morphs into `PORTFOLIO` (once per session, tap to skip, reduced-motion aware)
- **Particle portrait** — Saad's photo rendered as canvas particles; scatter with the mouse, disperse on scroll
- **Free Demo First** — request form (business, WhatsApp, website type) + instant WhatsApp button with prefilled details; pay only after approving the demo
- **About + intro video + Download CV** — real framed photo, 46-second intro video (lazy-loaded), bio, and his updated one-page CV PDF (ÉCORCE, PowerHouse Gym and POSTURA featured projects)
- **The Stack** — scrolling skill marquee
- **What I Can Do** — numbered expandable services
- **How It Works** — 4-step process with honest timelines (business 3–7 days, e-commerce 7–14 days after approval)
- **Featured Work** — filterable (Development / Marketing / SEO) editorial project cards with real screenshots, live previews and expandable case studies (challenge / what I built / result). Only projects Saad gives are listed — currently ÉCORCE Parfums, a luxury perfume e-commerce experience (https://ecorce-perfume-website.vercel.app), PowerHouse Gym, a cinematic gym website with programs and membership plans (https://powerhouse-gym-website.vercel.app/), and POSTURA, a premium ergonomic e-commerce store with collections, journal, fit finder and a full admin panel (https://getpostura.vercel.app/)
- **Pricing + FAQ** — "starting from" prices ($80 business/redesign/AI-assisted, $90 e-commerce) and an accessible FAQ accordion
- **Client Words** — testimonials driven by data; empty by default with an honest "first reviews coming" state (no fake reviews)
- **Break It If You Can** — playable canvas breakout; dot-matrix blocks spell `WEBSITES THAT SHIP` (mouse / touch / arrow keys, auto-play demo)
- **Contact finale** — copy-email, working inquiry form, WhatsApp float button
- **Admin panel** (`/admin`) — edit projects (incl. case studies), skills, testimonials, site text and social links; view contact inquiries; export/import JSON

## Email inquiries (FormSubmit) — one-time activation

Both the **free-demo form** and the **contact form** POST to the FormSubmit AJAX endpoint
for `saadjameel2208@gmail.com`, so every inquiry arrives by email. No API keys in code.

> ⚠️ **First submission only:** FormSubmit sends an **activation email** to
> saadjameel2208@gmail.com. Saad must click **Activate** in that email once.
> After that, every form submission is delivered to the inbox automatically.

If sending ever fails, the form shows an honest error with WhatsApp/email fallback buttons
(it never fakes success), and a local backup of each inquiry is kept in
`localStorage 'portfolioInquiries'` so the admin panel can list them on that browser.

## Admin note

Edits save in this browser (localStorage). For multi-device admin, connect a database later.
Testimonials are managed in the admin panel — only add reviews a real client actually gave.

## Project structure

```
index.html        Main page
admin.html        Owner admin panel
css/styles.css    All styles
js/data.js        Default projects / skills / settings (+ localStorage merge)
js/assets.js      Embedded photo, project screenshots and CV (base64 data URIs)
js/app.js         Site logic: intro, particles, game, filters, forms, FAQ, video
js/video.js       Intro video data URI (480p) — loaded lazily on first play click
js/admin.js       Admin logic (projects, skills, testimonials, settings, inquiries)
vercel.json       Clean URLs + cache/security headers
```

Images and the CV are embedded as data URIs in `js/assets.js` so the whole site is text-only
and deploys without an asset pipeline. To swap an image, replace its data URI there (or set an
image URL per project in the admin panel).

## Run locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy

Import this repository in [Vercel](https://vercel.com/new) — framework preset **Other**,
no build command, output directory = repo root. `vercel.json` handles clean URLs
(`/admin` instead of `/admin.html`) and caching.

## Contact

- Email: saadjameel2208@gmail.com
- WhatsApp: +92 327 7377973
- Fiverr: https://www.fiverr.com/mrwebdevvv

## Speed, SEO & analytics

- Initial JS only carries the hero photo; project screenshots
  (`js/assets-projects.js`) load when Featured Work nears the viewport and the
  CV (`js/assets-cv.js`) loads only on Download CV click. Intro video stays lazy.
- SEO: canonical URL, Open Graph/Twitter meta, JSON-LD (Person,
  ProfessionalService, FAQPage), `robots.txt` (admin disallowed) and
  `sitemap.xml`. No `og:image` yet — add a real `og-image.jpg` file to the repo
  and reference it when binary uploads are available.
- Analytics: Vercel Web Analytics + Speed Insights scripts are included, but
  they only collect data after enabling **Analytics** (and Speed Insights) in
  the Vercel project dashboard. No other trackers.
