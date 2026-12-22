import "server-only";
import { consentNeeded } from "@/lib/coppa";
import { homeHelp } from "@/lib/homeHelp";
import { recentHelp } from "@/lib/helpAsks";
import { childHomework } from "@/lib/homework";
import type { McpCallResult, McpTool } from "@/lib/mcp";
import { toolText } from "@/lib/mcp";
import { canUse } from "@/lib/plan";
import { levelInfo, unitLevel } from "@/lib/proficiency";
import { query } from "./db";
import { familyClasswork } from "./classroom";
import { getFamilyRow, toFamilyInfo } from "./family";
import { isFlagOn } from "./flags";
import { familyProfileIds, loadChildData } from "./reportData";

// Parent MCP: the same reports a parent already sees, read-only, and always labelled as practice.

const PRACTICE = "These numbers reflect practice in the app. They are not a report-card mark; the teacher decides proficiency.";

export const PARENT_TOOLS: McpTool[] = [
  { name: "list_children", description: "The children on this family account: first name, grade and curriculum.", inputSchema: { type: "object", properties: {}, additionalProperties: false } },
  {
    name: "child_summary",
    description: "A child's practice summary for 7 or 14 days (30 or 90 days need full reports). Practice, not a report-card mark.",
    inputSchema: { type: "object", properties: { childId: { type: "string" }, days: { type: "number", description: "7, 14, 30 or 90. Default 7." } }, required: ["childId"], additionalProperties: false },
  },
  {
    name: "child_units",
    description: "Each started unit's practice level. Full unit tables need full reports. Practice, not a report-card mark.",
    inputSchema: { type: "object", properties: { childId: { type: "string" }, days: { type: "number" } }, required: ["childId"], additionalProperties: false },
  },
  { name: "child_homework", description: "Current homework a teacher assigned this child, with due dates and whether it is done. Practice, not a mark.", inputSchema: { type: "object", properties: { childId: { type: "string" } }, required: ["childId"], additionalProperties: false } },
  { name: "child_help_asks", description: "Units this child asked a grown-up to help with in the last two weeks.", inputSchema: { type: "object", properties: { childId: { type: "string" } }, required: ["childId"], additionalProperties: false } },
  { name: "help_at_home", description: "Ideas to try at home for this child, by subject. Ideas, not a report-card mark.", inputSchema: { type: "object", properties: { childId: { type: "string" } }, required: ["childId"], additionalProperties: false } },
];

async function gate(familyId: string, email: string, verified: boolean): Promise<McpCallResult | null> {
  const row = await getFamilyRow(familyId);
  if (!row) return toolText("This account is gone.", true);
  const family = toFamilyInfo(row, email, verified);
  if (consentNeeded(family)) return toolText("A US family needs a parent's consent in the Parent area before children's information can be read here.", true);
  return null;
}

async function fullReports(familyId: string, email: string, verified: boolean): Promise<boolean> {
  const row = await getFamilyRow(familyId);
  if (!row) return false;
  const on = await isFlagOn("members-reports", familyId);
  return !on || canUse(toFamilyInfo(row, email, verified), "fullReports");
}

function childId(args: Record<string, unknown>): string {
  return typeof args.childId === "string" ? args.childId : "";
}

export async function callParentTool(familyId: string, email: string, verified: boolean, name: string, args: Record<string, unknown>): Promise<McpCallResult> {
  const blocked = await gate(familyId, email, verified);
  if (blocked) return blocked;
  if (name === "list_children") {
    const ids = await familyProfileIds(familyId);
    const children = [];
    for (const id of ids) {
      const row = (await query<{ data: string }>("SELECT data FROM profiles WHERE id = ? AND family_id = ?", [id, familyId]))[0];
      if (!row) continue;
      const p = JSON.parse(row.data) as { name?: string; grade?: string; framework?: string };
      children.push({ id, name: p.name || "Child", grade: p.grade, framework: p.framework });
    }
    return toolText({ children, note: PRACTICE });
  }
  const id = childId(args);
  if (!id) return toolText("Need childId from list_children.", true);
  const owns = (await familyProfileIds(familyId)).includes(id);
  if (!owns) return toolText("No such child on this account.", true);

  if (name === "child_summary" || name === "child_units") {
    const daysIn = Number(args.days ?? 7);
    const days = [7, 14, 30, 90].includes(daysIn) ? daysIn : 7;
    const full = await fullReports(familyId, email, verified);
    if ((name === "child_units" || days > 14) && !full) return toolText("The full unit table and 30- and 90-day reports are part of the family plan. Use 7 or 14 days for the summary.", true);
    const data = await loadChildData(familyId, id, days);
    if (!data) return toolText("No such child on this account.", true);
    if (name === "child_summary") {
      return toolText({
        child: { id, name: data.profile.name, grade: data.profile.grade, framework: data.profile.framework },
        days,
        totals: data.report.totals,
        strengths: data.report.strengths.map((u) => ({ title: u.ref.unit.title, subject: u.ref.course.subject, level: levelInfo(data.profile.framework, data.profile.grade, u.level)?.label ?? null, attempts: u.attempts })),
        worthPractising: data.report.needs.map((u) => ({ title: u.ref.unit.title, subject: u.ref.course.subject, level: levelInfo(data.profile.framework, data.profile.grade, u.level)?.label ?? null, attempts: u.attempts })),
        trophies: data.report.trophies.length,
        note: PRACTICE,
      });
    }
    return toolText({
      child: { id, name: data.profile.name },
      days,
      units: data.report.units
        .filter((u) => u.attempts > 0)
        .map((u) => ({
          key: `${u.ref.course.grade}/${u.ref.course.subject}/${u.ref.unit.id}`,
          title: u.ref.unit.title,
          subject: u.ref.course.subject,
          level: levelInfo(data.profile.framework, data.profile.grade, u.level)?.label ?? "Not started",
          attempts: u.attempts,
          accuracy: u.accuracy,
        })),
      note: PRACTICE,
    });
  }
  if (name === "child_homework") {
    const data = await loadChildData(familyId, id, 14);
    if (!data) return toolText("No such child on this account.", true);
    const classwork = await familyClasswork(familyId);
    const homework = childHomework(classwork, id, data.events, (key) => unitLevel(data.derived.units[key]), Date.now());
    return toolText({ homework, note: PRACTICE });
  }
  if (name === "child_help_asks") {
    const data = await loadChildData(familyId, id, 14);
    if (!data) return toolText("No such child on this account.", true);
    return toolText({ asks: recentHelp(data.events, id, Date.now(), data.profile.resetAt ?? 0), note: PRACTICE });
  }
  if (name === "help_at_home") {
    const data = await loadChildData(familyId, id, 7);
    if (!data) return toolText("No such child on this account.", true);
    return toolText({ child: data.profile.name, sections: homeHelp(data.profile, data.settings), note: "Ideas to try at home, not a report-card mark." });
  }
  return toolText(`Unknown tool: ${name}`, true);
}
