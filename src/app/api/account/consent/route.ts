import { countryOf, toCountryCode } from "@/lib/country";
import { recordActivity } from "@/server/activity";
import { appOrigin, error, getSession, json, readJson, sameOrigin } from "@/server/auth";
import { recordConsent, revokeConsent } from "@/server/consent";
import { getFamilyRow, toFamilyInfo } from "@/server/family";

/**
 * US parental consent from the Parent area (src/lib/coppa.ts): `{ agree: true }` after the parent ticked the
 * notice, or `{ withdraw: true }`, which deletes the children's information from the server. Only US families.
 */
export async function POST(req: Request) {
  if (!sameOrigin(req)) return error(403, "Bad origin");
  const session = await getSession(req);
  if (!session) return error(401, "Please sign in first.");
  const row = await getFamilyRow(session.familyId);
  if (!row || !countryOf(toCountryCode(row.country)).parentalConsent) return error(400, "Only families in the United States are asked for this permission.");
  const body = (await readJson(req)) as { agree?: unknown; withdraw?: unknown } | null;
  // Withdrawing deletes every child's server data — only the family owner may do that here.
  // The email-token path (`/api/account/consent/withdraw/`) stays available for COPPA.
  if (body?.withdraw === true) {
    if (!session.owner) return error(403, "Only the person who made the family account can withdraw this permission.");
    if (await revokeConsent(session.familyId)) await recordActivity(req, session, "consent-withdrawn");
  } else if (body?.agree === true) {
    if (await recordConsent(session.familyId, "email-plus", session.email, appOrigin(req))) await recordActivity(req, session, "consent-given");
  } else return error(400, "Please tick the box to agree.");
  const fresh = await getFamilyRow(session.familyId);
  return json({ family: toFamilyInfo(fresh!, session.email, session.verified, false, !session.owner) });
}
