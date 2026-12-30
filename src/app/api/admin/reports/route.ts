import { ADMIN_BODY_LIMIT, error, json, readJson } from "@/server/auth";
import { requireAdmin } from "@/server/admin";
import { query } from "@/server/db";
import { clearQuestionReports } from "@/server/questionReports";
import { cleanReportDetails } from "@/lib/questionReport";

/**
 * "Report a problem" submissions from the kids' app, grouped by question, most reported first, with
 * every curriculum it was reported in and what was on screen in the latest report (SQLite takes the
 * bare `details` column from the row that holds MAX(created_at)).
 */
export async function GET(req: Request) {
  const gate = await requireAdmin(req);
  if ("response" in gate) return gate.response;
  const rows = await query<{ unit_key: string; prompt: string; reason: string; n: number; latest: number; frameworks: string | null; details: string | null }>(
    `SELECT unit_key, prompt, reason, COUNT(*) AS n, MAX(created_at) AS latest, GROUP_CONCAT(DISTINCT framework) AS frameworks, details
     FROM question_reports GROUP BY unit_key, prompt, reason ORDER BY n DESC, latest DESC LIMIT 200`,
  );
  return json({
    reports: rows.map((r) => ({
      unitKey: r.unit_key,
      prompt: r.prompt,
      reason: r.reason,
      count: Number(r.n),
      latest: Number(r.latest),
      frameworks: r.frameworks ? r.frameworks.split(",") : [],
      details: r.details ? (cleanReportDetails(JSON.parse(r.details)) ?? null) : null,
    })),
  });
}

/** Clears the reports about one question once it is fixed or checked: `{ unitKey, prompt }`. */
export async function DELETE(req: Request) {
  const gate = await requireAdmin(req);
  if ("response" in gate) return gate.response;
  const body = (await readJson(req, ADMIN_BODY_LIMIT)) as { unitKey?: unknown; prompt?: unknown } | null;
  if (typeof body?.unitKey !== "string" || typeof body.prompt !== "string") return error(400, "Say which question.");
  const removed = await clearQuestionReports(gate.admin.email, body.unitKey, body.prompt);
  return json({ ok: true, removed });
}
