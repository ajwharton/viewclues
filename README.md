# View Clues™ — *Zeno (Cat, Where Are You?)* Website

Official web home for the **View Clues™** reverse-perspective picture book series by **CJ Risley** and **Robert “Nip” Rogers**, starting with Book #1: ***Zeno (Cat, Where Are You?)***.

- **Series Home:** https://viewclues.com/
- **Zeno (English):** https://viewclues.com/zeno/
- **Hidden Gems Guide (English):** https://viewclues.com/zeno/hidden-gems
- **French Sample Edition:** https://viewclues.com/fr/

---

## Project Structure

```text
├── viewclues-home.html       # Series landing page -> viewclues.com/
├── index.html                # Zeno (EN) main page -> viewclues.com/zeno/
├── hidden-gems.html          # Hidden Gems Field Guide (EN)
├── app.js                    # Interactive puzzles, flipbook & waitlist form (EN)
├── styles.css                # Shared toned-sketchbook design system
├── fr/                       # French sample edition -> viewclues.com/fr/
│   ├── index.html
│   ├── tresors-caches.html
│   └── app-fr.js
├── assets/
│   ├── album/                # Hand-drawn book artwork by Nip Rogers
│   ├── puzzle-kitchen.jpg    # Digital companion concept room
│   └── puzzle-hallway.jpg    # Digital companion concept room
├── src/worker.js             # Cloudflare Worker serving static assets + POST /api/subscribe
├── scripts/build-pages.mjs   # Zero-dependency build script producing dist/
└── wrangler.toml             # Cloudflare Workers Static Assets & D1 binding config
```

---

## Local Development & Deployment

No npm packages are required to build the site.

```bash
# Build static output into dist/ (/ , /zeno/ , /fr/)
npm run build

# Preview locally with Cloudflare Wrangler
npm run preview

# Manual deploy (Cloudflare also auto-deploys on every push to main)
npm run deploy
```

### Updating Artwork
To swap in revised book illustrations from Nip Rogers, replace the corresponding JPEG in `assets/album/` and push to `main`. Cloudflare Workers Builds automatically rebuilds and publishes within ~30 seconds.

---

## Launch Waitlist (Cloudflare D1)

Both the English and French **Notify Me** forms submit to `POST /api/subscribe` in `src/worker.js` and store signups (`email`, `locale`, `source_path`, `created_at`) in the Cloudflare D1 database **`viewclues-waitlist`** (`subscribers` table).

To view or export signups as CSV:
1. Open the **Cloudflare Dashboard** → **Storage & Databases** → **D1 SQL Database**.
2. Select **`viewclues-waitlist`** → **Tables** → **`subscribers`**.

---

## Handoff Notes (Transferring to CJ)
1. **GitHub Repository:** Transfer `ajwharton/viewclues` via **Settings → Danger Zone → Transfer ownership**.
2. **Domain & Hosting (Cloudflare):** Either invite CJ as an Administrator on the Cloudflare account or transfer `viewclues.com` (after ICANN’s 60-day new-registration transfer lock) and connect the `viewclues` Worker + `viewclues-waitlist` D1 database to her Cloudflare account.
