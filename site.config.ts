/**
 * SITE CONFIG — the one file for names, contact details, categories and text.
 *
 * Anything written as [LIKE THIS] is a placeholder. Replace it and the whole
 * site (header, footer, contact page, SEO data) updates automatically.
 */

export const site = {
  /** Short wordmark used in the header. */
  name: "SG Studio",
  /** Full name used in the footer, page titles and search results. */
  legalName: "Satish Ganji Studio",
  /** Used for search engines and link previews. */
  description:
    "Photography studio based in Rome, available across Europe. Hotels & travel, portraits, weddings & events, food & beverage.",

  /** The live address of the site, no trailing slash. Vercel sets one automatically if left empty. */
  url: "" as string,

  email: "[EMAIL]",
  /** Written the way you want it displayed, e.g. "+39 333 123 4567". */
  phone: "[PHONE]",
  /** WhatsApp number in international format; leave as phone if it's the same. */
  whatsapp: "[PHONE]",
  instagram: "[INSTAGRAM URL]",

  location: {
    city: "Rome",
    cityLocal: "Roma",
    country: "IT",
    /** Shown in the footer and on the Contact page. */
    line: "Based in Rome · Available across Europe",
    short: "Rome · Europe",
    latitude: 41.9028,
    longitude: 12.4964,
    timeZone: "Europe/Rome",
  },
} as const;

/**
 * CATEGORIES — rename, reorder, add or remove here. Nothing else to touch.
 *
 * slug   → the web address: /work/<slug>
 * folder → the folder your photos live in: /photos/<folder>/
 * title  → the name shown on the site
 * cover  → the photo shown for this category on the Home page:
 *          "<folder>/<file name without .jpg>"
 */
export const categories = [
  {
    slug: "hotels-travel",
    folder: "hotels-travel",
    cover: "hotels-travel/34-reading-under-parasols",
    title: "Hotels & Travel",
    intro: "Places made to be remembered — rooms, light and the quiet hours between arrivals.",
    seoDescription: "Hotel and travel photography from Rome, for hotels and destinations across Europe.",
  },
  {
    slug: "portraits",
    folder: "portraits",
    cover: "portraits/13-senior-woman-resistance-band-exercise",
    title: "Portraits",
    intro: "Unhurried portraits, made with patience and natural light.",
    seoDescription: "Portrait photography in Rome and across Europe, for individuals, artists and brands.",
  },
  {
    slug: "weddings-events",
    folder: "weddings-events",
    cover: "weddings-events/39-event-table-flowers-detail",
    title: "Weddings & Events",
    intro: "Celebrations as they really felt — documented quietly, edited with care.",
    seoDescription: "Wedding and event photography in Rome, Italy and across Europe.",
  },
  {
    slug: "food-beverage",
    folder: "food-beverage",
    cover: "food-beverage/18-chef-plating-dish",
    title: "Food & Beverage",
    intro: "Kitchens, tables and bars — the craft behind every plate and glass.",
    seoDescription: "Food, restaurant and bar photography in Rome and across Europe.",
  },
  {
    slug: "brands-products",
    folder: "brands-products",
    cover: "brands-products/27-man-in-yellow-shirt-on-sculpture",
    title: "Brands & Products",
    intro: "Campaigns and still life for brands — the product, its people and the place it belongs.",
    seoDescription: "Brand campaign and product photography in Rome and across Europe, for fashion, lifestyle and design brands.",
  },
] as const;

/** HOME PAGE text and opening images. */
export const home = {
  intro: "Photography for hotels, restaurants, celebrations and people — made in Rome, travelling across Europe.",
  cta: "Enquire about a commission",
  workHeading: "Selected work",
  closingHeading: "Planning something in Rome — or anywhere in Europe?",
  closingText: "Tell me about the place, the date and what you have in mind. I'll reply with ideas, availability and a quote.",
  /**
   * Opening sequence. Each slide pairs a wide photo (desktop) with a tall one
   * (phone). Write them as "<folder>/<file name without .jpg>".
   * The first slide loads first, so pick your strongest image.
   */
  hero: [
    { wide: "hotels-travel/34-terrace-red-parasol-sea-view", tall: "hotels-travel/34-reading-under-parasols" },
    { wide: "food-beverage/22-octopus-salad-red-wine", tall: "food-beverage/18-chef-plating-dish" },
    { wide: "weddings-events/63-bride-and-groom-at-ceremony", tall: "weddings-events/39-event-table-flowers-detail" },
    { wide: "hotels-travel/08-camper-van-campfire-sunset", tall: "brands-products/26-red-track-jacket-sneakers-by-wall" },
  ],
} as const;

/** ABOUT PAGE text. Each string is one paragraph. */
export const about = {
  heading: "About the studio",
  lead: "[A one-sentence introduction — who you are and what you photograph.]",
  /** Photo shown on the About page: "<folder>/<file name without .jpg>". */
  portrait: "about/01-placeholder-portrait",
  sections: [
    {
      title: "Background",
      paragraphs: [
        "[Where you come from, how you started in photography, and how your years as a graphic designer shape the way you compose and edit.]",
        "[A second paragraph: influences, training, what draws you to light, places and people.]",
      ],
    },
    {
      title: "Career",
      paragraphs: [
        "[Selected clients, hotels, publications or exhibitions. Keep it short — two or three names say more than a long list.]",
      ],
    },
    {
      title: "How I work",
      paragraphs: [
        "[Your process from first message to final delivery: a conversation, a shot list or a scouting visit, the shoot, the edit and the delivery timeline.]",
        "[What clients can expect: how many images, file formats, usage rights, and travel within Europe.]",
      ],
    },
  ],
} as const;

export const contact = {
  heading: "Let's work together",
  lead: "For commissions, availability and rates, write or call — I reply within two working days.",
} as const;

export type Category = (typeof categories)[number];
