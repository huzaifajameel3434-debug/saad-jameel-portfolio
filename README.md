# Saad Jameel — Portfolio

Cinematic personal portfolio for **Saad Jameel**, freelance web developer based in Pakistan.
Black design, chrome metallic typography, red accent — with an animated intro, a particle
portrait, a playable breakout game and an owner admin panel.

No build step. Pure HTML / CSS / vanilla JavaScript, deployable as-is on Vercel.

## Features

- **Intro loader** — glowing dot → `SAAD` assembles → morphs into `PORTFOLIO` (once per session, tap to skip, reduced-motion aware)
- **Particle portrait** — Saad's photo rendered as canvas particles; scatter with the mouse, disperse on scroll
- **About + Download CV** — real framed photo, bio, and his actual resume PDF
- **The Stack** — scrolling skill marquee
- **What I Can Do** — numbered expandable services
- **Featured Work** — filterable (Development / Marketing / SEO) editorial project cards with real screenshots and live previews
- **Break It If You Can** — playable canvas breakout; dot-matrix blocks spell `WEBSITES THAT SHIP` (mouse / touch / arrow keys, auto-play demo)
- **Contact finale** — copy-email, working inquiry form, WhatsApp float button
- **Admin panel** (`/admin`) — edit projects, skills, site text and social links; view contact inquiries; export/import JSON

## Admin note

Edits save in this browser (localStorage). For multi-device admin, connect a database later.
The contact form stores inquiries in the visitor's browser and also offers a direct email link —
connect a form backend (e.g. Formspree) or database when ready for production inquiries.

## Project structure

```
index.html        Main page
admin.html        Owner admin panel
css/styles.css    All styles
js/data.js        Default projects / skills / settings (+ localStorage merge)
js/assets.js      Embedded photo, project screenshots and CV (base64 data URIs)
js/app.js         Site logic: intro, particles, game, filters, form
js/admin.js       Admin logic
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
