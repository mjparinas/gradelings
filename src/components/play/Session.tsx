"use client";

import { answerLabel, questionLabel } from "@/lib/questionLabel";
import { estimateReadingLevel, questionReadingLevel } from "@/lib/readingLevel";
import { useFlag } from "@/lib/remoteFlags";
import { ReportQuestion } from "./ReportQuestion";
import { reportDetails, type ReportDetails } from "@/lib/questionReport";
import { SaveProgress } from "./SaveProgress";
import { MysteryBox } from "./MysteryBox";
import { LessonBody } from "./LessonScreen";
import { Suspense, useEffect, useMemo, useRef, useState, type CSSProperties, type MutableRefObject } from "react";
import { HelpVideoPlayer } from "./lazyScreens";
import { helpVideoFor } from "@/lib/videoHelp";
import { answerText, workedSolution } from "@/lib/workedSolution";
import { WorkedSolution } from "./WorkedSolution";
import { getUnitRef } from "@/content";
import type { Question } from "@/content/types";
import { burstFrom, celebrate, floatText, replay } from "@/lib/juice";
import { pick } from "@/content/random";
import { getSubjectMeta } from "@/content/subjects";
import { buddyFact, factSubjectFor } from "@/lib/buddyFacts";
import { buddyPostcard, levelledUpUnits, pickTrick } from "@/lib/buddyMoments";
import { nudgeFor, praiseFor } from "@/lib/feedback";
import { streakMoment } from "@/lib/streakMoments";
import { activeFocus } from "@/lib/focus";
import { goalBoostUnits } from "@/lib/goalPlan";
import { canUse, featureForMode, type Feature } from "@/lib/plan";
import { hashSeed } from "@/content/random";
import { effectiveGoal } from "@/lib/goal";
import { dayKey, type Mode } from "@/lib/model";
import { nextUp } from "@/lib/nextup";
import { buildNextTime } from "@/lib/nextTime";
import { levelInfo, nextStep, unitLevel } from "@/lib/proficiency";
import { getRoutine, routineKeptLine } from "@/lib/routine";
import { go } from "@/lib/router";
import { celebrationOf } from "@/lib/shop";
import { sounds } from "@/lib/sound";
import { speakQuestion } from "@/lib/readaloud";
import { speak, speakSegments, stopSpeaking } from "@/lib/speech";
import { storiesFor } from "@/lib/stories";
import { useChildSay } from "@/lib/say";
import { derivedFor, useActiveProfile, useChildSettings, useDerived, useStore, useSubjectGrades } from "@/lib/store";
import { useBand } from "../band";
import { getCritter } from "../CritterArt";
import { Critter, SpeechBubble, type Mood } from "../Critter";
import { Companion } from "./Companion";
import { BuildQuestion } from "../questions/BuildQuestion";
import { ChoiceQuestion } from "../questions/ChoiceQuestion";
import { CoinsQuestion } from "../questions/CoinsQuestion";
import { InputQuestion } from "../questions/InputQuestion";
import { WriteQuestion } from "../questions/WriteQuestion";
import { FillQuestion } from "../questions/FillQuestion";
import { HighlightQuestion } from "../questions/HighlightQuestion";
import { MatchQuestion } from "../questions/MatchQuestion";
import { MistakeQuestion } from "../questions/MistakeQuestion";
import { MultiQuestion } from "../questions/MultiQuestion";
import { SayQuestion } from "../questions/SayQuestion";
import { TilesQuestion } from "../questions/TilesQuestion";
import { OrderQuestion } from "../questions/OrderQuestion";
import { PlaceQuestion } from "../questions/PlaceQuestion";
import { ShadeQuestion } from "../questions/ShadeQuestion";
import { SortQuestion } from "../questions/SortQuestion";
import type { QuestionProps, Status } from "../questions/types";
import { Dialog, Page, ProgressBar } from "../ui";
import { QuestionVisual } from "../visuals";
import { SpokenText } from "../SpokenText";
import { makePlan, type Item, type Plan } from "./plans";
import { factSummary, getFactSet } from "@/lib/facts";
import { useAllowed } from "./useAllowed";
import { useClasswork } from "./useClasswork";
import { MembershipLock } from "./MembershipLock";
import { useNow } from "@/lib/useNow";
import { timerChoice } from "@/lib/timers";
import { isLivePaused } from "@/lib/livePause";
import { clearUnfinished, isResumable, saveUnfinished, unfinishedFor, type Unfinished } from "@/lib/resume";


export function QuestionBody(props: QuestionProps<Question>) {
  const { q } = props;
  const settings = useChildSettings();
  // With read-aloud on, buttons that hold words say them when tapped.
  const lang = q.choicesLang ?? q.lang ?? "en";
  const onSpeak = settings?.autoRead ? (text: string) => text && speak(text, undefined, lang) : undefined;
  props = { ...props, onSpeak };
  switch (q.kind) {
    case "choice":
      return <ChoiceQuestion {...props} q={q} />;
    case "build":
      return <BuildQuestion {...props} q={q} />;
    case "coins":
      return <CoinsQuestion {...props} q={q} />;
    case "order":
      return <OrderQuestion {...props} q={q} />;
    case "sort":
      return <SortQuestion {...props} q={q} />;
    case "input":
      return <InputQuestion {...props} q={q} />;
    case "write":
      return <WriteQuestion {...props} q={q} />;
    case "shade":
      return <ShadeQuestion {...props} q={q} />;
    case "place":
      return <PlaceQuestion {...props} q={q} />;
    case "match":
      return <MatchQuestion {...props} q={q} />;
    case "multi":
      return <MultiQuestion {...props} q={q} />;
    case "highlight":
      return <HighlightQuestion {...props} q={q} />;
    case "mistake":
      return <MistakeQuestion {...props} q={q} />;
    case "fill":
      return <FillQuestion {...props} q={q} />;
    case "tiles":
      return <TilesQuestion {...props} q={q} />;
    case "say":
      return <SayQuestion {...props} q={q} />;
  }
}

function formatTime(seconds: number): string {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

/**
 * Owns the 250ms lesson clock so ticking does not re-render the question tree.
 * Pause accounting stays in `heldFor` (shared with the parent for resume saves).
 */
function SessionClock({
  started,
  heldFor,
  timeLimit,
  timers,
  run,
  running,
  onTimeUp,
}: {
  started: number;
  heldFor: MutableRefObject<number>;
  timeLimit?: number;
  timers: ReturnType<typeof timerChoice>;
  run: number;
  running: boolean;
  onTimeUp: () => void;
}) {
  const [now, setNow] = useState(() => Date.now());
  // Mirror of heldFor for display — reading a ref during render trips react-hooks/refs.
  const [heldMs, setHeldMs] = useState(0);
  const lastTick = useRef(0);
  const hideTimers = timers === "hidden";

  useEffect(() => {
    if (!running) return;
    let last = Date.now();
    const t = setInterval(() => {
      const tick = Date.now();
      if (isLivePaused()) {
        heldFor.current += tick - last;
        setHeldMs(heldFor.current);
      }
      last = tick;
      setNow(tick);
    }, 250);
    return () => clearInterval(t);
  }, [running, heldFor]);

  const elapsed = (now - started - heldMs) / 1000;
  const remaining = timeLimit ? timeLimit - elapsed : undefined;

  useEffect(() => {
    if (remaining === undefined || !running) return;
    const whole = Math.ceil(remaining);
    if (whole <= 5 && whole > 0 && whole !== lastTick.current && !hideTimers) {
      lastTick.current = whole;
      sounds.tick();
    }
    if (remaining <= 0) onTimeUp();
  });

  const timerText = hideTimers ? null : remaining !== undefined ? formatTime(remaining) : timers === "clock" ? formatTime(elapsed) : null;
  const urgent = !hideTimers && remaining !== undefined && remaining <= 10;

  return (
    <>
      {hideTimers && timeLimit && remaining !== undefined && (
        <ProgressBar value={Math.max(0, remaining)} max={timeLimit} className="w-16 shrink-0 sm:w-28" label="Time left" />
      )}
      {run >= 2 && !hideTimers && (
        <span className="flex h-14 min-w-14 items-center justify-center rounded-2xl bg-nudge-soft px-2 text-xl font-bold text-nudge-dark" role="img" aria-label={`${run} in a row`}>
          🔥{run}
        </span>
      )}
      {timerText && (
        <span
          className={`flex h-14 min-w-20 items-center justify-center rounded-2xl px-3 text-xl font-bold tabular-nums ${
            urgent ? "animate-pulse-soft bg-nudge text-[#0f172a]" : "bg-white text-ink shadow-[0_4px_0_var(--color-line)]"
          }`}
          aria-label={remaining !== undefined ? `${Math.ceil(remaining)} seconds left` : "time"}
        >
          ⏱ {timerText}
        </span>
      )}
    </>
  );
}

interface Result {
  correct: boolean;
  unitKey?: string;
}

const MODE_LOCK_LABEL: Partial<Record<Feature, string>> = {
  adventure: "Adventure",
  review: "Review",
  speed: "Speed Run",
  facts: "Math Facts",
  challenge: "Challenge",
  arcade: "Arcade",
};

function useSessionLock(mode: Mode, scope: string): string | null {
  const profile = useActiveProfile()!;
  const family = useStore((s) => s.family);
  const allowed = useAllowed();
  const classwork = useClasswork();
  const assigned = useMemo(() => new Set(classwork.map((a) => a.ref.key)), [classwork]);
  return useMemo(() => {
    const feat = featureForMode(mode);
    if (feat && family && !canUse(family, feat)) return MODE_LOCK_LABEL[feat] ?? "This lesson";
    if (mode === "practice" || mode === "challenge") {
      const ref = getUnitRef(scope, profile.framework);
      if (ref && !allowed(ref) && !assigned.has(ref.key)) return ref.unit.title;
    }
    return null;
  }, [mode, scope, family, allowed, assigned, profile.framework]);
}

export function Session({ mode, scope, skill, resume = false, quick = false }: { mode: Mode; scope: string; skill?: string; resume?: boolean; quick?: boolean }) {
  const lockItem = useSessionLock(mode, scope);
  if (lockItem) return <MembershipLock open item={lockItem} onClose={() => go("/")} />;
  return <SessionBody mode={mode} scope={scope} skill={skill} resume={resume} quick={quick} />;
}

function SessionBody({ mode, scope, skill, resume = false, quick = false }: { mode: Mode; scope: string; skill?: string; resume?: boolean; quick?: boolean }) {
  const profile = useActiveProfile()!;
  const settings = useChildSettings();
  const band = useBand();
  const allowed = useAllowed();
  const matchReading = useFlag("reading-level-match");
  const subjectGrades = useSubjectGrades();
  const resumeOn = useFlag("resume-lesson");
  const goalsOn = useFlag("goal-plans");
  const quickOn = useFlag("quick-five");
  const warmStartOn = useFlag("warm-start");
  const family = useStore((s) => s.family);
  const classwork = useClasswork();
  // Seed, focus and goal timing are fixed when the session opens (Date.now only inside this initializer).
  // Read derived once here — a live useDerived() subscription would re-render the whole tree on every answer.
  const [{ plan, seed, saved }] = useState(() => {
    const now = Date.now();
    const derivedNow = derivedFor(useStore.getState(), profile.id);
    const saved = resume && resumeOn ? unfinishedFor(profile.id, mode, scope) : undefined;
    const seed = saved?.seed ?? hashSeed(`${profile.id}:${mode}:${scope}:${skill ?? ""}:${now}`);
    const assigned = new Set(classwork.map((a) => a.ref.key));
    const plan = makePlan({
      mode,
      scope,
      skill,
      seed,
      grade: profile.grade,
      framework: profile.framework,
      subjectGrades,
      band,
      profileId: profile.id,
      subjects: settings?.enabledSubjects ?? ["math", "language", "science", "social"],
      derived: derivedNow,
      allowed,
      assigned,
      short: settings?.shortSessions,
      quick: quick && quickOn,
      readingLevel: matchReading ? estimateReadingLevel(derivedNow.reading ?? [], profile.grade) : undefined,
      focus: activeFocus(settings, now)?.unit,
      goalUnits: goalsOn && settings?.goalPlan && family && canUse(family, "goalPlan") ? goalBoostUnits(settings?.goalPlan, (k) => unitLevel(derivedNow.units[k]), now) : undefined,
      warmStart: warmStartOn && !resume,
    });
    return { plan, seed, saved };
  });
  if (!plan) {
    return (
      <Page className="items-center justify-center gap-4 text-center">
        <p className="text-2xl font-bold">Hmm, that lesson isn&apos;t here.</p>
        <button type="button" className="btn btn-good min-h-14 px-6 text-xl" onClick={() => go("/")}>
          Go home
        </button>
      </Page>
    );
  }
  const resumeState = resume && resumeOn ? resumable(plan, profile.id, saved) : undefined;
  return <Runner plan={plan} resumeOn={resumeOn} resume={resumeState} seed={seed} />;
}

/** The saved place in this lesson, when it still fits the questions the plan has. */
function resumable(plan: Plan, profileId: string, saved?: Unfinished | null): Unfinished | undefined {
  const u = saved ?? unfinishedFor(profileId, plan.mode, plan.scope);
  if (!u || plan.total === undefined || u.results.length >= plan.total) return undefined;
  return u;
}

function Runner({ plan, resume, resumeOn = true, seed }: { plan: Plan; resume?: Unfinished; resumeOn?: boolean; seed: number }) {
  const profile = useActiveProfile()!;
  const say = useChildSay();
  const settings = useChildSettings();
  const band = useBand();
  const log = useStore((s) => s.log);
  const family = useStore((s) => s.family);
  const videosOn = useFlag("video-help");
  // Keep the right answer and the first wrong one with a missed question, for the parent and teacher problem views.
  const problemsOn = useFlag("recent-problems");
  const slipsOn = useFlag("common-slips");
  const detailsOn = problemsOn || slipsOn;
  const firstWrong = useRef<string | undefined>(undefined);
  const workedOn = useFlag("worked-solutions");
  const logSoon = useStore((s) => s.logSoon);
  const startDerived = useMemo(() => derivedFor(useStore.getState(), profile.id), [profile.id]);

  // A lesson picked up again carries on its clock from where it stopped.
  const [started] = useState(() => Date.now() - (resume?.ms ?? 0));
  const recentStart = resume?.recent ?? [];
  const recent = useRef<string[]>(recentStart);
  const startAt = resume?.results.length ?? 0;
  const [index, setIndex] = useState(startAt);
  // Use the resume list (not recent.current) so the lazy init does not read a ref during render.
  const [item, setItem] = useState<Item | undefined>(() => plan.next({ index: startAt, recent: recentStart, derived: startDerived }));
  const [shownAt, setShownAt] = useState(() => Date.now());
  const [status, setStatus] = useState<Status>("answering");
  const [misses, setMisses] = useState(0);
  const [results, setResults] = useState<Result[]>(() => resume?.results.map((correct) => ({ correct })) ?? []);
  const [run, setRun] = useState(0);
  const [mood, setMood] = useState<Mood>("happy");
  const [message, setMessage] = useState("");
  const [done, setDone] = useState(false);
  const [checkpoint, setCheckpoint] = useState(false);
  const [confirmExit, setConfirmExit] = useState(false);
  const [hinted, setHinted] = useState(false);
  // After two misses a child can tell a grown-up they need help, or look at how the unit works.
  const [helpAsked, setHelpAsked] = useState(false);
  const [showLesson, setShowLesson] = useState(false);
  const [showSteps, setShowSteps] = useState(false);
  // A unit's help video is also offered once, before its first question, the first time a child starts that unit.
  const videoIntroOn = videosOn && !!family && canUse(family, "videoHelp") && plan.retries && !resume;
  const firstNeedsIntro =
    videoIntroOn && item && !item.fact && !!helpVideoFor(item.unitKey) && !startDerived.units[item.unitKey]?.attempts;
  const introduced = useRef(new Set<string>(firstNeedsIntro && item ? [item.unitKey] : []));
  const needsIntro = (it: Item | undefined) => {
    if (!videoIntroOn || !it || it.fact || introduced.current.has(it.unitKey)) return false;
    introduced.current.add(it.unitKey);
    return !!helpVideoFor(it.unitKey) && !startDerived.units[it.unitKey]?.attempts;
  };
  const [showVideo, setShowVideo] = useState(Boolean(firstNeedsIntro));
  const [videoIntro, setVideoIntro] = useState(Boolean(firstNeedsIntro));
  const [flash, setFlash] = useState<"good" | "bad" | null>(null);
  const stage = useRef<HTMLDivElement>(null);
  const loggedUpTo = useRef(0);
  const advanceTimers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const flashTimers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(
    () => () => {
      advanceTimers.current.forEach(clearTimeout);
      flashTimers.current.forEach(clearTimeout);
    },
    [],
  );

  const q = item?.question;
  // Time the teacher's live question held the clock still. Owned here so SessionClock can tick without re-rendering Runner.
  const heldFor = useRef(0);
  const answered = status === "correct" || status === "revealed";
  const firstTry = results.filter((r) => r.correct).length;
  const unitRef = getUnitRef(item?.unitKey ?? "", profile.framework);
  const guide = item?.fact ? "math" : unitRef?.course.subject;
  const lesson = plan.lesson ?? unitRef?.unit.lesson;
  // A short video for this unit, for members, when the flag is on (a fact isn't a unit).
  const helpVideo = videosOn && family && canUse(family, "videoHelp") && item && !item.fact ? helpVideoFor(item.unitKey) : undefined;
  // Plain arithmetic is worked out step by step after a revealed answer (a fact has its own strategy lessons).
  const worked = useMemo(() => (workedOn && q && !item?.fact && plan.retries ? workedSolution(q) : null), [workedOn, q, item?.fact, plan.retries]);
  const lessonTitle = unitRef ? `${unitRef.unit.emoji} How ${unitRef.unit.title} works` : `${plan.icon} ${plan.title}: how it works`;
  const companion = profile.companion ?? "ollie";

  // Keep this lesson's place on the device after each answer, so it can be finished later if the app closes.
  const keepPlace = resumeOn && isResumable(plan.mode) && plan.total !== undefined && !plan.skill;
  useEffect(() => {
    if (!keepPlace || done || results.length === 0) return;
    if (results.length >= plan.total!) return clearUnfinished(profile.id);
    saveUnfinished(profile.id, {
      mode: plan.mode,
      scope: plan.scope,
      title: plan.title,
      icon: plan.icon,
      results: results.map((r) => r.correct),
      total: plan.total!,
      ms: Date.now() - started,
      at: Date.now(),
      seed,
      recent: recent.current,
    });
  }, [keepPlace, done, results, plan, profile.id, started, seed]);

  // Read each question aloud when the setting is on.
  useEffect(() => {
    if (q && settings?.autoRead && !done && !checkpoint) speakQuestion(q);
    return stopSpeaking;
  }, [q, settings?.autoRead, done, checkpoint]);

  function record(correct: boolean, attempts: number, revealed: boolean) {
    if (!item) return;
    const rl = q && item.unitKey.split("/")[1] === "language" ? questionReadingLevel(q) : undefined;
    // After the paint, so the tap's sound, burst and feedback come first.
    logSoon([
      {
        type: "answer",
        unit: item.unitKey,
        correct,
        attempts,
        revealed,
        ...(hinted ? { hinted: true } : {}),
        ...(q && !q.visual && !item.fact ? { q: questionLabel(q.prompt) } : {}),
        ...(detailsOn && q && !q.visual && !item.fact && !correct ? detailFields(q, firstWrong.current) : {}),
        ...(rl !== undefined ? { rl } : {}),
        ms: Date.now() - shownAt,
        mode: plan.mode,
        difficulty: item.difficulty,
        ...(item.fact ? { fact: item.fact } : {}),
        ...(item.skill ? { skill: item.skill } : {}),
      },
    ]);
    setResults((r) => [...r, { correct, unitKey: item.unitKey }]);
  }

  function logSession(list: Result[]) {
    const slice = list.slice(loggedUpTo.current);
    if (slice.length === 0) return;
    loggedUpTo.current = list.length;
    log([
      {
        type: "session",
        mode: plan.mode,
        scope: plan.scope,
        total: slice.length,
        correct: slice.filter((r) => r.correct).length,
        ms: Date.now() - started,
      },
    ]);
  }

  function finish() {
    if (done) return;
    stopSpeaking();
    setDone(true);
    if (keepPlace) clearUnfinished(profile.id);
    // Results state may lag one render behind a final answer, so read it fresh.
    setResults((list) => {
      if (plan.mode !== "adventure" || list.length - loggedUpTo.current >= 3) logSession(list);
      return list;
    });
  }

  function advance() {
    settling.current = false;
    stopSpeaking();
    const nextIndex = index + 1;
    if (plan.total !== undefined && nextIndex >= plan.total) return finish();
    if (plan.checkpoint && nextIndex % plan.checkpoint === 0 && !checkpoint) {
      setResults((list) => {
        logSession(list);
        return list;
      });
      setCheckpoint(true);
      return;
    }
    if (item) recent.current = [...recent.current.slice(-5), item.fact ?? item.unitKey];
    const nextItem = plan.next({ index: nextIndex, recent: recent.current, derived: derivedFor(useStore.getState(), profile.id) });
    if (!nextItem) return finish();
    setIndex(nextIndex);
    setItem(nextItem);
    setShownAt(Date.now());
    setStatus("answering");
    setMisses(0);
    firstWrong.current = undefined;
    setHinted(false);
    setHelpAsked(false);
    setShowLesson(false);
    setShowSteps(false);
    const intro = needsIntro(nextItem);
    setShowVideo(intro);
    setVideoIntro(intro);
    setMood("happy");
    setMessage("");
  }

  // Read the green/blue/yellow feedback bar aloud: its title, then the explanation under it.
  useEffect(() => {
    if (!q || !settings?.autoRead || plan.feedback !== "bar" || status === "answering") return;
    const title = message.replace(/[\p{Extended_Pictographic}\uFE0F]/gu, "").trim();
    speakSegments([
      ...(title ? [{ text: title, lang: "en" as const }] : []),
      { text: q.hint, lang: "en" as const, pause: title ? 300 : 0 },
    ]);
  }, [status, message, q, settings?.autoRead, plan.feedback]);

  function showHint() {
    if (!q || hinted) return;
    setHinted(true);
    if (settings?.autoRead || band === "little") speak(q.hint);
  }

  // Quick-feedback modes (the speed run) stay on "answering" until the timer moves on, so a second tap in that gap
  // would log the same question twice. This holds taps until `advance` runs.
  const settling = useRef(false);

  function scheduleAdvance(ms: number) {
    advanceTimers.current.forEach(clearTimeout);
    advanceTimers.current = [];
    advanceTimers.current.push(setTimeout(advance, ms));
  }

  function scheduleFlashClear() {
    flashTimers.current.forEach(clearTimeout);
    flashTimers.current = [];
    flashTimers.current.push(setTimeout(() => setFlash(null), 300));
  }

  function onAttempt(correct: boolean, el?: Element | null, given?: string) {
    if (!item || answered || settling.current) return;
    const fast = plan.feedback === "flash";
    if (correct) {
      // A hint opened first counts like a retry, unless the parent turned that off for this child.
      const helped = hinted && !settings?.freeHints;
      const clean = misses === 0 && !helped;
      const newRun = clean ? run + 1 : 0;
      setRun(newRun);
      record(clean, misses + 1 + (helped && misses === 0 ? 1 : 0), false);
      sounds.correct(newRun);
      burstFrom(el ?? null, fast ? 14 : 26);
      floatText(el ?? null, clean ? (newRun >= 3 ? `🔥 ${newRun}` : "+1 ⭐") : "✓");
      if (fast || plan.quickCorrect) {
        setFlash("good");
        settling.current = true;
        scheduleFlashClear();
        scheduleAdvance(280);
        return;
      }
      setStatus("correct");
      setMood("cheer");
      setMessage(praiseFor({ run: newRun, comeback: misses > 0, helped: misses === 0 && helped }));
      return;
    }

    if (firstWrong.current === undefined && given) firstWrong.current = given;
    const n = misses + 1;
    setMisses(n);
    setRun(0);
    if (fast) {
      sounds.boop();
      record(false, 1, true);
      setFlash("bad");
      replay(stage.current, "animate-shake");
      settling.current = true;
      scheduleFlashClear();
      scheduleAdvance(450);
      return;
    }
    sounds.tryAgain();
    if (!plan.retries || n >= 2) {
      record(false, n, true);
      setStatus("revealed");
      setMood("think");
      setMessage(plan.retries ? "Here's how:" : "Not quite. Here's how:");
    } else {
      setStatus("retry");
      setMood("oops");
      setMessage(nudgeFor());
    }
  }

  function onSlip() {
    setMisses((n) => n + 1);
    setRun(0);
    setStatus("retry");
    setMood("oops");
    setMessage(pick(["Not that one. Try another!", "Hmm, try a different one."]));
    sounds.tryAgain();
  }

  if (done) {
    return <Summary plan={plan} results={results} startDerived={startDerived} />;
  }

  if (checkpoint) {
    const last = results.slice(-plan.checkpoint!);
    return (
      <Page className="items-center justify-center gap-5 text-center">
        <Companion mood="cheer" size={140} />
        <h1 className="text-4xl font-bold">Checkpoint! 🚩</h1>
        <p className="text-2xl">
          <b>{last.filter((r) => r.correct).length}</b> of {last.length} right on the first try
        </p>
        <div className="flex w-full max-w-md flex-col gap-3">
          <button
            type="button"
            className="btn btn-good min-h-18 text-2xl"
            onClick={() => {
              setCheckpoint(false);
              advance();
            }}
          >
            Keep going →
          </button>
          <button type="button" className="btn min-h-14 text-xl" onClick={finish}>
            I&apos;m done for now
          </button>
        </div>
      </Page>
    );
  }

  if (!q || !item) {
    return (
      <Page className="items-center justify-center gap-4 text-center">
        <Companion mood="think" size={130} />
        <p className="text-2xl font-bold">{say("Nothing to practise here yet. Try a lesson first!")}</p>
        <button type="button" className="btn btn-good min-h-14 px-6 text-xl" onClick={() => go("/")}>
          Go home
        </button>
      </Page>
    );
  }

  const progressValue = plan.total ? index + (answered ? 1 : 0) : plan.checkpoint ? (index % plan.checkpoint) + (answered ? 1 : 0) : 0;
  const progressMax = plan.total ?? plan.checkpoint ?? 1;

  return (
    <Page className={flash === "good" ? "animate-flash-good" : flash === "bad" ? "animate-flash-bad" : ""}>
      <header className="flex items-center gap-2 sm:gap-3">
        <button type="button" className="btn h-14 w-14 shrink-0 text-2xl" aria-label="Stop" onClick={() => setConfirmExit(true)}>
          ✕
        </button>
        {plan.mode === "speed" ? (
          <div className="flex flex-1 items-center justify-center gap-2 text-2xl font-bold">
            ⚡ <span key={firstTry} className="inline-block animate-pop-in">{firstTry}</span>
          </div>
        ) : (
          <ProgressBar value={progressValue} max={progressMax} className="flex-1" label="Questions answered" />
        )}
        <SessionClock
          started={started}
          heldFor={heldFor}
          timeLimit={plan.timeLimit}
          timers={timerChoice(settings)}
          run={run}
          running={!done && !checkpoint}
          onTimeUp={finish}
        />
        <button type="button" className="btn btn-soft h-14 w-14 shrink-0 text-2xl" aria-label="Read it to me" onClick={() => speakQuestion(q)}>
          🔊
        </button>
      </header>

      <section ref={stage} key={index} className={`flex flex-1 flex-col gap-5 py-5 short:gap-3 short:py-3 ${run === 11 ? "animate-flip" : index > startAt ? "animate-question-in" : ""}`}>
        <div className="flex animate-rise-in items-start gap-2 sm:gap-4">
          <Critter id={guide && band !== "little" ? subjectGuide(guide, companion) : companion} mood={mood} size={band === "little" ? 110 : 88} className="sm:hidden short:hidden" />
          <Critter id={guide && band !== "little" ? subjectGuide(guide, companion) : companion} mood={mood} size={band === "little" ? 140 : 116} className="hidden sm:block short:hidden" />
          <SpeechBubble className="mt-2 flex-1">
            <p lang={q.lang} className={`font-read font-bold leading-snug ${band === "little" ? "text-3xl sm:text-4xl" : band === "big" ? "text-xl sm:text-2xl" : "text-2xl sm:text-3xl"}`}>
              <SpokenText text={q.prompt} region="prompt" />
            </p>
          </SpeechBubble>
        </div>
        <div className="flex flex-1 flex-col justify-center gap-6">
          {plan.retries && status === "answering" && (
            <div className="flex flex-col items-center gap-2">
              {hinted ? (
                <p className="max-w-2xl rounded-2xl border-[3px] border-help bg-help-soft px-4 py-3 text-center font-read text-lg leading-snug sm:text-xl">
                  <span aria-hidden="true">💡 </span>
                  <SpokenText text={q.hint} region="hint" />
                </p>
              ) : (
                <button type="button" className="btn btn-soft min-h-12 px-5 text-lg" onClick={showHint}>
                  <span aria-hidden="true">💡</span> Need a hint?
                </button>
              )}
            </div>
          )}
          {q.visual && (
            <div className="flex animate-rise-in justify-center" style={{ animationDelay: "80ms" }}>
              <div lang={q.visualLang} className="min-w-0 max-w-full">
                <QuestionVisual visual={q.visual} />
              </div>
            </div>
          )}
          <QuestionBody q={q} status={status} onAttempt={onAttempt} onSlip={onSlip} />
        </div>
        {status !== "answering" && plan.feedback === "bar" && <div className="h-44 shrink-0" aria-hidden="true" />}
      </section>

      {status !== "answering" && plan.feedback === "bar" && (
        <FeedbackBar
          status={status}
          message={message}
          hint={q.hint}
          report={band === "little" || !item || item.fact ? undefined : { unitKey: item.unitKey, prompt: q.prompt, framework: profile.framework, details: reportDetails(q) }}
          onNext={advance}
          onDismiss={() => setStatus("answering")}
          help={
            item && plan.retries && status === "revealed"
              ? {
                  asked: helpAsked,
                  // A grown-up's help list names units, and a fact isn't one.
                  onAsk: item.fact
                    ? undefined
                    : () => {
                        setHelpAsked(true);
                        log([{ type: "help", unit: item.unitKey }]);
                      },
                  onLesson: lesson ? () => setShowLesson(true) : undefined,
                  onSteps: worked ? () => setShowSteps(true) : undefined,
                  onVideo: helpVideo ? () => { setVideoIntro(false); setShowVideo(true); } : undefined,
                }
              : undefined
          }
          last={plan.total !== undefined && index + 1 >= plan.total}
        />
      )}

      {showVideo && helpVideo && item && (
        <Suspense fallback={null}>
          <HelpVideoPlayer
            video={helpVideo}
            onClose={() => setShowVideo(false)}
            intro={videoIntro}
            onNext={advance}
            onLesson={lesson ? () => setShowLesson(true) : undefined}
            onWatched={(seconds, done) => log([{ type: "video", unit: item.unitKey, video: helpVideo.id, watched: seconds, done }])}
          />
        </Suspense>
      )}

      {showSteps && worked && <WorkedSolution solution={worked} onClose={() => setShowSteps(false)} />}

      {showLesson && lesson && (
        <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-ink/40 p-4 backdrop-blur-[2px]" role="dialog" aria-modal="true" aria-label="How it works" onClick={() => setShowLesson(false)}>
          <div className="my-auto flex w-full max-w-2xl animate-pop-in flex-col gap-4 rounded-3xl bg-paper p-4 sm:p-6" onClick={(e) => e.stopPropagation()}>
            <h2 className="text-2xl font-bold">{lessonTitle}</h2>
            <LessonBody lesson={lesson} />
            <button type="button" autoFocus className="btn btn-good min-h-14 text-xl" onClick={() => setShowLesson(false)}>
              Got it
            </button>
          </div>
        </div>
      )}

      <Dialog open={confirmExit} title={plan.mode === "adventure" ? "Stop your adventure?" : "Stop now?"} onClose={() => setConfirmExit(false)}>
        <p className="mb-5 font-read text-lg text-ink-soft">Every answer you gave is already saved.</p>
        <div className="flex flex-col gap-3">
          <button type="button" className="btn btn-good min-h-16 text-2xl" onClick={() => setConfirmExit(false)}>
            Keep playing
          </button>
          <button
            type="button"
            className="btn min-h-14 text-xl"
            onClick={() => {
              setConfirmExit(false);
              if (results.length >= 3) finish();
              else {
                // Stopping on purpose: nothing to come back to.
                if (keepPlace) clearUnfinished(profile.id);
                go("/");
              }
            }}
          >
            Stop
          </button>
        </div>
      </Dialog>
    </Page>
  );
}

/** Each subject's guide appears during mixed modes, unless the child picked their own buddy. */
function subjectGuide(subject: string, companion: string): string {
  if (companion !== "ollie") return companion;
  return { math: "hoot", language: "ruby", science: "bolt", social: "juniper" }[subject] ?? "ollie";
}

function FeedbackBar({
  status,
  message,
  hint,
  report,
  help,
  onNext,
  onDismiss,
  last,
}: {
  status: Status;
  message: string;
  hint: string;
  report?: { unitKey: string; prompt: string; framework?: string; details?: ReportDetails };
  /** After two misses: ask a grown-up for help, or look at the unit's "how it works". */
  help?: { asked: boolean; onAsk?: () => void; onLesson?: () => void; onSteps?: () => void; onVideo?: () => void };
  onNext: () => void;
  onDismiss: () => void;
  last: boolean;
}) {
  const theme =
    status === "correct"
      ? { bg: "bg-good-soft", border: "border-good", icon: "✓", iconBg: "bg-good", text: "text-good-dark" }
      : status === "revealed"
        ? { bg: "bg-help-soft", border: "border-help", icon: "💡", iconBg: "bg-help", text: "text-[#2f6fd6]" }
        : { bg: "bg-nudge-soft", border: "border-nudge", icon: "🤔", iconBg: "bg-nudge", text: "text-nudge-dark" };
  return (
    <div role="status" aria-live="polite" className={`fixed inset-x-0 bottom-0 z-40 animate-slide-up border-t-4 ${theme.bg} ${theme.border}`} style={{ paddingBottom: "max(1rem, env(safe-area-inset-bottom))" }}>
      <div className="relative mx-auto flex max-w-5xl flex-col gap-3 px-4 pt-4 sm:flex-row sm:items-center sm:px-6">
        {report && <ReportQuestion {...report} />}
        <div className="flex flex-1 items-start gap-3">
          <span className={`flex h-14 w-14 shrink-0 animate-pop-in items-center justify-center rounded-full text-3xl text-[#0f172a] ${theme.iconBg}`}>{theme.icon}</span>
          <div>
            <p className={`text-2xl font-bold sm:text-3xl ${theme.text}`}>{message}</p>
            <p className="font-read text-lg leading-snug text-ink sm:text-xl">
              <SpokenText text={hint} region="hint" />
            </p>
            {help && (
              <div className="mt-2 flex flex-wrap items-center gap-2">
                {help.onVideo && (
                  <button type="button" className="btn btn-soft min-h-12 px-4 text-base" onClick={help.onVideo}>
                    <span aria-hidden="true">🎬</span> Watch a short video
                  </button>
                )}
                {help.onSteps && (
                  <button type="button" className="btn btn-soft min-h-12 px-4 text-base" onClick={help.onSteps}>
                    <span aria-hidden="true">✏️</span> Show me step by step
                  </button>
                )}
                {help.onLesson && (
                  <button type="button" className="btn btn-soft min-h-12 px-4 text-base" onClick={help.onLesson}>
                    <span aria-hidden="true">📖</span> Show me another way
                  </button>
                )}
                {help.asked ? (
                  <p className="font-read text-base font-bold text-good-dark">✓ Your grown-up will see you want help with this.</p>
                ) : (
                  help.onAsk && (
                    <button type="button" className="btn btn-soft min-h-12 px-4 text-base" onClick={help.onAsk}>
                      <span aria-hidden="true">🤝</span> Ask a grown-up to help
                    </button>
                  )
                )}
              </div>
            )}
          </div>
        </div>
        {status === "retry" ? (
          <button type="button" className="btn btn-nudge min-h-16 px-8 text-2xl" onClick={onDismiss}>
            OK
          </button>
        ) : (
          <button
            type="button"
            autoFocus
            className={`btn min-h-16 px-10 text-2xl ${status === "correct" ? "btn-good" : "btn-primary"}`}
            style={status === "revealed" ? ({ "--c": "#4f8ef7", "--c-dark": "#2f6fd6" } as CSSProperties) : undefined}
            onClick={onNext}
          >
            {last ? "Finish 🎉" : "Next →"}
          </button>
        )}
      </div>
    </div>
  );
}

/** Up to three friendly "what's next" lines. Nothing here is a loss or a warning: every line points forward. */
function comingUp(d: ReturnType<typeof derivedFor>, plan: Plan, goal: number, now: number): string[] {
  const today = dayKey(now);
  const minutes = Math.floor((d.days[today]?.learnSeconds ?? 0) / 60);
  const lines: string[] = [];
  lines.push(minutes >= goal ? "🎯 You reached today's learning goal!" : `⏱ ${goal - minutes} more ${goal - minutes === 1 ? "minute" : "minutes"} to reach today's goal`);
  lines.push(`⭐ ${d.levelNeed - d.levelXp} XP to Level ${d.level + 1}`);
  if (plan.mode === "daily" || d.dailyDone.includes(today)) lines.push("☀️ A fresh Daily Challenge is waiting tomorrow");
  else lines.push("☀️ Today's Daily Challenge is ready when you are");
  return lines;
}

function Summary({ plan, results, startDerived }: { plan: Plan; results: Result[]; startDerived: ReturnType<typeof derivedFor> }) {
  const profile = useActiveProfile()!;
  const say = useChildSay();
  const d = useDerived();
  const now = useNow();
  const settings = useChildSettings();
  const goal = effectiveGoal(settings, d, dayKey(now)).minutes;
  const ahead = comingUp(d, plan, goal, now);
  const stage = useRef<HTMLDivElement>(null);
  const buddyRef = useRef<HTMLDivElement>(null);
  const [trickTaps, setTrickTaps] = useState(0);
  const total = results.length;
  const correct = results.filter((r) => r.correct).length;
  const ratio = total ? correct / total : 0;
  const stars = total === 0 ? 0 : ratio >= 0.85 ? 3 : ratio >= 0.6 ? 2 : 1;
  const xp = d.xp - startDerived.xp;
  const coins = d.coins - startDerived.coins;
  const unit = getUnitRef(plan.scope, profile.framework);
  const level = unit ? unitLevel(d.units[unit.key]) : -1;
  const info = unit ? levelInfo(profile.framework, profile.grade, level) : undefined;
  const best = plan.mode === "speed" ? (startDerived.speedBest[plan.scope] ?? 0) : 0;
  const newBest = plan.mode === "speed" && correct > best;
  const passed = plan.mode === "challenge" && ratio >= 0.8;
  const factSet = plan.mode === "facts" ? getFactSet(plan.scope) : undefined;
  const facts = factSet ? factSummary(factSet, d.facts) : undefined;
  const factsBefore = factSet ? factSummary(factSet, startDerived.facts).known : 0;
  const celebration = celebrationOf(profile.confetti);
  const factsOn = useFlag("buddy-facts");
  const routineOn = useFlag("practice-routine");
  const buddyMomentsOn = useFlag("buddy-moments");
  const teaserOn = useFlag("next-time-teaser");
  const storiesOn = useFlag("story-library");
  const enabled = settings?.enabledSubjects ?? ["math", "language", "science", "social"];
  const factSeed = `${profile.id}${dayKey(now)}${plan.scope}${total}`;
  const factSubject = unit?.course.subject ?? factSubjectFor(enabled, factSeed);
  const factText = factsOn && total > 0 && plan.mode !== "speed" && plan.mode !== "facts" && factSubject ? buddyFact(factSubject, factSeed) : undefined;
  const fact = factText && factSubject ? { text: factText, critter: getSubjectMeta(factSubject).mascot } : undefined;
  const moment = total > 0 ? streakMoment(startDerived.streak?.current ?? 0, d.streak?.current ?? 0) : undefined;
  const keptRoutine = routineOn && total > 0 ? routineKeptLine(getRoutine(settings?.routine), now) : undefined;
  const buddyName = getCritter(profile.companion ?? "ollie").name;
  const sessionUnitKeys = [plan.scope, ...results.flatMap((r) => (r.unitKey ? [r.unitKey] : []))];
  const grewUnits = buddyMomentsOn && total > 0 ? levelledUpUnits(startDerived, d, sessionUnitKeys) : [];
  const firstGrew = grewUnits.map((g) => ({ ...g, ref: getUnitRef(g.key, profile.framework) })).find((g) => g.ref);
  const grewInfo = firstGrew ? levelInfo(profile.framework, profile.grade, firstGrew.level) : undefined;
  const postcard =
    firstGrew?.ref && grewInfo
      ? buddyPostcard(buddyName, firstGrew.ref.unit.title, `${grewInfo.icon} ${grewInfo.kidLabel}`, `${profile.id}:${firstGrew.key}:${firstGrew.level}`)
      : undefined;
  const todayMinutes = Math.floor((d.days[dayKey(now)]?.learnSeconds ?? 0) / 60);
  const startedKeys = Object.keys(d.units).filter((k) => enabled.includes(k.split("/")[1] as (typeof enabled)[number]));
  const closeNext = teaserOn && total > 0 ? nextUp(d, startedKeys) : null;
  const closeRef = closeNext ? getUnitRef(closeNext.key, profile.framework) : undefined;
  const closeInfo = closeNext ? levelInfo(profile.framework, profile.grade, closeNext.level) : undefined;
  const hasStories = storiesFor(settings, storiesOn) && Object.keys(d.stories ?? {}).length < 30;
  const nextTime =
    teaserOn && total > 0
      ? buildNextTime({
          minutesToday: todayMinutes,
          goalMinutes: goal,
          closeUnit:
            closeNext && closeRef && closeInfo
              ? { title: closeRef.unit.title, questions: closeNext.questions, icon: closeInfo.icon, kidLabel: closeInfo.kidLabel }
              : undefined,
          hasUnreadStories: hasStories,
        })
      : undefined;

  useEffect(() => {
    if (total === 0) return;
    sounds.complete();
    if (moment) setTimeout(() => sounds.streakMoment(), 600);
    celebrate(celebration.emoji, celebration.pattern);
    const timers = Array.from({ length: stars }, (_, i) =>
      setTimeout(() => {
        sounds.starLand(i);
        replay(stage.current, "animate-screen-thump");
      }, 700 + i * 380),
    );
    return () => timers.forEach(clearTimeout);
    // Celebrate once, when the summary first shows.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const headline =
    plan.mode === "speed"
      ? newBest
        ? "New best! 🏆"
        : "Time's up!"
      : plan.mode === "challenge"
        ? passed
          ? "Challenge passed! 🛡️"
          : "Good effort!"
        : `You did it, ${profile.name}!`;

  return (
    <Page className="items-center justify-center text-center">
      <div ref={stage} className="flex w-full max-w-xl flex-col items-center gap-5">
        <div ref={buddyRef}>
          <Companion mood="cheer" size={150} />
        </div>
        <h1 className="animate-pop-in text-4xl font-bold sm:text-5xl">{headline}</h1>

        {buddyMomentsOn && total > 0 && (
          <div className="flex flex-col items-center gap-1">
            <button
              type="button"
              className="btn btn-soft min-h-14 px-5 text-lg"
              onClick={(e) => {
                const trick = pickTrick(d.level, trickTaps);
                setTrickTaps((n) => n + 1);
                sounds.pop(3);
                burstFrom(e.currentTarget, 18);
                replay(buddyRef.current, trick.anim);
              }}
            >
              ✋ High-five {buddyName}!
            </button>
            {trickTaps > 0 && (
              <p className="font-read text-base font-bold text-ink-soft" role="status">
                {(() => {
                  const trick = pickTrick(d.level, trickTaps - 1);
                  const art = /^[aeiou]/i.test(trick.name) ? "an" : "a";
                  return `${trick.icon} ${buddyName} did ${art} ${trick.name}!`;
                })()}
              </p>
            )}
          </div>
        )}

        {plan.mode === "speed" ? (
          <p className="text-3xl font-bold">
            ⚡ {correct} right {best > 0 && <span className="text-xl text-ink-soft">(best: {Math.max(best, correct)})</span>}
          </p>
        ) : (
          <div className="flex gap-3" role="img" aria-label={`${stars} of 3 stars`}>
            {[0, 1, 2].map((i) => (
              <svg key={i} aria-hidden="true" width="84" height="84" viewBox="0 0 24 24" className={i < stars ? "animate-star-land" : ""} style={{ animationDelay: `${520 + i * 380}ms` }}>
                <path
                  d="M12 2.5l2.9 6 6.6.8-4.9 4.6 1.3 6.5L12 17.1l-5.9 3.3 1.3-6.5L2.5 9.3l6.6-.8z"
                  fill={i < stars ? "var(--color-star)" : "#e5e7eb"}
                  stroke={i < stars ? "#e0a100" : "#d1d5db"}
                  strokeWidth="1.2"
                  strokeLinejoin="round"
                />
              </svg>
            ))}
          </div>
        )}

        <div className="flex flex-wrap justify-center gap-2 animate-rise-in" style={{ animationDelay: "1.2s" }}>
          <span className="rounded-full bg-white px-4 py-2 text-lg font-bold shadow-[0_4px_0_var(--color-line)]">
            ✅ {correct}/{total} first try
          </span>
          <span className="rounded-full bg-[#ede9fe] px-4 py-2 text-lg font-bold text-[#6d3fd6]">+{xp} XP</span>
          <span className="rounded-full bg-[#fff4cc] px-4 py-2 text-lg font-bold text-[#7a5700]">🪙 +{coins}</span>
        </div>

        {keptRoutine && (
          <p className="rounded-full bg-good-soft px-4 py-1.5 text-base font-bold text-good-dark animate-rise-in" data-testid="routine-kept">
            {say(keptRoutine)}
          </p>
        )}

        {postcard && (
          <div className="card flex w-full items-center gap-3 border-good bg-good-soft p-4 text-left animate-rise-in" style={{ animationDelay: "1.35s" }} data-testid="buddy-moment">
            <span aria-hidden="true" className="text-4xl">💌</span>
            <p className="font-read text-lg font-bold text-good-dark">{say(postcard)}</p>
          </div>
        )}

        {fact && (
          <div className="card flex w-full items-center gap-3 p-3 text-left animate-rise-in" style={{ animationDelay: "1.3s" }} data-testid="buddy-fact">
            <Critter id={fact.critter} mood="happy" size={56} />
            <div>
              <p className="text-sm font-bold text-ink-soft">Did you know?</p>
              <p className="font-read text-lg">{say(fact.text)}</p>
            </div>
          </div>
        )}

        {moment && (
          <div className="card flex w-full items-center gap-4 p-4 text-left animate-rise-in" style={{ animationDelay: "1.4s" }}>
            <span aria-hidden="true" className="text-5xl animate-wiggle">🔥</span>
            <div>
              <p className="text-2xl font-bold">{moment.title}</p>
              <p className="font-read text-base text-ink-soft">{moment.line}</p>
            </div>
          </div>
        )}

        {unit && info && (
          <div className="card flex w-full items-center gap-4 p-4 text-left animate-rise-in" style={{ animationDelay: "1.5s" }}>
            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full text-4xl" style={{ background: `${info.colour}22`, outline: `3px solid ${info.colour}` }}>
              {info.icon}
            </span>
            <div>
              <p className="text-sm font-semibold text-ink-soft">{unit.unit.title}</p>
              <p className="text-2xl font-bold" style={{ color: info.colour }}>
                {info.label} <span className="text-base font-semibold text-ink-soft">({info.kidLabel})</span>
              </p>
              <p className="font-read text-base text-ink-soft">{say(nextStep(d.units[unit.key]))}</p>
            </div>
          </div>
        )}

        {facts && (
          <div className="card flex w-full flex-col gap-2 p-4 text-left animate-rise-in" style={{ animationDelay: "1.5s" }}>
            <p className="text-2xl font-bold">
              {facts.set.emoji} You know {facts.known} of {facts.total} {facts.set.noun}
            </p>
            <ProgressBar value={facts.known} max={facts.total} label={`${facts.set.title} you know`} />
            <p className="font-read text-base text-ink-soft">
              {facts.known > factsBefore
                ? `${facts.known - factsBefore} new ${facts.known - factsBefore === 1 ? "fact" : "facts"} today! A fact counts once you get it right twice in a row.`
                : "A fact counts once you get it right twice in a row. Tricky ones come back more often."}
            </p>
          </div>
        )}

        <MysteryBox answers={total} />

        {nextTime?.stopLine && (
          <p className="card w-full border-good bg-good-soft p-3 text-center font-read text-lg font-bold text-good-dark animate-rise-in" data-testid="clean-stop">
            {say(nextTime.stopLine)}
          </p>
        )}

        {total > 0 && (
          <div className="card w-full p-4 text-left animate-rise-in" style={{ animationDelay: "1.8s" }}>
            <h2 className="mb-1 text-lg font-bold">Coming up</h2>
            <ul className="flex flex-col gap-1 font-read text-lg">
              {ahead.map((line) => (
                <li key={line}>{line}</li>
              ))}
              {nextTime?.teaser && <li>{say(nextTime.teaser)}</li>}
            </ul>
          </div>
        )}

        <div className="mt-2 flex w-full flex-col gap-3 sm:flex-row">
          <button type="button" className="btn btn-soft min-h-16 flex-1 text-xl" onClick={() => go("/session", { mode: plan.mode, scope: plan.scope, ...(plan.skill ? { skill: plan.skill } : {}), ...(plan.title === "Just 5" ? { quick: "1" } : {}), r: Date.now() }, true)}>
            ↻ Play again
          </button>
          <button type="button" className="btn btn-good min-h-16 flex-1 text-xl" onClick={() => go(unit ? `/practice/${unit.course.subject}` : factSet ? "/facts" : "/")}>
            {unit ? "More lessons →" : factSet ? "More facts →" : "Home →"}
          </button>
        </div>
        {total > 0 && <SaveProgress />}
      </div>
    </Page>
  );
}

/** The right answer and the child's first wrong answer, for the plain choice and typed questions that have them. */
function detailFields(q: Question, given: string | undefined): { a?: string; g?: string } {
  const a = answerLabel(answerText(q));
  const g = answerLabel(given);
  return { ...(a ? { a } : {}), ...(g ? { g } : {}) };
}
