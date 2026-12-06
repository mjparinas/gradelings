import type { GradeId } from "@/content/types";
import { HOME_TIPS, TIP_SUBJECTS, type SubjectTips, type TipSubject } from "@/components/site/homeTips";
import type { ChildSettings, Profile } from "./model";
import type { SubjectGrades } from "@/content";

// "Help at home" inside the parent area (`#/at-home/{child}`): the public pages' tips (src/components/site/homeTips.ts)
// chosen for one child. Each subject the child has switched on gets the tips of the grade they practise it at, so a
// child doing Grade 4 math in Grade 3 gets Grade 4 math ideas. Nothing is stored; ideas, not a report-card mark.

export const HOME_HELP_TITLE: Record<TipSubject, string> = {
  math: "Math",
  language: "Reading and writing",
  science: "Science",
  social: "Social studies",
};

export interface HomeHelpSection {
  subject: TipSubject;
  title: string;
  /** The grade these ideas are written for. */
  grade: GradeId;
  /** True when the child practises this subject at a grade other than their own. */
  otherGrade: boolean;
  tips: SubjectTips;
}

/**
 * The tips for one child, a section per core subject that is switched on (every subject when none is, so the page is
 * never empty).
 */
export function homeHelp(
  profile: Pick<Profile, "grade">,
  settings?: Pick<ChildSettings, "enabledSubjects">,
  subjectGrades: SubjectGrades = {},
): HomeHelpSection[] {
  const on = TIP_SUBJECTS.filter((s) => !settings || settings.enabledSubjects.includes(s));
  return (on.length ? on : TIP_SUBJECTS).map((subject) => {
    const grade = subjectGrades[subject] ?? profile.grade;
    return { subject, title: HOME_HELP_TITLE[subject], grade, otherGrade: grade !== profile.grade, tips: HOME_TIPS[grade][subject] };
  });
}

export const homeHelpHref = (childId?: string): string => (childId ? `#/at-home/${childId}` : "#/at-home");
