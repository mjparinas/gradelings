import { lesson, type GradeLessons } from "../../lessons";

// Lessons for Tennessee's own Grade 9 units, attached in ../g9.ts so they ship in Tennessee's download.
export const LESSONS: GradeLessons = {
  "social/tn-g9-inflation-jobs-policy": lesson(
    [
      "Price stability, full employment and economic growth are goals that shape policy.",
      "Fiscal policy is taxes and spending, set by Congress and the president. Monetary policy is interest rates and the money supply, set by the Federal Reserve.",
      "Rising inflation often brings higher rates to slow borrowing; high unemployment often brings lower rates, tax cuts or more spending to support demand.",
    ],
    "Inflation is rising quickly. Which Fed action is meant to slow it, and why?",
    [
      "Higher interest rates make borrowing cost more.",
      "People and businesses spend less, so price rises cool.",
    ],
    "raise interest rates to slow borrowing and spending",
  ),
};
