"use client";

import { getSubjectMeta } from "@/content/subjects";
import { gradeLabel } from "@/lib/gradeLabel";
import { getFramework } from "@/content/frameworks";
import { dayKey, type Profile } from "@/lib/model";
import { parentHighlight } from "@/lib/parentHighlight";
import { homeHelpHref } from "@/lib/homeHelp";
import { levelInfo, subjectSummaries } from "@/lib/proficiency";
import { nextUp } from "@/lib/nextup";
import { practiceUnitRefs, getUnitRef } from "@/content";
import { useFlag } from "@/lib/remoteFlags";
import { useLocale, useSay } from "@/lib/say";
import { useDerived, useProfiles, useStore, useSubjectGrades } from "@/lib/store";
import { useNow } from "@/lib/useNow";
import { FeedbackCard } from "./FeedbackCard";
import { FamilyGoal } from "./FamilyGoal";
import { FocusUnit } from "./FocusUnit";
import { GoalPlanCard } from "./GoalPlanCard";
import { HelpAsks } from "./HelpAsks";
import { RecentProblems } from "./RecentProblems";
import { VideoHelpCard } from "./VideoHelpCard";
import { Homework } from "./Homework";
import { InstallNudge } from "./InstallNudge";
import { Milestones } from "./Milestones";
import { RewardGoal } from "./RewardGoal";
import { SchoolYearCards } from "./SchoolYear";
import { YearReviewCard } from "./YearReview";
import { ShareGradelings } from "./ShareGradelings";
import { WhatsNewCard } from "./WhatsNew";
import { TogetherPanel } from "./TogetherPanel";
import { Week1Rhythm } from "./Week1Rhythm";
import { Avatar, NoChildren, PageTitle, Panel } from "./common";

function ChildCard({ p }: { p: Profile }) {
  const d = useDerived(p.id);
  const scheme = getFramework(p.framework).scoringFor(p.grade);
  const now = useNow();
  const say = useSay();
  const locale = useLocale();
  const week = Array.from({ length: 7 }, (_, i) => d.days[dayKey(now - i * 86_400_000)]);
  const minutes = Math.round(week.reduce((s, x) => s + (x?.learnSeconds ?? 0), 0) / 60);
  const answers = week.reduce((s, x) => s + (x?.answers ?? 0), 0);
  const correct = week.reduce((s, x) => s + (x?.correct ?? 0), 0);
  const subjectGrades = useSubjectGrades(p.id);
  const highlightOn = useFlag("parent-highlight");
  const nextKey = nextUp(d, practiceUnitRefs(p.grade, p.framework, subjectGrades).map((r) => r.key));
  const nextRef = nextKey ? getUnitRef(nextKey.key, p.framework) : undefined;
  const nextLevel = nextKey ? levelInfo(p.framework, p.grade, nextKey.level) : undefined;
  const highlight = parentHighlight({
    name: p.name,
    week,
    everPractised: d.totals.answers > 0,
    next: nextKey && nextRef && nextLevel ? { title: nextRef.unit.title, questions: nextKey.questions, levelLabel: nextLevel.label } : undefined,
  });
  const lastActive = Math.max(0, ...Object.values(d.units).map((u) => u.lastT));
  return (
    <Panel>
      <div className="flex items-center gap-3">
        <Avatar p={p} size={56} />
        <div className="flex-1">
          <p className="text-xl font-bold">{p.name}</p>
          <p className="text-sm text-ink-soft">
            {gradeLabel(p.grade, p.framework)} · Level {d.level} · 🔥 {d.streak.current}-day streak
          </p>
        </div>
        <a href={`#/reports/${p.id}`} className="rounded-xl bg-[#253047] px-3 py-2 text-sm font-bold text-white">
          Full report →
        </a>
      </div>
      {highlightOn && (
        <div className="mt-4 rounded-xl bg-[#fff8e6] p-3">
          <p className="font-read font-bold">
            <span aria-hidden="true">{highlight.icon} </span>
            {say(highlight.headline)}
          </p>
          {highlight.detail && <p className="mt-1 text-sm text-ink-soft">{say(highlight.detail)}</p>}
          <p className="mt-1 text-sm">💡 {say(highlight.tip)}</p>
        </div>
      )}
      <dl className="mt-4 grid grid-cols-3 gap-3 text-center">
        <div className="rounded-xl bg-paper p-3">
          <dt className="text-xs font-semibold text-ink-soft">This week</dt>
          <dd className="text-2xl font-bold">{minutes} min</dd>
        </div>
        <div className="rounded-xl bg-paper p-3">
          <dt className="text-xs font-semibold text-ink-soft">Questions</dt>
          <dd className="text-2xl font-bold">{answers}</dd>
        </div>
        <div className="rounded-xl bg-paper p-3">
          <dt className="text-xs font-semibold text-ink-soft">First-try right</dt>
          <dd className="text-2xl font-bold">{answers ? `${Math.round((correct / answers) * 100)}%` : "–"}</dd>
        </div>
      </dl>
      <Week1Rhythm p={p} />
      <Homework p={p} />
      <details className="group mt-4 rounded-xl border-2 border-line">
        <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-4 font-semibold">
          🤝 Ways to help (optional)
          <span aria-hidden="true" className="transition-transform group-open:rotate-180">
            ▾
          </span>
        </summary>
        <div className="px-4 pb-4">
          <FamilyGoal p={p} />
          <FocusUnit p={p} />
          <GoalPlanCard p={p} />
          <RewardGoal p={p} />
          <a href={homeHelpHref(p.id)} className="mt-4 flex min-h-11 items-center font-semibold underline">
            💡 Quick ideas to try at home with {p.name}
          </a>
        </div>
      </details>
      <HelpAsks p={p} />
      <RecentProblems p={p} />
      <VideoHelpCard p={p} />
      <ul className="mt-4 flex flex-col gap-2">
        {subjectSummaries(d, p.grade, p.framework).map((s) => {
          const level = scheme.levels[s.level];
          return (
            <li key={s.subject} className="flex items-center justify-between gap-2 text-sm">
              <span className="font-semibold">
                {getSubjectMeta(s.subject).emoji} {getSubjectMeta(s.subject).title.big}
              </span>
              <span className="text-ink-soft">
                {level ? (
                  <>
                    <span aria-hidden="true">{level.icon}</span> mostly <b>{level.label}</b> · {s.started}/{s.total} units started
                  </>
                ) : (
                  "Not started yet"
                )}
              </span>
            </li>
          );
        })}
      </ul>
      <p className="mt-3 text-xs text-ink-soft">{say(lastActive ? `Last practised ${new Date(lastActive).toLocaleString(locale, { dateStyle: "medium", timeStyle: "short" })}` : "Hasn't practised yet")}</p>
    </Panel>
  );
}

export function Overview() {
  const profiles = useProfiles();
  const account = useStore((s) => s.family.account);
  return (
    <>
      <PageTitle title="Overview" sub="How everyone is doing this week." />
      <InstallNudge />
      {!account && (
        <Panel className="mb-5 border-[#4f8ef7]/40 bg-[#eef4ff]">
          <p className="font-read">
            💾 Progress is saved on this device only. <a href="#/account" className="font-bold text-[#2f6fd6] underline">Create a free account</a> to back it up and sync between tablets, phones and computers. It keeps working offline either way.
          </p>
        </Panel>
      )}
      {profiles.length === 0 ? (
        <NoChildren />
      ) : (
        <>
          {profiles.map((p) => (
            <Milestones key={p.id} p={p} limit={3} />
          ))}
          <SchoolYearCards />
          <YearReviewCard />
          <TogetherPanel />
          <ShareGradelings />
          <WhatsNewCard />
          <FeedbackCard />
        <div className="grid gap-5 lg:grid-cols-2">
          {profiles.map((p) => (
            <div key={p.id}>
              <ChildCard p={p} />
            </div>
          ))}
        </div>
        </>
      )}
    </>
  );
}
