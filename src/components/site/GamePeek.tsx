"use client";

import { useEffect, useRef, useState } from "react";
import { onColour } from "@/lib/contrast";
import { burstFrom, replay } from "@/lib/juice";
import { sounds } from "@/lib/sound";

/** One tap-to-try round for a game tile on the home page. Region-free, so it suits every visitor. */
export interface Peek {
  prompt: string;
  choices: string[];
  answer: string;
}

export const PEEKS: Record<string, Peek> = {
  munchers: { prompt: "Munch the even number", choices: ["7", "4", "9"], answer: "4" },
  ninja: { prompt: "Slice the word “said”", choices: ["sad", "said", "sand"], answer: "said" },
  catch: { prompt: "Catch the living thing", choices: ["🪨", "🐸", "🧦"], answer: "🐸" },
  bubbles: { prompt: "Pop the word that starts like “ball”", choices: ["doll", "fan", "bat"], answer: "bat" },
};

const NAMES: Record<string, string> = { "🪨": "rock", "🐸": "frog", "🧦": "sock" };

export interface GameTile {
  id: string;
  title: string;
  icon: string;
  subject: string;
  desc: string;
  colour: string;
}

/** A game card with a one-question taste of the game: choices bob in like the real thing, and a right tap pops. */
export function GamePeek({ game }: { game: GameTile }) {
  const peek = PEEKS[game.id];
  const [missed, setMissed] = useState<string[]>([]);
  const [won, setWon] = useState(false);
  const [seen, setSeen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const ink = onColour(game.colour);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      observer.disconnect();
      setSeen(true);
    }, { threshold: 0.6 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="flex flex-col rounded-3xl p-5" style={{ background: game.colour, color: ink }}>
      <p className="text-4xl" aria-hidden="true">
        {game.icon}
      </p>
      <h3 className="mt-2 text-xl font-bold">{game.title}</h3>
      <p className="text-sm font-semibold opacity-90">{game.subject}</p>
      <p className="mt-1 font-read text-sm">{game.desc}</p>
      {peek && (
        <div role="group" aria-label={`Try ${game.title}`} className="mt-auto pt-3">
          <p className="font-read text-sm font-bold">{peek.prompt}</p>
          <div className="mt-2 flex justify-around gap-2">
            {peek.choices.map((c, i) => {
              const out = missed.includes(c);
              const right = won && c === peek.answer;
              return (
                <button
                  key={c}
                  type="button"
                  aria-label={NAMES[c] ?? c}
                  aria-disabled={won || out}
                  className={`min-h-12 min-w-12 rounded-full bg-white px-3 font-read text-lg font-bold text-[#0f172a] shadow ${out ? "opacity-50 line-through" : ""} ${right ? "ring-4 ring-white motion-safe:animate-correct-pop" : won ? "opacity-50" : seen ? "motion-safe:animate-float" : ""}`}
                  // One bob each, done within 5 s, so nothing keeps moving beside the text (WCAG 2.2.2).
                  style={{ animationDelay: `${i * 0.3}s`, animationIterationCount: 1 }}
                  onClick={(e) => {
                    if (won || out) return;
                    if (c === peek.answer) {
                      setWon(true);
                      sounds.correct();
                      burstFrom(e.currentTarget, 16);
                    } else {
                      setMissed((m) => [...m, c]);
                      replay(e.currentTarget, "animate-wiggle");
                    }
                  }}
                >
                  {right && <span aria-hidden="true">✓ </span>}
                  {c}
                </button>
              );
            })}
          </div>
          <p aria-live="polite" className="mt-2 min-h-5 font-read text-sm">
            {won ? "Got it! The full game is earned with practice." : missed.length > 0 ? "Not that one. Have another look!" : ""}
          </p>
        </div>
      )}
    </div>
  );
}
