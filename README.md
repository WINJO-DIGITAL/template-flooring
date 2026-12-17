# Flooring & Tiling Specialists — Website Template

A fast, mobile-first website template for UK flooring and tiling businesses, built by **WINJO Digital**.

- **Live preview:** https://template-flooring-rosy.vercel.app
- **Demo brand:** *Alder & Oak Flooring* (Blackpool & the Fylde Coast) — **example / template data only**. The phone number (01253 496006) and WhatsApp number (07700 900106) are Ofcom reserved drama numbers.
- **Stack:** plain HTML5, modern CSS and vanilla JavaScript, plus one zero-dependency serverless function for enquiries. No build step, no frameworks. Floor swatches are drawn with SVG patterns, and the hero and gallery use optimised local photos.

## Files

| File | Purpose |
| --- | --- |
| `site-config.js` | **The only file you need to edit** for a new client: brand, contact details, colours, fonts, photo paths, hero text, trust bar, calculator options, ranges, process, reviews, areas, FAQs and feature switches. |
| `index.html` | Page structure, plus fallback copy and JSON-LD for visitors or crawlers without JavaScript. |
| `styles.css` | Layout and styling. Colours and fonts are CSS variables set from `site-config.js`. |
| `app.js` | Renders the config into the page and runs the calculator, enquiry submission, range filters, FAQ accordion and mobile menu. |
| `api/enquiry.js` | Vercel serverless function that emails enquiries via Resend (runs in demo mode until configured). |
| `assets/images/` | Real flooring and interior photos used in the hero and gallery. |
| `og-image.png` | 1200×630 social share image. |
| `vercel.json` | Static hosting settings and security headers. |
| `robots.txt`, `sitemap.xml`, `llms.txt` | Search engine and AI-search discovery files. |
| `favicon.svg` | Browser tab icon. |

## Reusing the template for a new client

1. Click **Use this template** on GitHub (this repo is a template repository), or copy the folder.
2. Open `site-config.js` and change:
   - `preview.show` → `false` once it is a real client site (hides the "WINJO Digital Template Preview" banner).
   - `brand` — name, short name, tagline, logo letters, region, site URL.
   - `contact` — phone, WhatsApp (international format without "+"), email, town, opening hours.
   - `theme` — colours and fonts. Defaults: walnut espresso `#231F1B`, linen `#FAF8F5`, brushed oak brass `#B47B3E`; headings *Cormorant Garamond*, body *DM Sans*.
   - `images` — hero and gallery photo paths, alt text and captions.
   - `features` — set any section to `false` to hide it (e.g. `reviews: false`, `gallery: false`).
   - Content lists: `hero`, `trust`, `calculator`, `ranges`, `process`, `whyUs`, `reviews`, `areas`, `faqs`, `footer`.
3. Update `favicon.svg` letters, `og-image.png`, and the URLs in `robots.txt`, `sitemap.xml`, `llms.txt` and the `<link rel="canonical">` / `og:image` / fallback JSON-LD in `index.html`.
4. Replace example reviews with genuine, permissioned customer reviews, and set up enquiry emails (see below).
5. Deploy to Vercel (framework preset: **Other**, no build command, output directory: root).

## Features

- **Showroom-style hero** with a real herringbone living-room photo, the "We bring samples to your door" message and a "Book Free Home Measure" call to action.
- **Room-size m² calculator & home visit booker** in four steps, with contact details last:
  1. Room length × width in metres → room area, wastage allowance (default 10%, `calculator.wastagePercent`) and estimated amount to order.
  2. Flooring type: Herringbone LVT, Click Vinyl SPC, Engineered Wood, Laminate, Carpet, Porcelain Tiles.
  3. Subfloor preparation and optional underfloor heating.
  4. Name, phone, postcode and optional details. Submitting sends the request to `/api/enquiry`; a summary with **Send via WhatsApp** and **Call** buttons is shown afterwards.
- **Flooring Range Explorer** with filter tabs (All, LVT & SPC, Herringbone, Wood & Laminate, Carpets, Tiling), keyboard accessible, with colour/finish swatches and tone chips.
- **Photo gallery** of real wood floor, oak hallway and tiled bathroom interiors.
- **4-step supply & fit process**, trust bar, why choose us, reviews, areas covered, FAQ accordion, call-to-action band.
- **Sticky mobile bar** with Call, WhatsApp and Book Free Measure.
- **SEO / AI search:** unique title and description, canonical URL, Open Graph and Twitter Card tags with a 1200×630 share image, JSON-LD `HomeAndConstructionBusiness` and `FAQPage` generated from the config, `robots.txt`, `sitemap.xml` and `llms.txt`.
- Accessible: skip link, labelled inputs, ARIA tabs/radios/accordion, visible focus states, reduced-motion support, good colour contrast.

## Enquiry emails (Resend)

The calculator / home visit form posts to the serverless function `api/enquiry.js` (no dependencies — it uses Node's built-in `fetch` to call the Resend API). WhatsApp and Call options stay available as alternatives.

The function includes:
- a hidden honeypot field (`_hp`) to quietly drop spam bots,
- validation of name, UK phone number and UK postcode,
- a clean, branded HTML lead email (with a plain-text version) listing contact details, room size, area, wastage, flooring, subfloor, underfloor heating and notes,
- **demo mode**: if `RESEND_API_KEY` or `ENQUIRY_TO_EMAIL` is not set, it validates the request and returns HTTP 200 `{ ok: true, mode: "demo" }` without sending anything. This is how the template preview behaves.

### Environment variables (Vercel → Project → Settings → Environment Variables)

| Variable | Required | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | Yes, to send | Your Resend API key. |
| `ENQUIRY_TO_EMAIL` | Yes, to send | Inbox that receives enquiries. Separate several addresses with commas. |
| `ENQUIRY_FROM_EMAIL` | No | Verified sender, e.g. `Website <enquiries@yourdomain.co.uk>`. Defaults to `Website Enquiries <onboarding@resend.dev>`, which Resend only delivers to the Resend account owner's own email. |
| `BUSINESS_NAME` | No | Business name shown in the email subject and header. Defaults to the brand name sent by the page. |

After adding or changing environment variables, redeploy so the function picks them up.

## Photos

Real photos live in `assets/images/` and every path is listed under `images` in `site-config.js`:

| File | Used for | Source & licence |
| --- | --- | --- |
| `herringbone-living-room.jpg` | Hero | "Living room (Unsplash)" by Jarosław Ceborski, CC0, via Wikimedia Commons |
| `oak-floor-hallway.jpg` | Gallery | Unsplash (Unsplash Licence) |
| `wood-floor-dining-room.jpg` | Gallery | Unsplash (Unsplash Licence) |
| `tiled-bathroom.jpg` | Gallery | Unsplash (Unsplash Licence) |

All are royalty-free, optimised JPEGs under 300 KB and at least 1000 px wide. Swap in the client's own photos when available and update the paths and alt text in `site-config.js`.

`og-image.png` (1200×630) is the branded share image used by `og:image` and `twitter:image`.

## Local preview

```bash
python3 -m http.server 8080
# open http://localhost:8080
```

Note: `python3 -m http.server` does not run `/api/enquiry`. Use `vercel dev` to test the form end to end locally; the WhatsApp and Call options work either way.
