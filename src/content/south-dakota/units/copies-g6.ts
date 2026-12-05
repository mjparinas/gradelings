import type { Unit } from "../../types";
import { SOCIAL_6 as GEORGIA_SOCIAL_6, SOCIAL_7 as GEORGIA_SOCIAL_7 } from "../../georgia/units/social-g67";
import { SCIENCE_6 as WASHINGTON_SCIENCE_6 } from "../../washington/units/science-68";
import { from, localCopy } from "./kit";

// South Dakota copies of Grade 6 units that fit South Dakota except for a few questions naming another state's places.

export const SCIENCE_COPIES: Unit[] = [
  localCopy(
    from(WASHINGTON_SCIENCE_6, "wa-g6-design"),
    "sd-g6-design",
    [
      "MS-ETS1-1; MS-ETS1-2; MS-ETS1-3; MS-ETS1-4",
      "defining design problems, evaluating and testing solutions, and improving designs",
    ],
    [
      [
        "A limit on a design, like cost or size, is a…",
        "constraint",
        ["criterion", "prototype"],
        "Constraints limit what you can do.",
      ],
      [
        "What a design must do to succeed is its…",
        "criteria",
        ["constraints", "materials"],
        "Criteria say what success looks like.",
      ],
      [
        "A first model you build to test an idea is a…",
        "prototype",
        ["criterion", "conclusion"],
        "Prototypes are tested and improved.",
      ],
      [
        "Engineers building a new bridge over the Missouri River test models to…",
        "find weak points before building",
        ["make it cost more", "skip the design"],
        "Testing shows what to improve.",
      ],
      [
        "Why compare two designs with the same test?",
        "to see fairly which works better",
        ["to make both fail", "to save no data"],
        "Change one thing at a time.",
        true,
      ],
      [
        "A design for a house on the South Dakota prairie must handle…",
        "strong winds, blizzards and hot summers",
        ["only ocean waves", "no weather at all"],
        "Conditions are part of the constraints.",
        true,
      ],
    ],
  ),
];

/** World-geography adopts that name another US state in a prompt or distractor. */
export const SOCIAL_COPIES: Unit[] = [
  localCopy(
    from(GEORGIA_SOCIAL_7, "ga-g7-africa"),
    "sd-g6-africa",
    ["6.SS.3", "the geography of Africa: deserts, rivers, mountains and countries"],
    [
      [
        "Africa's largest lake is…",
        "Lake Victoria",
        ["Lake Chad", "the Dead Sea"],
        "It is a source of the Nile.",
      ],
    ],
  ),
  localCopy(
    from(GEORGIA_SOCIAL_6, "ga-g6-latin-america"),
    "sd-g6-latin-america",
    ["6.SS.3", "the geography of Latin America: rainforests, mountains, countries and coasts"],
    [
      [
        "The largest island country in the Caribbean Sea is…",
        "Cuba",
        ["Panama", "Brazil"],
        "It lies south of the mainland United States.",
      ],
    ],
  ),
];
