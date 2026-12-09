import { describe, expect, it } from "vitest";
import { FREE_UNITS_PER_COURSE, TRIAL_DAYS, TRIAL_RECAP_DAYS_LEFT } from "./plan";
import { TRIAL_REMINDER_DAY, trialTimelineSteps } from "./trialTimeline";

describe("trialTimelineSteps", () => {
  it("reads every day number from the plan timings, never hard-coded lengths", () => {
    expect(TRIAL_REMINDER_DAY).toBe(TRIAL_DAYS - TRIAL_RECAP_DAYS_LEFT);
    const steps = trialTimelineSteps();
    expect(steps).toHaveLength(3);
    expect(steps[0]).toEqual({ when: "Today", what: "Everything unlocks. No card needed." });
    expect(steps[1].when).toBe(`Day ${TRIAL_REMINDER_DAY}`);
    expect(steps[1].what).toMatch(/email a reminder/i);
    expect(steps[2].when).toBe(`Day ${TRIAL_DAYS}`);
    expect(steps[2].what).toContain(`first ${FREE_UNITS_PER_COURSE} units`);
    expect(steps[2].what).toMatch(/charged only if you subscribed/i);
  });

  it("never claims a charge on day one or that a card is required to start", () => {
    const text = trialTimelineSteps()
      .map((s) => `${s.when} ${s.what}`)
      .join(" ");
    expect(text).toMatch(/No card needed/);
    expect(text).not.toMatch(/Billed in|No charge today|Restore Purchases/i);
  });
});
