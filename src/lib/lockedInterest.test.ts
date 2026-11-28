// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from "vitest";
import { clearLockedInterest, LOCKED_INTEREST_DAYS, lockedInterestLine, readLockedInterests, recordLockedInterest } from "./lockedInterest";

const DAY = 86_400_000;
const NOW = new Date(2026, 10, 28, 12, 0, 0).getTime();

beforeEach(() => {
  localStorage.clear();
});

describe("lockedInterest", () => {
  it("records the latest locked item per child and reads it back", () => {
    recordLockedInterest("p1", "Fractions", NOW);
    recordLockedInterest("p1", "Place value", NOW + 1000);
    recordLockedInterest("p2", "Arcade", NOW);
    expect(readLockedInterests(NOW + 2000)).toEqual({
      p1: { label: "Place value", at: NOW + 1000 },
      p2: { label: "Arcade", at: NOW },
    });
  });

  it("drops entries older than LOCKED_INTEREST_DAYS", () => {
    recordLockedInterest("p1", "Fractions", NOW - (LOCKED_INTEREST_DAYS + 1) * DAY);
    recordLockedInterest("p2", "Arcade", NOW - 2 * DAY);
    expect(readLockedInterests(NOW)).toEqual({ p2: { label: "Arcade", at: NOW - 2 * DAY } });
  });

  it("clears one child or all children", () => {
    recordLockedInterest("p1", "Fractions", NOW);
    recordLockedInterest("p2", "Arcade", NOW);
    clearLockedInterest("p1");
    expect(readLockedInterests(NOW)).toEqual({ p2: { label: "Arcade", at: NOW } });
    clearLockedInterest();
    expect(readLockedInterests(NOW)).toEqual({});
  });

  it("formats a calm, factual line for today, yesterday and earlier in the week", () => {
    expect(lockedInterestLine("Maya", "Fractions", NOW, NOW)).toBe("Maya tried to open Fractions today.");
    expect(lockedInterestLine("Maya", "Fractions", NOW - DAY, NOW)).toBe("Maya tried to open Fractions yesterday.");
    expect(lockedInterestLine("Maya", "Fractions", NOW - 3 * DAY, NOW)).toBe("Maya tried to open Fractions recently.");
  });
});
