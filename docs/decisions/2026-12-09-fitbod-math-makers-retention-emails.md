# Fitbod and Math Makers retention patterns in trial and cancel emails

Date: December 9, 2026. Owner (Melvin) shared Fitbod (trial ending) and Math Makers / Ululab (post-cancel comeback) as reference emails.

## What we borrowed

| Pattern | Source | Gradelings use |
| --- | --- | --- |
| Real deadline + empathy when quiet | Fitbod | `trialRecapEmail` and `trialEndingEmail` |
| Easy resume | Fitbod | Same trial emails: grade-matched practice stays ready |
| Honest annual value | Fitbod (no fake flash sale) | Prices from `plan.ts` via `familyPlanPriceLine` |
| Apology + soft hope | Math Makers | `trialEndedEmail`, `cancelComebackEmail` |
| Redeem comeback code | Math Makers (`COMEBACK30`) | `COMEBACK` in `redeem_codes` (20% off once), flag `redeem-codes` |
| Team sign-off | Math Makers | `Cheers!` / `From Team Gradelings` on lifecycle mail |
| Clear CTA | Both | Pricing page, Subscription, or Redeem code |

## What we did not copy

- Fake “last chance” or 24-hour countdowns (see AGENTS.md conversion rules).
- Store-app price prompts (emails and web only).

## Sends

- **Trial recap / ending / ended:** existing daily job phases; copy only. **Trial-ended** stays behind flag `trial-ended-email` (default off).
- **Cancel comeback:** new phase `cancel-comeback`, flag `cancel-comeback-email` (default off). Once per owner row (`cancel_comeback_at`), within 7 days of `billing_event_at` when `plan = free`, `subscription_status = canceled`, `cancelled_at` set, `stripe_customer` set, and no code access. Cleared when the family subscribes again.
- **COMEBACK** code is seeded in `src/server/db.ts` like `FOUNDER` and `FRIENDS`; percent and duration can be changed in the admin Codes tab.

## Judging the change

Use the admin retention table and trial conversion tiles; flip each flag on with a rollout when ready.