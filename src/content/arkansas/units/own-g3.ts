import type { OwnUnits } from "../../placement";
import type { SubjectId } from "../../types";
import { UNITS as math } from "./math-g3";
import { UNITS as science } from "./science-g3";
import { UNITS as social } from "./social-g3";

/** Arkansas's own Grade 3 units, by subject. */
export const OWN: Partial<Record<SubjectId, OwnUnits>> = {
  ...(math.length ? { math: { units: math } } : {}),
  ...(science.length ? { science: { units: science } } : {}),
  ...(social.length ? { social: { units: social } } : {}),
};
