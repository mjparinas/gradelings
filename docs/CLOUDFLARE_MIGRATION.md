# Plan: move Gradelings from Vercel to Cloudflare

Status: **draft plan, not approved.** Written 2026-12-20 at Melvin's request.

> **This reverses a recorded decision.** `docs/decisions/2026-12-06-vercel-cdn-billing.md` says "Stay on Vercel. Do not move these apps onto Cloudflare Workers", and `AGENTS.md` says Cloudflare is DNS only (grey cloud). Before any code lands, add `docs/decisions/YYYY-MM-DD-move-to-cloudflare.md` that supersedes both, and edit the Architecture section of `AGENTS.md` in the same PR. The decision also covers Liftsmith and Everyday Pane on the same Vercel team. Say whether they move too, or whether the Vercel team stays for them.

## 1. What Vercel does today, and what replaces it

| Vercel piece (today) | Where it's set | Cloudflare equivalent | Notes |
| --- | --- | --- | --- |
| Next.js 16.5 hosting (Node runtime, `iad1`) | `vercel.json`, Vercel's Next adapter | **Workers**, through **OpenNext for Cloudflare** (`@opennextjs/cloudflare`) or **vinext** | See §3, spike 1. Cloudflare now recommends vinext for new apps. For an app this size (about 54,000 pages, Turbopack, the CSP adapter) OpenNext is closer to real Next. Decide after the spike. |
| Function region pinned next to the database | `regions: ["iad1"]` | Worker **placement**: `placement: { mode: "smart" }`, or a region hint near `aws-us-east-1` | Without it, Workers run at the edge in every country. That breaks the "servers in Virginia" wording in `/privacy/`, `/trust/` and `docs/school/` (BC district privacy reviews). |
| CDN for prerendered HTML and `_next/static` | automatic | **Workers Static Assets**, plus the OpenNext incremental cache in **R2** for prerendered pages | Static asset requests are free and not billed as Worker requests, which is the cost argument for the move. Limits to check: 25 MiB per file, 100,000 files per version on the paid plan. |
| Prerender output budget (`scripts/deploy-outputs.mjs`, `PRERENDER_BUDGET`) | Vercel deploy step | Same budget against the Workers asset file limit and R2 cache upload time | The script is Vercel-specific. It needs a Cloudflare version or removal. |
| CSP adapter (`scripts/csp-adapter.mjs`, `NEXT_ADAPTER_PATH`, `CSP_INNER_ADAPTER`) | `next.config.ts` | Run `scripts/csp-postbuild.mjs` **after `next build` and before the OpenNext bundle step** | Must still write the `<meta http-equiv>` tag into every page in the bundle the Worker serves. Verify on staging with the System tab's "Live site" check. |
| Cron: `/api/cron/weekly/` at 15:00 UTC and `?resume=1` hourly 16:00 to 21:00 | `vercel.json` `crons` | **Workers Cron Triggers**, using a `scheduled()` handler in a custom worker entry that calls the same route with `Bearer $CRON_SECRET` | The daily job stops itself at 240 of 300 s (`dailyJob.ts`). Workers' limits differ. Keep the resume design, then tune the budget. Turn on cron for **production only**, or staging will email real families. |
| Ignored build step (`scripts/vercel-ignore.sh`) | `vercel.json` `ignoreCommand` | GitHub Actions `paths-ignore` or a `git diff` step in the deploy job | Same exclusions: docs, ios, android, .github, md, tests. |
| Preview deployments (off today) | | **Workers Versions** with preview URLs (`wrangler versions upload`) | Optional, per PR. They cost nothing until used. |
| Rollback | Vercel "Instant rollback" | `wrangler rollback`, or Workers **gradual deployments** (deploy at 10%, then 100%) | |
| Skew protection (`deploymentId` from `VERCEL_GIT_COMMIT_SHA`) | `next.config.ts` | Set `NEXT_DEPLOYMENT_ID=$GITHUB_SHA` in the build. OpenNext also has its own skew protection. | Prevents the "module factory is not available" errors after a deploy. |
| Environment variables and secrets | Vercel project settings (Production / Preview) | `wrangler.jsonc` `vars` per env, plus `wrangler secret put --env <env>`, or **Secrets Store** | `NEXT_PUBLIC_*` values are inlined at **build** time, so they also go in the GitHub Actions environment. See §5. |
| Web Analytics and Speed Insights (`@vercel/analytics`, `@vercel/speed-insights`, `SiteAnalytics.tsx`) | npm, `NEXT_PUBLIC_ON_VERCEL` | **Cloudflare Web Analytics** (cookieless beacon), or zone analytics with no script | Cloudflare Web Analytics has **no custom events**. The two CTA click events (`src/lib/ctaEvents.ts`, "Try It Free Clicks" in admin) need a replacement: a tiny `/api/cta/` endpoint writing to **Workers Analytics Engine**. The beacon also needs a CSP `script-src`/`connect-src` entry. |
| Admin Traffic tab (`src/server/traffic.ts`, Vercel Analytics API) | `VERCEL_TOKEN`, `VERCEL_PROJECT_ID`, `VERCEL_TEAM_ID` | Cloudflare **GraphQL Analytics API** (RUM / Web Analytics datasets), plus Analytics Engine SQL for CTA clicks | Rewrite plus tests. Historic Vercel data does not move. Export what you want to keep first. |
| Admin System tab: deploys card, plan limits, "This server runs", Vercel status page (`src/server/systemHealth.ts`) | `VERCEL_*` | Cloudflare API: Workers deployments and versions, plus `cloudflarestatus.com` | `VERCEL_DAILY_DEPLOYS` and the related tests go. |
| Client IP for rate limits (`x-vercel-forwarded-for` in `src/server/auth.ts`) | | `CF-Connecting-IP` | **Security-relevant.** Rate limits must not fall back to a forgeable `X-Forwarded-For`. |
| "Production?" checks (`VERCEL_ENV === "production"`) | `src/server/stripe.ts:29` (refuses simulated billing in prod), `systemHealth.ts` | A `DEPLOY_ENV` var (`production` / `staging`) in `wrangler.jsonc` | **Security-relevant.** `stripe.ts` is what stops `ALLOW_DEV_BILLING` from working in production. |
| Firewall, attack mode, bot traffic | Vercel Firewall | **WAF**, **Bot Fight Mode / Super Bot Fight**, **Rate Limiting rules**, cache rules | The real fix for the crawler request volume the December decision describes. |
| Marketplace integrations (Turso, Resend, Sentry) | Vercel Marketplace, one bill | Direct accounts with each provider | See §4. Easy to miss: **these may be owned and billed by Vercel.** |

## 2. Inventory of what has to move

### Code that names Vercel
- `vercel.json`, `scripts/vercel-ignore.sh`, `scripts/deploy-outputs.mjs`, `scripts/csp-adapter.mjs`, `next.config.ts` (adapter, `VERCEL`, `VERCEL_GIT_COMMIT_SHA`, `NEXT_PUBLIC_ON_VERCEL`)
- `src/server/auth.ts` (client IP), `src/server/stripe.ts` (production check), `src/server/systemHealth.ts`, `src/server/traffic.ts`, `src/server/dailyJob.ts` and `src/app/api/cron/weekly/route.ts` (comments and timing)
- `src/components/SiteAnalytics.tsx`, `src/instrumentation.ts`, `src/instrumentation-client.ts`, `src/lib/build.ts`, `scripts/stamp-sw.mjs`, `scripts/e2e-admin.mjs`
- `package.json`: drop `@vercel/analytics` and `@vercel/speed-insights`, add `@opennextjs/cloudflare` (or vinext) and `wrangler`.
- Tests that mention Vercel: `systemHealth.test.ts`, `traffic.test.ts`, `stripe.test.ts`, `authRules.test.ts`, `server.test.ts`, `adminTools.test.ts`, `SiteAnalytics.test.tsx`, and the admin `Dashboard` and `System` tests.

### Runtime compatibility (Workers, `nodejs_compat`)
- Server code imports `node:crypto` (scrypt, randomBytes, timingSafeEqual) and `node:path`. Only `src/server/db.ts` touches `node:fs`, for the local-file fallback, which must not load on Workers. Check that `scrypt` is supported in workerd and measure its CPU time per sign-in.
- `@libsql/client` is in `serverExternalPackages`. On Workers use `@libsql/client/web` (HTTP), or the D1 binding (§4).
- `web-push` uses Node `https` and `crypto` ECDH. It may need `nodejs_compat` polyfills or a swap to a fetch-based Web Push library. Test one real push.
- `sanitize-html` (admin inbox) should work. Confirm it does.
- `next/og` share cards (unit cards, milestone `card.png`, worksheet pins) are drawn on first request. They need the wasm renderer under Workers and the R2 incremental cache so they're drawn once.
- `src/proxy.ts` (Next 16 proxy, Node runtime) runs on every page request and gives a nonce CSP to `/shared/` and `/milestone/`. Confirm the chosen adapter supports a Node-runtime proxy.
- Live questions (`src/server/liveWatch.ts`, `liveNotify.ts`) hold requests up to 8 s and keep caches in module memory. This works on Workers: waiting costs no CPU. But isolates are many and short-lived, so "a change on the same instance wakes waiters at once" will happen less often, and polls fall back to the per-class lookup. Measure it. **Durable Objects** are the real-time upgrade path (one per class). That needs Melvin's go-ahead under the "Live questions are long-polled" decision.
- In-memory caches (`statsCache.ts`, rate-limit counters, the flags cache) become per-isolate. Rate limits that must hold across the fleet belong in **Rate Limiting rules** or the Workers rate-limit binding.
- **Worker bundle size:** the paid limit is 10 MB compressed. Server code that imports content (OG cards, sample questions, dynamic pages) may pull in every framework's grades. Measure in spike 1. This could force on-demand cards to read content from R2 or KV.
- **Build memory:** `next build` peaks at about 10.6 GB (`next.config.ts`). Workers Builds machines are smaller. **Build in GitHub Actions** (the 16 GB `ubuntu-24.04` runners CI already uses) and deploy with `wrangler`, not Workers Builds.

### Large files ("images", voices, videos)
- **Piper voices** (`/piper/3/`, about 127 MB; `en_US-amy-medium.onnx` alone is 63 MB) and **Whisper** (`/whisper/1/`) are over the 25 MiB per-file asset limit. Put them in an **R2 bucket** on a custom domain (`assets.gradelings.com`) or a `/piper/*` route served from R2. Keep `Cache-Control: public, max-age=31536000, immutable`, update `src/lib/piper-manifest.json`, the service worker (`public/sw.js`), and the CSP `connect-src`. R2 has no egress fees.
- `public/videos/` (28 MB), `public/email/` (3.2 MB) and the icons stay as static assets. Their `Cache-Control` headers move from `next.config.ts headers()` to a `public/_headers` file, or stay in Next if the adapter honours them. Check the CORS header on `/email/fonts/`.
- Images: `images.unoptimized` is already true, so no image service is needed.

### CI/CD and GitHub Actions
- **`ci.yml`:** unchanged for tests. Add one job that builds the Workers bundle and runs a smoke test with `wrangler dev` or `opennextjs-cloudflare preview` (workerd). The e2e scripts currently run against `next start`, which won't show Workers-only failures.
- **New `deploy.yml`:**
  - push to `staging` → build → `wrangler deploy --env staging`
  - push to `main` → build → `wrangler deploy --env production`, possibly as a gradual rollout
  - `paths-ignore` replaces `vercel-ignore.sh`
  - Uploads Sentry source maps, then deletes them.
  - Posts the deploy URL as a GitHub Deployment, so the System tab and PRs can see it.
- **`promote-staging.yml`, `whats-new.yml`, `cache-cleanup.yml`, `android.yml`, `ios.yml`:** no Vercel ties. Promote still opens a staging→main PR, and the merge now triggers `deploy.yml`. Note that `ci-reuse.mjs` stamps "CI passed" on staging pushes. Make sure deploy waits for that check, or runs only after the green run.
- **`mark-piper-voices-1.yml`:** looks like a leftover. Delete it during the cleanup.
- **New GitHub secrets:** `CLOUDFLARE_API_TOKEN` (Workers Scripts:Edit, R2:Edit, D1:Edit, Account Analytics:Read, scoped to the one account) and `CLOUDFLARE_ACCOUNT_ID`. Use GitHub **Environments** (`staging`, `production`) so production secrets need the `main` branch and, optionally, a required reviewer.

## 3. Spikes first (before committing to the move)

1. **Adapter spike (OpenNext vs vinext):** build the real app, deploy to a throwaway `*.workers.dev`, and record:
   - the bundle size;
   - the number of prerendered files and how long the R2 cache upload takes;
   - whether the CSP meta tag is present on `/play/`;
   - whether `proxy.ts` runs;
   - whether OG cards render;
   - cold-start time;
   - `/api/sync/` p95 against Turso.

   Pass means the System tab's "Live site" check and `e2e.mjs --part modes` pass against it.
2. **Cost model:** use Vercel Usage by path, the missing number in the December decision. Estimate Worker requests (HTML, `/api/sync/`, `/api/live/`) times $0.30 per million beyond 10M, plus CPU-ms, plus R2, plus D1 reads. Compare with the pay-as-you-go Vercel bill. If HTML and polling dominate, the saving comes from static assets being free and from bot blocking, and both need measuring.
3. **Database decision (§4):** keep Turso or move to D1.

## 4. Database and other data

### Option A, recommended for the cutover: keep Turso
- No data moves on cutover day. Switch to `@libsql/client/web` and set placement near `aws-us-east-1`.
- **Take Turso out of the Vercel Marketplace first:**
  - Production's database was made through the Marketplace (`docs/DEPLOY.md` §2, `docs/RESTORE.md`), so the Turso organisation and its bill may belong to Vercel.
  - Move it to a direct Turso account or organisation before cancelling Vercel, or it may be deleted with the integration.
  - Issue new tokens.
  - Practise the restore drill on the way (still "not yet done" in `docs/DEPLOY.md` §6).
- Rollback stays trivial: Vercel and Cloudflare can point at the same database during a parallel run.

### Option B, later: move to D1 (the "Cloudflare-native" equivalent)
- D1 is SQLite, the same dialect as libSQL, so the schema in `src/server/db.ts` carries over. Work needed:
  - an adapter from the libsql `Client` interface (`execute`, `batch`) to the D1 binding (`prepare().bind()`, `batch()`). The code only uses `batch`, at `db.ts:743/759/768/863`, with no interactive transactions, which D1 doesn't have.
  - `EXPLAIN QUERY PLAN` tests stay. D1 also bills rows read, so the index rule in `AGENTS.md` still applies.
  - D1's limit is 10 GB per database. Check current size (System tab, Capacity card) and growth of the `events` table.
  - Backups become D1 **Time Travel** (30 days, point in time). Rewrite `docs/RESTORE.md` and `scripts/restore-check.mjs`.
  - Data residency: D1 location hint `enam` (eastern North America). Keep the privacy pages true.
- **Data move:**
  - Turn on maintenance mode (the System tab; it keeps webhooks and cron answering).
  - `turso db shell <db> .dump` → split the file → `wrangler d1 execute --file` in chunks, or `wrangler d1 import`.
  - Verify row counts per table and run `restore-check.mjs`.
  - Switch the binding and turn maintenance off.
  - Devices keep their sync cursors, so **don't change `SYNC_EPOCH`** unless cursors don't survive. If they don't, bump it so every device re-uploads, which is safe because events are idempotent.
- Do this as its own change, weeks after the hosting move, so two risky changes don't land on the same day.

### Other stores
- **Resend and Sentry:** if they were added through the Vercel Marketplace, move them to direct accounts. Sentry source-map upload moves from the Vercel integration to `deploy.yml` (`SENTRY_AUTH_TOKEN`, `SENTRY_ORG`, `SENTRY_PROJECT`). `@sentry/nextjs` server init on Workers may need `@sentry/cloudflare`. Check that errors still pass through `sentry-scrub.ts`.
- **Vercel Web Analytics history:** export it if wanted. It doesn't come along.
- **Vercel Blob / Edge Config / KV:** none in use, as far as the code shows.
- **GitHub release assets** (`piper-voices-3`): unchanged. They're copied to R2 by a script instead of into `public/` at build.

## 5. Environments, variables and secrets

Two Workers environments in one `wrangler.jsonc`:

| | `staging` | `production` |
| --- | --- | --- |
| Branch | `staging` | `main` (nightly promote) |
| Domain | `staging.gradelings.com` behind **Cloudflare Access** (Melvin and testers only), `X-Robots-Tag: noindex` | `www.gradelings.com`, apex redirect |
| Database | separate Turso DB (or D1 `gradelings-staging`) | production DB |
| R2 | `gradelings-assets-staging` and `opennext-cache-staging` | `gradelings-assets` and `opennext-cache` |
| Stripe | test keys, test webhook endpoint, `ALLOW_DEV_BILLING=1` optional | live keys |
| Cron triggers | **off**, or pointed at staging only | on |
| Email | Resend test key or a separate domain; never mail real families | live |
| OAuth (Google sign-in, Classroom, Clever, ClassLink) | add the staging redirect URIs | unchanged |
| `NEXT_PUBLIC_SITE_URL` | `https://staging.gradelings.com` (build-time) | `https://www.gradelings.com` |
| `DEPLOY_ENV` | `staging` | `production` |

Variables to recreate, from `docs/DEPLOY.md` §1 and the code:

- **Secrets** (`wrangler secret put`):
  - Database: `DATABASE_URL`, `DATABASE_AUTH_TOKEN` (or the `TURSO_*` pair)
  - Stripe: `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`
  - Email: `RESEND_API_KEY`, `RESEND_WEBHOOK_SECRET`
  - Jobs and admin: `CRON_SECRET`, `TWO_FACTOR_KEY`, `ADMIN_TOKEN`
  - Push: `VAPID_PRIVATE_KEY`
  - OAuth: `GOOGLE_CLIENT_SECRET`, `GOOGLE_CLASSROOM_CLIENT_SECRET`, `CLEVER_CLIENT_SECRET`, `CLASSLINK_CLIENT_SECRET`
  - Third-party APIs: `ANTHROPIC_API_KEY`, `GOOGLE_SERVICE_ACCOUNT_KEY`, `SENTRY_READ_TOKEN`, `GITHUB_TOKEN`, `UPTIMEROBOT_API_KEY`
  - The new `CLOUDFLARE_API_TOKEN` (read-only, for the System and Traffic tabs)
- **Vars** (`wrangler.jsonc`):
  - Stripe prices: `STRIPE_PRICE_MONTHLY`, `STRIPE_PRICE_YEARLY`, `STRIPE_PRICE_MONTHLY_USD`, `STRIPE_PRICE_YEARLY_USD`
  - Email: `EMAIL_FROM`, `INBOX_DOMAINS`
  - Staff: `ADMIN_EMAILS`, `SUPPORT_EMAILS`, `ADMIN_2FA` (never `optional` in production)
  - Push and OAuth ids: `VAPID_PUBLIC_KEY`, `VAPID_SUBJECT`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLASSROOM_CLIENT_ID`, `CLEVER_CLIENT_ID`, `CLASSLINK_CLIENT_ID`
  - School plan: `SCHOOL_PRICE_PER_STUDENT_CENTS`, `SCHOOL_PRICE_CURRENCY`
  - Other: `ANDROID_CERT_SHA256`, `SEARCH_CONSOLE_SITE`, `GITHUB_REPOSITORY`, `DATABASE_SIZE_LIMIT_MB`, `SENTRY_TRACES_SCALE`, `SENTRY_DSN`, `ALLOW_DEV_BILLING` (staging only), `DEPLOY_ENV`, the new `CLOUDFLARE_ACCOUNT_ID` and Worker name
- **Build-time** (GitHub Actions env per environment): `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_SENTRY_DSN`, `SENTRY_AUTH_TOKEN`, `SENTRY_ORG`, `SENTRY_PROJECT`, `NEXT_DEPLOYMENT_ID`.
- **Remove:** `VERCEL_TOKEN`, `VERCEL_PROJECT_ID`, `VERCEL_TEAM_ID`, `TRUSTED_PROXY_HOPS` (use `CF-Connecting-IP`), `NEXT_PUBLIC_ON_VERCEL`, `FORCE_BUILD`.
- **Before cutover:** export the full list with `vercel env pull --environment=production` (and preview) into a local, git-ignored file. Diff it against this list so nothing set only in the dashboard is lost. Then delete the file.

## 6. Domain, DNS and the outside world

- DNS is already on Cloudflare. A Worker custom domain needs the record **proxied (orange cloud)**. That is the part of the old decision being reversed, so keep **Rocket Loader, Email Obfuscation, Auto Minify (HTML) and Cloudflare Fonts off**, because they break the hashed CSP. Put this in the new decision record and check it after cutover.
- Delete the `/.well-known/` and `vercel-dns` records only after rollback is no longer needed.
- **Webhooks:** Stripe `https://www.gradelings.com/api/billing/webhook/` (trailing slash) and Resend `/api/email/webhook/` keep their URLs. Add separate staging endpoints.
- **Android TWA:** `/.well-known/assetlinks.json` must keep answering 200 on the same domain. **iOS:** app-bound domains are unchanged. Neither app needs a new build if the domain stays.
- **UptimeRobot:** same URLs. Add one for staging.
- **Search Console:** same property. Watch crawl errors in the week after the cutover.
- **HSTS preload:** already set, so make sure staging serves valid TLS from day one.

## 7. Docs and copy that must stay true

`docs/DEPLOY.md` (rewrite §3 "Hosting" and the env table), `docs/RESTORE.md`, `docs/ADMIN.md` (System, Traffic and "Try It Free Clicks"), `docs/ANDROID.md`, `docs/IOS.md` (mentions Vercel analytics), `AGENTS.md` (Architecture: Cloudflare and CSP, the Vercel deploy budget, Branches, CI caching), `/privacy/` and `/trust/` (hosting provider, analytics provider, where servers run), `docs/school/*` (provider list and data location for PIA packs), `README.md`, and a What's new entry only if families would notice (probably not).

## 8. Cutover runbook (short)

1. Merge the adapter, Workers config and code changes behind no flag. Vercel keeps serving `main` for now, and Cloudflare serves `staging.gradelings.com`.
2. Run the full e2e suite (`e2e.mjs`, `e2e-offline.mjs`, `e2e-classroom.mjs`, `e2e-a11y.mjs`, `e2e-admin.mjs`) against staging on Workers.
3. Deploy production to Workers on `*.workers.dev`, or a hidden hostname, against the production database. Smoke-test it read-only.
4. Lower the DNS TTL a day ahead. Switch `www` and the apex to the Worker custom domain during a quiet hour (after the 21:00 UTC cron window).
5. Disable Vercel crons the same minute, so the daily job runs once. The job state in `admin_settings` makes a double run mostly safe, but don't rely on it.
6. Watch Sentry, the System tab, Stripe webhook deliveries, `/api/sync/` p95 and UptimeRobot for 48 hours.
7. Keep the Vercel project deployable, without the domain, for 2 to 4 weeks as rollback (flip DNS back). Then remove the integrations, export analytics and cancel, minding Liftsmith and Everyday Pane.
8. Later, as a separate project: Turso → D1 (§4B), and optionally Durable Objects for live questions.

## 9. Easy to forget

- Marketplace-owned Turso, Resend and Sentry accounts and bills (§4)
- `VERCEL_ENV` production guard on simulated billing, and the client-IP header for rate limits (security)
- The daily job's time budget and running cron on staging (real emails)
- CTA click events, which have no equivalent in Cloudflare Web Analytics
- Voice and model files over 25 MiB
- Build memory (do it in GitHub Actions)
- Privacy and school documents that name the host and server location
- Sitemaps and `robots.txt` on staging (noindex, behind Access)
- The other two apps on the Vercel team
- A Workers paid plan ($5/month base) and a **billing alert or budget** to replace the $50 Vercel spend cap
- Cloudflare account security: 2FA, a scoped API token per use (CI deploy, admin read-only), no global key
- Logs: turn on **Workers Logs / Logpush** (Vercel runtime logs go away)
- Service worker (`public/sw.js`) cache names and precache lists, if asset URLs change (R2 domain)
- `src/content/locks` and other tests run unchanged; only the deploy changes.
