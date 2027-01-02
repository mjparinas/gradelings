import { recordActivity } from "@/server/activity";
import { clearCookie, endSession, getSession, json, sameOrigin, error } from "@/server/auth";

export async function POST(req: Request) {
  if (!sameOrigin(req)) return error(403, "Bad origin");
  const session = await getSession(req);
  if (session) await recordActivity(req, session, "signed-out");
  await endSession(req);
  return json({ ok: true }, { cookie: clearCookie() });
}
