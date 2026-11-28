import { dayKey } from "./model";

// Remembers the last locked unit or mode a child tapped ("Ask a grown-up") on this device only,
// so the parent area can show one calm, factual line ("Maya tried to open Fractions today.").
// Local-only (never synced or sent to the server) and expires after LOCKED_INTEREST_DAYS.

export const LOCKED_INTEREST_KEY = "gradelings.lockedInterest";
export const LOCKED_INTEREST_DAYS = 7;

export interface LockedInterestEntry {
  label: string;
  at: number;
}

type InterestMap = Record<string, LockedInterestEntry>;

function readRaw(): InterestMap {
  try {
    const raw = localStorage.getItem(LOCKED_INTEREST_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
    const out: InterestMap = {};
    for (const [id, entry] of Object.entries(parsed as Record<string, unknown>)) {
      if (entry && typeof entry === "object" && typeof (entry as LockedInterestEntry).label === "string" && typeof (entry as LockedInterestEntry).at === "number") {
        const label = (entry as LockedInterestEntry).label.trim();
        if (label) out[id] = { label, at: (entry as LockedInterestEntry).at };
      }
    }
    return out;
  } catch {
    return {};
  }
}

function writeRaw(map: InterestMap): void {
  try {
    if (Object.keys(map).length === 0) localStorage.removeItem(LOCKED_INTEREST_KEY);
    else localStorage.setItem(LOCKED_INTEREST_KEY, JSON.stringify(map));
  } catch {
    // Private browsing or full storage: ignore.
  }
}

/** Records the latest locked unit or mode a child tried to open on this device. */
export function recordLockedInterest(profileId: string, label: string, now = Date.now()): void {
  const clean = label.trim().slice(0, 80);
  if (!profileId || !clean) return;
  const map = readLockedInterests(now);
  map[profileId] = { label: clean, at: now };
  writeRaw(map);
}

/** Returns recent locked-item taps within LOCKED_INTEREST_DAYS, keyed by profileId. */
export function readLockedInterests(now = Date.now()): InterestMap {
  const cutoff = now - LOCKED_INTEREST_DAYS * 86_400_000;
  const raw = readRaw();
  const out: InterestMap = {};
  for (const [id, entry] of Object.entries(raw)) {
    if (entry.at >= cutoff && entry.at <= now + 86_400_000) out[id] = entry;
  }
  return out;
}

/** Clears one child's remembered tap, or all of them when no profileId is given. */
export function clearLockedInterest(profileId?: string): void {
  if (!profileId) {
    writeRaw({});
    return;
  }
  const map = readRaw();
  delete map[profileId];
  writeRaw(map);
}

/** One calm, factual sentence about what the child tried to open. */
export function lockedInterestLine(name: string, label: string, at: number, now = Date.now()): string {
  const when = dayKey(at) === dayKey(now) ? "today" : dayKey(at) === dayKey(now - 86_400_000) ? "yesterday" : "recently";
  return `${name} tried to open ${label} ${when}.`;
}
