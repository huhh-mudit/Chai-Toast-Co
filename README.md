# Chai Toast Co. — Website

A modern, mobile- and desktop-friendly marketing website for **Chai Toast Co.**, a women-run cafe in Raipur, Chhattisgarh. Built as plain HTML/CSS/JavaScript with Tailwind CSS via CDN — no build step, no Node.js required.

## Pages
- `index.html` — Home (signature first-load logo animation, hero, story teaser, people's favourites, testimonials carousel, visit-us CTA)
- `about.html` — Our story, women-run kitchen USP, values, founder quote, owner+staff group photo placeholder
- `menu.html` — Page-flipping menu book (turn.js) + People's Favourites grid + sticky mobile order bar
- `gallery.html` — Filterable photo grid + lightbox
- `contact.html` — Contact form (Formspree) + Google Maps embed + opening hours

## Run locally
Just open `index.html` in any modern browser. For best results (so iframes and fonts load over `https`), serve the folder with any static server, e.g.:

```bash
# Python (pre-installed on most systems)
python -m http.server 8080
# then visit http://localhost:8080
```

## Things you need to fill in (search the codebase for `TODO`)

| What | Where | Notes |
|---|---|---|
| **Formspree endpoint** | `contact.html` — `<form action="...">` | Sign up at [formspree.io](https://formspree.io), create a form, paste the endpoint URL. The form auto-falls-back to a "demo mode" success message if the placeholder is left in. |
| **Google Maps embed** | `contact.html` — `<iframe src="...">` | Google Maps → search store → Share → Embed a map → copy the `src`. |
| **Phone, email, full address** | `contact.html` info card, footers across all pages | Multiple TODO comments. |
| **Real photos** | `assets/images/` and `gallery.html` placeholder tiles | Drop photos in and update `<img src>` + `alt`. |
| **Owner + staff group photo** | `about.html` — placeholder block | Recommended ratio 16:9, ≥1600×900. |
| **Final menu items / prices** | `menu.html` book pages | Currently realistic placeholders — easy to edit inline. |
| **Real testimonials + handles** | `index.html` carousel slides | 4 placeholders included. |
| **Owner's name + founder quote** | `about.html` — quote section | Replace placeholder attribution. |
| **Devanagari tagline** | All pages — currently *"यहाँ मैं पिघल गया"* | Change once if you want a different one (use Find & Replace). |

## Tech / Dependencies (all via CDN)
- **Tailwind CSS** (Play CDN, with inline custom config for the brand palette)
- **Google Fonts**: Playfair Display (headings), Poppins (body), Tiro Devanagari Hindi (Devanagari accents)
- **jQuery 3.7** + **turn.js** (only loaded on the Menu page, for the flipbook)
- No analytics, cookies, or tracking by default.

## Brand Palette
| Token | Hex |
|---|---|
| `chai-brown` | `#5C2E0E` |
| `terracotta` | `#A0522D` |
| `toast-gold` | `#D69E2E` |
| `cream` | `#FBF6EC` |
| `milk` | `#FFF8EB` |
| `leaf-green` | `#3F6B3A` |
| `ink` | `#2B1810` |

Defined as Tailwind utilities (`bg-chai-brown`, `text-toast-gold`, etc.) and as CSS variables in `css/styles.css`.

## Signature First-Load Animation
On the very first page load of a browser tab, every page shows a full-screen splash overlay featuring the **Chai Toast Co. intro video** (`assets/intro.mp4`) framed inside a small, centered circular window with a gold+cream ring. When the video ends (or after a 7-second safety cap, or on tap), the overlay gently fades out to reveal the site.

It runs **once per tab session** (uses `sessionStorage`), is **skippable on click**, auto-dismisses early for users with **`prefers-reduced-motion`**, and gracefully falls back if the video cannot autoplay.

To replace the intro, drop your own short clip at `assets/intro.mp4` (MP4 / H.264, ideally 3–6 seconds, square or close to it).

## File / Folder Layout
```
.
├── index.html
├── about.html
├── menu.html
├── gallery.html
├── contact.html
├── css/
│   └── styles.css
├── js/
│   ├── hero-animation.js   (loaded on index.html only)
│   ├── main.js             (nav, carousel, scroll-reveal, gallery, contact form)
│   └── menu-flip.js        (loaded on menu.html only)
└── assets/
    ├── logo/logo.svg
    ├── icons/              (instagram, swiggy, phone, mail, location, clock, star)
    ├── textures/           (paisley, grain, mandala-divider)
    └── images/             (your photos go here)
```

## Deploy
Any static host works:
- **Netlify** / **Vercel** — drag-and-drop the folder, done.
- **GitHub Pages** — push the folder to a repo, enable Pages on the `main` branch, root.
- **Cloudflare Pages**, **Render Static**, **Hostinger / Bluehost / cPanel** — upload via FTP/console.

## License / Credits
- Logo © Chai Toast Co.
- turn.js — released under the BSD-style turn.js license (see [turnjs.com](http://www.turnjs.com)).
- jQuery — MIT.
- Tailwind CSS — MIT.
