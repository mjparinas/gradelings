import { error, getSession, json, readJson, sameOrigin } from "@/server/auth";
import { run } from "@/server/db";
import { getFamilyRow, toFamilyInfo } from "@/server/family";
import { devBillingAllowed } from "@/server/stripe";

/** Development only: pretend to subscribe or cancel, so the flow can be tested without Stripe. */
export async function POST(req: Request) {
  if (!devBillingAllowed()) return error(404, "Not found");
  if (!sameOrigin(req)) return error(403, "Bad origin");
  const session = await getSession(req);
  if (!session) return error(401, "Please sign in first.");
  if (!session.owner) return error(403, "Billing is managed by the person who made the family account.");
  const body = ((await readJson(req)) ?? {}) as { action?: string; interval?: string };
  const now = Date.now();
  if (body.action === "cancel") {
    await run("UPDATE families SET subscription_status = 'canceled', plan = 'free', cancelled_at = ?, updated_at = ? WHERE id = ?", [now, now, session.familyId]);
  } else if (body.action === "pause") {
    // Mirrors Stripe's paused status: billing stops and the family is on the free plan until they resume.
    await run("UPDATE families SET subscription_status = 'paused', plan = 'free', cancel_at = NULL, cancelled_at = NULL, updated_at = ? WHERE id = ?", [now, session.familyId]);
  } else if (body.action === "resume") {
    const interval = body.interval === "year" ? "year" : "month";
    const end = now + (interval === "year" ? 365 : 30) * 86_400_000;
    await run(
      "UPDATE families SET subscription_status = 'active', subscription_interval = ?, current_period_end = ?, plan = 'premium', cancel_at = NULL, cancelled_at = NULL, updated_at = ? WHERE id = ?",
      [interval, end, now, session.familyId],
    );
  } else {
    const interval = body.interval === "year" ? "year" : "month";
    const end = now + (interval === "year" ? 365 : 30) * 86_400_000;
    await run(
      "UPDATE families SET subscription_status = 'active', subscription_interval = ?, current_period_end = ?, plan = 'premium', discount_code = NULL, cancel_at = NULL, cancelled_at = NULL, updated_at = ? WHERE id = ?",
      [interval, end, now, session.familyId],
    );
  }
  const row = await getFamilyRow(session.familyId);
  return json({ family: toFamilyInfo(row!, session.email, session.verified) });
}
