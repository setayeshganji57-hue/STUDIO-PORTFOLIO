/**
 * SITE CONFIG — the one file for names, contact details, categories and text.
 *
 * Anything written as [LIKE THIS] is a placeholder. Replace it and the whole
 * site (header, footer, contact page, SEO data) updates automatically.
 */

export const site = {
  /** Wordmark used in the header, footer, page titles and search results. */
  name: "SS Studio",
  /** Full business name, if different from the wordmark. */
  legalName: "SS Studio",
  /** Founder, shown on the About page and in search-engine data. */
  founder: "Seta Shah",
  /** Year the studio was founded. Shown as "Est. 2014" and in search-engine data. */
  founded: 2014,
  /** Used for search engines and link previews. */
  description:
    "Photography studio based in Rome since 2014, available across Europe. Hotels & travel, portraits, weddings & events, food & beverage, brands & products, sport & outdoor.",

  /** The live address of the site, no trailing slash. Vercel sets one automatically if left empty. */
  url: "" as string,

  email: "seta.shah.studio@gmail.com",
  /** Written the way you want it displayed, e.g. "+39 333 123 4567". */
  phone: "+39 351 855 7278",
  /** WhatsApp number in international format; leave as phone if it's the same. */
  whatsapp: "+39 351 855 7278",
  /** Full profile address, e.g. "https://instagram.com/name". Leave empty to hide it. */
  instagram: "" as string,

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
 * CATEGORIES AND PROJECTS — rename, reorder, add or remove here. Nothing else to touch.
 *
 * Photos live in one folder per project: /photos/<category folder>/<project slug>/
 *
 * Category
 *   slug   → the web address: /work/<slug>
 *   folder → the category folder inside /photos
 *   cover  → the photo shown for this category on the Home page:
 *            "<project slug>/<file name without .jpg>"
 * Project
 *   slug   → the web address /work/<category slug>/<project slug>, and the folder name
 *   cover  → the photo shown on the category page: "<file name without .jpg>"
 *   client, location, year → optional; leave out anything you don't want shown
 */
export type Project = {
  slug: string;
  title: string;
  /** What kind of client or job this was, e.g. "Hotel" or "Footwear campaign". */
  client?: string;
  location?: string;
  year?: number;
  intro: string;
  cover: string;
};

export type Category = {
  slug: string;
  folder: string;
  cover: string;
  title: string;
  intro: string;
  seoDescription: string;
  projects: Project[];
};

export const categories: Category[] = [
  {
    slug: "hotels-travel",
    folder: "hotels-travel",
    cover: "villa-bellevue/34-reading-under-parasols",
    title: "Hotels & Travel",
    intro: "Places made to be remembered — rooms, light and the quiet hours between arrivals.",
    seoDescription: "Hotel and travel photography from Rome, for hotels and destinations across Europe.",
    projects: [
      {
        slug: "the-savoy",
        title: "The Savoy",
        client: "Hotel",
        location: "London",
        intro: "A chandelier-lit lounge, river-view suites and marble bathrooms — the Savoy, room by room.",
        cover: "01-chandelier-lounge-with-green-velvet",
      },
      {
        slug: "the-londoner",
        title: "The Londoner",
        client: "Hotel",
        location: "London",
        intro: "From the façade on Leicester Square to the rooftop view — suites, bars and private dining across the hotel.",
        cover: "03-suite-living-room-with-city-view",
      },
      {
        slug: "thurstan-zetter-bloomsbury",
        title: "Thurstan — Zetter Bloomsbury",
        client: "Hotel",
        location: "London",
        year: 2024,
        intro: "Four-poster rooms, deep-coloured walls and lamplit corners in a Georgian townhouse hotel in Bloomsbury.",
        cover: "10-four-poster-bed-and-yellow-armchair",
      },
      {
        slug: "the-wild-rabbit",
        title: "The Wild Rabbit",
        client: "Inn with rooms",
        location: "Kingham, Cotswolds",
        year: 2024,
        intro: "A Cotswold-stone inn through the seasons — fireside rooms, the kitchen's plates and the countryside around it.",
        cover: "01-stone-facade-with-wisteria",
      },
      {
        slug: "anantara-amsterdam",
        title: "Anantara — Amsterdam",
        client: "Hotel lifestyle campaign",
        location: "Amsterdam",
        year: 2020,
        intro: "Tulip fields, canal boats and a red-lit sauna — a hotel's guests, out in the city and back in their suite.",
        cover: "01-couple-on-canal-boat-with-canal-houses",
      },
      {
        slug: "villa-bellevue",
        title: "Villa Bellevue",
        client: "Hotel",
        location: "Slovenia",
        year: 2021,
        intro: "A seaside hotel seen through a guest's day — terraces, the spa and the long view over the town.",
        cover: "34-terrace-red-parasol-sea-view",
      },
      {
        slug: "terme-olimia",
        title: "Terme Olimia",
        client: "Thermal spa resort",
        location: "Slovenia",
        year: 2021,
        intro: "Thermal pools, sauna rituals and sound therapy — the rhythm of a wellness resort from above and up close.",
        cover: "57-couple-in-steaming-thermal-pool",
      },
      {
        slug: "gostisce-irsic",
        title: "Gostišče Iršič",
        client: "Hotel",
        location: "Slovenia",
        year: 2021,
        intro: "Rooms, courtyard and slow mornings at a family-run guesthouse.",
        cover: "17-couple-breakfast-in-bed-cheese-board",
      },
      {
        slug: "seaside-resort",
        title: "Seaside resort",
        intro: "Cabanas, a floating breakfast, paddleboards on the bay and the pool after dark.",
        cover: "05-pool-cabanas-reflected-in-water",
      },
      {
        slug: "aerial",
        title: "Aerial",
        client: "Drone and helicopter photography",
        intro: "A villa in Barbados, a golf resort in Florida, the Shard by day and night, and the colleges of Oxford — from above.",
        cover: "01-villa-at-dusk-with-lit-pool-barbados",
      },
    ],
  },
  {
    slug: "portraits",
    folder: "portraits",
    cover: "domdoma/13-senior-woman-resistance-band-exercise",
    title: "Portraits",
    intro: "Unhurried portraits, made with patience and natural light.",
    seoDescription: "Portrait photography in Rome and across Europe, for individuals, artists and brands.",
    projects: [
      {
        slug: "women-portraits",
        title: "Women portraits",
        intro: "Women in the studio and in the city — light, shadow and character, in colour and black and white.",
        cover: "19-portrait-with-cream-headband",
      },
      {
        slug: "domdoma",
        title: "DomDoma",
        client: "Retirement home",
        location: "Slovenia",
        year: 2021,
        intro: "Residents and caregivers at a retirement home — everyday care, games and small moments of warmth.",
        cover: "12-smiling-senior-woman-board-game",
      },
    ],
  },
  {
    slug: "weddings-events",
    folder: "weddings-events",
    cover: "petra-matej/044-couple-kiss-by-lake",
    title: "Weddings & Events",
    intro: "Celebrations as they really felt — documented quietly, edited with care.",
    seoDescription: "Wedding and event photography in Rome, Italy and across Europe.",
    projects: [
      {
        slug: "tottenham-hotspur-stadium",
        title: "Tottenham Hotspur Stadium",
        client: "Matchday hospitality",
        location: "London",
        year: 2019,
        intro: "Lounges, bars and dining rooms with a view of the pitch — matchday hospitality, guest by guest.",
        cover: "01-friends-dining-with-stadium-view",
      },
      {
        slug: "sara-luka",
        title: "Sara & Luka",
        location: "Koper",
        year: 2021,
        intro: "Getting ready by the window, then golden hour on the rocks above the sea.",
        cover: "009-couple-embrace-by-sparkling-sea",
      },
      {
        slug: "katja-jure",
        title: "Katja & Jure",
        year: 2021,
        intro: "A rooftop ceremony above the sea, a church blessing and a reception that danced until late.",
        cover: "029-couple-embrace-on-terrace-at-sunset",
      },
      {
        slug: "petra-matej",
        title: "Petra & Matej",
        location: "Velenje",
        year: 2021,
        intro: "A horse-drawn carriage, a lakeside ceremony under a pampas arch and a first dance beneath the chandeliers.",
        cover: "045-newlyweds-under-pampas-arch",
      },
      {
        slug: "carmen-pedro",
        title: "Carmen & Pedro",
        year: 2022,
        intro: "A castle wedding above a mountain lake, from the first look to the last dance.",
        cover: "061-couple-kiss-with-mountain-lake-view",
      },
      {
        slug: "zala-gregor",
        title: "Zala & Gregor",
        year: 2022,
        intro: "A white floral arch by the sea, vows in the garden and fireworks to end the night.",
        cover: "071-couple-under-white-floral-arch-by-sea",
      },
      {
        slug: "rose-gianluca",
        title: "Rose & Gianluca",
        location: "Trento",
        year: 2023,
        intro: "Rain, umbrellas and a red convertible — a misty forest wedding that made the most of the weather.",
        cover: "084-bride-and-father-under-umbrella",
      },
      {
        slug: "lila-francesco",
        title: "Lila & Francesco",
        location: "Napoli",
        year: 2023,
        intro: "A garden ceremony among tall trees, pink carnations — and two chihuahuas in tuxedos.",
        cover: "094-couple-walking-forest-path",
      },
      {
        slug: "maria-juan",
        title: "Maria & Juan",
        location: "Sitges",
        year: 2023,
        intro: "A cathedral ceremony, confetti on the steps and a cake cut in the garden.",
        cover: "099-kiss-with-veil-outside-cathedral",
      },
    ],
  },
  {
    slug: "food-beverage",
    folder: "food-beverage",
    cover: "gostisce-irsic/18-chef-plating-dish",
    title: "Food & Beverage",
    intro: "Kitchens, tables and bars — the craft behind every plate and glass.",
    seoDescription: "Food, restaurant and bar photography in Rome and across Europe.",
    projects: [
      {
        slug: "signature-dishes",
        title: "Signature dishes",
        intro: "Tasting menus plated, torched, smoked and flambéed — fine dining photographed course by course.",
        cover: "06-green-terrine-on-folded-napkin",
      },
      {
        slug: "cocktails",
        title: "Cocktails",
        intro: "Smoke, foam, fire and fresh garnish — the bar's signature drinks, shot in the studio and by the sea.",
        cover: "19-red-cocktail-in-dry-ice-from-above",
      },
      {
        slug: "moka-summer-still-life",
        title: "Moka — Summer Still Life",
        intro: "A moka pot, biscuits, cocoa and late-summer peaches, caught in raking afternoon light.",
        cover: "04-biscuits-and-cocoa-from-above",
      },
      {
        slug: "gostisce-irsic",
        title: "Gostišče Iršič",
        client: "Restaurant",
        location: "Slovenia",
        year: 2021,
        intro: "From the kitchen pass to the table — a tasting menu, course by course.",
        cover: "22-octopus-salad-red-wine",
      },
    ],
  },
  {
    slug: "brands-products",
    folder: "brands-products",
    cover: "antler/14-suitcase-by-armchair",
    title: "Brands & Products",
    intro: "Campaigns and still life for brands — the product, its people and the place it belongs.",
    seoDescription: "Brand campaign and product photography in Rome and across Europe, for fashion, lifestyle and design brands.",
    projects: [
      {
        slug: "antler",
        title: "Antler",
        client: "Luggage campaign",
        location: "United Kingdom",
        year: 2024,
        intro: "Friends, suitcases and a long weekend away — by car through English parkland, then aboard a vintage Pullman train.",
        cover: "09-friends-around-vintage-car",
      },
      {
        slug: "adidas-originals",
        title: "adidas Originals",
        client: "Footwear campaign",
        location: "Amsterdam",
        year: 2022,
        intro: "Sneakers on the court and in the street — a campaign shot around Amsterdam.",
        cover: "26-red-track-jacket-sneakers-by-wall",
      },
      {
        slug: "napsie",
        title: "Napsie",
        client: "Outdoor brand campaign",
        location: "Slovenia",
        year: 2021,
        intro: "Camper vans, tents and campfires — outdoor sleeping gear, photographed where it is used.",
        cover: "08-camper-van-campfire-sunset",
      },
      {
        slug: "extre",
        title: "Extré",
        client: "Fashion brand",
        location: "Slovenia",
        year: 2021,
        intro: "Bags and outerwear on location and in the studio.",
        cover: "39-yellow-sweater-steps-with-bicycle",
      },
    ],
  },
  {
    slug: "sport-outdoor",
    folder: "sport-outdoor",
    cover: "ski/06-jump-off-rocky-cliff",
    title: "Sport & Outdoor",
    intro: "Speed, altitude and effort — athletes, coaches and the mountains they move through.",
    seoDescription: "Sport and outdoor photography in Rome and across Europe — skiing, mountain biking, athletes and fitness.",
    projects: [
      {
        slug: "ski",
        title: "Ski",
        intro: "Freeride lines, cliff drops and slalom gates — and the snowball fights after.",
        cover: "07-inverted-flip-into-sunburst",
      },
      {
        slug: "mountain-biking",
        title: "Mountain biking",
        intro: "Alpine meadows, autumn forests and snowy trails, ridden at full speed.",
        cover: "06-mountain-bike-jump-at-sunset",
      },
      {
        slug: "athletes",
        title: "Athletes",
        intro: "Boxers, dancers and athletes in the studio and the gym — strength, shaped by light.",
        cover: "10-boxer-in-locker-room",
      },
      {
        slug: "personal-training",
        title: "Personal training",
        intro: "A trainer and clients at work — coaching, effort and the trust between them.",
        cover: "18-trainer-coaching-suspension-straps",
      },
    ],
  },
];

/** HOME PAGE text and opening images. */
export const home = {
  intro: "Photography for hotels, restaurants, celebrations and people — made in Rome, travelling across Europe.",
  workHeading: "Selected work",
  closingHeading: "Planning something in Rome — or anywhere in Europe?",
  closingText: "Book a free call and tell us about the place, the date and what you have in mind. We'll come back with ideas, availability and a quote.",
  /**
   * Opening sequence. Each slide pairs a wide photo (desktop) with a tall one
   * (phone). Write them as "<category folder>/<project slug>/<file name without .jpg>".
   * The first slide loads first, so pick your strongest image.
   */
  hero: [
    { wide: "hotels-travel/thurstan-zetter-bloomsbury/10-four-poster-bed-and-yellow-armchair", tall: "hotels-travel/thurstan-zetter-bloomsbury/07-bedside-lamp-at-dusk" },
    { wide: "hotels-travel/the-wild-rabbit/12-roast-duck-and-red-wine", tall: "hotels-travel/the-wild-rabbit/21-fish-in-copper-pan" },
    { wide: "brands-products/antler/08-suitcases-in-rowing-boat", tall: "brands-products/antler/13-corridor-with-suitcase" },
    { wide: "hotels-travel/the-wild-rabbit/01-stone-facade-with-wisteria", tall: "hotels-travel/thurstan-zetter-bloomsbury/14-entrance-steps-and-front-door" },
  ],
} as const;

/** ABOUT PAGE text. Each string is one paragraph. */
export const about = {
  heading: "About the studio",
  lead: "SS Studio is a photography studio founded in Rome in 2014. Led by photographer Seta Shah, our small team makes images for hotels, restaurants, brands and the people behind them — across Europe and beyond.",
  /** Photo shown on the About page: "<folder>/<file name without .jpg>". */
  portrait: "about/03-photographer-with-camera",
  /** What the studio delivers, shown beside the portrait. */
  services: ["Photography", "Video", "Motion & Reels", "Hand editing", "RAW files on request"],
  /** Closing band at the end of the page. */
  closing: {
    heading: "Tell us about your project",
    text: "The first call is free. We'll talk through your place, your dates and what the images need to do — and come back with a clear plan.",
  },
  sections: [
    {
      title: "Background",
      paragraphs: [
        "Seta Shah founded SS Studio in 2014. Her eye was first trained in graphic design, and she holds a master's degree in multimedia design from Sapienza University of Rome. That grounding in composition, colour and layout still shapes every frame we make: images built with intention, balanced on the page, and made to work wherever they appear — a website, a brochure, a campaign or a feed.",
        "Since then, the studio has travelled. From Rome to London, Amsterdam to Dubai, Slovenia to Scotland and the English countryside, we have learned to read a new place quickly — its light, its pace, and the people who give it character.",
      ],
    },
    {
      title: "The team",
      paragraphs: [
        "SS Studio is a small team of four passionate professional photographers. Seta leads every project and takes most of the photographs herself, with the rest of the team alongside her when a shoot calls for more hands — larger events, interiors and campaigns.",
        "We don't bring the same kit to every job. Each project gets its own set of cameras and lenses, chosen for what it needs: light and discreet for a wedding or a busy restaurant service, more extensive for architecture, interiors and brand work.",
      ],
    },
    {
      title: "Beyond photographs",
      paragraphs: [
        "Every photograph is edited by hand for a consistent finish, and on request we also hand over the RAW files. We shoot video and motion too — short films and Reels for Instagram — so your whole visual identity can come from one studio, in one consistent style.",
      ],
    },
    {
      title: "Experience",
      paragraphs: [
        "More than forty commercial projects and over seventy weddings have taken us into thermal spa resorts and seaside hotels, restaurant kitchens, fashion and footwear campaigns, ski slopes and mountain trails, gyms, care homes and celebrations. Recent work includes Terme Olimia, Villa Bellevue and adidas Originals.",
        "Every brief asks for something different. What stays the same is the approach: careful preparation, a calm presence on set, and photographs that show a place honestly — at its very best.",
      ],
    },
    {
      title: "How we work",
      paragraphs: [
        "Every commission begins with a free call. We learn about your space, your guests and what the images need to do, then shape a clear plan — a shot list, a schedule and, where it helps, a visit beforehand.",
        "On the day, we work quietly around your team and your guests. Afterwards every image is edited by hand for a consistent finish across the whole set, ready for web, print and social media. Based in Rome, we travel throughout Italy and Europe — and further when a project calls for it.",
      ],
    },
  ],
} as const;

export const contact = {
  heading: "Let's work together",
  lead: "The first conversation is always free. Tell us about your project and we'll find a time to talk — we reply in less than two hours.",
} as const;

/**
 * FREE CALL — the main button on every page.
 * url: your online booking page (for example a Google Calendar booking page or
 * Cal.com link). While it's empty, the button goes to the Contact page instead.
 */
export const booking = {
  label: "Book a free call",
  url: "" as string,
  /** Shown next to the button on the Home and Contact pages. */
  note: "The first call is free — no commitment.",
} as const;

