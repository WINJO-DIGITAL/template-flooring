# Flooring & Tiling Specialists — Website Template

A fast, mobile-first website template for UK flooring and tiling businesses, built by **WINJO Digital**.

- **Live preview:** https://template-flooring-rosy.vercel.app
- **Demo brand:** *Alder & Oak Flooring* (Blackpool & the Fylde Coast) — **example / template data only**. The phone number (01253 496006) and WhatsApp number (07700 900106) are Ofcom reserved drama numbers.
- **Stack:** plain HTML5, modern CSS and vanilla JavaScript. No build step, no frameworks, no image files (all floor swatches are drawn with SVG patterns, so there are no broken images).

## Files

| File | Purpose |
| --- | --- |
| `site-config.js` | **The only file you need to edit** for a new client: brand, contact details, colours, fonts, hero text, trust bar, calculator options, ranges, process, reviews, areas, FAQs and feature switches. |
| `index.html` | Page structure, plus fallback copy and JSON-LD for visitors or crawlers without JavaScript. |
| `styles.css` | Layout and styling. Colours and fonts are CSS variables set from `site-config.js`. |
| `app.js` | Renders the config into the page and runs the calculator, range filters, FAQ accordion and mobile menu. |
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
   - `features` — set any section to `false` to hide it (e.g. `reviews: false`).
   - Content lists: `hero`, `trust`, `calculator`, `ranges`, `process`, `whyUs`, `reviews`, `areas`, `faqs`, `footer`.
3. Update `favicon.svg` letters, and the URLs in `robots.txt`, `sitemap.xml`, `llms.txt` and the `<link rel="canonical">` / fallback JSON-LD in `index.html`.
4. Replace example reviews with genuine, permissioned customer reviews, and connect the calculator form to the client's email or booking system (see below).
5. Deploy to Vercel (framework preset: **Other**, no build command, output directory: root).

## Features

- **Showroom-style hero** with the "We bring samples to your door" message and a "Book Free Home Measure" call to action.
- **Room-size m² calculator & home visit booker** in four steps, with contact details last:
  1. Room length × width in metres → room area, wastage allowance (default 10%, `calculator.wastagePercent`) and estimated amount to order.
  2. Flooring type: Herringbone LVT, Click Vinyl SPC, Engineered Wood, Laminate, Carpet, Porcelain Tiles.
  3. Subfloor preparation and optional underfloor heating.
  4. Name, phone, postcode and optional details, with a summary and a **Send via WhatsApp** button that pre-fills the whole estimate.
  - The preview does not send or store form submissions; it shows a confirmation with the WhatsApp and call options.
- **Flooring Range Explorer** with filter tabs (All, LVT & SPC, Herringbone, Wood & Laminate, Carpets, Tiling), keyboard accessible, with colour/finish swatches and tone chips.
- **4-step supply & fit process**, trust bar, why choose us, reviews, areas covered, FAQ accordion, call-to-action band.
- **Sticky mobile bar** with Call, WhatsApp and Book Free Measure.
- **SEO / AI search:** unique title and description, canonical URL, Open Graph tags, JSON-LD `HomeAndConstructionBusiness` and `FAQPage` generated from the config, `robots.txt`, `sitemap.xml` and `llms.txt`.
- Accessible: skip link, labelled inputs, ARIA tabs/radios/accordion, visible focus states, reduced-motion support, good colour contrast.

## Connecting the quote form

In `app.js`, the form's `submit` handler currently shows the confirmation panel. To deliver leads, send the summary to your chosen endpoint there (for example a Vercel Function that emails via Resend, or a form service), keeping the WhatsApp option as a fallback.

## Local preview

```bash
python3 -m http.server 8080
# open http://localhost:8080
```
