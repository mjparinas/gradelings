# A nightly encrypted backup outside Turso and Vercel

Date: January 2, 2027. Owner: "can we make regular offsite turso backups, there might be a time where 10 days is not long enough".

## Decision

A scheduled GitHub workflow copies the whole database every night to a private bucket with another provider, encrypted with a public key whose private half only the owner holds. Backups are deleted after 89 days, so a deleted family is gone from everywhere within 90 days, which is what `/privacy/` says. Setup and restoring: `docs/RESTORE.md`.

- **Why not Turso's own copies:** they go back only as far as the plan allows, and go with the Turso or Vercel account.
- **Why encrypted here:** the temporary GitHub runner reads the source rows in memory. Only encrypted files go to Cloudflare R2. The upload Worker can add new objects, and neither service receives the private recovery key.
- **Why 89 days:** long enough to notice a loss a family reports late, short enough that "deleted" still means deleted.

The staging-only GitHub environment holds the read-only database token and an upload secret. GitHub Actions and Cloudflare are listed on `/privacy/` and in `docs/school/pia-pack.md`.
