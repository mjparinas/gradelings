import type { Unit } from "../../types";
import { MATH_9 as CALIFORNIA_MATH_9 } from "../../california/units/math-g9";
import { G9 as WASHINGTON_SOCIAL_9 } from "../../washington/units/social-59-g9";
import type { Q } from "../own";
import { from, localCopy } from "./kit";

// Washington, DC copies of Grade 9 units that fit DC except for a few questions naming another state's places.

export const MATH_COPIES: Unit[] = [
  localCopy(
    from(CALIFORNIA_MATH_9, "ca-g9-absolute-value"),
    "dc-g9-absolute-value",
    [
      "A-CED.1",
      "solving and creating one-variable equations and inequalities involving absolute value",
    ],
    [],
    {
      parentNote:
        "Solving one-variable equations and inequalities with absolute value, reading |x − a| as the distance from a, and writing absolute-value inequalities for real tolerances.",
    },
  ),
];

// Government and Civics (GC): Washington State's elections and government-and-economy units, with the questions about
// Washington State's own elections, taxes and schools left out and a few DC questions added.
const ELECTIONS_DC: Q[] = [
  ["Under the 23rd Amendment, how many electoral votes does Washington, DC have?", "3", ["0", "1", "10"], "No more than the least populous state."],
  ["DC residents first voted for president in…", "1964", ["1800", "1920", "2000"], "The 23rd Amendment was ratified in 1961."],
  ["In Congress, Washington, DC is represented by…", "one delegate who can't vote on final passage of bills", ["two senators", "ten representatives", "no one at all"], "DC has no senators."],
  ["DC's elections are run by the…", "DC Board of Elections", ["Supreme Court", "Senate", "Maryland governor"], "It is a local board.", true],
];

const ECONOMY_DC: Q[] = [
  ["Washington, DC's local government gets much of its money from…", "income, sales and property taxes", ["tariffs", "printing money", "selling the Capitol"], "DC collects taxes like a state and a city."],
  ["Who must approve the District's local budget before it takes effect?", "Congress", ["the Supreme Court", "Maryland", "the United Nations"], "Congress keeps this power over DC."],
  ["Many DC residents work for the federal government, so a federal shutdown can…", "hurt the local economy", ["raise every worker's pay", "close only Maryland's stores", "have no effect at all"], "Workers spend less when they aren't paid.", true],
];

export const SOCIAL_COPIES: Unit[] = [
  localCopy(
    from(WASHINGTON_SOCIAL_9, "wa-g9-elections"),
    "dc-g9-elections",
    ["GC.31; GC.32; GC.33", "the expansion of voting rights, civic participation and turnout, and how parties and groups give people a voice"],
    ELECTIONS_DC,
    {
      blurb: "Registering, voting and the Electoral College",
      parentNote:
        "How Americans register and vote, primaries and parties, the Electoral College, districts and the census, turnout, judging campaign messages, and how DC residents vote for president but have no voting member of Congress.",
    },
  ),
  localCopy(
    from(WASHINGTON_SOCIAL_9, "wa-g9-government-economy"),
    "dc-g9-government-economy",
    ["GC.45; GC.46; GC.47", "taxes and government services, how markets set prices, and the role of government in a market economy"],
    ECONOMY_DC,
    {
      parentNote:
        "How governments raise and spend money, deficits and debt, fiscal and monetary policy, regulation and trade, with DC's own taxes and Congress's power over its budget.",
    },
  ),
];
