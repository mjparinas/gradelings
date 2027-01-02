# Deploying Gradelings

Gradelings is a standard Next.js 16 app (Node runtime, no custom server), live in production at `https://www.gradelings.com` on Vercel + Turso + Resend + Sentry + Stripe. This guide documents the production setup, environment variables and verification checklist.

**Can it all live in Vercel?** Nearly. Vercel hosts the app, preview deployments, environment variables and the daily cron job. Its **Marketplace** adds **Turso** (database), **Resend** (email) and **Sentry** (errors) from the dashboard, fills in their environment variables and puts them on one bill. Two things stay outside: **Stripe** (keys and webhook) and your **domain registrar** (you can buy the domain in Vercel or point DNS to it). Use a **Pro** plan: Hobby doesn't allow commercial use.

## 1. Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Yes | Public origin, no trailing slash (e.g. `https://gradelings.com`). Used for canonical URLs, the sitemap, Open Graph and JSON-LD, and for the links inside emails (so a forged `Host` header can't redirect a reset link). Read at **build time**, so set it before the first production build. Defaults to `https://gradelings.com`. |
| `DATABASE_URL` | Yes* | Turso URL (`libsql://<db>-<org>.turso.io`). Without it (or `TURSO_DATABASE_URL`) the app falls back to a local SQLite file, which fails on Vercel's read-only filesystem: `/api/health/` answers 503 and the logs say `[db] ... falling back to a local file`. |
| `DATABASE_AUTH_TOKEN` | Yes* | Turso token for that database. |
| `TURSO_DATABASE_URL`, `TURSO_AUTH_TOKEN` | * | The names the Vercel Marketplace Turso integration sets. Used only when `DATABASE_URL` is unset, so set one pair or the other. Each URL is paired with its own token. |
| `STRIPE_SECRET_KEY` | For billing | Live secret key (`sk_live_…`). |
| `STRIPE_PRICE_MONTHLY` | For billing | Recurring Price id for C$14.99/month. |
| `STRIPE_PRICE_YEARLY` | For billing | Recurring Price id for C$119.99/year. |
| `STRIPE_PRICE_MONTHLY_USD` | For US billing | Recurring Price id for US$14.99/month, for US families. |
| `STRIPE_PRICE_YEARLY_USD` | For US billing | Recurring Price id for US$119.99/year. Without both USD prices, a US family's checkout answers that US payments aren't available yet; Canadian checkout and simulated billing are unaffected. |
| `STRIPE_WEBHOOK_SECRET` | For billing | Signing secret of the webhook endpoint (`whsec_…`). |
| `GOOGLE_CLASSROOM_CLIENT_ID`, `GOOGLE_CLASSROOM_CLIENT_SECRET`, `CLEVER_CLIENT_ID`, `CLEVER_CLIENT_SECRET`, `CLASSLINK_CLIENT_ID`, `CLASSLINK_CLIENT_SECRET`, `SCHOOL_PRICE_PER_STUDENT_CENTS`, `SCHOOL_PRICE_CURRENCY` | Optional | Roster import for teachers (flag `roster-import`, off by default) and the school plan's price (flag `school-plan`). Each provider shows its button only when both its keys are set. The redirect URI to register with all three is `{NEXT_PUBLIC_SITE_URL}/api/roster/callback/`. Steps are in `docs/ROSTER_IMPORT.md`. |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | Optional | The OAuth client for "Continue with Google" on the parent and teacher sign-in forms. Without both, the button is hidden and nothing else changes. Setup steps are in `docs/GOOGLE_SIGN_IN.md`. The redirect URI to register is `{NEXT_PUBLIC_SITE_URL}/api/auth/google/callback/` (with the trailing slash). |
| `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY` | For notifications | Web Push keys (`npx web-push generate-vapid-keys`). Without both, nothing is sent and the Account switch stays hidden. `VAPID_SUBJECT` (a `mailto:` address) is optional. |
| `RESEND_API_KEY` | For email | Resend API key. Without it no email is sent (password reset and confirmation links won't arrive), so treat it as required in production. |
| `ANTHROPIC_API_KEY` | Optional | Anthropic API key for **Draft with AI** in the admin Inbox. Without it the button is hidden. Each draft costs a few cents at most. |
| `RESEND_WEBHOOK_SECRET` | Optional | Signing secret (`whsec_…`) of a Resend webhook pointed at `/api/email/webhook/` for the delivered, delayed, bounced and complained events. Turns on delivery reports in the admin panel's email log, and stops panel email to addresses that bounce or report spam (`docs/ADMIN.md`). |
| `EMAIL_FROM` | For email | Sender, e.g. `Gradelings <hello@gradelings.com>`. The domain must be verified in Resend (add its SPF and DKIM DNS records). |
| `CRON_SECRET` | For the daily job | Any long random string. Vercel sends it as `Authorization: Bearer …` to `/api/cron/weekly/`; the route refuses calls without it. The job sends inactive-class warnings and deletes eligible classes as well as handling email reminders. |
| `SENTRY_DSN` / `NEXT_PUBLIC_SENTRY_DSN` | Optional | Turns on error reports (server / browser) and request timing (server). Off when unset. The server falls back to `NEXT_PUBLIC_SENTRY_DSN` when `SENTRY_DSN` is unset, so the Vercel Sentry integration (which sets only the public one) covers both. Reports are scrubbed of emails, cookies and request bodies before they leave (`src/lib/sentry-scrub.ts`). |
| `GITHUB_TOKEN` / `GITHUB_REPOSITORY` | Optional | For the admin panel's System page (builds). A fine-grained GitHub token for this repository only, with read-only **Actions** access (GitHub > Settings > Developer settings > Fine-grained tokens), and the repository as `owner/name`. Server-only: never prefix with `NEXT_PUBLIC_`. |
| `VERCEL_TOKEN` / `VERCEL_PROJECT_ID` / `VERCEL_TEAM_ID` | Optional | For the System page's deploys card and the Traffic tab's visits (Vercel Web Analytics). A token from Vercel > Account Settings > Tokens scoped to the project's team, the project id (Project Settings > General) and, for a team project, the team id (Team Settings > General). |
| `GOOGLE_SERVICE_ACCOUNT_KEY` / `SEARCH_CONSOLE_SITE` | Optional | For the admin panel's Traffic tab (Google search clicks). The JSON key of a Google Cloud service account that is a **Restricted** user on the Search Console property (as is, or base64), and the property (`sc-domain:example.com` or `https://www.example.com/`). Read-only scope only. Server-only. |
| `SENTRY_READ_TOKEN` / `SENTRY_ORG` / `SENTRY_PROJECT` | Optional | For the System page's errors card. An internal integration token with read access to Issues & Events (Sentry > Settings > Developer Settings > Custom Integrations), and the organization and project slugs. For the Speed card the token also needs organization read access (`org:read`). The `SENTRY_AUTH_TOKEN` the Sentry Vercel integration adds can only upload builds (the card shows 403), so it is used only when `SENTRY_READ_TOKEN` is unset. Add `SENTRY_API_BASE=https://de.sentry.io` for an EU organization. |
| `SYSTEM_CHECK_TOKEN` | For the Live site check | A long random string the System page's Live site check sends as `x-gradelings-check`, with a matching Vercel firewall rule (Uptime monitoring, below). Without them Bot Protection challenges the check and the card says it couldn't look. Server-only. |
| `DATABASE_SIZE_LIMIT_MB` | Optional | Your Turso plan's storage in megabytes, for the System page's Capacity card (warns at 70%, down at 90%). |
| `ANDROID_CERT_SHA256` | For the Android app | Comma-separated SHA-256 fingerprints of the app's signing keys (Google's Play App Signing key first). Served at `/.well-known/assetlinks.json`. See `docs/ANDROID.md`. |
| `ADMIN_EMAILS` | For the admin panel | Comma-separated emails of admin accounts (each must sign up and confirm its email). Turns on `/admin/` and `/api/admin/*` (`docs/ADMIN.md`). Without it they answer 404. |
| `TWO_FACTOR_KEY` | Recommended | A long random string (32+ characters). Encrypts admins' authenticator secrets in the database (AES-256-GCM), so a copy of the database alone can't make sign-in codes. Set it before the first admin turns two-step on; changing or losing it makes saved secrets unreadable (reset them with `scripts/admin-2fa-reset.mjs`). Without it secrets are stored as they are. |
| `ADMIN_2FA` | Optional | Two-step sign-in is **required** for admin accounts by default. `optional` lets an admin who hasn't set it up in (for a test server); an admin who has set it up always needs the code. Never `optional` in production. |
| `ADMIN_TOKEN` | Optional | At least 24 random characters. Lets scripts call `/api/admin/codes/` with a Bearer token (`docs/CODES.md`); the admin panel doesn't need it. |
| `ALLOW_DEV_BILLING` | Staging only | `1` lets a deployment without Stripe keys use the simulated billing. **Never set in production.** |
| `SYNC_EPOCH` | No | Any text. Changing it makes every device upload its progress again and download from the start on its next sync. Leave it unset; it exists for restores that keep the same database URL (`docs/RESTORE.md`). |
| `TRUSTED_PROXY_HOPS` | Off Vercel | How many proxies in front of the app add an `X-Forwarded-For` entry (default 1). Rate limits use the entry that many places from the right, never the first one, which a client can forge. On Vercel the platform header is used and this is not needed. Simulated billing is also refused on the Vercel production environment, whatever `ALLOW_DEV_BILLING` says. |

Billing is live only when `STRIPE_SECRET_KEY`, `STRIPE_PRICE_MONTHLY` and `STRIPE_PRICE_YEARLY` are all set (`src/server/stripe.ts`). In production without them, the simulated billing is off unless `ALLOW_DEV_BILLING=1`. US families (country `US`, set when the first child added follows a US curriculum) also need `STRIPE_PRICE_MONTHLY_USD` and `STRIPE_PRICE_YEARLY_USD`.

## 2. Database (Turso)

```bash
turso db locations                        # AWS regions only; none in Canada
turso db create grademap --location aws-us-east-1   # Virginia, where production's database is
turso db show grademap --url              # -> DATABASE_URL
turso db tokens create grademap           # -> DATABASE_AUTH_TOKEN
```

Production's database was created through the Vercel Marketplace in AWS us-east-1 (Virginia). Turso now offers only AWS locations, none of them in Canada, so the data is stored in the United States; `/privacy/` and `docs/school/` say so. Storage outside Canada can mean a "Supplemental Review" in a BC district privacy review; keeping data in Canada would need a different database host (owner decided October 2026 to leave it in Virginia). Tables are created on first use (`CREATE TABLE IF NOT EXISTS` in `src/server/db.ts`), so there is no migration step. Create a separate database for staging.

## 3. Hosting (Vercel)

1. Import `mjparinas/gradelings`; the Next.js preset needs no changes (`npm run build`, `npm start`).
2. Add the variables above to the Production environment. Use a separate set (test Stripe keys, a staging Turso database, `ALLOW_DEV_BILLING=1` if you want fake billing) for Preview.
3. Add the domain, and set `NEXT_PUBLIC_SITE_URL` to match it. Redeploy so the build picks it up.
4. Region: `vercel.json` pins functions to `iad1` (Washington, D.C. area), next to the database in Virginia (`aws-us-east-1`), so a database call doesn't cross the continent. Until October 2026 functions were in `yul1` (Montréal); the "fetch failed" timeouts to `*.turso.io` on `/api/sync/` came from that hop. `/privacy/`, `/trust/` and `docs/school/` say the servers are in Virginia: keep them true if the region changes again. Sentry (US or EU only) and Resend are not Canadian-hosted; they are listed as service providers in `/privacy/`.
5. Preview deployments are off: `ignoreCommand` in `vercel.json` skips every build except the `main` branch, and skips a `main` push that only changes `docs/`, `ios/`, `android/`, `.github/`, Markdown, tests or test scripts (`scripts/vercel-ignore.sh`; build minutes are the biggest Vercel cost). It compares against the last deployment (`VERCEL_GIT_PREVIOUS_SHA`), and builds whenever git can't tell. Optional: set `SKIP_BUILD_TYPECHECK=1` in the Vercel project's environment variables, since CI's Types job already gates `main`. To preview a branch, temporarily remove that line. Pull requests target `staging`, and `promote-staging.yml` merges it into `main` nightly, so production builds once a day.
6. The daily email job is declared in `vercel.json` twice: `/api/cron/weekly/` at 15:00 UTC, and `/api/cron/weekly/?resume=1` every hour from 16:00 to 21:00. Cron only runs on production deployments, and only once `CRON_SECRET` is set. The job is a list of phases (class warnings and clean-up, trial recaps and notices, practice reminders, weekly reports, consent follow-ups, automatic nudges, the morning digest; `src/server/dailyJob.ts`). It stops starting new work after 240 s of its 300 s, remembers the phases it finished that day (`admin_settings`, key `job-state:daily`), and answers with `complete: false` and the phases still `remaining`. The hourly calls carry on from there; once the day is done they answer `skipped` and leave nothing on the System page, and if the 15:00 call never ran, the first of them does the day's work. Every email is marked on its row when it goes, so no call repeats one. A Sunday's weekly reports that didn't finish are finished on Monday and Tuesday and not later. The System page warns when a run ran out of time, and the admins get an alert after 4 runs in a day that still left work. A call without `?resume=1` always starts the day's work over, as it always did.

`trailingSlash: true` is on, so every API URL ends in `/`. Don't add redirect or rewrite rules at the host that strip the slash.

## 4. Stripe

1. Create a product "Gradelings Family" with two recurring prices in CAD: **C$14.99 / month** and **C$119.99 / year**. Copy their ids to `STRIPE_PRICE_MONTHLY` and `STRIPE_PRICE_YEARLY`. (Plan numbers live in `src/lib/plan.ts`.)
2. Add a webhook endpoint: `https://<your-domain>/api/billing/webhook/`
   **The trailing slash is required.** Stripe does not follow redirects.
   Events: `checkout.session.completed`, `customer.subscription.created`, `customer.subscription.updated`, `customer.subscription.deleted`, `customer.subscription.paused`, `customer.subscription.resumed`, plus `invoice.paid` and `charge.refunded` for the admin dashboard's revenue numbers, and `invoice.payment_failed` and `charge.dispute.created` for the admin alerts.
3. Copy the endpoint's signing secret to `STRIPE_WEBHOOK_SECRET`.
4. In Stripe's Billing Portal settings, enable cancel, update payment method and plan switching between the two prices. Turn on **Pause subscriptions** with durations of **1 month** and **3 months** (parents who need a break can pause instead of cancelling; `docs/decisions/2026-12-08-pause-subscription.md`). Turn on **Cancellation reasons** (all eight options), so the admin dashboard can show why families cancel, and set **trial update behaviour** to *continue trial*, so a parent who switches plan during the free trial isn't charged early. (Cancel reasons and trial behaviour are already set in the sandbox; turn pause on there too.)
5. **US families** (only once Washington is offered): add two recurring prices in USD to the same product, **US$14.99 / month** and **US$119.99 / year**, and copy their ids to `STRIPE_PRICE_MONTHLY_USD` and `STRIPE_PRICE_YEARLY_USD`. A US checkout turns on Stripe Tax (`automatic_tax[enabled]`) and asks for the billing address; Canadian checkout doesn't change. In the dashboard, turn on **Stripe Tax** (Settings > Tax), set the business's origin address and the product's tax code (software as a service / digital education), and let Stripe monitor thresholds. A sale only becomes taxable in a state once we register there: Washington's economic-nexus threshold is US$100,000 of sales a year, so registering in Washington (and adding the registration in Stripe Tax) is needed only past that. Stripe's threshold monitoring says when a state gets close. Add the USD prices to the Billing Portal's plan switching too. Percentage discount codes work in both currencies, and referral credits are given in the family's own currency.
6. Test the whole flow in Stripe test mode first (card `4242 4242 4242 4242`). The free trial (`TRIAL_DAYS` in `src/lib/plan.ts`) is handled by the app, not by Stripe, so no card is needed to start.

## 5. Email (Resend) and error reports (Sentry)

1. **Resend:** add and verify your sending domain (SPF, DKIM and a DMARC record at your DNS host), create an API key, and set `RESEND_API_KEY` and `EMAIL_FROM`. Give the key **full access** if you use the admin panel's inbox (a sending-only key can't read received mail), set up receiving for your domain in Resend, and add the webhook for `RESEND_WEBHOOK_SECRET` above. Sign up, ask for a password reset, and check the message lands in the inbox, not spam.
2. **Sentry:** create a project (platform: Next.js), copy the DSN into both `SENTRY_DSN` and `NEXT_PUBLIC_SENTRY_DSN`. A test error: temporarily throw in an API route on a preview deployment and check it appears with no email or request body.
   - **Readable stack traces:** when `SENTRY_AUTH_TOKEN`, `SENTRY_ORG` and `SENTRY_PROJECT` are all set at build time (the Sentry Vercel integration sets all three on Production), `next build` uploads its source maps to Sentry and then deletes them (`next.config.ts`, `withSentryConfig`). Without them the build is unchanged, and a failed upload (for example a bad token) only logs a warning; it never fails the deploy. After the first deploy with the variables, check an error in Sentry shows file names and lines from `src/`, and that `https://<domain>/_next/static/chunks/<any chunk>.js.map` answers 404.
   - **Request timing:** the server times a sample of API requests (`src/lib/sentry-traces.ts`: sync 10%, the class view and admin 20%, other API routes 5%, live questions 2%, the daily job and Stripe webhook always, the health check and pages never) and sends route, duration and outgoing calls such as the one to the database, stripped like errors (`scrubTransaction`). They appear under Sentry > Performance, where the `/api/sync/` p95 and the time spent in the call to `*.turso.io` show how long database calls take (before October 2026 they crossed from Montréal to Virginia). `SENTRY_TRACES_SCALE` multiplies every rate (`0` turns timing off, `2` doubles it). The browser sends errors only, no timing.
3. **Email sending limits:** the app sends one confirmation at sign-up, resets and confirmations on request (rate limited), one trial notice, and the weekly report to parents who turned it on. Weekly mail goes out on Sundays (UTC) from the daily job.


## Uptime monitoring

`GET /api/health/` returns 200 when the app and database answer (one `SELECT 1`) and 503 otherwise. It is public, uncached and reveals nothing beyond pass/fail.

- **UptimeRobot** watches it (it replaced the old GitHub Actions workflow in October 2026). To set it up again:
  1. Sign up at uptimerobot.com and choose **Add New Monitor**.
  2. Monitor Type **HTTP(s)**, Friendly Name `Gradelings health`, URL `https://www.gradelings.com/api/health/` (the host that answers directly, not one that redirects), interval 5 minutes.
  3. Leave the check on status codes: the endpoint answers 200 when the app and database work and 503 when they don't, and anything but 200 counts as down.
  4. Add your email (and the phone app's push) under **Alert Contacts**, then save. Add a second monitor for `https://www.gradelings.com/` so a broken home page also alerts.
  5. Optional: **Status Pages** can show these on a public page, but `/status/` already does that.
- **System tab:** set `UPTIMEROBOT_API_KEY` on Vercel to UptimeRobot's **read-only** API key (Integrations & API > API > Read-only API key; mark it Sensitive) and the admin panel's Uptime card shows each monitor, its uptime over a day and a week, and the last outage.
- **The Live site check and Bot Protection:** the project's firewall has Vercel's **Bot Protection** set to **Challenge**, which serves a browser challenge (429, `x-vercel-mitigated: challenge`) to anything that isn't a browser or a verified bot, including the app's own check behind the admin System tab and morning digest. To let that check through:
  1. Set `SYSTEM_CHECK_TOKEN` on Vercel (Production, Sensitive) to a long random string (`openssl rand -hex 32`). It takes effect on the next deployment.
  2. In Vercel > Firewall > Rules, add a rule **System check**: *Request Header* `x-gradelings-check` *Equals* the same string, action **Bypass**, then publish. Match the secret header, never the user agent, which anyone can copy.
  3. To change the string, update the rule and the variable, then redeploy.
- **MCP and Bot Protection:** assistants call `/api/mcp/` from outside a browser, so a second rule, **MCP endpoint** (*Request Path* equals `/api/mcp/` or `/api/mcp`, action **Bypass**), lets that one path through. Without it assistants get 429. `/api/mcp/tokens/` stays protected; it is only used from the signed-in parent and teacher pages.
- **Other alerts:** `/api/cron/watch/` (with `Authorization: Bearer $CRON_SECRET`) checks the database, Stripe, email and the rest and emails the admins when one goes down (`docs/ADMIN.md`). Nothing calls it on a schedule today.

## 6. Launch checklist

Production is live at `https://www.gradelings.com` (reconciled 2026-12-02). Checked items below are verified live or in CI; unchecked items still need an owner check, a recorded drill or an external review.

- [x] `NEXT_PUBLIC_SITE_URL` is the real domain (`https://www.gradelings.com`); `/sitemap.xml` and `/robots.txt` show it (verified live). `/llms.txt` is a markdown overview of the public site for agents (`src/components/site/llmsTxt.ts`).
- [x] `/api/health/` returns `200 OK` against the production database, and UptimeRobot monitors it (verified live).
- [x] `/play/`, `/parents/`, `/api/`, `/account/`, `/shared/`, `/teachers/` and `/admin/` stay disallowed in `/robots.txt` and `/play/` serves `noindex, nofollow`; public pages are indexable (verified live).
- [x] Check the service worker and CSP after a deploy: `/play/` on production serves the strict `<meta http-equiv="Content-Security-Policy">` tag with script hashes and no `'unsafe-inline'` (verified live).
- [x] Android Digital Asset Links (`/.well-known/assetlinks.json`) serves `com.gradelings.app` and the Play signing fingerprint with `200 OK` (verified live).
- [x] CI is green on pull requests (`.github/workflows/ci.yml` runs tests, lint, types, build, device layouts, accessibility and offline checks).
- [x] `CONTACT_EMAIL` (`hello@gradelings.com`) and `MAILING_ADDRESS` (`603 Front Street #810, Lynden, WA 98264`) are set in `src/lib/brand.ts`; `/privacy/` and `/terms/` had an AI review on 2026-10-09 (`LEGAL_UPDATED`: October 14, 2026).
- [x] Sign up, confirm the email link works, add a child, play, and check the events sync to a second browser (confirm on production if not already run). (owner confirmed 2026-12-03)
- [x] Forgot password: confirm the email arrives, the link works once, and other devices are signed out. (owner confirmed 2026-12-03)
- [x] Daily cron (`/api/cron/weekly/`): verify `CRON_SECRET` is set and the daily job runs cleanly in the admin System tab (`curl -H "Authorization: Bearer $CRON_SECRET" https://www.gradelings.com/api/cron/weekly/`). (owner confirmed 2026-12-03)
- [x] Share a report link, open it in a private window, then stop sharing and check it no longer works. (owner confirmed 2026-12-03)
- [x] A test "Report a problem" reaches `hello@gradelings.com`. (owner confirmed 2026-12-03)
- [ ] Turso backups: confirm point-in-time recovery retention on your plan and practise one restore (`docs/RESTORE.md` — drill log is still `_not yet done_`).
- [ ] Offsite backups: set up the nightly encrypted copy (`docs/RESTORE.md`, "Offsite backups").
- [x] Stripe live billing (CAD + USD): verify `STRIPE_SECRET_KEY`, CAD prices (`STRIPE_PRICE_MONTHLY`, `STRIPE_PRICE_YEARLY`), USD prices (`STRIPE_PRICE_MONTHLY_USD`, `STRIPE_PRICE_YEARLY_USD`), Billing Portal, webhook round-trip, referral credits (`creditCustomer`), and one live checkout + refund. (owner confirmed 2026-12-03)
- [x] Google Search Console: verify `https://www.gradelings.com/sitemap.xml` is submitted and `GOOGLE_SERVICE_ACCOUNT_KEY` + `SEARCH_CONSOLE_SITE` are configured for the admin Traffic tab (`docs/ADMIN.md`). (owner confirmed 2026-12-03)
- [x] Privacy: confirm export and delete-account work against the production database. (owner confirmed 2026-12-03)
- [ ] Legal review & entity name: replace `LEGAL_NAME` (`"Gradelings"`) in `src/lib/brand.ts` if a legal entity is registered, and have a lawyer review `/privacy/` and `/terms/` (governing law: British Columbia). Deleting an account stops its Stripe subscriptions from renewing before it is locked, and cancels them before it is erased 10 days later; if Stripe refuses, nothing changes so it can be tried again.
- [ ] BC teacher content review, Big Ideas check and Grade 4–5 history dates (see `AGENTS.md`, Open items).
