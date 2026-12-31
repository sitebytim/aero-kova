# Aero & Kova on the Cloudflare free stack — saved for March / domains

Allen paused Cloudflare on 2026-12-31: GitHub Pages matches the Space
public face meanwhile, and this Cloudflare-dependent live slice is saved
for the March release or after he purchases the domains. Do not link
`aero-kova.pages.dev` or `aero-kova-live.pages.dev` publicly until then.

Allen chose the Cloudflare free stack on 2026-12-31. Goal: live login,
database, comments/reactions, newsletter signup and admin/member rooms
by March 2027, staying ¥0-down until earnings justify premiums. STORES
(`https://aero-kova.stores.jp/`) remains the temporary sales site;
payments stay on STORES and card details are never collected here.

GitHub Pages is the active public site and canonical
(`https://sitebytim.github.io/aero-kova/`) until the March release or
domain purchase resumes this plan. No passwords or tokens are ever pasted into chat
or committed to this repo.

## Git auto-deploy project: aero-kova-live

The first Pages project, `aero-kova`, was created by direct upload.
Cloudflare direct-upload projects cannot be switched to Git
integration later, and Cloudflare write-API calls require an approval
prompt every time, so Allen chose a new Git-connected project,
**`aero-kova-live`** (`https://aero-kova-live.pages.dev`): authorize
the Cloudflare GitHub app once in the dashboard, and every push to
`main` auto-deploys with no further approval prompts. The old
direct-upload `aero-kova` project is left unused (delete it later if
desired; it holds no deployment).

## What is already done / in the repo

- D1 database `aero-kova` created 2026-12-31 and migration
  `migrations/0001_live_slice.sql` applied; tables
  `newsletter_subscribers`, `gallery_comments`, `gallery_reactions`,
  `admin_queue` verified. No supplier links, yen costs or
  administrator sourcing records ever enter this database; public
  brand data stays baubles-only.
- `wrangler.toml` — Pages project `aero-kova-live`, build output
  `dist-static`, canonical `PUBLIC_SITE_URL`
  `https://aero-kova-live.pages.dev`, D1 binding `DB` (database
  `aero-kova`, real database ID committed — IDs are not secrets).
  R2 binding is commented out: R2 is not enabled on the account
  (enabling may ask for a payment method even on the free tier), so
  no bucket exists yet. When Allen enables R2, uncomment binding
  `MEDIA` (not `ASSETS`, which Pages reserves for static serving)
  for bucket `aero-kova-assets`.
- `functions/api/` — lean Pages Functions proof slice, picked up
  automatically by the Git deployment because `functions/` sits at
  the repo root:
  - `GET /api/health` — binding status, no private data.
  - `POST /api/newsletter` — consented signup into D1; honest `503`
    until the DB binding exists.
  - `GET|POST /api/comments` — approved comments read; writes land
    `pending` for desk moderation, honeypot + 5/hour hashed-IP limit.
  - `GET|POST /api/reactions` — public counts only, deduped per
    hashed IP.
  - `GET /api/admin/queue` — founder/desk only via `x-admin-token`
    header matching the encrypted `ADMIN_TOKEN` secret. Until that
    secret is set the endpoint stays protected/unconfigured (`503`).

## Exact dashboard steps (Allen, one time)

1. Open the Cloudflare dashboard → **Workers & Pages** →
   **Create application** → **Pages** → **Connect to Git**
   (Import an existing Git repository).
2. Authorize the Cloudflare GitHub app for account `sitebytim` and
   select repository **`sitebytim/aero-kova`**. Grant access to this
   repository only.
3. Set up builds and deployments:
   - Project name: `aero-kova-live`
   - Production branch: `main`
   - Framework preset: None
   - Build command:
     `STATIC_BASE_PATH=/ NEXT_PUBLIC_SITE_URL=https://aero-kova-live.pages.dev npm run build:static`
   - Build output directory: `dist-static`
   - Root directory: leave blank (repository root)
4. Click **Save and Deploy** and wait for the first build.
5. After creation, confirm bindings/vars (wrangler.toml should supply
   them; add manually if the dashboard shows them missing):
   Pages project `aero-kova-live` → Settings → Functions / Bindings:
   D1 binding `DB` → database `aero-kova`. Settings → Environment
   variables (Production and Preview): `PUBLIC_SITE_URL` =
   `https://aero-kova-live.pages.dev`, `STORES_URL` =
   `https://aero-kova.stores.jp`, `GITHUB_PAGES_URL` =
   `https://sitebytim.github.io/aero-kova`. No R2 binding yet.
   If bindings/vars were added manually, trigger one redeploy
   (Deployments → Retry deployment) so they take effect.
6. `ADMIN_TOKEN`: leave unset for now (admin queue stays
   protected/unconfigured), or add it later under Settings →
   Environment variables with **Encrypt** ticked, Production and
   Preview. Allen generates/keeps the value; never committed or
   pasted into chat.
7. Verify:
   - Open `https://aero-kova-live.pages.dev/` — Gallery Index.
   - `GET https://aero-kova-live.pages.dev/api/health` →
     `database: "ok"`.
   - `/tea/` and `/join/` load with March 2027 / STORES temporary
     sales-site wording.
   - Newsletter validation rejects bad input; a real consented
     signup lands in D1. Comment/reaction smoke test on one
     catalogue slug; comments appear only after desk approval.
8. Only at March release / after domain purchase, and only after the
   checks above pass, point recruiting links at the Cloudflare/domain
   URL. Until then GitHub Pages stays canonical and public.
9. Custom domain later. Attach `aero-kova.com` only when
   development is finished and Allen approves the registrar purchase:
   Pages project → Custom domains → add domain, then rebuild with
   `NEXT_PUBLIC_SITE_URL=https://aero-kova.com`.

## Free limits and upgrade trigger

- Static assets: free/unlimited. Workers/Pages Functions: 100,000
  dynamic requests/day, 10 ms CPU per request — keep API routes lean,
  pages mostly static, catalogue/Zine cached.
- D1 Free: 5M rows read/day, 100k rows written/day, 5 GB total,
  500 MB per database.
- R2 Free (once enabled): 10 GB-month storage, 1M Class A + 10M
  Class B operations/month, egress free.
- Upgrade trigger: sustained CPU/request pressure, D1 limits, or
  revenue covering Workers Paid ($5/month) without breaking ¥0-down
  discipline. Oracle Always Free VM remains the fallback if the CPU
  cap blocks the full feature set.
