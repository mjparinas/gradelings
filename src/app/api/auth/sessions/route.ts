import { recordActivity } from "@/server/activity";
import { error, getSession, hasPassword, json, listSessions, revokeSessions, sameOrigin } from "@/server/auth";

/** The devices signed in to this account, and whether it has a password (a Google-only account has none). */
export async function GET(req: Request) {
  const session = await getSession(req);
  if (!session) return error(401, "Not signed in");
  return json({ sessions: await listSessions(req, session.parentId), hasPassword: await hasPassword(session.parentId) });
}

/** Signs out one device (?id=) or every device except this one. */
export async function DELETE(req: Request) {
  if (!sameOrigin(req)) return error(403, "Bad origin");
  const session = await getSession(req);
  if (!session) return error(401, "Not signed in");
  const id = new URL(req.url).searchParams.get("id") ?? undefined;
  const removed = await revokeSessions(req, session.parentId, id);
  if (removed) await recordActivity(req, session, "signed-out-others");
  return json({ removed });
}
