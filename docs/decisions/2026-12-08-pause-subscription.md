# Pause subscription instead of only cancelling

**Owner, December 8, 2026.** When a parent is about to cancel, offer a pause: billing stops for a while, the family drops to the free plan, progress stays, and they can resume later.

## Why

Cancelling is permanent for the paid period. A summer break or a tight month often needs a hold, not an exit. Pause keeps the Stripe customer and card in place so coming back is one resume, not a new checkout.

## How it works

- Stripe's Customer Portal pause (redesigned portal) with durations of **1 month** and **3 months**. The pause starts at the end of the period already paid for.
- While `status` is `paused`, the webhook sets `plan = free` (same as cancelled/unpaid). Access matches the free plan; nothing is deleted.
- Resume (early or at the scheduled end) restores premium through the usual subscription webhook.
- New checkouts create subscriptions with **flexible billing mode**, which pause requires. Opening Pause migrates a classic subscription to flexible when needed.
- The Subscription page offers **Pause subscription** next to Manage billing, and a resume path while paused. Store apps still don't take billing actions.
- A paused family must not start a second Checkout; they resume instead.

## Stripe setup

In Billing Portal settings: turn on **Pause subscriptions**, offer 1 month and 3 months. See `docs/DEPLOY.md`.
