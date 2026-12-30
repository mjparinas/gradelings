import "server-only";
import { createHash, randomBytes } from "node:crypto";
import type { StaffRole } from "./admin";
import { query, run } from "./db";
import { MCP_TOKEN_PREFIX, isMcpToken } from "@/lib/mcp";

// Access tokens for MCP. Only the SHA-256 of each token is kept, like sessions, so a copy of the database
// cannot call MCP as that adult. The plain token is shown once, when it is made.

export type McpAudience = "parent" | "teacher" | "admin";

export const MCP_TOKEN_DAYS = 90;
export const MCP_TOKEN_MAX = 5;

const sha = (s: string) => createHash("sha256").update(s).digest("hex");
const shortId = (hash: string) => hash.slice(0, 16);

export interface McpTokenRow {
  token_hash: string;
  parent_id: string;
  family_id: string;
  audience: McpAudience;
  staff_role: StaffRole | null;
  created_at: number;
  last_used_at: number | null;
  expires_at: number;
  revoked_at: number | null;
  can_write: number;
}

export interface McpTokenInfo {
  id: string;
  audience: McpAudience;
  staffRole: StaffRole | null;
  createdAt: number;
  lastUsedAt: number | null;
  expiresAt: number;
  /** An admin token that can make the few changes in `ADMIN_WRITE_TOOLS`. */
  canWrite: boolean;
}

function liveSql(): string {
  return "revoked_at IS NULL AND expires_at > ?";
}

export async function listMcpTokens(parentId: string, audience?: McpAudience, now = Date.now()): Promise<McpTokenInfo[]> {
  const rows = audience
    ? await query<McpTokenRow>(`SELECT * FROM mcp_tokens WHERE parent_id = ? AND audience = ? AND ${liveSql()} ORDER BY created_at DESC`, [parentId, audience, now])
    : await query<McpTokenRow>(`SELECT * FROM mcp_tokens WHERE parent_id = ? AND ${liveSql()} ORDER BY created_at DESC`, [parentId, now]);
  return rows.map((r) => ({
    id: shortId(r.token_hash),
    audience: r.audience,
    staffRole: r.staff_role,
    createdAt: Number(r.created_at),
    lastUsedAt: r.last_used_at == null ? null : Number(r.last_used_at),
    expiresAt: Number(r.expires_at),
    canWrite: Number(r.can_write) === 1,
  }));
}

export async function mintMcpToken(opts: { parentId: string; familyId: string; audience: McpAudience; staffRole?: StaffRole | null; canWrite?: boolean; now?: number }): Promise<{ token: string; expiresAt: number } | { error: string }> {
  const now = opts.now ?? Date.now();
  await run("DELETE FROM mcp_tokens WHERE parent_id = ? AND (expires_at <= ? OR revoked_at IS NOT NULL)", [opts.parentId, now]);
  const n = Number((await query<{ n: number }>(`SELECT COUNT(*) AS n FROM mcp_tokens WHERE parent_id = ? AND audience = ? AND ${liveSql()}`, [opts.parentId, opts.audience, now]))[0]?.n ?? 0);
  if (n >= MCP_TOKEN_MAX) return { error: "You already have five tokens for this. Stop one before making another." };
  const token = `${MCP_TOKEN_PREFIX}${randomBytes(32).toString("base64url")}`;
  const expiresAt = now + MCP_TOKEN_DAYS * 86_400_000;
  await run(
    "INSERT INTO mcp_tokens (token_hash, parent_id, family_id, audience, staff_role, created_at, last_used_at, expires_at, revoked_at, can_write) VALUES (?, ?, ?, ?, ?, ?, NULL, ?, NULL, ?)",
    [sha(token), opts.parentId, opts.familyId, opts.audience, opts.staffRole ?? null, now, expiresAt, opts.canWrite ? 1 : 0],
  );
  return { token, expiresAt };
}

export async function revokeMcpToken(parentId: string, id: string, now = Date.now()): Promise<boolean> {
  if (!/^[a-f0-9]{16}$/.test(id)) return false;
  return (await run("UPDATE mcp_tokens SET revoked_at = ? WHERE parent_id = ? AND substr(token_hash, 1, 16) = ? AND revoked_at IS NULL", [now, parentId, id])) > 0;
}

export async function revokeFamilyMcpTokens(familyId: string, audience?: McpAudience, now = Date.now()): Promise<void> {
  if (audience) await run("UPDATE mcp_tokens SET revoked_at = ? WHERE family_id = ? AND audience = ? AND revoked_at IS NULL", [now, familyId, audience]);
  else await run("UPDATE mcp_tokens SET revoked_at = ? WHERE family_id = ? AND revoked_at IS NULL", [now, familyId]);
}

export async function lookupMcpToken(token: string, now = Date.now()): Promise<McpTokenRow | null> {
  if (!isMcpToken(token)) return null;
  const hash = sha(token);
  const row = (await query<McpTokenRow>("SELECT * FROM mcp_tokens WHERE token_hash = ?", [hash]))[0];
  if (!row || row.revoked_at != null || Number(row.expires_at) <= now) return null;
  await run("UPDATE mcp_tokens SET last_used_at = ? WHERE token_hash = ?", [now, hash]);
  return row;
}
