# Database restore runbook

Production's database is Turso (libSQL), created through the Vercel Marketplace in AWS us-east-1 (`docs/DEPLOY.md`, section 2). This page covers two things: **practising a restore without touching production** (do this before launch and again after any schema change), and **what to do in a real emergency**.

Turso's point-in-time recovery never restores over a database. It creates a **new** database as it was at a chosen time ([docs](https://docs.turso.tech/features/point-in-time-recovery)). That is what makes a safe drill possible: the copy is separate, and production is only ever read.

How far back you can go depends on the plan: Free 24 hours, Developer 10 days, Scaler 30 days, Pro 90 days (checked October 2026; confirm on Turso's page). Data in the 15 seconds before the chosen time may be missing. A database that was deleted can be recovered for up to five days on paid plans through a separate feature.

**One family lost something?** Start with "Bring back one family" below. **Need to go back further than Turso can?** See "Offsite backups".

## Bring back one family

First see whether you need a backup at all:

- **The account was deleted in the last 10 days:** Admin > Users > filter **Waiting to be erased** > open it > Danger > **Restore Account**. Nothing else is needed.
- **Practice was reset, a child was removed, or the account is already erased:** use `scripts/restore-family.mjs`. It copies one family's children and practice from an older copy of the database into the live one, and touches no other family.

1. Find out **when** it happened (the family's Account Activity, or the change log) and choose a time a minute or two before it, in UTC.
2. Confirm the request with the family owner and use their verified email address. Check the production database name because the organisation holds other apps' databases too. Set the Turso API token and organisation for this shell only. The command creates one-hour database tokens and requests write access only with `--apply`.
3. **Preview.** This makes the older copy and prints what would come back. It writes nothing to production:

   ```bash
   TURSO_API_TOKEN=... TURSO_ORG=... TURSO_DB=<prod> \
   node scripts/restore-family.mjs --email parent@example.com --before 2026-12-26T04:02:30Z
   ```

4. Review the matched children and event counts. Reuse the exact copy printed by the preview. With the same environment variables, replace `--before <time>` with `--copy <name> --apply`. Running `--before` again would try to create a second copy with the same name.
   - A family with an account today keeps everything in it, and the old practice is merged into the matching child.
   - A family with no account is put back as it was, with the same email and password. Start their subscription again from Stripe if they had one.
5. Check the family's page in the admin panel, and **View as This Family** to see it as they do. Their devices catch up when they next sync.
6. **Delete the temporary copy** after verification. Run the same command with `--copy <name> --delete-copy` in place of `--copy <name> --apply`. It checks the copy's parent before deleting it. Revoke the temporary API token and clear it from the shell.

With an offsite backup instead of a Turso copy, open the file first (below) and use `SOURCE_URL=file:backup.db` with `TARGET_URL` and `TARGET_TOKEN`, as the top of the script shows.

## Offsite backups

The Offsite backup workflow runs on staging at 09:40 UTC. It reads the live database with a read-only token and sends an encrypted file to a private Cloudflare R2 bucket through an upload-only Worker. The export reads one table at a time. For an exact point in time use Turso's restore window.

Each file is locked with a public key. The private recovery key stays with the owner. Active sessions and authentication tokens are left out. A night's run reads every exported row once, which Turso counts toward the plan's rows read.

**Set it up once:**

1. **Keys.** `node scripts/offsite-backup.mjs keygen ../backup-keys`. Put the private key in your password manager, check that you can read it back there, and delete the folder. If it is lost, no backup can ever be opened.
2. **Bucket.** In Cloudflare R2 make a private bucket named `gradelings-backups`. Leave public access disabled. Configure these rules in its settings:
   - an object lifecycle rule that **deletes objects after 89 days**, which is what `/privacy/` promises (gone within 90 days);
   - a bucket lock rule that keeps objects for 30 days, so that a stolen key can't delete the recent ones.
3. **Worker.** Deploy with `wrangler deploy --config scripts/backup-worker/wrangler.jsonc`. Use `wrangler secret put UPLOAD_TOKEN --config scripts/backup-worker/wrangler.jsonc` to set a random 32-byte secret from a password manager. The Worker accepts authenticated PUT requests to `/backup` and R2 verifies the SHA-256 checksum. It has no download or deletion routes. Plan for multipart uploads if the size warning appears at 80 MB.
4. **Database token.** Use `turso db tokens create <prod> --read-only --expiration 365d`. Rotate the current token before January 2, 2028.
5. **GitHub.** Settings > Environments > New environment, `offsite-backup`. Under deployment branches, allow only `staging`. Add the secrets `BACKUP_DATABASE_URL`, `BACKUP_DATABASE_TOKEN` and `BACKUP_UPLOAD_TOKEN` (the Worker's secret), and the variables `BACKUP_PUBLIC_KEY` (the public key file's whole text) and `BACKUP_UPLOAD_URL` (the Worker's HTTPS URL with `/backup` appended).
6. **Privacy.** Keep the service providers up to date on `/privacy/` and in `docs/school/pia-pack.md`.
7. **Try it.** Actions > Offsite backup > Run workflow. Then download the file, open it as below and check the counts. A backup nobody has opened isn't one yet.

Check the workflow summary for the object name. Download it through the R2 dashboard or with `wrangler r2 object get gradelings-backups/<name> --remote --file backup.glbk`. Keep failure notifications for scheduled Actions enabled.

**Open one:**

```bash
node scripts/offsite-backup.mjs open backup.glbk backup.db --key gradelings-backup-private.pem
```

It checks the whole file first and refuses one that was damaged or changed. `backup.db` is an ordinary SQLite file with every family's real data, so delete it as soon as you're done. To rebuild the whole database from it: `turso db create gradelings-restored-YYYYMMDD --from-file backup.db`, then carry on from step 2 of "In a real emergency".

An account that was erased is still in older backups until they expire. Don't bring one back unless its owner asks. After rebuilding the whole database from a backup, erase again every account that was erased since it was made (`account.erase` in the change log).

## Rules

- The drill never writes to production, never points the live site at the copy and never changes `DATABASE_URL` or `TURSO_DATABASE_URL` in Vercel.
- Give the copy a name that says what it is (`gradelings-restore-test-YYYYMMDD`), and delete it when done. Restored databases count toward the plan's database quota.
- The copy holds real family and student data. Keep its token to yourself, never paste it into a ticket or chat, and delete the database the same day.
- Production access for the comparison is a **read-only** token with a short expiry.

## Practise a restore

You need the [Turso CLI](https://docs.turso.tech/cli/introduction) signed in (`turso auth login`) to the organisation that owns the database. If production was created through the Vercel Marketplace, that is the organisation Vercel made for it; `turso db list` shows it. Replace `<prod>` with the production database's name.

1. **Check what you have.** `turso db list` and `turso db show <prod>`. Note the group, and confirm the plan's retention covers the time you want.

2. **Restore into a new database.** Pick a time a few minutes to a few hours ago, in UTC:

   ```bash
   turso db create gradelings-restore-test-20261017 --from-db <prod> --timestamp 2026-10-17T01:00:00Z --wait
   ```

   If you have more than one group, add `--group <group>`; use the same group as production so the copy is in the same region.

3. **Get two tokens.** Read-only for production, ordinary for the copy:

   ```bash
   turso db tokens create <prod> --read-only --expiration 1d
   turso db tokens create gradelings-restore-test-20261017 --expiration 1d
   turso db show <prod> --url
   turso db show gradelings-restore-test-20261017 --url
   ```

4. **Compare row counts and shape, read-only:**

   ```bash
   PROD_URL=libsql://... PROD_TOKEN=... RESTORE_URL=libsql://... RESTORE_TOKEN=... node scripts/restore-check.mjs
   ```

   (`scripts/restore-check.mjs` refuses to run any statement that isn't a `SELECT` or one of two read-only `PRAGMA`s, and refuses if both URLs are the same database.) For every table it prints the production and restored counts. Production moves on after the restore time, so small gaps are normal; the script allows 2% or 25 rows (`--tolerance 5` widens it) and ignores counts in tables that expire constantly (sessions, rate limits, tokens, live questions). It fails on a missing table or column, a table that is empty in the copy but not in production, or a count far apart. Add the restore time to your notes and expect the copy to be **behind**, by roughly the new sign-ups, events and payments since then.

5. **Check that the app can use it.** Run the app locally against the copy only (it creates missing tables on connect, which is fine on a copy):

   ```bash
   DATABASE_URL=libsql://<copy-url> DATABASE_AUTH_TOKEN=<copy-token> npm run dev
   ```

   Open `http://localhost:3000/api/health/` (expects `{"status":"ok"}`) and sign in with a test family you know exists in the copy. Do not use `DATABASE_URL` from Vercel here; set the two variables on that one command only.

6. **Spot-check by hand.** `turso db shell gradelings-restore-test-20261017 "PRAGMA quick_check"` should print `ok`. Check that a payment from the last day you expect is present: `SELECT COUNT(*), MAX(created_at) FROM payments`.

7. **Clean up.** Delete the copy and let the tokens expire:

   ```bash
   turso db destroy gradelings-restore-test-20261017 --yes
   ```

8. **Record it.** In the admin panel's System tab, press **Record Restore Practice** on the Backups card (it warns after 35 days without one). Add the date, the time restored to, how long steps 2 to 4 took and any problem to the table at the bottom of this page, and tick the "Turso backups" item in `docs/DEPLOY.md` section 6.

## In a real emergency

Stop writes first, restore second, switch third. Work out the time just **before** the damage (a bad deploy, a mistaken delete); a restore loses everything after its timestamp, so a few minutes earlier is better than hours.

1. **Stop the damage.** Turn on maintenance mode (admin System tab, type `TURN ON`; `src/lib/maintenance.ts`) so no new writes land. It keeps the admin panel, sign-in, the Stripe webhook and cron jobs working, which is why steps 3 and 4 below matter. If the admin panel is the problem, deploy or roll back in Vercel instead.
2. **Restore into a new database** as in step 2 above, with the new name `gradelings-restored-YYYYMMDD`. Run the comparison (step 4) against production to see exactly what the restore would lose or bring back.
3. **Reconcile Stripe.** Payments and subscriptions after the restore time exist in Stripe but not in the copy. The webhook is idempotent (`stripe_events`), so in the Stripe dashboard resend the events since the restore time to `/api/billing/webhook/` once the site points at the new database. Check refunds and cancellations separately; they are in `payments` and `cancellations`.
4. **Switch the site.** In Vercel, set `DATABASE_URL` and `DATABASE_AUTH_TOKEN` (or `TURSO_DATABASE_URL` and `TURSO_AUTH_TOKEN`; set one pair only, `docs/DEPLOY.md`) to the new database and redeploy. Keep the damaged database, don't delete it, until you've confirmed what was lost.
5. **Devices resend and re-download by themselves.** Each sync response carries an epoch, a hash of the database URL (`src/server/syncEpoch.ts`). A device remembers it. When it sees a different one, it marks all its events as waiting to upload, resets its download position to the start and syncs again (`src/lib/sync.ts`). Event ids are unique, so the server keeps one copy of each. A restore always creates a new Turso database with a new URL, so pointing the site at it changes the epoch automatically; devices fix themselves the next time they are online and open the app, and a device that was offline simply does it later. To make every device resync without changing the database, set `SYNC_EPOCH` to any new value and redeploy. Two things do not come back: progress that only lived on a device that is lost or wiped, and anything created only on the server after the restore time (class changes, redeemed codes, referral credits, parent settings changed on a device that has since been replaced); list those from Stripe, the email log and the inbox.
6. **Tell families** if anything was lost, with the time window. Take the old database out of service only after the new one has run cleanly for a few days.

If the Marketplace integration owns the environment variables, changing them in the Vercel project's settings can be overwritten by the integration; update them there or disconnect the integration's variable for that environment first.

## Drill log

| Date | Restored to (UTC) | Plan retention | Time taken | Result | By |
| --- | --- | --- | --- | --- | --- |
| _not yet done_ | | | | | |
