import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";

const dir = mkdtempSync(join(tmpdir(), "gradelings-mcp-"));
process.env.DATABASE_URL = `file:${join(dir, "test.db")}`;
delete process.env.RESEND_API_KEY;
process.env.ADMIN_2FA = "optional";
const ADMIN_EMAIL = "mcp-admin@example.com";

type Mod = Record<string, (req?: Request) => Promise<Response>>;
let signup: Mod, mcp: Mod, tokens: Mod, flags: Mod, classes: Mod, students: Mod, studentLogin: Mod, consent: Mod;
let dbm: typeof import("@/server/db");
let flagSrv: typeof import("@/server/flags");

beforeAll(async () => {
  [signup, mcp, tokens, flags, classes, students, studentLogin, consent] = (await Promise.all([
    import("@/server/testing/signupWithSession"),
    import("@/app/api/mcp/route"),
    import("@/app/api/mcp/tokens/route"),
    import("@/app/api/admin/flags/route"),
    import("@/app/api/classes/route"),
    import("@/app/api/classes/students/route"),
    import("@/app/api/students/login/route"),
    import("@/app/api/account/consent/route"),
  ])) as unknown as Mod[];
  dbm = await import("@/server/db");
  flagSrv = await import("@/server/flags");
});
afterAll(() => rmSync(dir, { recursive: true, force: true }));

beforeEach(() => {
  process.env.ADMIN_EMAILS = ADMIN_EMAIL;
  flagSrv.clearFlagCache();
});

let ip = 0;
const req = (path: string, method = "GET", body?: unknown, extra: { cookie?: string; bearer?: string; origin?: string } = {}) =>
  new Request(`http://localhost${path}`, {
    method,
    headers: {
      "content-type": "application/json",
      host: "localhost",
      "x-forwarded-for": `10.8.0.${++ip % 250}`,
      ...(extra.cookie ? { cookie: extra.cookie } : {}),
      ...(extra.bearer ? { authorization: `Bearer ${extra.bearer}` } : {}),
      ...(extra.origin ? { origin: extra.origin } : {}),
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
const cookieOf = (res: Response) => (res.headers.get("set-cookie") ?? "").split(";")[0];

const accounts = new Map<string, { cookie: string; familyId: string; parentId: string }>();

async function account(email: string, verified = true) {
  const cached = accounts.get(email);
  if (cached) return cached;
  const res = await signup.POST(req("/api/auth/signup/", "POST", { email, password: "correct horse" }));
  expect(res.status).toBe(200);
  if (verified) await dbm.run("UPDATE parents SET email_verified_at = ? WHERE email = ?", [Date.now() - 60_000, email]);
  const row = (await dbm.query<{ id: string; family_id: string }>("SELECT id, family_id FROM parents WHERE email = ?", [email]))[0];
  const made = { cookie: cookieOf(res), familyId: row.family_id, parentId: row.id };
  accounts.set(email, made);
  return made;
}

async function setFlag(adminCookie: string, key: string, on: boolean) {
  const res = await flags.PUT(req("/api/admin/flags/", "PUT", { key, enabled: on }, { cookie: adminCookie }));
  expect(res.status).toBe(200);
  flagSrv.clearFlagCache();
}

async function rpc(body: unknown, extra: { cookie?: string; bearer?: string; origin?: string } = {}) {
  return mcp.POST(req("/api/mcp/", "POST", body, extra));
}

describe("public MCP", () => {
  it("lists curriculum tools with no token and answers initialize, list and a unit lookup", async () => {
    const init = await (await rpc({ jsonrpc: "2.0", id: 1, method: "initialize", params: { protocolVersion: "2025-03-26" } })).json();
    expect(init.result.protocolVersion).toBe("2025-03-26");
    const listed = await (await rpc({ jsonrpc: "2.0", id: 2, method: "tools/list" })).json();
    const names = listed.result.tools.map((t: { name: string }) => t.name);
    expect(names).toContain("list_frameworks");
    expect(names).not.toContain("list_children");
    const units = await (await rpc({ jsonrpc: "2.0", id: 3, method: "tools/call", params: { name: "list_units", arguments: { grade: "4", subject: "math" } } })).json();
    expect(units.result.content[0].text).toMatch(/math/);
    expect(units.result.isError).toBeUndefined();
    expect((await mcp.GET()).status).toBe(405);
    expect((await rpc({ jsonrpc: "2.0", method: "notifications/initialized" })).status).toBe(202);
  });

  it("refuses a foreign origin and ignores a sign-in cookie", async () => {
    const parent = await account("mcp-cookie@example.com");
    expect((await rpc({ jsonrpc: "2.0", id: 1, method: "tools/list" }, { origin: "https://evil.example", cookie: parent.cookie })).status).toBe(403);
    const listed = await (await rpc({ jsonrpc: "2.0", id: 2, method: "tools/list" }, { cookie: parent.cookie })).json();
    expect(listed.result.tools.map((t: { name: string }) => t.name)).not.toContain("list_children");
  });
});

describe("parent and teacher MCP", () => {
  it("stays off until mcp-family is on, then a parent token reads children and a student cannot mint", async () => {
    const admin = await account(ADMIN_EMAIL);
    const parent = await account("mcp-parent@example.com");
    expect((await tokens.POST(req("/api/mcp/tokens/", "POST", { audience: "parent" }, { cookie: parent.cookie }))).status).toBe(404);
    await setFlag(admin.cookie, "mcp-family", true);
    const unverified = await account("mcp-unverified@example.com", false);
    expect((await tokens.POST(req("/api/mcp/tokens/", "POST", { audience: "parent" }, { cookie: unverified.cookie }))).status).toBe(403);
    const minted = await tokens.POST(req("/api/mcp/tokens/", "POST", { audience: "parent" }, { cookie: parent.cookie }));
    expect(minted.status).toBe(200);
    const { token } = await minted.json();
    expect(token).toMatch(/^gm_mcp_/);
    const listed = await (await rpc({ jsonrpc: "2.0", id: 1, method: "tools/list" }, { bearer: token })).json();
    expect(listed.result.tools.map((t: { name: string }) => t.name)).toContain("list_children");
    const kids = await (await rpc({ jsonrpc: "2.0", id: 2, method: "tools/call", params: { name: "list_children", arguments: {} } }, { bearer: token })).json();
    expect(JSON.parse(kids.result.content[0].text).note).toMatch(/not a report-card mark/);

    const teacher = await account("mcp-teacher@example.com");
    await dbm.run("UPDATE parents SET account_type = 'teacher' WHERE email = ?", ["mcp-teacher@example.com"]);
    const clsRes = await classes.POST(req("/api/classes/", "POST", { name: "Room 4", grade: "3", framework: "ca-bc" }, { cookie: teacher.cookie }));
    expect(clsRes.status).toBe(200);
    const cls = (await clsRes.json()).class as { id: string; joinCode: string };
    const added = await (await students.POST(req("/api/classes/students/", "POST", { classId: cls.id, names: ["Maya"] }, { cookie: teacher.cookie }))).json();
    const login = await studentLogin.POST(req("/api/students/login/", "POST", { code: added.students[0].loginCode }));
    const studentCookie = cookieOf(login);
    expect((await tokens.POST(req("/api/mcp/tokens/", "POST", { audience: "parent" }, { cookie: studentCookie }))).status).toBe(401);
    expect((await tokens.GET(req("/api/mcp/tokens/?audience=teacher", "GET", undefined, { cookie: studentCookie }))).status).toBe(401);

    const tMint = await tokens.POST(req("/api/mcp/tokens/", "POST", { audience: "teacher" }, { cookie: teacher.cookie }));
    expect(tMint.status).toBe(200);
    const tToken = (await tMint.json()).token as string;
    const summary = await (await rpc({ jsonrpc: "2.0", id: 3, method: "tools/call", params: { name: "class_summary", arguments: { classId: cls.id } } }, { bearer: tToken })).json();
    const text = summary.result.content[0].text as string;
    expect(text).toContain("Maya");
    expect(text).not.toContain(cls.joinCode);
    expect(text).not.toContain(added.students[0].loginCode);
  });

  it("blocks a US parent without consent, then parent tokens die when consent is withdrawn", async () => {
    const admin = await account(ADMIN_EMAIL);
    await setFlag(admin.cookie, "mcp-family", true);
    const parent = await account("mcp-us@example.com");
    await dbm.run("UPDATE families SET country = 'US', consent_at = NULL WHERE id = ?", [parent.familyId]);
    const minted = await tokens.POST(req("/api/mcp/tokens/", "POST", { audience: "parent" }, { cookie: parent.cookie }));
    const { token } = await minted.json();
    const blocked = await (await rpc({ jsonrpc: "2.0", id: 1, method: "tools/call", params: { name: "list_children", arguments: {} } }, { bearer: token })).json();
    expect(blocked.result.isError).toBe(true);
    expect(blocked.result.content[0].text).toMatch(/consent/i);
    await dbm.run("UPDATE families SET consent_at = ? WHERE id = ?", [Date.now(), parent.familyId]);
    const ok = await (await rpc({ jsonrpc: "2.0", id: 2, method: "tools/call", params: { name: "list_children", arguments: {} } }, { bearer: token })).json();
    expect(ok.result.isError).toBeUndefined();
    expect((await consent.POST(req("/api/account/consent/", "POST", { withdraw: true }, { cookie: parent.cookie }))).status).toBe(200);
    expect((await rpc({ jsonrpc: "2.0", id: 3, method: "tools/list" }, { bearer: token })).status).toBe(401);
  });
});

describe("admin MCP", () => {
  it("mints only for staff with the flag on, stays read-only, and support cannot call admin tools", async () => {
    process.env.SUPPORT_EMAILS = "mcp-support@example.com";
    const admin = await account(ADMIN_EMAIL);
    const parent = await account("mcp-not-staff@example.com");
    expect((await tokens.POST(req("/api/mcp/tokens/", "POST", { audience: "admin" }, { cookie: parent.cookie }))).status).toBe(404);
    expect((await tokens.POST(req("/api/mcp/tokens/", "POST", { audience: "admin" }, { cookie: admin.cookie }))).status).toBe(404);
    await setFlag(admin.cookie, "mcp-admin", true);
    const minted = await tokens.POST(req("/api/mcp/tokens/", "POST", { audience: "admin" }, { cookie: admin.cookie }));
    expect(minted.status).toBe(200);
    const { token } = await minted.json();
    const listed = await (await rpc({ jsonrpc: "2.0", id: 1, method: "tools/list" }, { bearer: token })).json();
    const names = listed.result.tools.map((t: { name: string }) => t.name);
    expect(names).toContain("list_families");
    expect(names).toContain("todo_list");
    expect(names).not.toContain("list_children");
    const family = await (await rpc({ jsonrpc: "2.0", id: 2, method: "tools/call", params: { name: "get_family", arguments: { familyId: parent.familyId } } }, { bearer: token })).json();
    const detail = JSON.parse(family.result.content[0].text);
    expect(JSON.stringify(detail)).not.toMatch(/"units"|"answers"/);
    expect(detail.children).toBeDefined();

    const support = await account("mcp-support@example.com");
    const sMint = await tokens.POST(req("/api/mcp/tokens/", "POST", { audience: "admin" }, { cookie: support.cookie }));
    expect(sMint.status).toBe(200);
    const sToken = (await sMint.json()).token as string;
    const sList = await (await rpc({ jsonrpc: "2.0", id: 3, method: "tools/list" }, { bearer: sToken })).json();
    expect(sList.result.tools.map((t: { name: string }) => t.name)).not.toContain("todo_list");
    const denied = await (await rpc({ jsonrpc: "2.0", id: 4, method: "tools/call", params: { name: "todo_list", arguments: {} } }, { bearer: sToken })).json();
    expect(denied.result.isError).toBe(true);
  });

  it("changes things only with a token an admin made for it, and logs each change", async () => {
    process.env.SUPPORT_EMAILS = "mcp-support@example.com";
    const admin = await account(ADMIN_EMAIL);
    await setFlag(admin.cookie, "mcp-admin", true);
    const mint = async (cookie: string, body: Record<string, unknown>) => tokens.POST(req("/api/mcp/tokens/", "POST", { audience: "admin", ...body }, { cookie }));
    const listNames = async (bearer: string) =>
      ((await (await rpc({ jsonrpc: "2.0", id: 1, method: "tools/list" }, { bearer })).json()).result.tools as { name: string }[]).map((t) => t.name);
    const callAs = async (bearer: string, name: string, args: Record<string, unknown>) =>
      (await (await rpc({ jsonrpc: "2.0", id: 2, method: "tools/call", params: { name, arguments: args } }, { bearer })).json()).result as { isError?: boolean; content: { text: string }[] };
    const reportsLeft = async (prompt: string) => Number((await dbm.query<{ n: number }>("SELECT COUNT(*) AS n FROM question_reports WHERE prompt = ?", [prompt]))[0].n);
    const report = (prompt: string) =>
      dbm.run("INSERT INTO question_reports (unit_key, prompt, reason, created_at) VALUES ('5/math/place-value', ?, 'wrong', ?)", [prompt, Date.now()]);
    await report("Fixed one");
    await report("Fixed one");
    await report("Still open");

    // Support can't make one, and an ordinary admin token stays read-only.
    const support = await account("mcp-support@example.com");
    expect((await mint(support.cookie, { canWrite: true })).status).toBe(403);
    const readOnly = (await (await mint(admin.cookie, {})).json()).token as string;
    expect(await listNames(readOnly)).not.toContain("clear_question_report");
    expect((await callAs(readOnly, "clear_question_report", { unitKey: "5/math/place-value", prompt: "Fixed one" })).isError).toBe(true);
    expect((await callAs(readOnly, "hide_todo_item", { key: "setup:social", days: 1 })).isError).toBe(true);
    expect(await reportsLeft("Fixed one")).toBe(2);

    const made = await (await mint(admin.cookie, { canWrite: true })).json();
    const token = made.token as string;
    expect(await listNames(token)).toEqual(expect.arrayContaining(["todo_list", "clear_question_report", "hide_todo_item"]));
    const { tokens: rows } = await (await tokens.GET(req("/api/mcp/tokens/?audience=admin", "GET", undefined, { cookie: admin.cookie }))).json();
    expect((rows as { canWrite: boolean }[]).filter((r) => r.canWrite)).toHaveLength(1);

    // Clearing one question leaves the others.
    expect((await callAs(token, "clear_question_report", { unitKey: "5/math/place-value" })).isError).toBe(true);
    expect((await callAs(token, "clear_question_report", { unitKey: "5/math/place-value", prompt: "Never reported" })).isError).toBe(true);
    expect(JSON.parse((await callAs(token, "clear_question_report", { unitKey: "5/math/place-value", prompt: "Fixed one" })).content[0].text)).toEqual({ removed: 2 });
    expect(await reportsLeft("Fixed one")).toBe(0);
    expect(await reportsLeft("Still open")).toBe(1);

    // Hiding a to-do item takes a real key and a sensible number of days.
    const keys = async () => (JSON.parse((await callAs(token, "todo_list", {})).content[0].text).items as { key: string }[]).map((i) => i.key);
    const key = (await keys()).find((k) => k.startsWith("reports:"))!;
    expect(key).toBeDefined();
    for (const days of [0, 366, 1.5, "7", undefined]) expect((await callAs(token, "hide_todo_item", { key, days })).isError).toBe(true);
    expect((await callAs(token, "hide_todo_item", { key: "reports:made-up", days: 7 })).isError).toBe(true);
    expect((await callAs(token, "hide_todo_item", { key, days: 7 })).isError).toBeUndefined();
    expect(await keys()).not.toContain(key);

    const log = await dbm.query<{ admin: string; action: string; target: string | null; detail: string | null }>("SELECT admin, action, target, detail FROM admin_audit WHERE action IN ('mcp.write-token', 'reports.clear', 'queue.snooze') ORDER BY id");
    expect(log.map((l) => [l.admin, l.action, l.target, l.detail ? JSON.parse(l.detail) : null])).toEqual([
      [ADMIN_EMAIL, "mcp.write-token", null, null],
      [ADMIN_EMAIL, "reports.clear", "5/math/place-value", { prompt: "Fixed one", removed: 2, via: "mcp" }],
      [ADMIN_EMAIL, "queue.snooze", key, { days: 7, via: "mcp" }],
    ]);

    // Taken off the admin list, the token stops working at once.
    process.env.ADMIN_EMAILS = "someone-else@example.com";
    expect((await rpc({ jsonrpc: "2.0", id: 9, method: "tools/list" }, { bearer: token })).status).toBe(401);
  });
});
