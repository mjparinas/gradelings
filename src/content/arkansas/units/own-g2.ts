import type { OwnUnits } from "../../placement";
import type { SubjectId } from "../../types";
import { UNITS as math } from "./math-g2";
import { UNITS as science } from "./science-g2";
import { UNITS as social } from "./social-g2";

/** Arkansas's own Grade 2 units, by subject. */
export const OWN: Partial<Record<SubjectId, OwnUnits>> = {
  ...(math.length ? { math: { units: math } } : {}),
  ...(science.length ? { science: { units: science } } : {}),
  ...(social.length ? { social: { units: social } } : {}),
};
