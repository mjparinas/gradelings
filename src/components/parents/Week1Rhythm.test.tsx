// @vitest-environment jsdom
import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { RHYTHM_WINDOW_DAYS, showWeek1Rhythm } from "@/lib/familyGoal";
import type { Profile } from "@/lib/model";

const flagState = vi.hoisted(() => ({ on: true }));
vi.mock("@/lib/remoteFlags", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/remoteFlags")>();
  return { ...actual, useFlag: (k: string) => (k === "week-one-rhythm" ? flagState.on : true) };
});
vi.mock("@/lib/localdb", () => ({
  getKV: vi.fn().mockResolvedValue(undefined),
  setKV: vi.fn().mockResolvedValue(undefined),
  putEvents: vi.fn().mockResolvedValue(undefined),
  allEvents: vi.fn().mockResolvedValue([]),
  deleteProfileEvents: vi.fn().mockResolvedValue(undefined),
  clearAll: vi.fn().mockResolvedValue(undefined),
}));

import { useStore } from "@/lib/store";
import { Week1Rhythm } from "./Week1Rhythm";

const DAY = 86_400_000;
const makeChild = (createdAt: number): Profile => ({
  id: "c1",
  name: "Maya",
  avatar: "ollie",
  colour: "#fff",
  grade: "3",
  framework: "ca-bc",
  createdAt,
  updatedAt: createdAt,
});

beforeEach(() => {
  localStorage.clear();
  flagState.on = true;
  useStore.setState({ profiles: [], settings: {}, events: [], family: { plan: "trial", trialEndsAt: Date.now() + 10 * DAY, updatedAt: 1 } });
});

describe("showWeek1Rhythm", () => {
  it("shows only during the first week when no weekly goal is set", () => {
    const now = 1_700_000_000_000;
    expect(showWeek1Rhythm(now - 2 * DAY, undefined, now)).toBe(true);
    expect(showWeek1Rhythm(now - 2 * DAY, 3, now)).toBe(false);
    expect(showWeek1Rhythm(now - (RHYTHM_WINDOW_DAYS + 1) * DAY, undefined, now)).toBe(false);
  });
});

describe("Week1Rhythm", () => {
  it("renders nothing when the flag is off", () => {
    flagState.on = false;
    const { container } = render(<Week1Rhythm p={makeChild(Date.now() - DAY)} />);
    expect(container).toBeEmptyDOMElement();
  });

  it("lets a parent set the weekly goal in one tap and confirms it", () => {
    const p = makeChild(Date.now() - DAY);
    render(<Week1Rhythm p={p} />);
    fireEvent.click(screen.getByRole("button", { name: "3 days" }));
    expect(useStore.getState().settings[p.id]?.weeklyGoalDays).toBe(3);
    expect(screen.getByRole("status")).toHaveTextContent("Weekly rhythm set to 3 days a week for Maya");
  });

  it("dismisses when the parent taps Not now", () => {
    const p = makeChild(Date.now() - DAY);
    const { container } = render(<Week1Rhythm p={p} />);
    fireEvent.click(screen.getByRole("button", { name: "Not now" }));
    expect(container).toBeEmptyDOMElement();
  });
});
