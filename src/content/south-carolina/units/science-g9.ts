import type { Unit } from "../../types";
import { SCIENCE_9 as texasScience9 } from "../../texas/units/science-9";
import { copyOf, from } from "./kit";

/** South Carolina's own Grade 9 science units (`sc-` ids): copies of other states' units without their places, plus South Carolina items. */
export const UNITS: Unit[] = [
  // A copy of tx-b-ecosystems without its questions about other states' places.
  copyOf(
    from(texasScience9, "tx-b-ecosystems"),
    {
      id: "sc-g9-ecosystems",
      title: "Ecosystem Stability",
      emoji: "🦌",
      blurb: "Ecological relationships, energy flow, matter cycles and biodiversity.",
      parentNote:
        "Practices how predation, competition and other relationships affect ecosystem stability, carrying capacity, energy flow and matter cycling in food webs, and how human activity and disturbances change populations and biodiversity, with South Carolina examples such as salt marshes, longleaf pine forests and invasive species.",
      standards: [
        "B-LS2-1; B-LS2-2; B-LS2-4; B-LS2-6",
        "carrying capacity, factors that change populations and biodiversity, the flow of energy and cycling of matter among organisms, and the stability of ecosystems as conditions change",
      ],
    },
    [
      ["The largest population of white-tailed deer the land can support over time is its…", "carrying capacity", ["biodiversity", "trophic level", "niche"], "It depends on food, water and space."],
      ["Feral hogs root up soil and eat the food of native animals in South Carolina forests. Feral hogs are an example of…", "an invasive species", ["a keystone producer", "a decomposer", "a native predator"], "They were brought in by people and spread."],
      ["Longleaf pine forests once covered much of South Carolina's coastal plain. Replacing them with farms and towns usually…", "lowers biodiversity in that area", ["raises the number of native species", "has no effect on wildlife", "adds more habitat for gopher tortoises"], "Fewer kinds of habitat mean fewer kinds of living things."],
      ["If a drought dries up the ponds where frogs breed, the area's carrying capacity for frogs…", "drops", ["rises", "stays the same", "becomes unlimited"], "Less water supports fewer animals."],
      ["In a salt-marsh food web, cordgrass stores 10,000 units of energy. About how much reaches the snails that eat it?", "1,000 units", ["10 units", "10,000 units", "9,000 units"], "About 10% passes to the next trophic level."],
      [
        "In one marsh, grass cover dropped from 80% to 40%. Small fish fell from 200 to 110 and herons from 20 to 12. Which explanation fits all three changes?",
        "Losing producers can leave less food for small fish and the herons that eat them.",
        ["Herons fell because small fish became more plentiful.", "The drop in grass cover left more food at every level.", "The loss of producers affected herons while the fish population held steady."],
        "Grass, fish and herons all declined. The fish help connect the producers to the predators.",
      ],
      ["Oysters filter water and create reef habitat other species use. Removing most oysters would most likely…", "reduce biodiversity that depends on the reef", ["increase every fish population forever", "stop the tides", "create unlimited carrying capacity"], "Key habitat supports many species."],
      [
        "A forest's deer counts over six years were 38, 57, 74, 81, 79 and 80. Which estimate of carrying capacity best fits the counts?",
        "about 80 deer",
        ["about 40 deer", "about 60 deer", "more than 100 deer"],
        "The last three counts cluster around 80.",
      ],
      [
        "Marsh plants take up nitrogen compounds from the soil. Snails eat the plants, and bacteria break down dead plants and snails. Which step can return nitrogen compounds to the soil?",
        "Bacteria breaking down dead plants and snails",
        ["Marsh plants taking up nitrogen compounds", "Snails eating the plants", "Sunlight warming the marsh"],
        "Decomposers release nutrients from dead matter that plants can use again.",
      ],
      ["A hurricane flattens part of a coastal forest, but the forest recovers in some years. This shows the ecosystem is…", "resilient and fairly stable", ["destroyed forever", "a single food chain", "without any producers"], "Stable ecosystems recover from disturbances.", true],
      ["A hurricane that hurts a population whether it is crowded or not is a…", "density-independent factor", ["density-dependent factor", "mutualism", "trophic level"], "It doesn't depend on crowding.", true],
      [
        "A model gives cordgrass 10,000 energy units, snails 1,000 and crabs 100. A carbon atom in a dead crab later appears in new cordgrass. What does the model and the atom's path show?",
        "Less energy is available at higher levels, while matter can cycle back to producers.",
        ["All the energy reaches crabs, while carbon stays in producers.", "Energy increases between levels as carbon leaves the food web forever.", "Energy and carbon both return to producers in the same way."],
        "The energy numbers fall at each step. The carbon atom is used again.",
        true,
      ],
      [
        "After a wetland was restored, surveys with equal effort counted 48 birds of 6 species, up from 25 birds of 9 species. Which claim do these data support?",
        "More birds were counted, but fewer species were observed.",
        ["Both the bird count and the number of species increased.", "Fewer birds were counted, but more species were observed.", "The same number of species was observed in both surveys."],
        "Compare the count of individual birds separately from the count of species.",
        true,
      ],
    ],
  ),
];
