"use client";

import { onColour } from "@/lib/contrast";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { coursesForGrade, getUnitRef, practiceCourses, unitKey } from "@/content";
import { getSubjectMeta } from "@/content/subjects";
import type { GradeId, SubjectId } from "@/content/types";
import { dayKey } from "@/lib/model";
import { factSetsFor } from "@/lib/facts";
import { canUse } from "@/lib/plan";
import { levelInfo, nextStep, unitLevel } from "@/lib/proficiency";
import { useIsOn } from "@/lib/remoteFlags";
import { storiesFor } from "@/lib/stories";
import { go, href, useRoute } from "@/lib/router";
import { useChildSay } from "@/lib/say";
import { useActiveProfile, useChildSettings, useDerived, useStore, useSubjectGrades } from "@/lib/store";
import { useNow } from "@/lib/useNow";
import { useBand } from "../band";
import { Critter, SpeechBubble } from "../Critter";
import { Dialog, Page, ProgressBar, subjectVars } from "../ui";
import { MembershipLock } from "./MembershipLock";
import { SayButton, useBuddySays } from "./BuddySays";
import { useAllowed } from "./useAllowed";
import { useClasswork } from "./useClasswork";
import { SneakPeekCard } from "./SneakPeek";

export function BackButton({ to = "/", label = "Back" }: { to?: string; label?: string }) {
  return (
    <button type="button" className="btn h-14 w-14 shrink-0 text-2xl" aria-label={label} onClick={() => go(to)}>
      ←
    </button>
  );
}

/** A small proficiency chip: 🌱 Emerging, 🌿 Developing, 🌳 Proficient, ⭐ Extending. */
export function LevelChip({ level, compact = false }: { level: number; compact?: boolean }) {
  const profile = useActiveProfile()!;
  const info = levelInfo(profile.framework, profile.grade, level);
  if (!info) {
    return <span className="rounded-full bg-black/5 px-2.5 py-0.5 text-sm font-semibold text-ink-soft">New</span>;
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-sm font-bold" style={{ background: `${info.colour}22`, color: info.colour }}>
      {info.icon} {compact ? info.kidLabel : info.label}
    </span>
  );
}

export function SubjectPicker() {
  const profile = useActiveProfile()!;
  const settings = useChildSettings();
  const d = useDerived();
  const band = useBand();
  // Each subject at the grade the child practises it at (`subjectGrades.ts`).
  const courses = practiceCourses(profile.grade, profile.framework, useSubjectGrades()).filter((c) => (settings?.enabledSubjects ?? []).includes(c.subject));
  return (
    <Page className="gap-6">
      <header className="flex items-center gap-3">
        <BackButton />
        <h1 className="text-3xl font-bold sm:text-4xl">{band === "little" ? "Lessons" : "Practice"}</h1>
      </header>
      <div className="grid gap-4 sm:grid-cols-2">
        {courses.map((c, i) => {
          const meta = getSubjectMeta(c.subject);
          const started = c.units.filter((u) => d.units[unitKey(c.grade, c.subject, u.id)]).length;
          const proficient = c.units.filter((u) => unitLevel(d.units[unitKey(c.grade, c.subject, u.id)]) >= 2).length;
          return (
            <div key={c.subject} className="animate-rise-in" style={{ animationDelay: `${i * 80}ms` }}>
              <a
                href={href(`/practice/${c.subject}`)}
                className="btn w-full flex-col items-stretch gap-3 p-5 text-left"
                style={{ ...subjectVars(meta), "--btn-bg": meta.colour, "--btn-edge": meta.colourDark, "--btn-fg": onColour(meta.colour) } as CSSProperties}
              >
                <span className="flex items-center gap-4">
                  <span className="flex h-20 w-20 shrink-0 animate-float items-center justify-center rounded-3xl bg-white p-1.5 shadow-[0_4px_0_rgba(0,0,0,0.12)]" style={{ animationDelay: `${i * -0.8}s` }}>
                    <Critter id={meta.mascot} size={68} />
                  </span>
                  <span>
                    <span className="block text-3xl font-bold">{meta.title[band]}</span>
                    <span className="block text-lg">{meta.tagline[band]}</span>
                  </span>
                </span>
                <span className="flex items-center gap-3">
                  <span className="flex-1 rounded-full bg-white/30 p-1" style={{ "--c": "#ffffff" } as CSSProperties}>
                    <ProgressBar value={proficient} max={c.units.length} height={14} track="transparent" label={`${meta.title[band]} units mastered`} />
                  </span>
                  <span className="text-base font-semibold">
                    🌳 {proficient}/{c.units.length}
                    {started > proficient ? ` · ${started - proficient} growing` : ""}
                  </span>
                </span>
              </a>
            </div>
          );
        })}
      </div>
      <SneakPeekCard />
      {band === "little" && <StoriesCard />}
      {band === "little" && <DailyCard />}
      {band === "little" && <FactsCard />}
    </Page>
  );
}

/** Little kids find the Story Library here, on the Lessons screen, so their home screen stays to three tiles. */
function StoriesCard() {
  const settings = useChildSettings();
  const isOn = useIsOn();
  if (!storiesFor(settings, isOn("story-library"))) return null;
  return (
    <a
      href={href("/stories")}
      className="btn w-full items-center justify-start gap-4 p-5 text-left"
      style={{ "--btn-bg": "#ff7a59", "--btn-edge": "#d4553a", "--btn-fg": onColour("#ff7a59") } as CSSProperties}
    >
      <span className="text-5xl" aria-hidden="true">
        📖
      </span>
      <span className="flex-1 text-3xl font-bold">Stories</span>
    </a>
  );
}

/** Little kids find the Daily Challenge here, on the Lessons screen, so their home screen stays to three tiles. */
function DailyCard() {
  const d = useDerived();
  const isOn = useIsOn();
  const done = d.dailyDone.includes(dayKey(useNow()));
  if (!isOn("daily-challenge")) return null;
  return (
    <a
      href={href("/session", { mode: "daily", scope: "mix" })}
      className="btn w-full items-center justify-start gap-4 p-5 text-left"
      style={{ "--btn-bg": "#ffb020", "--btn-edge": "#d68a00", "--btn-fg": onColour("#ffb020") } as CSSProperties}
    >
      <span className="text-5xl" aria-hidden="true">
        ☀️
      </span>
      <span className="flex-1 text-3xl font-bold">Daily Challenge</span>
      {done && <span className="rounded-full bg-white/40 px-3 py-1 text-lg font-bold">✓</span>}
    </a>
  );
}

/** Little kids find Math Facts here too (Grade 1: adding and taking away to 10), not on their home screen. */
function FactsCard() {
  const profile = useActiveProfile()!;
  const settings = useChildSettings();
  const isOn = useIsOn();
  if (!isOn("math-facts") || !(settings?.enabledSubjects ?? []).includes("math") || factSetsFor(profile.grade).length === 0) return null;
  return (
    <a
      href={href("/facts")}
      className="btn w-full items-center justify-start gap-4 p-5 text-left"
      style={{ "--btn-bg": "#14b8a6", "--btn-edge": "#0f8f81", "--btn-fg": onColour("#14b8a6") } as CSSProperties}
    >
      <span className="text-5xl" aria-hidden="true">
        🧮
      </span>
      <span className="flex-1 text-3xl font-bold">Math Facts</span>
    </a>
  );
}

/** Level, next step and the Practice / Challenge buttons for one unit. Shared by the lesson list and the trail map. */
export function UnitDialog({ unitKey: key, onClose, onLocked }: { unitKey: string | null; onClose: () => void; onLocked: () => void }) {
  const d = useDerived();
  const family = useStore((s) => s.family);
  const framework = useActiveProfile()?.framework;
  const say = useChildSay();
  const ref = key ? getUnitRef(key, framework) : undefined;
  const stat = key ? d.units[key] : undefined;
  return (
    <Dialog open={!!ref} title={ref ? `${ref.unit.emoji} ${ref.unit.title}` : ""} onClose={onClose}>
      {ref && key && (
        <div className="flex flex-col gap-4">
          <div className="flex justify-center">
            <LevelChip level={unitLevel(stat)} />
          </div>
          <p className="font-read text-lg text-ink-soft">{say(nextStep(stat))}</p>
          {stat && (
            <p className="text-sm text-ink-soft">
              {stat.firstTry} of {stat.attempts} right on the first try
            </p>
          )}
          {ref.unit.lesson && (
            <button type="button" className="btn min-h-14 text-xl" onClick={() => go("/lesson", { scope: key })}>
              📖 How it works
            </button>
          )}
          <button type="button" className="btn btn-good min-h-16 text-2xl" onClick={() => go("/session", { mode: "practice", scope: key })}>
            ▶ Practice
          </button>
          {ref.unit.skills && ref.unit.skills.length > 0 && (
            <div className="flex flex-col gap-2" data-testid="unit-skills">
              <h3 className="text-lg font-bold">Practise one skill</h3>
              <ul className="flex flex-col gap-2">
                {ref.unit.skills.map((skill) => {
                  const sk = d.skills[`${key}/${skill.id}`];
                  return (
                    <li key={skill.id}>
                      <button type="button" className="btn min-h-14 w-full justify-between gap-3 text-left text-lg" onClick={() => go("/session", { mode: "practice", scope: key, skill: skill.id })}>
                        <span>
                          {skill.title}
                          <span className="block text-sm font-normal text-ink-soft">{sk ? `${sk.firstTry} of ${sk.attempts} right on the first try` : skill.blurb}</span>
                        </span>
                        <span aria-hidden="true">▶</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
          <button
            type="button"
            className="btn min-h-14 text-xl"
            onClick={() => {
              if (!canUse(family, "challenge")) {
                onClose();
                onLocked();
              } else go("/session", { mode: "challenge", scope: key });
            }}
          >
            🛡️ Challenge <span className="text-sm text-ink-soft">(10 hard questions, no hints)</span>
          </button>
        </div>
      )}
    </Dialog>
  );
}

/** One subject's lessons. `grade` is set only for the summer sneak peek at the next grade. */
export function UnitList({ subject, grade }: { subject: SubjectId; grade?: GradeId }) {
  const profile = useActiveProfile()!;
  const settings = useChildSettings();
  const d = useDerived();
  const band = useBand();
  const allowed = useAllowed();
  const subjectGrades = useSubjectGrades();
  const course = (grade ? coursesForGrade(grade, profile.framework) : practiceCourses(profile.grade, profile.framework, subjectGrades)).find((c) => c.subject === subject);
  const meta = getSubjectMeta(subject);
  const assigned = new Set(useClasswork().map((a) => a.ref.key));
  const [selected, setSelected] = useState<string | null>(null);
  const [locked, setLocked] = useState<string | null>(null);
  const nextUp = course?.units.find((u) => !d.units[unitKey(course.grade, subject, u.id)]);
  const say = nextUp ? `Pick a lesson! I think “${nextUp.title}” would be fun.` : "You've tried them all! Keep growing every one.";
  useBuddySays(course ? say : "", Boolean(settings?.autoRead));

  /** `fromLink`: opened by a link from the unit's public page, so older kids skip the dialog and start too. */
  const start = (id: string, fromLink = false) => {
    if (!course) return;
    const key = unitKey(course.grade, subject, id);
    const ref = { key, course, unit: course.units.find((u) => u.id === id)! };
    if (!allowed(ref) && !assigned.has(key)) return setLocked(ref.unit.title);
    // Little kids go straight in (after a first look at how it works, when the unit has a lesson);
    // older kids see their level and the Challenge option first.
    if (band === "little") go(ref.unit.lesson && !d.units[key] ? "/lesson" : "/session", ref.unit.lesson && !d.units[key] ? { scope: key } : { mode: "practice", scope: key });
    else if (fromLink) go("/session", { mode: "practice", scope: key }, true);
    else setSelected(key);
  };

  // A link from the unit's public page (`playHref`) starts that unit's practice once: a visitor who came for
  // "the water cycle" gets its first question, not a list. The practice replaces this address (which still names
  // the unit), so Back never lands here to start it again.
  const wanted = useRoute().query.get("unit");
  const opened = useRef(false);
  useEffect(() => {
    if (opened.current || !wanted || !course?.units.some((u) => u.id === wanted)) return;
    opened.current = true;
    start(wanted, true);
  });

  if (!course) return null;

  return (
    <Page style={subjectVars(meta)} className="gap-6">
      <header className="flex items-center gap-3">
        <BackButton to={grade ? "/peek" : "/practice"} />
        <h1 className="text-3xl font-bold sm:text-4xl" style={{ color: meta.colourDark }}>
          {meta.emoji} {meta.title[band]}
        </h1>
      </header>
      <div className="flex items-center gap-3">
        <Critter id={meta.mascot} mood="happy" size={92} />
        <SpeechBubble className="flex flex-1 items-center gap-3">
          <p className="flex-1 font-read text-xl font-bold sm:text-2xl">{say}</p>
          <SayButton text={say} />
        </SpeechBubble>
      </div>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
        {course.units.map((u, i) => {
          const key = unitKey(course.grade, subject, u.id);
          const level = unitLevel(d.units[key]);
          const isNext = u.id === nextUp?.id;
          const open = allowed({ key, course, unit: u }) || assigned.has(key);
          return (
            <div key={u.id} className="animate-rise-in" style={{ animationDelay: `${i * 50}ms` }}>
              <button
                type="button"
                onClick={() => start(u.id)}
                className={`btn relative h-full w-full flex-col gap-1 px-3 pt-6 pb-4 text-center ${level >= 0 ? "btn-soft" : ""} ${isNext ? "animate-pulse-soft" : ""}`}
                style={isNext ? { borderColor: meta.colour, boxShadow: `0 6px 0 ${meta.colourDark}` } : undefined}
              >
                {isNext && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full px-3 py-0.5 text-sm font-bold whitespace-nowrap" style={{ background: meta.colour, color: onColour(meta.colour) }}>
                    Up next!
                  </span>
                )}
                {!open && <span className="absolute top-2 right-3 text-lg">🔒</span>}
                {assigned.has(key) && !isNext && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[#ffb020] px-3 py-0.5 text-sm font-bold whitespace-nowrap text-[#0f172a]">🍎 From your teacher</span>
                )}
                <span className="text-6xl leading-tight">{u.emoji}</span>
                <span className="text-xl leading-tight font-bold sm:text-2xl">{u.title}</span>
                <span className="font-read text-base leading-snug text-ink-soft">{u.blurb}</span>
                <span className="mt-1">
                  <LevelChip level={level} compact={band === "little"} />
                </span>
              </button>
            </div>
          );
        })}
      </div>

      <UnitDialog unitKey={selected} onClose={() => setSelected(null)} onLocked={() => setLocked("Challenge")} />

      <MembershipLock open={Boolean(locked)} item={locked ?? undefined} onClose={() => setLocked(null)} />
    </Page>
  );
}

export function SpeedPicker() {
  const profile = useActiveProfile()!;
  const settings = useChildSettings();
  const family = useStore((s) => s.family);
  const d = useDerived();
  const band = useBand();
  const [locked, setLocked] = useState(false);
  const courses = coursesForGrade(profile.grade, profile.framework).filter((c) => (settings?.enabledSubjects ?? []).includes(c.subject));
  const options = [{ scope: "mix", title: "Mix it up", icon: "🎲", colour: "#7c4fe0", dark: "#5d34c4" }].concat(
    courses.map((c) => {
      const m = getSubjectMeta(c.subject);
      return { scope: c.subject, title: m.title[band], icon: m.emoji, colour: m.colour, dark: m.colourDark };
    }),
  );
  return (
    <Page className="gap-6">
      <header className="flex items-center gap-3">
        <BackButton />
        <h1 className="text-3xl font-bold sm:text-4xl">⚡ Speed Run</h1>
      </header>
      <p className="font-read text-xl text-ink-soft">Answer as many as you can before the timer runs out. No hints, so trust yourself!</p>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
        {options.map((o, i) => (
          <div key={o.scope} className="animate-rise-in" style={{ animationDelay: `${i * 60}ms` }}>
            <button
              type="button"
              onClick={() => (family && canUse(family, "speed") ? go("/session", { mode: "speed", scope: o.scope }) : setLocked(true))}
              className="btn min-h-36 w-full flex-col gap-1 p-4"
              style={{ "--btn-bg": o.colour, "--btn-edge": o.dark, "--btn-fg": onColour(o.colour) } as CSSProperties}
            >
              <span className="text-5xl">{o.icon}</span>
              <span className="text-2xl font-bold">{o.title}</span>
              <span className="text-sm font-semibold">Best: {d.speedBest[o.scope] ?? 0}</span>
            </button>
          </div>
        ))}
      </div>
      <MembershipLock open={locked} item="Speed Run" onClose={() => setLocked(false)} />
    </Page>
  );
}
