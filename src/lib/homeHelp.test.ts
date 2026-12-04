import { describe, expect, it } from "vitest";
import { HOME_TIPS } from "@/components/site/homeTips";
import { homeHelp, homeHelpHref } from "./homeHelp";

describe("Help at home for one child", () => {
  it("gives the child's own grade's tips for every core subject by default", () => {
    const sections = homeHelp({ grade: "3" });
    expect(sections.map((s) => s.subject)).toEqual(["math", "language", "science", "social"]);
    for (const s of sections) {
      expect(s.grade).toBe("3");
      expect(s.otherGrade).toBe(false);
      expect(s.tips).toBe(HOME_TIPS["3"][s.subject]);
      expect(s.tips.ideas).toHaveLength(3);
    }
  });

  it("leaves out a subject that is switched off, and ignores French and Spanish", () => {
    const sections = homeHelp({ grade: "5" }, { enabledSubjects: ["math", "science", "core-french", "spanish"] });
    expect(sections.map((s) => s.title)).toEqual(["Math", "Science"]);
  });

  it("shows every subject when no core subject is on, so the page is never empty", () => {
    expect(homeHelp({ grade: "k" }, { enabledSubjects: ["immersion"] })).toHaveLength(4);
  });

  it("uses the grade a subject is practised at", () => {
    const sections = homeHelp({ grade: "3" }, undefined, { math: "4" });
    const math = sections.find((s) => s.subject === "math")!;
    expect(math.grade).toBe("4");
    expect(math.otherGrade).toBe(true);
    expect(math.tips).toBe(HOME_TIPS["4"].math);
    expect(sections.find((s) => s.subject === "science")!.otherGrade).toBe(false);
  });

  it("links to a child's page", () => {
    expect(homeHelpHref("abc")).toBe("#/at-home/abc");
    expect(homeHelpHref()).toBe("#/at-home");
  });
});
