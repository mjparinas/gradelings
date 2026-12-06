"use client";

import { useState } from "react";
import { burstFrom, celebrate, floatText } from "@/lib/juice";
import { TRIAL_DAYS } from "@/lib/plan";
import { sounds } from "@/lib/sound";
import { Critter, type Mood } from "../Critter";
import { AppLink } from "./AppLink";
import { useCarousel } from "./useCarousel";

// The home page's hero preview: a few drawn questions, one per subject, each caught mid-hint.
// Every slide sits in the same grid cell, so the card is as tall as the tallest one and never
// changes size as it turns. Interactive previews advance only when the visitor navigates.

export type GallerySlide = {
  subject: string;
  /** Subject colour; text on it is dark navy (see onColour). */
  colour: string;
  critter: string;
  prompt: string;
  choices: string[];
  /** The choice already tried and crossed out. */
  wrong: string;
  answer: string;
  hint: string;
};

export const SLIDES: GallerySlide[] = [
  { subject: "Math", colour: "#4f8ef7", critter: "hoot", prompt: "What is 3 × 4?", choices: ["7", "10", "12", "14"], wrong: "7", answer: "12", hint: "So close! Think of 3 groups of 4. Try again." },
  { subject: "Reading", colour: "#e9559a", critter: "ruby", prompt: "Which word rhymes with “cat”?", choices: ["dog", "hat", "cup", "sun"], wrong: "cup", answer: "hat", hint: "Nice try! Say each one out loud. Which ends with “-at”?" },
  { subject: "Science", colour: "#25b47e", critter: "bolt", prompt: "What do plants need to make food?", choices: ["light", "sand", "salt", "glue"], wrong: "sand", answer: "light", hint: "Good thinking! Leaves soak up something from the sky." },
  { subject: "Social studies", colour: "#ff9636", critter: "juniper", prompt: "Which way does a compass needle point?", choices: ["north", "south", "east", "west"], wrong: "south", answer: "north", hint: "Almost! It points to the top of most maps." },
  { subject: "Math", colour: "#4f8ef7", critter: "hoot", prompt: "Which fraction is the biggest?", choices: ["⅛", "¼", "⅓", "½"], wrong: "⅛", answer: "½", hint: "Good try! The more pieces you cut, the smaller each one gets." },
  { subject: "French", colour: "#7c4fe0", critter: "ollie", prompt: "How do you say “red” in French?", choices: ["bleu", "rouge", "vert", "jaune"], wrong: "vert", answer: "rouge", hint: "Think of a strawberry. What colour is it?" },
];

/** How a slide's character looks: waving hello, a gentle "oops" after a miss, cheering once it's solved. */
export function slideMood(tried: string[], answer: string, interactive: boolean): Mood {
  if (!interactive) return "think";
  if (tried.includes(answer)) return "cheer";
  return tried.length > 0 ? "oops" : "wave";
}

/** The end card's line, kind whatever the score: misses got a hint, as they do in the app. */
export function doneLine(total: number, firstTry: number): string {
  if (firstTry === total) return `All ${total} right on the first try!`;
  if (firstTry === 0) return `All ${total} done! Every miss came with a hint, just like in the app.`;
  return `All ${total} done! ${firstTry} right on the first try, and a hint for the rest.`;
}

export function QuestionGallery({ slides = SLIDES, interactive = false }: { slides?: GallerySlide[]; interactive?: boolean }) {
  const [attempts, setAttempts] = useState<Record<number, string[]>>({});
  const { current, playing, go, regionProps } = useCarousel(slides.length, !interactive);
  const solvedCount = slides.filter((s, i) => attempts[i]?.includes(s.answer)).length;
  const firstTry = slides.filter((s, i) => attempts[i]?.[0] === s.answer).length;
  const allDone = interactive && solvedCount === slides.length;

  const arrow = "absolute top-1/2 z-10 flex size-11 -translate-y-1/2 items-center justify-center rounded-full text-ink-soft hover:text-ink";
  const chevron = "flex size-8 items-center justify-center rounded-full border-2 border-line bg-white text-lg leading-none font-bold";

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Sample questions"
      className="card relative px-11 py-4"
      {...regionProps}
    >
      <button type="button" className={`${arrow} left-0`} aria-label="Previous question" onClick={() => go(-1)}>
        <span className={chevron} aria-hidden="true">‹</span>
      </button>
      {interactive && <p className="mb-3 font-read text-sm text-ink-soft">Try a question. Pick an answer below.</p>}
      <div className="grid" aria-live={playing ? "off" : "polite"}>
        {slides.map((s, i) => {
          const on = i === current;
          const tried = attempts[i] ?? [];
          const solved = tried.includes(s.answer);
          return (
            <div
              key={i}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${slides.length}: ${s.subject}`}
              aria-hidden={!on}
              inert={!on}
              data-current={on || undefined}
              className={`col-start-1 row-start-1 flex flex-col motion-safe:transition-opacity motion-safe:duration-500 ${on ? "opacity-100" : "invisible opacity-0"}`}
            >
              <div className="flex items-center gap-3">
                <Critter id={s.critter} mood={slideMood(tried, s.answer, interactive)} size={56} />
                <div className="min-w-0">
                  <span className="inline-block rounded-full px-2 py-0.5 text-xs font-bold text-[#0f172a]" style={{ background: s.colour }}>
                    {s.subject}
                  </span>
                  <p className="font-read text-xl font-semibold">{s.prompt}</p>
                </div>
              </div>
              <ul className={`mt-3 grid grid-cols-2 gap-2 font-read text-lg ${interactive ? "lg:grid-cols-4" : "sm:grid-cols-4"}`} aria-label="Choices">
                {s.choices.map((c) => (
                  <li key={c} className={interactive ? "" : `rounded-xl border-2 border-line py-2 text-center ${c === s.wrong ? "text-ink-soft line-through" : "bg-white"}`}>
                    {interactive ? (
                      <button
                        type="button"
                        aria-disabled={solved || tried.includes(c)}
                        className={`min-h-12 w-full rounded-xl border-2 border-line px-1 py-2 text-center ${solved && c === s.answer ? "bg-[#d8f3e4] font-bold" : tried.includes(c) ? "bg-paper text-ink-soft line-through" : "bg-white hover:border-ink"}`}
                        onClick={(e) => {
                          if (solved || tried.includes(c)) return;
                          if (c === s.answer) {
                            sounds.correct();
                            burstFrom(e.currentTarget, 18);
                            floatText(e.currentTarget, tried.length === 0 ? "+10 XP" : "+4 XP", "#16925f");
                            if (solvedCount + 1 === slides.length) celebrate([], "fireworks");
                          }
                          setAttempts((previous) => ({ ...previous, [i]: [...(previous[i] ?? []), c] }));
                        }}
                      >
                        {solved && c === s.answer && <span aria-hidden="true">✓ </span>}{c}
                      </button>
                    ) : c}
                  </li>
                ))}
              </ul>
              <p role={interactive && on ? "status" : undefined} className="mt-3 rounded-xl bg-[#fff4cc] px-3 py-2 font-read text-[#5c4300]">
                {interactive ? solved ? "You got it! Try another question with the arrows." : tried.length > 0 ? s.hint : "Take your time. A hint will help if you need another try." : `💡 ${s.hint}`}
              </p>
            </div>
          );
        })}
      </div>
      <button type="button" className={`${arrow} right-0`} aria-label="Next question" onClick={() => go(1)}>
        <span className={chevron} aria-hidden="true">›</span>
      </button>
      <ol className="mt-3 flex justify-center gap-1.5" aria-hidden="true">
        {slides.map((_, i) => (
          <li key={i} className={`size-2 rounded-full ${i === current ? "bg-ink-soft" : "bg-line"}`} />
        ))}
      </ol>
      {interactive && (
        <div aria-live="polite">
          {allDone && (
            <div className="mt-3 flex items-center gap-3 rounded-2xl bg-[#d8f3e4] p-3 motion-safe:animate-pop-in">
              <Critter id="hoot" mood="cheer" size={56} />
              <div className="min-w-0 font-read">
                <p className="font-bold">{doneLine(slides.length, firstTry)} Hoot is impressed 🌟</p>
                <p className="text-sm">Every unit in the app has plenty more, matched to your child&apos;s grade.</p>
                <AppLink href="/play/" className="mt-1 inline-flex min-h-11 items-center font-semibold underline underline-offset-4">
                  Try {TRIAL_DAYS} days free
                </AppLink>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
