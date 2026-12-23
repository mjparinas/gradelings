import "server-only";
import { loadGrade, parseUnitKey } from "@/content";
import { classInsights } from "@/lib/classroom";
import type { McpCallResult, McpTool } from "@/lib/mcp";
import { toolText } from "@/lib/mcp";
import { query } from "./db";
import { assignmentKeys, classProgressAndMisses, teachingClass } from "./classroom";
import { isFlagOn } from "./flags";

// Teacher MCP: the class view a teacher already sees. Join codes, login codes and invitations stay out.

const PRACTICE = "These numbers reflect practice on the units you assigned. They are not a report-card mark.";

export const TEACHER_TOOLS: McpTool[] = [
  { name: "list_classes", description: "This teacher's open classes: name, grade, curriculum and student count. No join or login codes.", inputSchema: { type: "object", properties: {}, additionalProperties: false } },
  {
    name: "class_summary",
    description: "A class's assigned units, first names, and each student's level and first-try accuracy on those units. Practice, not a report-card mark.",
    inputSchema: { type: "object", properties: { classId: { type: "string" } }, required: ["classId"], additionalProperties: false },
  },
];

export async function callTeacherTool(parentId: string, familyId: string, name: string, args: Record<string, unknown>): Promise<McpCallResult> {
  if (name === "list_classes") {
    const rows = await query<{ id: string; name: string; grade: string; grade2: string | null; framework: string; students: number }>(
      `SELECT c.id, c.name, c.grade, c.grade2, c.framework, (SELECT COUNT(*) FROM class_members m WHERE m.class_id = c.id) AS students
       FROM classes c WHERE c.closed_at IS NULL AND (c.owner_parent_id = ? OR c.id IN (SELECT class_id FROM class_teachers WHERE parent_id = ?)) ORDER BY c.created_at`,
      [parentId, parentId],
    );
    return toolText({
      classes: rows.map((r) => ({ id: r.id, name: r.name, grade: r.grade, grade2: r.grade2, framework: r.framework, students: Number(r.students) })),
      note: PRACTICE,
    });
  }
  if (name === "class_summary") {
    const classId = typeof args.classId === "string" ? args.classId : "";
    const found = classId ? await teachingClass(classId, parentId) : undefined;
    if (!found) return toolText("No such class.", true);
    const { cls } = found;
    await loadGrade(cls.grade, cls.framework);
    if (cls.grade2) await loadGrade(cls.grade2, cls.framework);
    const progress = await classProgressAndMisses(cls.id);
    const assignments = await assignmentKeys(cls.id);
    const insights = classInsights(progress.students, assignments, (key) => parseUnitKey(key)?.unitId ?? key);
    const slipsOn = await isFlagOn("common-slips", familyId);
    const missed = slipsOn ? progress.missed : Object.fromEntries(Object.entries(progress.missed).map(([k, list]) => [k, list.map((m) => ({ q: m.q, missed: m.missed, tried: m.tried }))]));
    return toolText({
      class: { id: cls.id, name: cls.name, grade: cls.grade, grade2: cls.grade2, framework: cls.framework },
      assignments,
      students: progress.students.map((s) => ({
        profileId: s.profileId,
        name: s.name,
        avatar: s.avatar,
        grade: s.grade,
        lastActive: s.lastActive,
        units: s.units.filter((u) => u.assigned !== false).map((u) => ({ key: u.key, level: u.level, attempts: u.attempts, accuracy: u.accuracy, done: u.done })),
      })),
      insights: { focusUnits: insights.focusUnits, checkIn: insights.checkIn, celebrate: insights.celebrate },
      missed,
      note: PRACTICE,
    });
  }
  return toolText(`Unknown tool: ${name}`, true);
}
