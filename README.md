# SG Studio — photography portfolio

Next.js (App Router) + TypeScript. Static, fast, image-first.
Deployed on Vercel: every push to `main` goes live automatically.

---

## Add photos

1. Export your photos as **JPG, about 3000px on the long side, quality ~85** (1–2 MB each).
2. Drop them into the category folder:

   ```
   photos/
     hotels-travel/
     portraits/
     weddings-events/
     food-beverage/
     about/            ← the photo on the About page
   ```

3. Commit and push. That's it.

**Order** follows the file name, so start names with a number: `01-…`, `02-…`, `10-…`.

**Captions and alt text** come from the file name, minus the number:
`03-amalfi-terrace-at-dusk.jpg` → *Pl. 03 — Amalfi terrace at dusk*.
Descriptive names help search engines and screen readers.

**Layout** is automatic: wide photos alternate full-width and two-thirds; two tall
photos in a row become a spread. Try different orders to change the rhythm.

**Remove a photo** by deleting the file. **The placeholders** are the files named
`NN-placeholder-*.jpg` — delete them when you add your own (and update `home.hero`
and `about.portrait` in `site.config.ts` to point at your files).

### What happens to the photos

`scripts/process-photos.mjs` runs automatically before every build and before
`npm run dev`. For each photo it creates:

- AVIF and WebP versions at 480, 800, 1200, 1600, 2000 and 2560px wide (never upscaled),
- a ~200-byte blurred preview shown while the photo loads,
- a 1200×630 JPG for link previews (first photo of each folder).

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

Values in `[BRACKETS]` are placeholders. Until they're replaced, they show as
plain text (no broken links) and are left out of the search-engine data.

Once you have a custom domain, set `site.url` (e.g. `"https://sgstudio.it"`).

---

## Change categories

Edit the `categories` list in `site.config.ts`:

```ts
{ slug: "portraits", folder: "portraits", title: "Portraits", intro: "…", seoDescription: "…" },
```

- **Rename**: change `title` (and `slug` if you want a new web address).
- **Add**: add an entry and create `photos/<folder>/`.
- **Remove**: delete the entry (and its folder if you like).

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
- Details: plate numbers on every photo (*Pl. 01*), Roman-numeral categories,
  Rome's live local time in the header, the studio's coordinates in the footer.
- All styling is in `app/globals.css`.
