/*!
 * site-config.js — the ONE file to edit when reusing this template.
 * Brand, contact details, colours, fonts, services, ranges, areas, reviews,
 * FAQs, calculator options and feature switches all live here.
 * Load order in index.html:  site-config.js  ->  app.js
 *
 * NOTE: every name, number, review and detail below is EXAMPLE / TEMPLATE data.
 */
window.SITE_CONFIG = {
  /* ---------- Template preview banner ----------
     Set show: false once the site belongs to a real client. */
  preview: {
    show: true,
    text: "WINJO Digital Template Preview — Alder & Oak Flooring is an example business. All details and reviews are demonstration data."
  },

  /* ---------- Brand ---------- */
  brand: {
    name: "Alder & Oak Flooring",
    shortName: "Alder & Oak",
    tagline: "Flooring & Tiling Specialists",
    logoMark: "A&O",
    region: "Blackpool & the Fylde Coast",
    url: "https://template-flooring-rosy.vercel.app"
  },

  /* ---------- Contact (Ofcom reserved drama numbers) ---------- */
  contact: {
    phoneDisplay: "01253 496006",
    phoneTel: "+441253496006",
    whatsappDisplay: "07700 900106",
    whatsappNumber: "447700900106",
    email: "hello@example.com",
    locality: "Blackpool",
    region: "Lancashire",
    country: "GB",
    hours: "Mon–Fri 8am–6pm · Sat 9am–4pm"
  },

  /* ---------- Theme (applied as CSS variables) ---------- */
  theme: {
    espresso: "#231F1B",
    espressoSoft: "#2F2A25",
    linen: "#FAF8F5",
    linenDeep: "#F1ECE4",
    brass: "#B47B3E",
    brassDark: "#7A4F22",
    brassLight: "#D9A066",
    muted: "#6B6259",
    fontHeading: "'Cormorant Garamond', 'Playfair Display', Georgia, serif",
    fontBody: "'DM Sans', system-ui, -apple-system, 'Segoe UI', sans-serif"
  },

  /* ---------- Feature switches (false hides the section) ---------- */
  features: {
    calculator: true,
    ranges: true,
    gallery: true,
    process: true,
    whyUs: true,
    reviews: true,
    areas: true,
    faq: true,
    whatsapp: true,
    stickyBar: true
  },

  /* ---------- SEO ---------- */
  seo: {
    title: "Alder & Oak Flooring | Flooring & Tiling Specialists in Blackpool & Fylde",
    description: "Supply and fit flooring and tiling across Blackpool and the Fylde Coast. We bring samples to your door. Book a free home measure and get a clear, written quote.",
    priceRange: "££"
  },

  /* ---------- Hero ---------- */
  hero: {
    eyebrow: "We bring samples to your door",
    headline: "Beautiful floors,",
    headlineAccent: "properly fitted.",
    sub: "LVT, herringbone, engineered wood, laminate, carpet and porcelain tiles — supplied and fitted across Blackpool and the Fylde Coast. Choose in your own light, then book a free home measure.",
    primaryCta: "Book Free Home Measure",
    secondaryCta: "Calculate My Room Size",
    points: ["Free home measure & samples", "Clear, written quotes", "Supply and fit, start to finish"]
  },

  /* ---------- Photos (local files in assets/images/) ----------
     Replace these with the client's own photos. Keep them as optimised
     .jpg files over 800px wide. Every image path used on the page is listed here. */
  images: {
    hero: {
      src: "assets/images/herringbone-living-room.jpg",
      alt: "Bright living room with a natural oak herringbone floor, blue sofa and white media unit",
      label: "Real oak herringbone",
      caption: "Supplied & fitted in your home"
    },
    gallery: [
      { src: "assets/images/oak-floor-hallway.jpg", alt: "Hallway with light oak plank flooring and a walnut sideboard", caption: "Oak plank hallway" },
      { src: "assets/images/wood-floor-dining-room.jpg", alt: "Open-plan dining and living room with light wood flooring", caption: "Wood floor dining room" },
      { src: "assets/images/tiled-bathroom.jpg", alt: "Modern bathroom with large-format wall and floor tiles", caption: "Tiled bathroom" }
    ],
    share: "og-image.png"
  },

  /* ---------- Enquiry form endpoint ----------
     The calculator posts to this Vercel function (api/enquiry.js).
     Set RESEND_API_KEY and ENQUIRY_TO_EMAIL in Vercel to deliver emails. */
  enquiry: {
    endpoint: "/api/enquiry"
  },

  /* ---------- Trust bar ---------- */
  trust: [
    { icon: "measure", title: "Free Home Measure", text: "Accurate measurements, no obligation" },
    { icon: "samples", title: "Samples to Your Door", text: "See colours in your own light" },
    { icon: "layers", title: "Subfloor Specialists", text: "Levelling and prep done properly" },
    { icon: "shield", title: "Tidy, Careful Fitters", text: "Furniture moved and floors protected" }
  ],

  /* ---------- Calculator ---------- */
  calculator: {
    wastagePercent: 10,
    flooringTypes: [
      { id: "herringbone-lvt", name: "Herringbone LVT", note: "Classic parquet look, hard-wearing", pattern: "herringbone", colour: "#B98A55" },
      { id: "click-spc", name: "Click Vinyl SPC", note: "Waterproof, ideal for kitchens", pattern: "plank", colour: "#C9A579" },
      { id: "engineered-wood", name: "Engineered Wood", note: "Real oak, warm and timeless", pattern: "plank-wide", colour: "#A9773F" },
      { id: "laminate", name: "Laminate", note: "Budget-friendly and durable", pattern: "plank", colour: "#D2B48C" },
      { id: "carpet", name: "Carpet", note: "Soft and warm underfoot", pattern: "carpet", colour: "#B9AA98" },
      { id: "porcelain", name: "Porcelain Tiles", note: "Stone and marble-effect finishes", pattern: "tile", colour: "#CFC8BE" }
    ],
    subfloorOptions: [
      { id: "none", name: "No prep needed", note: "Flat, dry and sound already" },
      { id: "lift", name: "Lift existing flooring", note: "Remove old carpet, vinyl or laminate" },
      { id: "level", name: "Levelling compound", note: "Smooth out uneven floors" },
      { id: "ply", name: "Plywood overlay", note: "For older timber floors" },
      { id: "unsure", name: "Not sure — please advise", note: "We'll check at the home measure" }
    ],
    underfloorHeatingLabel: "Underfloor heating"
  },

  /* ---------- Flooring range explorer ---------- */
  ranges: {
    filters: [
      { id: "all", label: "All" },
      { id: "lvt", label: "LVT & SPC" },
      { id: "herringbone", label: "Herringbone" },
      { id: "wood", label: "Wood & Laminate" },
      { id: "carpet", label: "Carpets" },
      { id: "tiling", label: "Tiling" }
    ],
    items: [
      { name: "Coastal Oak", category: "lvt", type: "Click SPC", pattern: "plank", colours: ["#C9A579", "#B08A5E", "#E0C9A6"], finish: "Matt, wood-effect" },
      { name: "Harbour Grey", category: "lvt", type: "Glue-down LVT", pattern: "plank", colours: ["#9A9690", "#7E7B76", "#B8B4AE"], finish: "Stone-effect" },
      { name: "Limed Washed Oak", category: "lvt", type: "Click SPC", pattern: "plank", colours: ["#DCCDB6", "#CDBDA3", "#EAE0D0"], finish: "Brushed, light" },
      { name: "Classic Oak Herringbone", category: "herringbone", type: "Herringbone LVT", pattern: "herringbone", colours: ["#B98A55", "#A2764A", "#CDA274"], finish: "Natural oak" },
      { name: "Smoked Herringbone", category: "herringbone", type: "Herringbone LVT", pattern: "herringbone", colours: ["#6E5138", "#5A4230", "#82644A"], finish: "Smoked, oiled look" },
      { name: "Honey Parquet", category: "herringbone", type: "Engineered parquet", pattern: "herringbone", colours: ["#C99A5B", "#B5854A", "#D9B074"], finish: "Lacquered" },
      { name: "Natural Engineered Oak", category: "wood", type: "Engineered wood", pattern: "plank-wide", colours: ["#A9773F", "#946530", "#BE8C52"], finish: "Brushed & oiled" },
      { name: "Walnut Engineered", category: "wood", type: "Engineered wood", pattern: "plank-wide", colours: ["#5E3F2B", "#4E3423", "#73503A"], finish: "Matt lacquer" },
      { name: "Scandi Laminate", category: "wood", type: "Laminate", pattern: "plank", colours: ["#D8C6AA", "#C9B595", "#E6D8C2"], finish: "Light oak" },
      { name: "Oatmeal Twist", category: "carpet", type: "Wool-mix twist", pattern: "carpet", colours: ["#CDBFA9", "#BCAF98", "#DDD2BF"], finish: "Soft twist pile" },
      { name: "Warm Greige Saxony", category: "carpet", type: "Saxony", pattern: "carpet", colours: ["#A99C8C", "#988B7C", "#BBAE9E"], finish: "Plush pile" },
      { name: "Mocha Heather", category: "carpet", type: "Heather", pattern: "carpet", colours: ["#6F5A4A", "#5F4C3E", "#816B5A"], finish: "Hard-wearing" },
      { name: "Ivory Marble Porcelain", category: "tiling", type: "Porcelain", pattern: "marble", colours: ["#E8E3DB", "#D8D1C6", "#F2EEE8"], finish: "Polished or matt" },
      { name: "Slate Grey Porcelain", category: "tiling", type: "Porcelain", pattern: "tile", colours: ["#6C6F72", "#5C5F62", "#7E8184"], finish: "Riven slate-effect" },
      { name: "Sandstone Porcelain", category: "tiling", type: "Porcelain", pattern: "tile", colours: ["#CDB999", "#BFA98A", "#DCCBAE"], finish: "Matt stone-effect" }
    ]
  },

  /* ---------- 4-step process ---------- */
  process: [
    { title: "Free Home Measure & Samples", text: "We visit at a time that suits you, measure every room accurately and bring samples so you can choose in your own light." },
    { title: "Subfloor Preparation", text: "Floors are checked, lifted, levelled or overlaid as needed — the step that makes a floor last." },
    { title: "Precision Fitting", text: "Careful setting out, neat cuts around doorways and edges, and the right underlay and trims." },
    { title: "Tidy Handover", text: "Furniture put back, the room cleaned, offcuts cleared and care advice left with you." }
  ],

  /* ---------- Why choose us ---------- */
  whyUs: [
    { title: "One team, start to finish", text: "Supply, preparation and fitting handled together, so nothing gets missed between trades." },
    { title: "Honest advice on the right floor", text: "We'll tell you what suits your rooms, lifestyle and budget — including waterproof options for kitchens and bathrooms." },
    { title: "Clear, written quotes", text: "Your quote sets out the flooring, preparation and fitting, so you know what's included before we start." },
    { title: "Respect for your home", text: "Dust sheets down, furniture moved carefully and a tidy finish at the end of every day." }
  ],

  /* ---------- Reviews (example) ---------- */
  reviews: [
    { quote: "They brought a whole box of samples to the house, which made choosing so much easier. The herringbone looks stunning.", name: "Example customer", place: "Lytham" },
    { quote: "Our old floor was uneven and they sorted the levelling before fitting. Clean, punctual and really tidy.", name: "Example customer", place: "Poulton-le-Fylde" },
    { quote: "Lovely new LVT in the kitchen and hallway. Clear quote, no surprises, and they moved all the furniture back.", name: "Example customer", place: "Cleveleys" }
  ],

  /* ---------- Areas covered ---------- */
  areas: [
    "Blackpool", "Bispham", "Marton", "Lytham", "St Annes", "Fleetwood", "Cleveleys",
    "Thornton", "Poulton-le-Fylde", "Kirkham", "Wesham", "Freckleton", "Warton",
    "Wrea Green", "Garstang", "Preston"
  ],

  /* ---------- FAQs ---------- */
  faqs: [
    { q: "Is the home measure really free?", a: "Yes. We visit, measure your rooms and talk through options with no obligation. You can also see samples in your own home before deciding." },
    { q: "Why do you add 10% for wastage?", a: "Cutting around walls, doorways and corners always uses extra material. Adding around 10% means you have enough to finish the room and keep a few spare pieces for future repairs. Herringbone and diagonal layouts may need a little more." },
    { q: "Which flooring is best for kitchens and bathrooms?", a: "Waterproof options such as click vinyl SPC and porcelain tiles are popular in kitchens, bathrooms and utility rooms. We'll recommend the right choice for each room at your home measure." },
    { q: "Do you prepare the subfloor?", a: "Yes. We check the subfloor and, where needed, lift old flooring, apply levelling compound or fit a plywood overlay so the new floor sits flat and lasts." },
    { q: "Can you fit over underfloor heating?", a: "Many LVT, SPC, engineered wood and porcelain products are suitable for underfloor heating. Let us know and we'll advise on compatible products and installation." },
    { q: "How long does fitting take?", a: "It depends on the size of the area, the product and any preparation needed. We'll give you a clear timescale with your written quote." },
    { q: "Which areas do you cover?", a: "We supply and fit flooring and tiling across Blackpool and the Fylde Coast, including Lytham, St Annes, Fleetwood, Cleveleys, Poulton-le-Fylde, Kirkham and nearby towns." }
  ],

  /* ---------- Footer ---------- */
  footer: {
    blurb: "Flooring and tiling specialists supplying and fitting across Blackpool and the Fylde Coast.",
    credit: "Website template by WINJO Digital"
  }
};
