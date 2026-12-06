import type { Unit } from "../../types";
import { unitsOf } from "../../placement";
import { courses as ontarioK } from "../../ontario/k";
import { units as ontarioG1Math } from "../../ontario/g1-math";
import { units as albertaKMath } from "../../alberta/k-math";
import { mathUnits as manitobaGkMoreMath } from "../../manitoba/units/gk-more-math";
import { K_UNITS as washingtonMathEarlyK } from "../../washington/units/math-early";
import { BUILD_SHAPES_K } from "../../california/units/math-gk";
import { UNITS as newYorkMathK } from "../../new-york/units/math-k";

// The units Arkansas's Kindergarten math course copies from other frameworks (see ../plan/math.ts). Import only the unit
// files it adopts from, so the grade's download carries those files and not other frameworks' whole grades.
export const POOL: readonly Unit[] = [
  ...unitsOf(ontarioK, "math"),
  ...ontarioG1Math,
  ...albertaKMath,
  ...manitobaGkMoreMath,
  ...washingtonMathEarlyK,
  BUILD_SHAPES_K,
  ...newYorkMathK,
];
