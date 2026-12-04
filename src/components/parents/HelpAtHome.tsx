"use client";

import { gradeLabel } from "@/lib/gradeLabel";
import { homeHelp, homeHelpHref } from "@/lib/homeHelp";
import { useSay } from "@/lib/say";
import { useChildSettings, useSubjectGrades } from "@/lib/store";
import { ChildTabs, NoChildren, PageTitle, Panel, useChild } from "./common";

/** The footer link to the tips. */
export function HelpAtHomeLink() {
  return (
    <a href={homeHelpHref()} className="text-sm font-semibold text-ink-soft underline">
      Help at home
    </a>
  );
}

/**
 * `#/at-home/{child}`: quick ideas for a grown-up, by subject, for the grade the child practises each subject at
 * (src/lib/homeHelp.ts). The same tips as the public Help at home pages, in the family's own spelling.
 */
export function HelpAtHomePage({ childId }: { childId?: string }) {
  const child = useChild(childId);
  const settings = useChildSettings(child?.id ?? null);
  const subjectGrades = useSubjectGrades(child?.id ?? null);
  const say = useSay();
  if (!child) return <NoChildren />;
  const sections = homeHelp(child, settings, subjectGrades);
  return (
    <div className="flex flex-col gap-5">
      <PageTitle title="Help at home" sub={say(`Quick ideas to try with ${child.name}: a few minutes each, with nothing to buy. Pick one and keep it light.`)} />
      <ChildTabs base="at-home" current={child} />
      {sections.map((s) => (
        <Panel key={s.subject} title={s.title}>
          {s.otherGrade && (
            <p className="mb-2 text-sm text-ink-soft">
              {say(`${gradeLabel(s.grade, child.framework)} ideas, the level ${child.name} practises at.`)}
            </p>
          )}
          <p className="font-read text-ink-soft">
            <span className="font-semibold">Usually working on:</span> {say(s.tips.focus)}
          </p>
          <ul className="mt-3 flex flex-col gap-3">
            {s.tips.ideas.map((idea) => (
              <li key={idea.title} className="rounded-xl bg-paper p-3">
                <h3 className="font-bold">{say(idea.title)}</h3>
                <p className="font-read">{say(idea.text)}</p>
              </li>
            ))}
          </ul>
        </Panel>
      ))}
      <p className="font-read text-sm text-ink-soft">Ideas for a few minutes together, not a report-card mark.</p>
    </div>
  );
}
