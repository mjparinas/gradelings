# Iowa

## Framework

- **Id and slug:** `us-ia`, `iowa`. Pre-K and Kindergarten to Grade 9 in math, English language arts, science and social studies. There is no French, because Iowa has no statewide French standards the app follows. Offered to families and in classroom mode.
- **Pre-K:** the 26 shared Pre-K units (`src/content/grades/pk/`), cited by the Iowa Early Learning Standards' indicators for about 4 to 5 years (`7.2.X`) (`src/content/iowa/pk.ts`), checked against `docs/research/iowa/prek/outcomes.json` (sources in `source/`, `fetch.sh`, `build_outcomes.py`). Practice steps only.

## Standards

- **The Iowa Academic Standards**, adopted by the State Board of Education and published by the Iowa Department of Education:
  - **Math** (April 2024, built on the Common Core). Codes carry the cluster letter, as in `4.NBT.A.1`. Grade 9 cites Algebra 1 with the course prefix, as in `A1.A-SSE.A.2`. Iowa moved some Common Core high school standards to Algebra 2, so the units for those are not used.
  - **English language arts** (June 2024, built on the Common Core). Codes look like `RL.4.2`; Grade 9 cites the 9-10 band, as in `RI.9-10.2`.
  - **Science** (May 2025, built on the NGSS). Middle school expectations are each placed in one grade and carry that grade in the code (`6-PS4-1`, `7-LS2-1`, `8-ESS2-5`). Grade 9 cites the high school expectations.
  - **Social studies** (January 2026). Codes are numbered within each grade, as in `SS.4.14`. Grade 9 cites the high school government, economics, financial literacy, US history and world history courses: `SS.9-12.Gov.13`, `SS.9-12.Econ.5`, `SS.9-12.FL.4`, `SS.9-12.US.29` and `SS.9-12.WH.2`.
- **Citations** are `"CODES · text"` (`ias()` in `src/content/iowa/cite.ts`). `src/content/iowa/contract.ts` checks them against `docs/research/iowa/outcomes.json`.
- **Sources** are in `gradelings-research/iowa/source/`. `fetch.sh` downloads them again, and `python3 -I build_outcomes.py` rebuilds `outcomes.json` exactly. The full record is in `gradelings-research/iowa/README.md`.

## Content

- **Math and English language arts** follow Michigan's placement, and so California's, because Iowa teaches the same standards (`src/content/iowa/plan/`). Borrowed units that name another state's places are filtered `ia-` copies (`localCopy`, `units/copies-g*.ts`).
- **Science** follows the same placement in Kindergarten to Grade 5 and Grade 9. Grades 6 to 8 follow Iowa's own grade for each middle school expectation:
  - Grade 6: cells and body systems, the senses, heat and light, chemical thermal devices (`6-PS1-6`), and Earth's surface and history.
  - Grade 7: forces, fields and energy, ecosystems, the water cycle, plant and animal reproduction, fair tests of heat transfer, and the solar system.
  - Grade 8: atoms and reactions, heredity and selection, the fossil record, weather and climate, and human impact.
- **Iowa science copies:** units built around California places are `ia-` copies with Iowa examples. These include prairies and wetlands, the Mississippi and Missouri rivers, the Iowa Great Lakes, the Loess Hills, tornadoes and floods, wind power and ethanol, and the Devonian Fossil Gorge.
- **Social studies** follows each grade's theme in the 2026 standards. The rest of each grade uses general adopted units.

  | Grade | Theme | Iowa's own units |
  | --- | --- | --- |
  | K | Me and My Community | rules here and there |
  | 1 | Places Near and Far | Iowa places and festivals |
  | 2 | Our State | Iowa's Native nations, communities and what makes Iowa unique, who runs Iowa |
  | 3 | America's Early Story | the first nations and explorers of the Upper Mississippi, Native governments, credit |
  | 4 | Our New Nation | settling Iowa, immigrants to Iowa, protecting personal financial information |
  | 5 | Our Changing Nation | railroads, industry and Iowa's equal-rights cases, borrowing, saving and taxes |
  | 6 | Ancient and Medieval World Studies | Iowa's geography, resources and climate compared with other regions |
  | 7 | Modern World Studies | Iowa in the world |
  | 8 | U.S. History and Civics | Iowa and the nation, personal finance |
  | 9 | government, economics, financial literacy, US and world history | governing Iowa, under the 1857 constitution |

- **Own units:** Iowa-only units (`ia-` ids, `bankUnit` in `own.ts`) are in `src/content/iowa/units/`. Each has a lesson in `src/content/iowa/lessons/`.
- **What `iowa.test.ts` checks:**
  - No borrowed unit names another state's places (`OTHER_STATE` in `units/kit.ts`). The exception is the US-history grades: 3, 4, 5, 8 and 9.
  - Other states' Tribal units are never borrowed.
  - Middle school science codes start with their grade.
- **Lessons on borrowed units are shared by grade and id.** A lesson for a borrowed unit that another state already teaches at that grade must use that state's text word for word, or that state's lock moves.
- **Native content:**
  - The Meskwaki Nation (the Sac and Fox Tribe of the Mississippi in Iowa, whose Settlement near Tama began in 1857) is named in the present tense as a living nation with its own government.
  - Other nations with homelands in Iowa (the Ioway, Sauk, Ho-Chunk, Dakota and Omaha) are named. Treaties and removal are told plainly and briefly.
  - Nothing sacred or ceremonial is included.
  - Keep present-tense living nations and no sacred or ceremonial detail when the content grows; it doesn't wait for partner review (`docs/decisions/2026-12-03-no-partner-review-gate.md`).

## Report card

- **Report card:** Iowa has no statewide report card; each district chooses its own. The app uses the same four practice steps as the other states: Beginning, Approaching, Meeting and Exceeding. The state's Iowa LEAD achievement levels use a different first word (**Below**, Approaching, Meeting and Exceeding); keep the practice step **Beginning** distinct from the state's **Below**.
- **State test:** the Iowa LEAD state summative assessment, which replaced ISASP and was first given in spring 2026.
  - English language arts and math in grades 3 to 11.
  - Science in grades 5 and 8, and once in high school (grade 10 through 2025-26, then grade 11).
  - Four achievement levels, adopted by the State Board of Education on November 18, 2026: Below, Approaching, Meeting and Exceeding grade-level expectations. They replace Not Yet Proficient, Proficient and Advanced.
  - School results are in the Iowa School Performance Profiles.
- **Early reading** (Iowa Code 279.68), covered on the state tests guide and the report card page:
  - Schools screen reading in Kindergarten to Grade 3. A child who misses the benchmark on two screenings in a row is persistently at risk, gets intensive help, and parents get a letter.
  - Kindergarten to Grade 6 students who aren't reading proficiently get a personal reading plan.
  - A parent can ask for their child to repeat the grade.

## Parent guides

- **Source:** `src/content/iowa/guides.ts`, in US English.
- **Pages:**
  - the hub;
  - grade notes for Pre-K to Grade 9;
  - the eight Standards for Mathematical Practice (`/guides/iowa/math-practices/`);
  - state tests (`/guides/iowa/state-tests/`).
- Test dates point to the Department.
- There is no French guide.

## Schools

- **Iowa.** `/privacy/` (`src/content/iowa/schools.ts`) states our commitments under Iowa Code 279.71, the student online personal information protection law:
  - no targeted advertising;
  - no profiles of a student except for the school's purposes;
  - no sale;
  - sharing only with service providers bound to the same rules;
  - reasonable security procedures;
  - deleting a student's information as soon as reasonably practicable when the school asks.
- FERPA and COPPA apply as everywhere.

## Known gaps

- English language arts standards that need independent composition, live discussion or presentation, or passage-level oral fluency have no scored unit. Iowa already cites some writing and speaking/listening standards for skills such as revision, source selection and media analysis; scoring extended responses needs a product decision.
- High school US history citations cluster eras from the Civil War through the present; many individual `SS.9-12.US.*` ideology and exemplary-American codes remain thin.
- High school world history covers empires and the Columbian Exchange, revolutions, industrialization/imperialism (lighter), the world wars, the Cold War and globalization; several `SS.9-12.WH.*` items on hierarchies, artistic empires, ideological responses to industry and mass atrocities stay thin.
- Native content can still grow carefully (present tense for living nations, nothing sacred or ceremonial).
