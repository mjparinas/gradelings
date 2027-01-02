import "server-only";
import { createHash, randomBytes, randomUUID, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { activityStatement } from "./activity";
import { query, run } from "./db";

const scryptAsync = promisify(scrypt) as (pw: string, salt: Buffer, len: number) => Promise<Buffer>;

// In production the cookie carries the __Host- prefix: browsers then refuse it unless it is Secure,
// has Path=/ and no Domain, so a sibling subdomain can't plant or overwrite it.
const COOKIE = process.env.NODE_ENV === "production" ? "__Host-gm_session" : "gm_session";
const SESSION_DAYS = 90;
// Marks the browser that filled in the sign-up form, so a password typed there is kept only if the same browser confirms the email.
const SIGNUP_COOKIE = process.env.NODE_ENV === "production" ? "__Host-gm_signup" : "gm_signup";
const SIGNUP_COOKIE_DAYS = 3;

export interface SessionInfo {
  parentId: string;
  familyId: string;
  email: string;
  verified: boolean;
  /** When this session was signed in, and when the account's email was confirmed (ms; null if not yet). */
  createdAt: number;
  verifiedAt: number | null;
  /** A class-owned student account. Students can sync and play, and nothing else. */
  student: boolean;
  /** When this sign-in passed two-step verification (ms; null if it didn't). */
  mfaAt: number | null;
  /** Whether the account has two-step sign-in turned on. */
  twoFactor: boolean;
  /** The admin viewing as this family, on a session that can only read (src/server/viewAs.ts); null for everyone else. */
  viewer: string | null;
  /** True for the account that made the family. A second adult (false) can't touch billing, codes, other adults or deleting the family. */
  owner: boolean;
}

export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16);
  const key = await scryptAsync(password, salt, 64);
  return `scrypt$${salt.toString("hex")}$${key.toString("hex")}`;
}

export async function verifyPassword(password: string, stored: string): Promise<boolean> {
  const [algo, saltHex, keyHex] = stored.split("$");
  if (algo !== "scrypt" || !saltHex || !keyHex) return false;
  const key = await scryptAsync(password, Buffer.from(saltHex, "hex"), 64);
  const expected = Buffer.from(keyHex, "hex");
  return key.length === expected.length && timingSafeEqual(key, expected);
}

/** Whether the account has a password. One made with "Continue with Google" has none until the parent asks for a reset link. */
export async function hasPassword(parentId: string): Promise<boolean> {
  const rows = await query<{ password_hash: string }>("SELECT password_hash FROM parents WHERE id = ?", [parentId]);
  return Boolean(rows[0]?.password_hash.startsWith("scrypt$"));
}

const sha = (s: string) => createHash("sha256").update(s).digest("hex");

/**
 * `mfa`: the sign-in passed the second step (an authenticator or backup code), which the admin panel requires.
 * `how`: in words, for the account's activity ("password", "Google"); left out for a class student, who is never recorded.
 */
export async function createSession(parentId: string, familyId: string, req?: Request, opts: { mfa?: boolean; how?: string } = {}): Promise<{ token: string; maxAge: number }> {
  const token = randomBytes(32).toString("base64url");
  const now = Date.now();
  const maxAge = SESSION_DAYS * 86_400;
  await run("INSERT INTO sessions (token_hash, parent_id, family_id, expires_at, created_at, user_agent, mfa_at) VALUES (?, ?, ?, ?, ?, ?, ?)", [
    sha(token),
    parentId,
    familyId,
    now + maxAge * 1000,
    now,
    (req?.headers.get("user-agent") ?? "").slice(0, 200),
    opts.mfa ? now : null,
  ]);
  if (req && opts.how) {
    const s = activityStatement(req, { familyId, parentId }, "signed-in", { how: opts.how }, now, sha(token));
    await run(s.sql, s.args).catch((e) => console.error("[activity] could not record a sign-in", (e as Error).message));
  }
  // Sessions are removed at sign-out, so the last sign-in is kept on the account for the admin panel.
  await run("UPDATE parents SET last_login_at = ? WHERE id = ?", [now, parentId]);
  // A class stays active while its owner, a co-teacher or a linked family signs in. Student sign-ins are
  // associated with their class in the student login route.
  await run(
    `UPDATE classes SET last_activity_at = ?, inactive_warning_at = NULL
     WHERE closed_at IS NULL AND (owner_parent_id = ? OR id IN (SELECT class_id FROM class_teachers WHERE parent_id = ?)
       OR id IN (SELECT class_id FROM class_members WHERE family_id = ?))`,
    [now, parentId, parentId, familyId],
  );
  // Expired sessions and rate-limit counters are cleaned up now and then, so the tables stay small.
  if (Math.random() < 0.05) {
    await run("DELETE FROM sessions WHERE expires_at < ?", [now]).catch(() => {});
    await run("DELETE FROM rate_limits WHERE reset_at < ?", [now]).catch(() => {});
  }
  return { token, maxAge };
}

export interface SessionSummary {
  id: string;
  createdAt: number;
  device: string;
  current: boolean;
}

/** A short, readable label for a User-Agent string. */
export function deviceLabel(ua: string): string {
  const os = /iPhone|iPad/.test(ua) ? "iPhone/iPad" : /Android/.test(ua) ? "Android" : /Windows/.test(ua) ? "Windows" : /Mac OS X|Macintosh/.test(ua) ? "Mac" : /CrOS/.test(ua) ? "Chromebook" : /Linux/.test(ua) ? "Linux" : "Unknown device";
  const browser = /Edg\//.test(ua) ? "Edge" : /Firefox\//.test(ua) ? "Firefox" : /Chrome\//.test(ua) ? "Chrome" : /Safari\//.test(ua) ? "Safari" : "";
  return browser ? `${browser} on ${os}` : os;
}

const sessionId = (tokenHash: string) => tokenHash.slice(0, 16);

export async function listSessions(req: Request, parentId: string): Promise<SessionSummary[]> {
  const token = readCookie(req, COOKIE);
  const mine = token ? sha(token) : "";
  const rows = await query<{ token_hash: string; created_at: number; user_agent: string | null; viewer: string | null }>(
    "SELECT token_hash, created_at, user_agent, viewer FROM sessions WHERE parent_id = ? AND expires_at > ? ORDER BY created_at DESC LIMIT 50",
    [parentId, Date.now()],
  );
  return rows.map((r) => ({ id: sessionId(r.token_hash), createdAt: Number(r.created_at), device: r.viewer ? "Our support team (view only)" : deviceLabel(r.user_agent ?? ""), current: r.token_hash === mine }));
}

/** Signs out one session by its short id, or every session except this one when no id is given. */
export async function revokeSessions(req: Request, parentId: string, id?: string): Promise<number> {
  const token = readCookie(req, COOKIE);
  const mine = token ? sha(token) : "";
  if (id) return run("DELETE FROM sessions WHERE parent_id = ? AND substr(token_hash, 1, 16) = ? AND token_hash != ?", [parentId, id.slice(0, 16), mine]);
  return run("DELETE FROM sessions WHERE parent_id = ? AND token_hash != ?", [parentId, mine]);
}

function readCookie(req: Request, name: string): string | undefined {
  const header = req.headers.get("cookie") ?? "";
  for (const part of header.split(";")) {
    const [k, ...v] = part.trim().split("=");
    if (k === name) return decodeURIComponent(v.join("="));
  }
  return undefined;
}

/** The hash of this request's session token, or "" when there is none. */
export function readCookieToken(req: Request): string {
  const token = readCookie(req, COOKIE);
  return token ? sha(token) : "";
}

/**
 * The signed-in account for this request. A student session is only returned when the route says it
 * accepts one (`{ student: true }`: syncing and checking who is signed in), so a child's login can
 * never reach billing, classes, sharing or any parent or teacher action.
 * An admin's view-only session can only read: any other request is treated as signed out unless the route says
 * it copes (`{ viewer: true }`: syncing, which then stores nothing).
 */
export async function getSession(req: Request, opts: { student?: boolean; viewer?: boolean } = {}): Promise<SessionInfo | null> {
  const token = readCookie(req, COOKIE);
  if (!token) return null;
  const rows = await query<{ parent_id: string; family_id: string; expires_at: number; created_at: number; mfa_at: number | null; email: string; email_verified_at: number | null; role: string; totp_enabled_at: number | null; family_role: string | null; delete_at: number | null; viewer: string | null }>(
    `SELECT s.parent_id, s.family_id, s.expires_at, s.created_at, s.mfa_at, s.viewer, p.email, p.email_verified_at, p.role, p.totp_enabled_at, p.family_role, f.delete_at FROM sessions s JOIN parents p ON p.id = s.parent_id LEFT JOIN families f ON f.id = p.family_id WHERE s.token_hash = ?`,
    [sha(token)],
  );
  const row = rows[0];
  if (!row || Number(row.expires_at) < Date.now()) return null;
  // An account waiting to be erased is locked. Its sessions are ended when it is deleted; this covers one made at that very moment.
  if (row.delete_at != null) return null;
  if (row.viewer && req.method !== "GET" && !opts.viewer) return null;
  const student = row.role === "student";
  if (student && !opts.student) return null;
  const verifiedAt = row.email_verified_at == null ? null : Number(row.email_verified_at);
  return { parentId: row.parent_id, familyId: row.family_id, email: row.email, verified: verifiedAt != null, student, createdAt: Number(row.created_at), verifiedAt, mfaAt: row.mfa_at == null ? null : Number(row.mfa_at), twoFactor: row.totp_enabled_at != null, viewer: row.viewer ?? null, owner: row.family_role !== "adult" };
}

export async function endSession(req: Request): Promise<void> {
  const token = readCookie(req, COOKIE);
  if (token) await run("DELETE FROM sessions WHERE token_hash = ?", [sha(token)]);
}

export function sessionCookie(token: string, maxAge: number): string {
  return `${COOKIE}=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${secureFlag()}`;
}

/** A fresh random mark for the sign-up browser: its cookie, and the hash to store on the account. */
export function newSignupMark(): { cookie: string; hash: string } {
  const token = randomBytes(24).toString("base64url");
  return { cookie: `${SIGNUP_COOKIE}=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${SIGNUP_COOKIE_DAYS * 86_400}${secureFlag()}`, hash: sha(token) };
}

/** Whether the request comes from the browser that signed up this account. */
export function isSignupBrowser(req: Request, hash: string | null): boolean {
  const token = readCookie(req, SIGNUP_COOKIE);
  return !!token && !!hash && sha(token) === hash;
}

export function clearCookie(): string {
  return `${COOKIE}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${secureFlag()}`;
}

const secureFlag = () => (process.env.NODE_ENV === "production" ? "; Secure" : "");

export function newId(): string {
  return randomUUID();
}

// ---------- Request safety ----------

/** Blocks cross-site form posts: state-changing requests must come from our own origin. */
export function sameOrigin(req: Request): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return true; // same-origin fetches from some browsers, and server-to-server calls
  try {
    return new URL(origin).host === (req.headers.get("x-forwarded-host") ?? req.headers.get("host"));
  } catch {
    return false;
  }
}

/**
 * A limiter for login, signup and email-sending routes. The counters live in the database,
 * so they hold across serverless instances and restarts. Returns true when over the limit.
 */
export async function rateLimited(key: string, limit = 10, windowMs = 10 * 60_000): Promise<boolean> {
  const now = Date.now();
  const rows = await query<{ count: number }>(
    `INSERT INTO rate_limits (key, count, reset_at) VALUES (?, 1, ?)
     ON CONFLICT(key) DO UPDATE SET
       count = CASE WHEN reset_at < ? THEN 1 ELSE count + 1 END,
       reset_at = CASE WHEN reset_at < ? THEN ? ELSE reset_at END
     RETURNING count`,
    [key, now + windowMs, now, now, now + windowMs],
  );
  return Number(rows[0]?.count ?? 1) > limit;
}

/** Gives back one use of a limit, for an attempt that turned out fine (a correct code). */
export async function refundRateLimit(key: string): Promise<void> {
  await run("UPDATE rate_limits SET count = count - 1 WHERE key = ? AND count > 0", [key]);
}

// ---------- One-time tokens (password reset, email confirmation) ----------

export type TokenKind = "reset" | "verify" | "magic";

export async function createAuthToken(parentId: string, kind: TokenKind, ttlMs: number): Promise<string> {
  const token = randomBytes(32).toString("base64url");
  await run("DELETE FROM auth_tokens WHERE parent_id = ? AND kind = ?", [parentId, kind]);
  await run("INSERT INTO auth_tokens (token_hash, parent_id, kind, expires_at) VALUES (?, ?, ?, ?)", [sha(token), parentId, kind, Date.now() + ttlMs]);
  return token;
}

/** Uses a token once. Returns the parent id, or null if it is wrong, used or expired. */
export async function consumeAuthToken(token: string, kind: TokenKind): Promise<string | null> {
  if (!token || token.length > 200) return null;
  const hash = sha(token);
  const claimed = await run(
    "UPDATE auth_tokens SET used_at = ? WHERE token_hash = ? AND kind = ? AND used_at IS NULL AND expires_at > ?",
    [Date.now(), hash, kind, Date.now()],
  );
  if (!claimed) return null;
  const rows = await query<{ parent_id: string }>("SELECT parent_id FROM auth_tokens WHERE token_hash = ?", [hash]);
  return rows[0]?.parent_id ?? null;
}

/**
 * The public origin to put in emailed links. Uses NEXT_PUBLIC_SITE_URL when it is set, so a forged
 * Host header can never point a reset link at another site.
 */
export function appOrigin(req: Request): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/$/, "");
  return configured || new URL(req.url).origin;
}

/**
 * The caller's address, for rate limits. Never the first X-Forwarded-For entry: a client can write
 * anything there. Vercel's own header is trusted when present; otherwise the entry added by the last
 * trusted proxy is used (TRUSTED_PROXY_HOPS, default 1, counted from the right).
 */
export function clientIp(req: Request): string {
  const vercel = req.headers.get("x-vercel-forwarded-for")?.split(",")[0].trim();
  if (vercel) return vercel;
  const chain = (req.headers.get("x-forwarded-for") ?? "").split(",").map((p) => p.trim()).filter(Boolean);
  const hops = Math.max(1, Number(process.env.TRUSTED_PROXY_HOPS) || 1);
  return chain[Math.max(0, chain.length - hops)] ?? req.headers.get("x-real-ip") ?? "local";
}

/** Timing-safe string comparison for shared secrets. */
export function secretsMatch(a: string, b: string): boolean {
  const x = createHash("sha256").update(a).digest();
  const y = createHash("sha256").update(b).digest();
  return timingSafeEqual(x, y);
}

/** A password check that takes the same time whether or not the account exists. */
const DUMMY_HASH = `scrypt$${"00".repeat(16)}$${"00".repeat(64)}`;
export async function burnPasswordCheck(password: string): Promise<void> {
  await verifyPassword(password, DUMMY_HASH);
}

export function json(data: unknown, init: ResponseInit & { cookie?: string } = {}): Response {
  const headers = new Headers(init.headers);
  headers.set("content-type", "application/json");
  headers.set("cache-control", "no-store");
  if (init.cookie) headers.append("set-cookie", init.cookie);
  return new Response(JSON.stringify(data), { ...init, headers });
}

/** Largest JSON body most routes read. Everything we accept from a browser is small; sync and admin have their own limits. */
export const BODY_LIMIT = 64_000;
/** The admin panel sends longer text (email bodies, saved replies). */
export const ADMIN_BODY_LIMIT = 256_000;
/** A sync batch of events and profiles; Vercel itself refuses more than about 4.5 MB. */
export const SYNC_BODY_LIMIT = 4_000_000;

/**
 * Reads a JSON request body no larger than `limit` bytes, or returns null when it is missing, too big or not JSON. The
 * declared length is checked first and the stream is cut off at the limit, so a client can't make a route buffer a huge body.
 */
export async function readJson(req: Request, limit = BODY_LIMIT): Promise<unknown> {
  const text = await readText(req, limit);
  if (text == null) return null;
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

/** The request body as text, or null when it is larger than `limit` bytes. */
export async function readText(req: Request, limit = BODY_LIMIT): Promise<string | null> {
  const declared = Number(req.headers.get("content-length"));
  if (Number.isFinite(declared) && declared > limit) return null;
  if (!req.body) return "";
  const reader = req.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > limit) {
      await reader.cancel().catch(() => {});
      return null;
    }
    chunks.push(value);
  }
  return Buffer.concat(chunks).toString("utf8");
}

export function error(status: number, message: string): Response {
  return json({ error: message }, { status });
}

/** How long an unsubscribe link in a sent email keeps working (links made before they were hashed never expire). */
const UNSUB_DAYS = 400;

/**
 * A secret that lets an email's unsubscribe link work without signing in. Each email gets its own random token and only its
 * hash is stored (`unsub_tokens`), so the link can't be read back from the database. Links stay valid for 400 days.
 */
export async function unsubscribeToken(parentId: string): Promise<string> {
  const token = randomBytes(24).toString("base64url");
  const now = Date.now();
  await run("INSERT INTO unsub_tokens (token_hash, parent_id, created_at) VALUES (?, ?, ?)", [sha(token), parentId, now]);
  await run("DELETE FROM unsub_tokens WHERE parent_id = ? AND created_at IS NOT NULL AND created_at < ?", [parentId, now - UNSUB_DAYS * 86_400_000]);
  return token;
}

/** The account an unsubscribe token belongs to, or null. */
export async function unsubscribeOwner(token: string): Promise<string | null> {
  if (!token || token.length > 100) return null;
  const rows = await query<{ parent_id: string }>("SELECT parent_id FROM unsub_tokens WHERE token_hash = ?", [sha(token)]);
  return rows[0]?.parent_id ?? null;
}
