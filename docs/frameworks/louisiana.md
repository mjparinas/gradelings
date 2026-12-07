# Louisiana

## Framework

- **Id and slug:** `us-la`, `louisiana`. Pre-K and Kindergarten to Grade 9 in math, English language arts, science and social studies with optional beginner Core French in 5th grade. Offered to families and in classroom mode.

## Standards

- The Louisiana Student Standards, adopted by the Board of Elementary and Secondary Education (BESE): math (2016; `4.NBT.A.1`, with the cluster letter; Grade 9 is Algebra I, `A1: A-SSE.A.1`), English language arts (2026; `RL.4.2`, `L.2.1c`; Grade 9 cites the 9-10 band, `RI.9-10.2`), science (2017; `4-PS3-2`, with the grade in middle school codes, `6-MS-PS1-1`; Grade 9 cites Biology, `HS-LS1-1`, Physical Science, `HS-PS1-1`, and two Environmental Science resource-management expectations, `HS-EVS1-1` and `HS-EVS1-3`), social studies (2022, updated July 10, 2026; `K.5`, `6.10`; Grade 9 cites High School Civics, `C.9`) and the Louisiana Modern Language Standards for beginner Core French (`MOD.CLL.NL.2.2`, Novice Low).
- Citations are `"CODES · text"` (`las()` in `src/content/louisiana/cite.ts`), checked by `src/content/louisiana/contract.ts` against `docs/research/louisiana/outcomes.json`. Sources are in `gradelings-research/louisiana/source/`; `fetch.sh` downloads them again (plain `curl` works) and `python3 -I build_outcomes.py` rebuilds `outcomes.json` exactly. Record: `gradelings-research/louisiana/README.md`.

## Content

- **Math and English language arts** follow Michigan's (Common Core) placement with Louisiana codes (`src/content/louisiana/plan/`). Grade 9 also practices choosing evidence, weighing limits, and revising responses to counterclaims in Revising an Argument (`W.9-10.1b`).
- **Core French** shares five beginner units for 5th grade on sounds and accents, numbers, gender and number, likes and dislikes, and descriptions. The app uses selected objectives from the [Louisiana Modern Language Standards](https://doe.louisiana.gov/docs/default-source/academic-standards/modern-language-standards.pdf). The grade is the app's pilot placement. Shared units that name Canada are left out.
- **Science** follows Louisiana's own grade placement: Louisiana has no engineering (ETS) standards and teaches middle school by grade (space in 6, weather, climate and biodiversity in 7, Earth's history, surface and resources in 8). Units come from whichever grade teaches the topic; borrowed units that name another state's places are `la-` copies with Louisiana examples (hurricanes, levees, the delta, wetlands, oil and gas; `localCopy`, `units/copies-g*.ts`). Grade 9 Coastal Wetland Data uses illustrative numbers and examples informed by the [Coastwide Reference Monitoring System](https://www.lacoast.gov/crms/Home.aspx).
- **Social studies** follows the 2022 standards: self, community, Louisiana's traditions and land (K); **a year about Louisiana** (1: symbols, cultures, government, regions and resources, mostly Louisiana's own units); the founding, landmarks and the three branches (2); the American story, from famous Americans and inventions to the Louisiana Purchase, the economy and geography (3); the ancient world with Poverty Point (4); the Middle Ages to exploration (5); United States history to 1791 with French and Spanish Louisiana (6); to 1877 with statehood, the Battle of New Orleans and Louisiana in the Civil War and Reconstruction (7); to 2008 with Louisiana in the 1900s, civil rights in Louisiana and Hurricanes Katrina and Rita (8); and Civics with Louisiana's government (9).
- Louisiana-only units (`la-` ids, `bankUnit` in `own.ts`) are in `src/content/louisiana/units/`, each with a lesson in `src/content/louisiana/lessons/`. No borrowed unit may name another state's places (`OTHER_STATE` in `units/kit.ts`) outside United States history and civics, and other states' Tribal units are never borrowed (`louisiana.test.ts`). Own units say "the Gulf" rather than naming it.
- **Native content:** the Chitimacha Tribe of Louisiana, the Coushatta Tribe of Louisiana, the Jena Band of Choctaw Indians and the Tunica-Biloxi Tribe are named in the present tense as self-governing nations; Poverty Point is told from archaeology, with nothing ceremonial. Grade 9 civics adds examples of present-day Tribal self-government from public sources. Sources include the [Chitimacha government](https://chitimacha.gov/tribal-government), [Coushatta government](https://www.coushatta.org/government/), [Jena Band Tribal Council](https://www.jenachoctaw.org/about-jbci/tribal-leaders), and [Tunica-Biloxi government FAQ](https://www.tunicabiloxi.org/faq/). The scope is public civic information. Slavery, the Code Noir, the German Coast uprising and Reconstruction-era violence (Colfax) are told plainly.

## Report card

- Louisiana has no statewide report card. Act 428 of 2024 (R.S. 17:184) sets one ten-point letter scale for every public school that uses letter grades, so the app uses the same four practice steps as the other states (Beginning, Approaching, Meeting, Exceeding).
- State tests are LEAP 2025: English language arts, math, science and social studies in grades 3 to 8, and English I and II, Algebra I, Geometry, Biology, Civics and U.S. History in high school, reported in five levels (Unsatisfactory to Advanced). The early literacy law (Act 422 of 2023, R.S. 17:24.11) and its 3rd grade retention rule are on the LEAP guide and the report card page.

- **Pre-K:** the 26 shared Pre-K units (`src/content/grades/pk/`), each citing a Standard in Louisiana's Birth to Five Early Learning & Development Standards (`CM 1`, `LL 6`, `SE 4`; Louisiana Department of Education) (`src/content/louisiana/pk.ts`), checked against `docs/research/louisiana/prek/outcomes.json` (sources in `source/`, `fetch.sh`, `build_outcomes.py` in gradelings-research). Practice steps only.
## Parent guides

- `src/content/louisiana/guides.ts`, US English: the hub, grade notes for Pre-K to Grade 9, the eight Standards for Mathematical Practice (`/guides/louisiana/math-practices/`; Louisiana has no statewide SEL standards for students) and LEAP 2025 (`/guides/louisiana/leap-tests/`; dates point to the Department). The beginner French guide (`/guides/louisiana/french/`) explains the optional 5th-grade practice and school immersion.

## Schools

- **Louisiana.** `/privacy/` (`src/content/louisiana/schools.ts`) states our commitments under Louisiana's student privacy law, R.S. 17:3914: no sale, sharing or processing of student data for advertising, marketing or other commercial purposes (Subsection J), no predictive modeling to limit a student's opportunities and access only as the school's contract allows (Subsection F(2)), reasonable security, and deletion when the school asks or closes its class. Subsection F(3) asks school contracts to cover access rules, privacy and security audits, breach procedures, retention and disposal at the end of the contract; confirm the district's contract covers these before signing. FERPA and COPPA apply as everywhere.

## Known gaps

- ELA includes writing and speaking subskills, including paragraph structure, discussion choices, proofreading, and argument revision. Original composition, live discussion or presentations, handwriting, and oral reading fluency need practice formats beyond the current question banks.
- Grade 9 science includes Biology, Physical Science, and a coastal data pilot citing Environmental Science. The remaining Environmental Science expectations and the separate Chemistry and Physics courses are outside this coverage.
- Native content covers public civic information and archaeology. Coverage is limited.
- Core French is available in 5th grade. Other grades and French Immersion are outside the pilot.
- The [2026 ELA standards](https://doe.louisiana.gov/about/news-releases/release/2026/04/13/louisiana-strengthens-classroom-focus-on-the-science-of-reading--grammar--and-cursive-writing) take effect in the 2027–28 school year. The [social studies standards](https://doe.louisiana.gov/docs/default-source/academic-curriculum/k-12-louisiana-student-standards-for-social-studies.pdf) carry a July 10, 2026 update. Recheck each when the Department publishes a new edition.
