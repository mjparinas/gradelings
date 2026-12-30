import "server-only";
import { FUNNEL_PERIODS, type FunnelPeriod } from "@/lib/funnel";
import type { McpCallResult, McpTool } from "@/lib/mcp";
import { toolText } from "@/lib/mcp";
import { FLAGS, flagDef } from "@/lib/flags";
import type { FamilyInfo } from "@/lib/model";
import { hasPaidPlan, isPremium, trialDaysLeft } from "@/lib/plan";
import { audit, type StaffRole } from "./admin";
import { funnel, funnelByPath } from "./adminFunnel";
import { insight, INSIGHT_PARTS, isInsightPart } from "./adminInsights";
import { hideQueueItem, queueItems } from "./adminQueue";
import { listCodes } from "./codes";
import { query } from "./db";
import { flagsFor } from "./flags";
import { clearQuestionReports } from "./questionReports";
import { systemReport } from "./systemHealth";
import { cleanReportDetails } from "@/lib/questionReport";

// Admin MCP reads, and never returns children's answers, units or results. Support tokens see only family lookups.
// A token an admin made for it can also make the few small changes in ADMIN_WRITE_TOOLS, each written to the change log.
// Never add money, deletes, access, email, flags, codes or maintenance here: those need the panel's typed confirmations,
// and an assistant reads text strangers wrote (email subjects, reports) that could try to talk it into one.

const DAY = 86_400_000;

export const SUPPORT_TOOLS: McpTool[] = [
  { name: "list_families", description: "Newest 50 parent and teacher accounts, or a search by email or family id. No child results.", inputSchema: { type: "object", properties: { q: { type: "string" }, type: { type: "string", description: "parent or teacher" } }, additionalProperties: false } },
  { name: "get_family", description: "One family's plan, adults, and each child's first name, grade, region and practice counts. Never answers or units.", inputSchema: { type: "object", properties: { familyId: { type: "string" } }, required: ["familyId"], additionalProperties: false } },
];

export const ADMIN_TOOLS: McpTool[] = [
  ...SUPPORT_TOOLS,
  { name: "todo_list", description: "The admin to-do list.", inputSchema: { type: "object", properties: {}, additionalProperties: false } },
  { name: "sign_up_funnel", description: "How far families who signed up in 30, 90 or 365 days got.", inputSchema: { type: "object", properties: { days: { type: "number" } }, additionalProperties: false } },
  { name: "insights", description: "One insights part: trial, revenue, engagement, teachers, content, sources, paywall or apps.", inputSchema: { type: "object", properties: { part: { type: "string" } }, required: ["part"], additionalProperties: false } },
  { name: "question_reports", description: "Reported questions, grouped, with no child identity.", inputSchema: { type: "object", properties: {}, additionalProperties: false } },
  { name: "list_codes", description: "Redeem codes.", inputSchema: { type: "object", properties: {}, additionalProperties: false } },
  { name: "system_health", description: "System checks: database, deploys, email and the rest. No secrets.", inputSchema: { type: "object", properties: {}, additionalProperties: false } },
];

export const ADMIN_WRITE_TOOLS: McpTool[] = [
  {
    name: "clear_question_report",
    description: "Clears every report about one question once it is fixed or checked. Can't be undone. Pass unitKey and prompt exactly as question_reports gives them.",
    inputSchema: { type: "object", properties: { unitKey: { type: "string" }, prompt: { type: "string" } }, required: ["unitKey", "prompt"], additionalProperties: false },
    annotations: { readOnlyHint: false, destructiveHint: true, idempotentHint: true },
  },
  {
    name: "hide_todo_item",
    description: "Snoozes one to-do item for 1 to 365 days, or dismisses it with days null. Pass the key todo_list gives.",
    inputSchema: { type: "object", properties: { key: { type: "string" }, days: { type: ["integer", "null"], minimum: 1, maximum: 365 } }, required: ["key", "days"], additionalProperties: false },
    annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: true },
  },
];

export function toolsForStaff(role: StaffRole, canWrite = false): McpTool[] {
  if (role === "support") return SUPPORT_TOOLS;
  return canWrite ? [...ADMIN_TOOLS, ...ADMIN_WRITE_TOOLS] : ADMIN_TOOLS;
}

async function callWriteTool(email: string, name: string, args: Record<string, unknown>): Promise<McpCallResult> {
  if (name === "clear_question_report") {
    if (typeof args.unitKey !== "string" || typeof args.prompt !== "string" || !args.unitKey || !args.prompt) return toolText("Say which question: unitKey and prompt.", true);
    const [found] = await query<{ n: number }>("SELECT COUNT(*) AS n FROM question_reports WHERE unit_key = ? AND prompt = ?", [args.unitKey, args.prompt]);
    if (!Number(found?.n)) return toolText("No report matches that unitKey and prompt.", true);
    return toolText({ removed: await clearQuestionReports(email, args.unitKey, args.prompt, "mcp") });
  }
  const { key, days } = args;
  if (typeof key !== "string" || !(days === null || (typeof days === "number" && Number.isInteger(days) && days >= 1 && days <= 365))) return toolText("Need a key, and days from 1 to 365 or null.", true);
  if (!(await queueItems()).some((i) => i.key === key)) return toolText("No to-do item has that key.", true);
  await hideQueueItem(key, days);
  await audit(email, days === null ? "queue.dismiss" : "queue.snooze", key, { ...(days === null ? {} : { days }), via: "mcp" });
  return toolText({ ok: true });
}

async function listFamilies(qRaw: unknown, typeRaw: unknown) {
  const q = typeof qRaw === "string" ? qRaw.trim().toLowerCase().slice(0, 200) : "";
  const like = `%${q.replace(/[\\%_]/g, (c) => `\\${c}`)}%`;
  const type = typeRaw === "teacher" || typeRaw === "parent" ? typeRaw : "";
  const typeSql = type ? "AND p.account_type = ?" : "";
  const rows = await query<{ family_id: string; email: string; account_type: string; created_at: number; plan: string; last_login_at: number | null; last_practice: number | null }>(
    `SELECT p.family_id, p.email, p.account_type, p.created_at, f.plan, p.last_login_at,
       (SELECT MAX(e.t) FROM events e WHERE e.family_id = p.family_id) AS last_practice
     FROM parents p JOIN families f ON f.id = p.family_id
     WHERE p.role != 'student' AND (? = '' OR p.email LIKE ? ESCAPE '\\' OR p.family_id = ?) ${typeSql}
     ORDER BY p.created_at DESC LIMIT 50`,
    type ? [q, like, q, type] : [q, like, q],
  );
  return rows.map((r) => ({
    familyId: r.family_id,
    email: r.email,
    accountType: r.account_type === "teacher" ? "teacher" : "parent",
    createdAt: Number(r.created_at),
    plan: r.plan,
    lastLogin: r.last_login_at == null ? null : Number(r.last_login_at),
    lastPractice: r.last_practice == null ? null : Number(r.last_practice),
  }));
}

async function familySnapshot(id: string) {
  const family = (await query<Record<string, unknown>>("SELECT * FROM families WHERE id = ?", [id]))[0];
  if (!family) return null;
  const parents = await query<{ id: string; email: string; role: string; account_type: string; email_verified_at: number | null; created_at: number }>(
    "SELECT id, email, role, account_type, email_verified_at, created_at FROM parents WHERE family_id = ? ORDER BY created_at",
    [id],
  );
  if (!parents.length || parents.some((p) => p.role === "student")) return null;
  const profiles = await query<{ id: string; data: string }>("SELECT id, data FROM profiles WHERE family_id = ?", [id]);
  const now = Date.now();
  const stats = await query<{ profile_id: string; n: number; last: number | null; answers7: number; days30: number }>(
    `SELECT profile_id, COUNT(*) AS n, MAX(t) AS last,
       SUM(CASE WHEN t >= ? AND json_extract(data, '$.type') = 'answer' THEN 1 ELSE 0 END) AS answers7,
       COUNT(DISTINCT CASE WHEN t >= ? THEN t / ${DAY} END) AS days30
     FROM events WHERE family_id = ? GROUP BY profile_id`,
    [now - 7 * DAY, now - 30 * DAY, id],
  );
  const statsBy = new Map(stats.map((s) => [s.profile_id, s]));
  const kids = profiles.flatMap((p) => {
    try {
      const d = JSON.parse(p.data) as { name?: string; grade?: string; framework?: string; deleted?: boolean; createdAt?: number };
      return d.deleted ? [] : [{ id: p.id, name: String(d.name ?? "").slice(0, 60), createdAt: Number(d.createdAt ?? 0), grade: String(d.grade ?? ""), framework: String(d.framework ?? "") }];
    } catch {
      return [];
    }
  });
  kids.sort((a, b) => a.createdAt - b.createdAt);
  const flagValues = await flagsFor(id, null);
  const n = (v: unknown) => (v == null ? null : Number(v));
  const info: FamilyInfo = {
    plan: String(family.plan) as FamilyInfo["plan"],
    trialEndsAt: Number(family.trial_ends_at),
    accessUntil: n(family.access_until),
    subscription: family.subscription_status ? { status: String(family.subscription_status) } : undefined,
    updatedAt: 0,
  };
  return {
    family: {
      id,
      createdAt: Number(family.created_at),
      plan: String(family.plan),
      trialEndsAt: Number(family.trial_ends_at),
      accessUntil: n(family.access_until),
      country: String(family.country ?? "CA"),
      consentAt: n(family.consent_at),
      subscriptionStatus: family.subscription_status ?? null,
    },
    parents: parents.map((p) => ({ email: p.email, accountType: p.account_type === "teacher" ? "teacher" : "parent", verified: p.email_verified_at != null, createdAt: Number(p.created_at) })),
    children: kids.map((k, i) => {
      const s = statsBy.get(k.id);
      return { label: k.name || `Child ${i + 1}`, id: k.id, grade: k.grade, framework: k.framework, events: Number(s?.n ?? 0), lastActive: s?.last == null ? null : Number(s.last), answers7: Number(s?.answers7 ?? 0), daysPractised30: Number(s?.days30 ?? 0) };
    }),
    sees: { premium: isPremium(info), paid: hasPaidPlan(info), trialDaysLeft: trialDaysLeft(info), flags: FLAGS.filter((f) => flagValues[f.key] && flagDef(f.key)).map((f) => f.key) },
  };
}

export async function callAdminTool(role: StaffRole, staffEmail: string, name: string, args: Record<string, unknown>, canWrite = false): Promise<McpCallResult> {
  if (name === "list_families") return toolText({ users: await listFamilies(args.q, args.type) });
  if (name === "get_family") {
    const id = typeof args.familyId === "string" ? args.familyId : "";
    const detail = id ? await familySnapshot(id) : null;
    if (!detail) return toolText("No such family.", true);
    if (role === "support") await audit(staffEmail, "user.view", id);
    return toolText(detail);
  }
  if (role !== "admin") return toolText("Support tokens can only look families up.", true);
  if (ADMIN_WRITE_TOOLS.some((t) => t.name === name)) return canWrite ? callWriteTool(staffEmail, name, args) : toolText("This token is read-only.", true);
  if (name === "todo_list") return toolText({ items: await queueItems() });
  if (name === "sign_up_funnel") {
    const days = Number(args.days ?? 90);
    if (!FUNNEL_PERIODS.includes(days as FunnelPeriod)) return toolText("Pick 30, 90 or 365 days.", true);
    return toolText({ days, steps: await funnel(days), paths: await funnelByPath(days) });
  }
  if (name === "insights") {
    const part = typeof args.part === "string" ? args.part : "";
    if (!isInsightPart(part)) return toolText(`Pick ${INSIGHT_PARTS.join(", ")}.`, true);
    return toolText(await insight(part));
  }
  if (name === "question_reports") {
    const rows = await query<{ unit_key: string; prompt: string; reason: string; n: number; latest: number; frameworks: string | null; details: string | null }>(
      `SELECT unit_key, prompt, reason, COUNT(*) AS n, MAX(created_at) AS latest, GROUP_CONCAT(DISTINCT framework) AS frameworks, details
       FROM question_reports GROUP BY unit_key, prompt, reason ORDER BY n DESC, latest DESC LIMIT 200`,
    );
    return toolText({
      reports: rows.map((r) => ({ unitKey: r.unit_key, prompt: r.prompt, reason: r.reason, count: Number(r.n), latest: Number(r.latest), frameworks: r.frameworks ? r.frameworks.split(",") : [], details: r.details ? (cleanReportDetails(JSON.parse(r.details)) ?? null) : null })),
    });
  }
  if (name === "list_codes") {
    const codes = await listCodes();
    return toolText({ codes: codes.map((c) => ({ code: c.code, kind: c.kind, days: c.days, percentOff: c.percent_off, uses: c.uses, maxUses: c.max_uses, expiresAt: c.expires_at, disabled: c.disabled_at != null })) });
  }
  if (name === "system_health") {
    const report = await systemReport();
    return toolText({
      checkedAt: report.checkedAt,
      checks: report.checks.map((c) => ({ id: c.id, title: c.title, state: c.state, summary: c.summary })),
      statusPages: report.statusPages.map((p) => ({ name: p.name, state: p.state, description: p.description })),
    });
  }
  return toolText(`Unknown tool: ${name}`, true);
}
