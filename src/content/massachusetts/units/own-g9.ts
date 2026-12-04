import type { OwnUnits } from "../../placement";
import type { SubjectId } from "../../types";
import { PLAN_SOCIAL } from "../plan/social";
import { SOCIAL_COPIES } from "./copies-g9";
import { SOCIAL_9 } from "./social-g9";

const units = [...SOCIAL_9, ...SOCIAL_COPIES];
const plan = PLAN_SOCIAL["9/social"];
const historyI = plan.filter(([, , codes]) => codes.startsWith("USI."));
const additional = plan.filter(([, , codes]) => !codes.startsWith("USI."));

/** Massachusetts's own Grade 9 units. */
export const OWN: Partial<Record<SubjectId, OwnUnits>> = {
  social: {
    units,
    order: [...historyI.map(([id]) => id), ...units.map(({ id }) => id), ...additional.map(([id]) => id)],
  },
};
