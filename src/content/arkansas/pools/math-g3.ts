import type { Unit } from "../../types";
import { units as ontarioG3Math } from "../../ontario/g3-math";
import { polygons } from "../../manitoba/units/g3-math";
import { G3_UNITS as washingtonMathMiddleG3 } from "../../washington/units/math-middle";
import { course as bcG4Math } from "../../grades/g4/math";

// The units Arkansas's Grade 3 math course copies from other frameworks (see ../plan/math.ts). Import only the unit
// files it adopts from, so the grade's download carries those files and not other frameworks' whole grades. Arkansas
// teaches four-digit place value in Grade 3 (3.NPV.2, 3.NPV.3), so it adopts BC's Grade 4 numbers-to-10000 unit.
export const POOL: readonly Unit[] = [...ontarioG3Math, polygons, ...washingtonMathMiddleG3, ...bcG4Math.units];
