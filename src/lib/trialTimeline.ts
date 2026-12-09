import { FREE_UNITS_PER_COURSE, TRIAL_DAYS, TRIAL_RECAP_DAYS_LEFT } from "./plan";

/**
 * Day of the trial when the mid-trial reminder email window opens (days left =
 * `TRIAL_RECAP_DAYS_LEFT`). Read from plan timings so copy never hard-codes lengths.
 */
export const TRIAL_REMINDER_DAY = TRIAL_DAYS - TRIAL_RECAP_DAYS_LEFT;

export type TrialTimelineStep = { when: string; what: string };

/**
 * Transparent free-trial steps for pricing and Subscription: no card on day one,
 * a mid-trial email, then the end with free units kept and a charge only if they subscribed.
 */
export function trialTimelineSteps(): TrialTimelineStep[] {
  return [
    {
      when: "Today",
      what: "Everything unlocks. No card needed.",
    },
    {
      when: `Day ${TRIAL_REMINDER_DAY}`,
      what: "We email a reminder while there's still time left in the trial.",
    },
    {
      when: `Day ${TRIAL_DAYS}`,
      what: `The trial ends. The first ${FREE_UNITS_PER_COURSE} units of every course stay free. You're charged only if you subscribed during the trial.`,
    },
  ];
}
