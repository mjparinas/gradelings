import { hashSeed } from "@/content/random";
import { growthStage } from "./buddy";
import type { Derived } from "./derive";
import { unitLevel } from "./proficiency";

// Positive-only buddy moments on the lesson summary: high-five tricks unlocked as the buddy grows,
// and celebratory postcards when a practised unit grows into Sprout, Tree or Star. A buddy is never
// sad, hungry or disappointed when a child takes days off.

export interface BuddyTrick {
  id: string;
  stage: 1 | 2 | 3 | 4 | 5;
  name: string;
  anim: string;
  icon: string;
}

export const BUDDY_TRICKS: readonly BuddyTrick[] = [
  { id: "hop", stage: 1, name: "Happy hop", anim: "animate-idle-hop", icon: "🐾" },
  { id: "tilt", stage: 2, name: "Explorer wiggle", anim: "animate-idle-tilt", icon: "🧭" },
  { id: "stretch", stage: 3, name: "Cape stretch", anim: "animate-idle-stretch", icon: "🦸" },
  { id: "spin", stage: 4, name: "Hero spin", anim: "animate-idle-spin", icon: "🏅" },
  { id: "flip", stage: 5, name: "Royal flip", anim: "animate-flip", icon: "👑" },
];

export function unlockedTricks(level: number): BuddyTrick[] {
  const stage = growthStage(level).stage;
  return BUDDY_TRICKS.filter((t) => t.stage <= stage);
}

export function pickTrick(level: number, tapIndex: number): BuddyTrick {
  const tricks = unlockedTricks(level);
  return tricks[Math.max(0, tapIndex) % tricks.length];
}

export interface LevelUp {
  key: string;
  level: number;
}

/** Units practised in this session that moved up into Sprout (1), Tree (2) or Star (3). */
export function levelledUpUnits(
  before: Pick<Derived, "units">,
  after: Pick<Derived, "units">,
  keys: readonly string[],
): LevelUp[] {
  const seen = new Set<string>();
  const out: LevelUp[] = [];
  for (const key of keys) {
    if (!key || seen.has(key)) continue;
    seen.add(key);
    const prev = unitLevel(before.units?.[key]);
    const next = unitLevel(after.units?.[key]);
    if (next >= 1 && next > prev) out.push({ key, level: next });
  }
  return out;
}

const POSTCARDS = [
  (buddy: string, unit: string, level: string) => `${buddy} did a happy dance — you grew ${unit} to ${level}!`,
  (buddy: string, unit: string, level: string) => `Postcard from ${buddy}: ${unit} just grew into ${level}!`,
  (buddy: string, unit: string, level: string) => `${buddy} learned a victory cheer for your ${level} in ${unit}!`,
  (buddy: string, unit: string, level: string) => `${buddy} is beaming — ${unit} is now ${level}!`,
] as const;

export function buddyPostcard(buddyName: string, unitTitle: string, kidLevelLabel: string, seed: string): string {
  const idx = hashSeed(seed) % POSTCARDS.length;
  return POSTCARDS[idx](buddyName, unitTitle, kidLevelLabel);
}
