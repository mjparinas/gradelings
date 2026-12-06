"use client";

import { useState } from "react";
import { GROWTH_STAGES } from "@/lib/buddy";
import { sounds } from "@/lib/sound";
import { Critter } from "../Critter";

/** The subject guides a child meets, each with the hello it says when tapped. */
export const GUIDES = [
  { id: "ollie", name: "Ollie", hello: "Hi! I'm Ollie, your guide. Let's go on an Adventure!" },
  { id: "hoot", name: "Hoot", hello: "Hoo-hoo! I'm Hoot. Numbers are my favourite puzzle." },
  { id: "ruby", name: "Ruby", hello: "Hi, I'm Ruby! Want to read a story with me?" },
  { id: "bolt", name: "Bolt", hello: "I'm Bolt! Let's find out how things work." },
  { id: "juniper", name: "Juniper", hello: "Hello! I'm Juniper. Let's explore our world." },
] as const;

/** Tap a guide to say hi, and see how a buddy grows as a child levels up. */
export function BuddyStrip() {
  const [waving, setWaving] = useState<string | null>(null);
  const [stage, setStage] = useState(GROWTH_STAGES.length - 1);
  const said = GUIDES.find((g) => g.id === waving);
  const grown = GROWTH_STAGES[stage];

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="card p-5">
        <h3 className="text-xl font-bold">Tap a guide to say hi</h3>
        <ul className="mt-3 flex flex-wrap justify-center gap-2">
          {GUIDES.map((g, i) => (
            <li key={g.id}>
              <button
                type="button"
                aria-pressed={waving === g.id}
                className="flex min-h-12 flex-col items-center rounded-2xl p-1 font-read text-sm font-semibold hover:bg-paper"
                onClick={() => {
                  setWaving(g.id);
                  sounds.pop(i);
                }}
              >
                <Critter id={g.id} mood={waving === g.id ? "wave" : "happy"} size={64} />
                {g.name}
              </button>
            </li>
          ))}
        </ul>
        <p aria-live="polite" className="mt-3 min-h-12 rounded-xl bg-paper px-3 py-2 text-center font-read">
          {said ? said.hello : "Each subject has its own guide, and every child picks a buddy of their own."}
        </p>
      </div>
      <div className="card p-5">
        <h3 className="text-xl font-bold">A buddy grows with practice</h3>
        <p className="mt-1 font-read text-ink-soft">Levels come from practising, so the buddy dresses up as your child learns.</p>
        <div className="mt-3 flex items-center gap-4">
          <Critter id="ollie" mood="cheer" stage={grown.stage} size={96} key={grown.stage} />
          <p className="font-read" aria-live="polite">
            <b>{grown.name}</b>, from level {grown.level}
            <br />
            <span className="text-ink-soft">{grown.gain}</span>
          </p>
        </div>
        <ol className="mt-3 flex flex-wrap gap-2" aria-label="Growth stages">
          {GROWTH_STAGES.map((s, i) => (
            <li key={s.stage}>
              <button
                type="button"
                aria-pressed={stage === i}
                className={`min-h-11 rounded-full border-2 px-3 font-semibold ${stage === i ? "border-ink bg-white" : "border-line"}`}
                onClick={() => setStage(i)}
              >
                {s.name}
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
