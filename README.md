# Aero & Kova

Standalone foundation for **Aero & Kova**, Allen's project: Aero is the travel
side, Kova is the members' club side. The public Shop/catalogue is the open
front door, Aero stays behind the staged fundraising ladder, and Kova stays
behind a members gate.

> **Ownership and tooling note.** Aero & Kova is Allen's project. Muse is
> Meta's development tool/assistant, used here to edit and write code under
> Allen's oversight. Muse/Meta is not the club operator or owner. This
> repository is MIT-licensed (see `LICENSE`); keeping the repository private
> is a separate access decision from the licence on the code.

This is a foundation, not the finished migration. The Muse space remains the
working prototype/reference until this standalone version is verified on
Allen's PC.

## What is in this foundation

- Next.js + TypeScript app with the original dark, soft-club design language:
  deeper blacks, Quicksand/Comfortaa/Noto Sans TC, the developed three-segment Shop/Aero/Kova switcher shell, animated
  Three.js gold ring and sky-blue glass octahedron gem heroes, retained
  **KovΛ** wordmark, transparent catalogue category box over the Shop hero,
  sectioned catalogue, grouped Kova navigation/site map, member-gate sheet
  with honest Threads-unavailable state, and Service Vitrine host layout. The SVG
  emblem is the WebGL fallback; reduced-motion visitors get a still frame.
- Full public catalogue: 38 cards — Apple 18, Jewelry 4, Stream Gear 1,
  Urban Merch 15 — with Apple sub-filters (All / iPhone / iPad / Mac /
  AirPods / Watch / Pencil / Home) plus MacBook/Desktop, Jewelry filters, image-first minimal cards
  (photo, name, baubles), and details/galleries only after tapping a card.
  Brand goods are **baubles-only** in public: no yen prices and no
  supplier/brand purchase links are rendered or returned by the public API.
- Product photos: 51 Allen-supplied product photos optimized to WebP, plus
  emblem design previews reused for Urban Merch and the missing Apple Watch
  Ultra 4 photo. Because the GitHub snapshot connector accepts UTF-8 files
  only, photos are stored as base64 text bundles in `assets/catalogue/` and
  materialized into `public/catalogue/` by `npm run assets:materialize`.
  Member-page concept interiors (Hall & Chapel, Lodge & Shard Spaces,
  Service Vitrine) live the same way in `assets/concepts/` and
  materialize into `public/concepts/`; the static bundle copies both
  (also run automatically before `dev`, `build`, and `start`). Generated
  WebP files are gitignored; the bundles are the repository source.
- Catalogue exclusions are deliberate: catalog-v2 cake/coffret are not
  site-listed yet, so they are not in the public seed; tapered K18 hoops are
  shown held/unpriced pending exact model confirmation. Administrator
  sourcing records still import through a separate private script in
  Allen's environment only.
- Aero staged fundraising lock: ¥50,000 / ¥500,000 / ¥1,000,000 / ¥5,000,000,
  starting at ¥0 raised, with no paid bookings.
- Email/password member registration and login with server-side sessions.
  Signed-out visitors cannot access member data; ordinary members cannot
  access administrator routes. Threads quick login is shown only as an honest unavailable panel in the
  standalone gate; there is no fake OAuth. Genuine
  Meta/Threads OAuth needs a Meta developer app, an approved domain and
  redirect URI, and credentials configured outside this repo.
- Service Vitrine member shell with private interest registration
  (one record per member, visible to that member and administrators).
- Administrator shell behind founder/appointee role checks. Supplier links,
  yen costs, stock and trade notes live only in `administrator_*` tables and
  must never be selected by public queries or committed to this repo.
- PostgreSQL schema for members, identities, sessions, catalogue
  items/variants, contributions, bauble transactions, redemptions,
  fundraising, vitrine interests, and administrator B2B records/hubs.
- Health endpoint at `/api/health` and tests covering public catalogue
  privacy, fundraising stage logic, and auth boundaries.

## Run locally on Allen's PC (J:-only, no Docker)

Allen's Windows PC keeps this project and its tooling on the J: drive.
Docker is not the local route because Docker Desktop auto-installs to C:.
Use portable Node from J: instead; nothing in this launch needs a C: install.

Current local layout:

```text
J:\simbytim\aero-kova
J:\simbytim\node-portable\node-v24.18.0-win-x64
J:\simbytim\.npm-cache
J:\simbytim\.tmp
```

To pull the latest `standalone-foundation`, rebuild and restart, stop the old
server with Ctrl+C, then run in PowerShell:

```powershell
Set-Location J:\simbytim\aero-kova
$env:Path = "J:\simbytim\node-portable\node-v24.18.0-win-x64;$env:Path"
$env:npm_config_cache = "J:\simbytim\.npm-cache"
$env:TEMP = "J:\simbytim\.tmp"
$env:TMP = "J:\simbytim\.tmp"
New-Item -ItemType Directory -Force $env:TEMP | Out-Null

git pull origin standalone-foundation
npm ci
npm run build
npm start
```

Open <http://localhost:3000>. Health check:
<http://localhost:3000/api/health>. Leave PowerShell open while the site is
running; Ctrl+C stops it.

The public Shop/catalogue and the 3JS heroes run without a database. Member
login, administrator records and other private data still need the J:-only
database wiring; do not put secrets or private records in this repository.
When that database is configured through a local `.env` on J:, the existing
scripts are:

```powershell
npm run db:migrate
npm run db:seed
```

Create/promote the founder administrator only from local environment values
in Allen's environment, never from committed values.

## Verify

```sh
npm test
npm run typecheck
npm run lint
npm run build
```

## Backup and restore

Back up before real members rely on the local database, and test a restore.
Keep backups encrypted and off-PC as well as on J:. Never commit backups,
`.env`, member exports, session data, or administrator sourcing records.
The exact backup command depends on the J:-only database wiring chosen for
Allen's PC and will be documented with that wiring.

## Security checklist before any tunnel or public link

- [ ] Repository stays private; no secrets, exports, or B2B sourcing data in Git history.
- [ ] `.env` uses long random `POSTGRES_PASSWORD` and `SESSION_SECRET`; `APP_ORIGIN` is the real HTTPS origin.
- [ ] Signed-out, ordinary-member, and administrator paths tested on desktop and phone.
- [ ] Public catalogue/API checked for yen prices, supplier links, member private fields, and admin status.
- [ ] Daily database backup plus a weekly off-PC copy; restore tested.
- [ ] PC sleep/power, J:-only launcher/restart behaviour, firewall, and tunnel/reverse-proxy reviewed.
- [ ] Legal/operational pages ready before paid bookings or public registration at scale:
      operator identity/contact, privacy, terms, cancellation/refund, and
      特定商取引法 display where applicable.
- [ ] No paid Aero bookings before licensing/stage gates allow them.
- [ ] Meta/Threads login only after a Meta developer app, approved domain/redirect URI,
      and credentials are configured; no fake social-login buttons.

## Remaining migration work

1. Apple Watch Ultra 4 and Urban Merch product photography (emblem previews
   are used until Allen supplies or approves product images).
2. Private administrator B2B/hub import, appointees, and master-sync tooling.
3. Members directory, settings, dues/contributions/bauble ledger/redemptions UI.
4. Service Vitrine v7 imagery, administrator dispatch list/status workflow.
5. Aero tour content and enquiry flow behind the correct stage/licence gates.
6. Domain, HTTPS tunnel or hosted deployment, monitoring, and launch checks.

## Fastest permanent hostname: GitHub Pages static front door

The fastest always-on, off-PC hostname is GitHub Pages. The workflow in
`.github/workflows/deploy-pages.yml` builds `dist-static/` on every push to
`main` (and on manual dispatch) and deploys it with the official Pages
actions. The static bundle contains real prerendered HTML for `/`, `/aero/`,
`/kova/`, `/vitrine/`, `/login/` and `/register/`, the compiled CSS/JS
(including the ClubBackground 3JS), catalogue images, `robots.txt`, and
`sitemap.xml`. It is the public/indexable front door only: member login,
administrator tools, APIs and the database remain in the full Next.js app,
and static forms say so honestly instead of faking success.

One-time Allen tap in GitHub: open `sitebytim/aero-kova` → **Settings →
Pages → Build and deployment → Source: GitHub Actions**. After the workflow
runs, the permanent project hostname is:

<https://sitebytim.github.io/aero-kova/>

Build the same bundle locally (J:-only portable Node still applies):

```powershell
$env:STATIC_BASE_PATH = "/aero-kova"
$env:NEXT_PUBLIC_SITE_URL = "https://sitebytim.github.io/aero-kova"
npm run build:static
```

GitHub Pages is the active public canonical for now:
`https://sitebytim.github.io/aero-kova/` with base path `/aero-kova`.
The checked-in `public/robots.txt` and `public/sitemap.xml` point there, and
the static builder regenerates both for whichever site URL is configured.
For a root custom domain later, rebuild with `STATIC_BASE_PATH=""` and the
purchased domain in `NEXT_PUBLIC_SITE_URL`.

### Attach aero-kova.site later

`aero-kova.site` is not claimed active here: registration and nameserver
delegation are Allen's registrar steps. Once the domain resolves, attach it
in **Settings → Pages → Custom domain**, then at the DNS host add GitHub
Pages records for the apex domain (`A` records to `185.199.108.153`,
`185.199.109.153`, `185.199.110.153`, `185.199.111.153`, and the matching
`AAAA` records `2606:50c0:8000::153`, `2606:50c0:8001::153`,
`2606:50c0:8002::153`, `2606:50c0:8003::153`) and a `www` `CNAME` to
`sitebytim.github.io`. Wait for GitHub's DNS check, enable **Enforce HTTPS**,
then change the workflow's `STATIC_BASE_PATH` to `""` and
`NEXT_PUBLIC_SITE_URL` to `https://aero-kova.site` and redeploy so canonical,
robots and sitemap URLs move to the custom domain.

### Search indexing

After Pages is live, confirm `/robots.txt` and `/sitemap.xml` return HTTP 200
with no `noindex`. Add the property in Google Search Console (URL-prefix for
the `github.io` hostname first; domain property once `aero-kova.site` DNS is
under Allen's control) and Bing Webmaster Tools if desired, complete
verification, submit `sitemap.xml`, then use URL Inspection → Request
Indexing for the homepage. Check later with `site:sitebytim.github.io/aero-kova`
or, after cutover, `site:aero-kova.site`.

> Repository privacy note: this repo stays private. GitHub Pages from a
> private repository depends on the account plan and Pages settings, and a
> published Pages site is public even when its source repository is private.
> Do not make the repository public just to enable Pages without Allen's
> explicit decision.

## Cloudflare free stack — saved for March release / domain purchase

Allen paused Cloudflare on 2026-12-31: build the GitHub version to match
the Space, and save the Cloudflare-dependent live stuff (login, database,
comments/reactions, newsletter signup, admin/member rooms) for the March
release or after he purchases the domains. GitHub Pages is therefore the
active public site and canonical; do not link `aero-kova.pages.dev` or
`aero-kova-live.pages.dev` publicly. STORES remains the temporary sales
site and payments stay there. The Cloudflare preparation below is kept in
the repo, inactive, ready to resume then.

Git auto-deploy project: **`aero-kova-live`**
(`https://aero-kova-live.pages.dev`). The earlier `aero-kova` Pages
project was created by direct upload and cannot be switched to Git
integration, so it is left unused. Prepared in this repo:
`wrangler.toml` (Pages project `aero-kova-live`, output `dist-static`,
D1 binding `DB` to database `aero-kova` with its real ID, R2 binding
commented out until R2 is enabled), lean Pages Functions in
`functions/api/` (health, newsletter, comments, reactions, admin
queue — picked up automatically by the Git deployment), and the D1
migration `migrations/0001_live_slice.sql` (already applied). No
secrets are committed; `ADMIN_TOKEN` stays unset or is added only as
an encrypted Pages secret.

Exact dashboard Git setup, build command, verification checks, free
limits and the upgrade trigger:
[docs/cloudflare-free-stack.md](docs/cloudflare-free-stack.md).
Attach `aero-kova.com` only when development is finished and Allen
approves the registrar purchase.

## Teahouse Tea pricing — STORES + OpenLogi

Customer price factors in inventory + China-to-Kova shipping + OpenLogi
actual logistics (inbound/storage/pick-pack/delivery, pay-as-you-go) +
3.0% Kova fee + STORES Free payment fee (card 5.5% + ¥40, higher for other
methods) + import/tax/buffer, until Allen upgrades the STORES plan. Total
cut formula: **3.0% Kova + OpenLogi actual**. Seller inventory/shipping
money is protected and never reduced by these costs. OpenLogi account not
yet created/connected. Full formula and worked SS ¥5,000 example
(OpenLogi ≈¥330 / 6.6% + 3.0% = 9.6% total):
[docs/tea-stores-openlogi-pricing.md](docs/tea-stores-openlogi-pricing.md).
