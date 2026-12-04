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
        "Practices how predation, competition and other relationships affect ecosystem stability, carrying capacity, energy flow in food webs, and how human activity and disturbances change populations and biodiversity, with South Carolina examples such as salt marshes, longleaf pine forests and invasive species.",
      standards: [
        "B-LS2-1; B-LS2-2; B-LS2-4; B-LS2-6",
        "carrying capacity, factors that change populations and biodiversity, energy flow among organisms, and the stability of ecosystems as conditions change",
      ],
    },
    [
      ["The largest population of white-tailed deer the land can support over time is its…", "carrying capacity", ["biodiversity", "trophic level", "niche"], "It depends on food, water and space."],
      ["Feral hogs root up soil and eat the food of native animals in South Carolina forests. Feral hogs are an example of…", "an invasive species", ["a keystone producer", "a decomposer", "a native predator"], "They were brought in by people and spread."],
      ["Longleaf pine forests once covered much of South Carolina's coastal plain. Replacing them with farms and towns usually…", "lowers biodiversity in that area", ["raises the number of native species", "has no effect on wildlife", "adds more habitat for gopher tortoises"], "Fewer kinds of habitat mean fewer kinds of living things."],
      ["If a drought dries up the ponds where frogs breed, the area's carrying capacity for frogs…", "drops", ["rises", "stays the same", "becomes unlimited"], "Less water supports fewer animals."],
      ["In a salt-marsh food web, cordgrass stores 10,000 units of energy. About how much reaches the snails that eat it?", "1,000 units", ["10 units", "10,000 units", "9,000 units"], "About 10% passes to the next trophic level."],
      ["A graph shows a heron population falling after marsh grass dies back. The strongest explanation is that…", "less producer biomass meant less energy for the food web that supports herons", ["herons stopped needing food", "energy increased at every level", "consumers make their own food from sunlight"], "Producers feed the rest of the web."],
      ["Oysters filter water and create reef habitat other species use. Removing most oysters would most likely…", "reduce biodiversity that depends on the reef", ["increase every fish population forever", "stop the tides", "create unlimited carrying capacity"], "Key habitat supports many species."],
      ["A table shows deer counts rising for years, then leveling off. The leveling most likely means the herd reached…", "carrying capacity set by food, water and space", ["an unlimited food supply", "zero competition", "a density-independent bonus"], "Logistic growth levels near carrying capacity."],
      ["A hurricane flattens part of a coastal forest, but the forest recovers in some years. This shows the ecosystem is…", "resilient and fairly stable", ["destroyed forever", "a single food chain", "without any producers"], "Stable ecosystems recover from disturbances.", true],
      ["A hurricane that hurts a population whether it is crowded or not is a…", "density-independent factor", ["density-dependent factor", "mutualism", "trophic level"], "It doesn't depend on crowding.", true],
      ["Data show fox numbers falling after rabbit numbers crash. The best claim those data support is that…", "a change in one population can reduce the energy available to its predators", ["foxes produce their own food", "rabbits eat foxes", "energy flow never links populations"], "Predators depend on prey energy.", true],
      ["Restoring a drained wetland increases plant cover and bird counts. That pattern best supports the claim that…", "habitat recovery can raise biodiversity and population sizes", ["wetlands never hold energy", "birds make sunlight", "carrying capacity always falls when plants return"], "More habitat and producers support more life.", true],
    ],
  ),
];
