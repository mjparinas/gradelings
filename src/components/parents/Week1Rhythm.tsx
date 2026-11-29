"use client";

import { useState } from "react";
import { RHYTHM_CHOICES, showWeek1Rhythm } from "@/lib/familyGoal";
import type { Profile } from "@/lib/model";
import { useFlag } from "@/lib/remoteFlags";
import { useSay } from "@/lib/say";
import { useStore } from "@/lib/store";
import { useNow } from "@/lib/useNow";

const DISMISS_KEY = "gradelings.rhythm.dismissed";

function readDismissed(): Record<string, true> {
  try {
    const raw = localStorage.getItem(DISMISS_KEY);
    return raw ? (JSON.parse(raw) as Record<string, true>) : {};
  } catch {
    return {};
  }
}

function saveDismissed(profileId: string): void {
  try {
    const map = readDismissed();
    map[profileId] = true;
    localStorage.setItem(DISMISS_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage errors.
  }
}

/**
 * One-tap weekly rhythm picker shown on the parent Overview during a child's first week
 * when no weekly goal is set yet (flag `week1-rhythm`). Saves to the existing `weeklyGoalDays` setting.
 */
export function Week1Rhythm({ p }: { p: Profile }) {
  const on = useFlag("week-one-rhythm");
  const now = useNow();
  const say = useSay();
  const goal = useStore((s) => s.settings[p.id]?.weeklyGoalDays);
  const update = useStore((s) => s.updateSettings);
  const [picked, setPicked] = useState<number | null>(null);
  const [dismissed, setDismissed] = useState<boolean>(() => Boolean(readDismissed()[p.id]));

  if (!on) return null;
  if (picked) {
    return (
      <div className="mt-4 rounded-xl bg-good-soft p-3 text-sm" role="status" data-week1-rhythm-saved="">
        🎯 {say(`Weekly rhythm set to ${picked} days a week for ${p.name}. You can change it anytime under Ways to help.`)}
      </div>
    );
  }
  if (dismissed || !showWeek1Rhythm(p.createdAt, goal, now)) return null;

  return (
    <div className="mt-4 rounded-xl border-2 border-[#4f8ef7]/40 bg-[#eef4ff] p-3" data-week1-rhythm="">
      <p className="font-semibold">🎯 {say(`Pick a gentle weekly rhythm for ${p.name}`)}</p>
      <p className="mt-1 text-sm text-ink-soft">Short, steady sessions build real confidence. How many days a week feels right?</p>
      <div className="mt-2 flex flex-wrap items-center gap-2">
        {RHYTHM_CHOICES.map((days) => (
          <button
            key={days}
            type="button"
            className="btn btn-primary min-h-11 px-3 text-sm"
            onClick={() => {
              update(p.id, { weeklyGoalDays: days });
              setPicked(days);
            }}
          >
            {days} days
          </button>
        ))}
        <button
          type="button"
          className="min-h-11 rounded-xl px-3 text-sm font-semibold text-ink-soft underline"
          onClick={() => {
            saveDismissed(p.id);
            setDismissed(true);
          }}
        >
          Not now
        </button>
      </div>
    </div>
  );
}
