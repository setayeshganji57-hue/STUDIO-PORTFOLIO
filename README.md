# SS Studio — photography portfolio

Next.js (App Router) + TypeScript. Static, fast, image-first.
Deployed on Vercel: every push to `main` goes live automatically.

---

## Add photos

Photos are grouped by **category → project**. Each project gets its own page
(`/work/<category>/<project>`); the category page lists its projects.

1. Export your photos as **JPG, about 3000px on the long side, quality ~85** (1–2 MB each).
2. Drop them into the project's folder:

   ```
   photos/
     hotels-travel/
       villa-bellevue/
       terme-olimia/
     brands-products/
       adidas-originals/
     sport-outdoor/
       ski/
     …
     about/            ← the photo on the About page
   ```

3. For a **new project**, also add it to the category's `projects` list in
   `site.config.ts` (see below).
4. Commit and push. That's it.

**Order** follows the file name, so start names with a number: `01-…`, `02-…`, `10-…`.

**Alt text** comes from the file name, minus the number:
`03-amalfi-terrace-at-dusk.jpg` → *Amalfi terrace at dusk*. Descriptive names help
search engines and screen readers. No text is shown under the photos.

**Layout** is automatic: a compact grid, three columns on desktop and two on phones.
Every photo keeps its own shape and goes into the shortest column, in file order.
Clicking a photo opens it full screen; the arrow buttons, the ← / → keys or a
swipe left / right on a phone move between photos, and Esc closes it. Every
project in every category uses this same gallery, including new ones: adding a
folder of photos and its entry in `site.config.ts` is all it takes. Try
different orders to change the rhythm.

**Remove a photo** by deleting the file. If it was a cover or part of the opening
sequence, point `cover` / `home.hero` in `site.config.ts` at another file.

### What happens to the photos

`scripts/process-photos.mjs` runs automatically before every build and before
`npm run dev`. For each photo it creates:

- AVIF and WebP versions at 480, 800, 1200, 1600, 2000 and 2560px wide (never upscaled),
- a ~200-byte blurred preview shown while the photo loads,
- a 1200×630 JPG for link previews (first photo of each project).

Browsers pick the right size through `srcset`/`sizes`, so a phone never downloads a
desktop file. Everything below the first screen is lazy-loaded. Results are cached
(`.next/cache/sg-photos`, which Vercel keeps between deploys), so only new photos
are processed — roughly 2–3 seconds per new photo.

Generated files (`public/_img/`, `generated/`) are not committed.

---

## Edit text and details

Everything lives in **`site.config.ts`**:

| What | Where in `site.config.ts` |
| --- | --- |
| Studio name, email, phone, WhatsApp, Instagram | `site` |
| "Based in Rome · Available across Europe", coordinates | `site.location` |
| Home intro line, buttons, closing text | `home` |
| Opening sequence on the Home page | `home.hero` (a wide photo for desktop + a tall one for phones) |
| About page | `about` |
| Contact page heading | `contact` |

Any contact detail left empty (Instagram, for now) is hidden everywhere —
header, footer, Contact page and search-engine data. Fill it in and it appears.

Once you have a custom domain, set `site.url` (e.g. `"https://ssstudio.it"`).

---

## Change categories and projects

Edit the `categories` list in `site.config.ts`. Each category has a list of projects:

```ts
{
  slug: "hotels-travel", folder: "hotels-travel", title: "Hotels & Travel",
  cover: "villa-bellevue/34-reading-under-parasols",   // Home page image
  intro: "…", seoDescription: "…",
  projects: [
    {
      slug: "villa-bellevue",          // web address and folder name
      title: "Villa Bellevue",
      client: "Hotel", location: "Slovenia", year: 2021,   // optional
      intro: "…",
      cover: "34-terrace-red-parasol-sea-view",            // image on the category page
    },
  ],
},
```

- **Add a project**: add an entry to `projects` and create `photos/<category>/<project slug>/`.
- **Reorder projects**: change their order in the list.
- **Rename**: change `title` (and `slug` + the folder name if you want a new web address).
- **Add / remove a category**: add or delete the entry and its folder.

Header, mobile menu, footer, Home index, sitemap and pages all update automatically.

---

## Work on it locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run typecheck
npm test           # unit tests for the photo-processing helpers
```

Node 20.9 or newer.

## Design notes

- Type: Cormorant Garamond (display) + Inter Tight (text), self-hosted via `next/font`.
- Colours: paper `#FAF8F4`, ink `#171615`, muted `#6B665F`, hairline `#E4DFD7`, terracotta accent `#9C4E34`.
- Details: Roman-numeral categories, numbered projects,
  Rome's live local time in the header, the studio's coordinates in the footer.
- All styling is in `app/globals.css`.
