# Aero & Kova on the Cloudflare free stack

Allen chose the Cloudflare free stack on 2026-12-31. Goal: live login,
database, comments/reactions, newsletter signup and admin/member rooms
by March 2027, staying ¥0-down until earnings justify premiums. STORES
(`https://aero-kova.stores.jp/`) remains the temporary sales site;
payments stay on STORES and card details are never collected here.

GitHub Pages stays the recruiting/showcase mirror until the Cloudflare
URL is verified live. This repo prepares everything that can be prepared
without a Cloudflare account; the remaining steps need Allen's connected
Cloudflare account (no passwords or tokens are ever pasted into chat or
committed to this repo).

## What is already in the repo

- `wrangler.toml` — Pages project `aero-kova`, build output
  `dist-static`, public vars, D1 binding `DB` (database `aero-kova`),
  R2 binding `MEDIA` (bucket `aero-kova-assets`). The R2 binding is
  deliberately not named `ASSETS`: Pages reserves `env.ASSETS` for
  serving the static site itself.
- `functions/api/` — lean Pages Functions proof slice:
  - `GET /api/health` — binding status, no private data.
  - `POST /api/newsletter` — consented signup into D1; honest `503`
    until the DB binding exists.
  - `GET|POST /api/comments` — approved comments read; writes land
    `pending` for desk moderation, honeypot + 5/hour hashed-IP limit.
  - `GET|POST /api/reactions` — public counts only, deduped per
    hashed IP.
  - `GET /api/admin/queue` — founder/desk only via `x-admin-token`
    header matching the encrypted `ADMIN_TOKEN` secret.
- `migrations/0001_live_slice.sql` — `newsletter_subscribers`,
  `gallery_comments`, `gallery_reactions`, `admin_queue` with consent
  timestamps, moderation status and indexes. No supplier links, yen
  costs or administrator sourcing records ever enter this database;
  public brand data stays baubles-only.

## Exact steps after Cloudflare is connected

1. **Create the D1 database.** Dashboard: Workers & Pages → D1 →
   Create database → name `aero-kova`. Copy the database ID it shows.
   (CLI equivalent: `npx wrangler d1 create aero-kova`.)
2. **Put the ID in `wrangler.toml`.** Replace
   `REPLACE_WITH_D1_DATABASE_ID` with that ID and commit. Deploying
   with the placeholder fails on purpose.
3. **Apply the migration.**
   `npx wrangler d1 migrations apply aero-kova --remote`
   (or paste `migrations/0001_live_slice.sql` into the D1 console).
4. **Create the R2 bucket.** Dashboard: R2 → Create bucket →
   `aero-kova-assets`. (CLI: `npx wrangler r2 bucket create
   aero-kova-assets`.)
5. **Create the Pages project from GitHub.** Workers & Pages → Create →
   Pages → Connect to Git → `sitebytim/aero-kova`, branch `main`.
   Build settings:
   - Build command:
     `STATIC_BASE_PATH=/ NEXT_PUBLIC_SITE_URL=https://aero-kova.pages.dev npm run build:static`
   - Build output directory: `dist-static`
   - Root directory: `/`
   The `functions/` directory at the repo root is picked up
   automatically; `wrangler.toml` supplies the D1/R2 bindings and vars.
   If the dashboard asks instead, add bindings manually under
   Settings → Functions: D1 binding `DB` → `aero-kova`; R2 binding
   `MEDIA` → `aero-kova-assets`.
6. **Set the admin secret.** Pages project → Settings → Environment
   variables → add `ADMIN_TOKEN` with **Encrypt** ticked, for both
   Production and Preview. Allen generates/keeps the value; it is never
   committed or pasted into chat.
7. **Deploy and verify.**
   - Open `https://aero-kova.pages.dev/` — Gallery Index at root path.
   - `GET https://aero-kova.pages.dev/api/health` → `database: "ok"`.
   - Newsletter test: `POST /api/newsletter` with a test email and
     `"consent": true` → `{"ok":true,"subscribed":true}`; confirm the
     row in D1 and the entry via `GET /api/admin/queue` with the
     `x-admin-token` header.
   - Comment/reaction smoke test on one catalogue slug; comment must
     appear only after desk approval flips its status to `approved`.
8. **Keep GitHub Pages as mirror** until the checks above pass on the
   real `pages.dev` URL; then point recruiting links at Cloudflare.
9. **Custom domain later.** Attach `aero-kova.com` only when
   development is finished and Allen approves the registrar purchase:
   Pages project → Custom domains → add domain, then rebuild with
   `NEXT_PUBLIC_SITE_URL=https://aero-kova.com`.

## Free limits and upgrade trigger

- Static assets: free/unlimited. Workers/Pages Functions: 100,000
  dynamic requests/day, 10 ms CPU per request — keep API routes lean,
  pages mostly static, catalogue/Zine cached.
- D1 Free: 5M rows read/day, 100k rows written/day, 5 GB total,
  500 MB per database.
- R2 Free: 10 GB-month storage, 1M Class A + 10M Class B
  operations/month, egress free.
- Upgrade trigger: sustained CPU/request pressure, D1 limits, or
  revenue covering Workers Paid ($5/month) without breaking ¥0-down
  discipline. Oracle Always Free VM remains the fallback if the CPU
  cap blocks the full feature set.
