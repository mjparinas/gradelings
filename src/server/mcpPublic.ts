import "server-only";
import { coursesForGrade, getUnitRef, loadGrade, unitKey } from "@/content";
import { FRAMEWORKS } from "@/content/frameworks";
import { gradeFromSlug, gradeSlug, publicSubject } from "@/content/subjects";
import type { FrameworkId, GradeId, SubjectId } from "@/content/types";
import { tipsFor } from "@/components/site/helpAtHome";
import { gradeLabel } from "@/lib/gradeLabel";
import type { McpCallResult, McpTool } from "@/lib/mcp";
import { toolText } from "@/lib/mcp";
import { ALL_FAQS } from "@/app/help/faqs";

// Public curriculum tools. No sign-in, and nothing about any child.

function str(args: Record<string, unknown>, key: string): string {
  return typeof args[key] === "string" ? args[key].trim() : "";
}

function frameworkOf(raw: string) {
  if (!raw) return FRAMEWORKS.find((f) => f.id === "ca-bc") ?? FRAMEWORKS[0];
  return FRAMEWORKS.find((f) => f.id === raw || f.slug === raw);
}

function gradeOf(raw: string): GradeId | undefined {
  if (!raw) return undefined;
  return gradeFromSlug(raw) ?? (["pk", "k", "1", "2", "3", "4", "5", "6", "7", "8", "9"].includes(raw) ? (raw as GradeId) : undefined);
}

export const PUBLIC_TOOLS: McpTool[] = [
  { name: "list_frameworks", description: "Provinces and states this app teaches, with their grades. No child data.", inputSchema: { type: "object", properties: {}, additionalProperties: false } },
  {
    name: "list_units",
    description: "Units for one grade in one province or state. Spanish is left out while it is still behind a flag.",
    inputSchema: {
      type: "object",
      properties: { framework: { type: "string", description: "Framework id or slug, e.g. bc or ca-bc. Defaults to BC." }, grade: { type: "string", description: "Grade slug (grade-4, kindergarten, pre-k) or id (4, k, pk)." }, subject: { type: "string", description: "Optional subject id, e.g. math." } },
      required: ["grade"],
      additionalProperties: false,
    },
  },
  {
    name: "get_unit",
    description: "One unit: title, parent note and the learning standard for that province or state.",
    inputSchema: {
      type: "object",
      properties: { framework: { type: "string" }, grade: { type: "string" }, subject: { type: "string" }, unit: { type: "string", description: "Unit id, e.g. fractions." } },
      required: ["grade", "subject", "unit"],
      additionalProperties: false,
    },
  },
  {
    name: "report_card_guide",
    description: "How report cards work in that province or state. Practice levels in the app are not a report-card mark.",
    inputSchema: { type: "object", properties: { framework: { type: "string" } }, additionalProperties: false },
  },
  {
    name: "help_at_home",
    description: "Short ideas a grown-up can try at home for one grade. Ideas, not a report-card mark.",
    inputSchema: { type: "object", properties: { grade: { type: "string" } }, required: ["grade"], additionalProperties: false },
  },
  { name: "help_faqs", description: "Plain-language answers from the public help page.", inputSchema: { type: "object", properties: {}, additionalProperties: false } },
];

export async function callPublicTool(name: string, args: Record<string, unknown>): Promise<McpCallResult> {
  if (name === "list_frameworks") {
    return toolText({
      frameworks: FRAMEWORKS.map((f) => ({ id: f.id, slug: f.slug, name: f.name, region: f.region, country: f.country, curriculumName: f.curriculumName, grades: f.grades.map((g) => ({ id: g, slug: gradeSlug(g), label: gradeLabel(g, f.id) })) })),
    });
  }
  if (name === "list_units") {
    const fw = frameworkOf(str(args, "framework"));
    const grade = gradeOf(str(args, "grade"));
    if (!fw || !grade || !fw.grades.includes(grade)) return toolText("Pick a grade this province or state offers.", true);
    await loadGrade(grade, fw.id as FrameworkId);
    const subject = str(args, "subject");
    const courses = coursesForGrade(grade, fw.id as FrameworkId).filter((c) => publicSubject(c.subject) && (!subject || c.subject === subject));
    return toolText({
      framework: fw.id,
      grade,
      courses: courses.map((c) => ({ subject: c.subject, units: c.units.map((u) => ({ id: u.id, title: u.title, blurb: u.blurb })) })),
    });
  }
  if (name === "get_unit") {
    const fw = frameworkOf(str(args, "framework"));
    const grade = gradeOf(str(args, "grade"));
    const subject = str(args, "subject") as SubjectId;
    const unit = str(args, "unit");
    if (!fw || !grade || !subject || !unit) return toolText("Need grade, subject and unit.", true);
    if (!publicSubject(subject)) return toolText("That subject is not on the public pages.", true);
    await loadGrade(grade, fw.id as FrameworkId);
    const ref = getUnitRef(unitKey(grade, subject, unit), fw.id as FrameworkId);
    if (!ref || !ref.unit.standards[fw.id as FrameworkId]) return toolText("No such unit in that province or state.", true);
    return toolText({
      framework: fw.id,
      grade,
      subject,
      id: ref.unit.id,
      title: ref.unit.title,
      blurb: ref.unit.blurb,
      parentNote: ref.unit.parentNote,
      standard: ref.unit.standards[fw.id as FrameworkId],
      note: "This is the curriculum unit. It is not a report-card mark.",
    });
  }
  if (name === "report_card_guide") {
    const fw = frameworkOf(str(args, "framework"));
    if (!fw) return toolText("No such province or state.", true);
    const scheme = fw.scoringFor("4");
    return toolText({
      framework: fw.id,
      title: fw.reportCard.title,
      intro: fw.reportCard.intro,
      facts: fw.reportCard.facts,
      levels: scheme.levels.map((l) => ({ label: l.label, description: l.description, atHome: l.atHome })),
      practiceNote: "Levels in the app reflect practice. They are not a report-card mark; the teacher decides proficiency.",
    });
  }
  if (name === "help_at_home") {
    const grade = gradeOf(str(args, "grade"));
    if (!grade) return toolText("Pick a grade from Pre-K to Grade 9.", true);
    return toolText({ grade, sections: tipsFor(grade), note: "Ideas to try at home, not a report-card mark." });
  }
  if (name === "help_faqs") return toolText({ faqs: ALL_FAQS.slice(0, 40) });
  return toolText(`Unknown tool: ${name}`, true);
}
