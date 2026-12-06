import { pick, randInt } from "../../random";
import type { Question } from "../../types";
import { num, pickOne } from "../../washington/units/math-kit";
import { mixUnit, type Difficulty } from "./kit";

const clock = (minutes: number) => {
  const hour = Math.floor(minutes / 60);
  return `${hour % 12 || 12}:${String(minutes % 60).padStart(2, "0")} ${hour < 12 ? "a.m." : "p.m."}`;
};

const startTime = () => randInt(8 * 12, 15 * 12) * 5;
const duration = (d: Difficulty) => randInt(d === 1 ? 4 : 10, d === 1 ? 11 : 30) * 5;
const activities = ["The bike ride", "The soccer game", "The movie", "Art class", "The museum visit"];

function elapsed(d: Difficulty): Question {
  const start = startTime();
  const length = duration(d);
  return num(`${pick(activities)} runs from ${clock(start)} to ${clock(start + length)} How many minutes is that?`, length, "Count up from the start to the end. Each full hour adds 60 minutes.", { step: 5 });
}

function findTime(d: Difficulty, backwards: boolean): Question {
  const start = startTime();
  const length = duration(d);
  const end = start + length;
  const known = backwards ? end : start;
  const answer = backwards ? start : end;
  const prompt = `A class ${backwards ? "ends" : "starts"} at ${clock(known)} It lasts ${length} minutes. When does it ${backwards ? "start" : "end"}?`;
  const distractors = [answer - 10, answer + 10, answer + 60].map(clock);
  return pickOne(prompt, clock(answer), distractors, `Count ${backwards ? "back" : "forward"} ${length} minutes from ${clock(known)}`);
}

function trip(d: Difficulty): Question {
  const start = startTime();
  const first = duration(d);
  const stop = randInt(2, 6) * 5;
  const last = duration(d);
  const end = start + first + stop + last;
  return pickOne(
    `A trip starts at ${clock(start)} The two rides take ${first} and ${last} minutes, with a ${stop}-minute stop between them. When does the trip end?`,
    clock(end),
    [end - stop, end - last - stop, end + 60].map(clock),
    `Add both rides and the stop: ${first} + ${stop} + ${last} = ${first + stop + last} minutes. Count forward from the start.`,
  );
}

export const ELAPSED_TIME_4 = mixUnit({
  id: "va-g4-time-and-duration",
  title: "Elapsed Time",
  emoji: "⏰",
  blurb: "Find a start time, end time or duration.",
  parentNote: "Single-step and multistep problems with start times, end times and durations, in hours and minutes within a 12-hour period.",
  standards: ["4.MG.2", "solving elapsed-time problems with hours and minutes within a 12-hour period"],
  make: (d) => [elapsed(d), elapsed(d), elapsed(d), findTime(d, false), findTime(d, false), findTime(d, true), findTime(d, true), trip(d)],
});
