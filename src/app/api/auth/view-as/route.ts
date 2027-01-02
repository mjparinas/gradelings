import { clientIp, error, getSession, json, rateLimited, readJson, sameOrigin, sessionCookie } from "@/server/auth";
import { openView } from "@/server/viewAs";

/** Opens an admin's "View as This Family" link: a view-only session, for a browser nobody is signed in on. */
export async function POST(req: Request) {
  if (!sameOrigin(req)) return error(403, "Bad origin");
  if (await rateLimited(`view-as:${clientIp(req)}`, 10)) return error(429, "Too many attempts. Try again in a few minutes.");
  // Checked before the link is used up, so it still works in the right window.
  if (await getSession(req, { student: true, viewer: true })) return error(409, "Someone is already signed in here. Open the link in a private window.");
  const body = (await readJson(req)) as { token?: unknown } | null;
  const view = await openView(typeof body?.token === "string" ? body.token : "");
  if (!view) return error(400, "This link has expired or was already used. Make a new one in the admin panel.");
  return json({ email: view.email, teacher: view.teacher, until: view.until }, { cookie: sessionCookie(view.token, view.maxAge) });
}
