import { error, getSession, json, rateLimited, readJson, sameOrigin } from "@/server/auth";
import { audit, getStaff } from "@/server/admin";
import { query } from "@/server/db";
import { isFlagOn } from "@/server/flags";
import { listMcpTokens, mintMcpToken, revokeMcpToken, type McpAudience } from "@/server/mcpTokens";

// Cookie session, same origin: list, make or stop MCP tokens. The MCP endpoint itself never reads the cookie.
// Class student sessions are refused (getSession without student:true).

function audienceOf(raw: unknown): McpAudience | null {
  return raw === "parent" || raw === "teacher" || raw === "admin" ? raw : null;
}

async function gate(req: Request, audience: McpAudience): Promise<{ parentId: string; familyId: string; email: string; staffRole: "admin" | "support" | null } | Response> {
  if (audience === "admin") {
    const staff = await getStaff(req);
    if (!staff) return error(404, "Not found");
    if (!(await isFlagOn("mcp-admin", staff.staff.familyId))) return error(404, "Not found");
    return { parentId: staff.staff.parentId, familyId: staff.staff.familyId, email: staff.staff.email, staffRole: staff.role };
  }
  const session = await getSession(req);
  if (!session) return error(401, "Please sign in first.");
  if (!(await isFlagOn("mcp-family", session.familyId))) return error(404, "Not found");
  if (!session.verified) return error(403, "Please confirm your email first.");
  if (audience === "teacher") {
    const row = (await query<{ account_type: string }>("SELECT account_type FROM parents WHERE id = ?", [session.parentId]))[0];
    const classes = await query("SELECT 1 FROM classes WHERE closed_at IS NULL AND (owner_parent_id = ? OR id IN (SELECT class_id FROM class_teachers WHERE parent_id = ?)) LIMIT 1", [session.parentId, session.parentId]);
    if (row?.account_type !== "teacher" && !classes.length) return error(403, "Teacher MCP is for a teacher account.");
  }
  return { parentId: session.parentId, familyId: session.familyId, email: session.email, staffRole: null };
}

export async function GET(req: Request) {
  const audience = audienceOf(new URL(req.url).searchParams.get("audience"));
  if (!audience) return error(400, "Say which audience: parent, teacher or admin.");
  const g = await gate(req, audience);
  if (g instanceof Response) return g;
  return json({ tokens: await listMcpTokens(g.parentId, audience) });
}

export async function POST(req: Request) {
  if (!sameOrigin(req)) return error(403, "Bad origin");
  const body = ((await readJson(req)) ?? {}) as { audience?: unknown; canWrite?: unknown };
  const audience = audienceOf(body.audience);
  if (!audience) return error(400, "Say which audience: parent, teacher or admin.");
  const g = await gate(req, audience);
  if (g instanceof Response) return g;
  const canWrite = body.canWrite === true;
  if (canWrite && g.staffRole !== "admin") return error(403, "Only an admin can make a token that changes things.");
  if (await rateLimited(`mcp:mint:${g.parentId}`, 10, 60 * 60_000)) return error(429, "Too many tokens made. Try again later.");
  const minted = await mintMcpToken({ parentId: g.parentId, familyId: g.familyId, audience, staffRole: g.staffRole, canWrite });
  if ("error" in minted) return error(400, minted.error);
  if (canWrite) await audit(g.email, "mcp.write-token", null);
  return json({ token: minted.token, expiresAt: minted.expiresAt, audience, canWrite });
}

export async function DELETE(req: Request) {
  if (!sameOrigin(req)) return error(403, "Bad origin");
  const body = ((await readJson(req)) ?? {}) as { id?: unknown; audience?: unknown };
  const audience = audienceOf(body.audience);
  if (!audience || typeof body.id !== "string") return error(400, "Say which token to stop.");
  const g = await gate(req, audience);
  if (g instanceof Response) return g;
  if (!(await revokeMcpToken(g.parentId, body.id))) return error(404, "No such token.");
  return json({ ok: true });
}
