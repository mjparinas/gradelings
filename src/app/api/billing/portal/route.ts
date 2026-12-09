import { appOrigin, error, getSession, json, readJson, sameOrigin } from "@/server/auth";
import { getFamilyRow } from "@/server/family";
import { createPortal, stripeConfigured, type PortalFlow } from "@/server/stripe";

export async function POST(req: Request) {
  if (!sameOrigin(req)) return error(403, "Bad origin");
  const session = await getSession(req);
  if (!session) return error(401, "Please sign in first.");
  if (!session.owner) return error(403, "Billing is managed by the person who made the family account.");
  if (!stripeConfigured()) return error(503, "Payments aren't set up yet.");
  const family = await getFamilyRow(session.familyId);
  if (!family?.stripe_customer) return error(400, "No subscription to manage yet.");
  const body = ((await readJson(req)) ?? {}) as { flow?: string };
  const flow: PortalFlow | undefined = body.flow === "pause" ? "pause" : undefined;
  try {
    return json({ url: await createPortal(family.stripe_customer, appOrigin(req), flow ? { flow } : undefined) });
  } catch (e) {
    return error(502, (e as Error).message);
  }
}
