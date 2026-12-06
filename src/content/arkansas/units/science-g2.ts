import type { Unit } from "../../types";
import { SCIENCE_2 as washingtonScience2 } from "../../washington/units/science-k2";
import { copyOf, from } from "./kit";

/** Arkansas's own Grade 2 science units (`ar-` ids): copies of other states' units without their places, plus Arkansas items. */
export const UNITS: Unit[] = [
  // A copy of wa-g2-habitats without its questions about other states' places.
  copyOf(
    from(washingtonScience2, "wa-g2-habitats"),
    {
      id: "ar-g2-habitats",
      title: "Habitats Near & Far",
      emoji: "🏞️",
      blurb: "Compare the living things in different habitats.",
      parentNote:
        "Practices comparing the variety of plants and animals in different habitats (2-LS4-1), with picture clues and Arkansas examples such as Delta wetlands, Ozark forests and pine woods. Field walks to observe local habitats are offline companions; the app uses diagrams and comparison questions only.",
      standards: ["2-LS4-1", "comparing the diversity of life in different habitats"],
    },
    [
      ["🌲 A forest and 🌵 a desert: which usually has more kinds of plants and animals?", "the forest", ["the desert", "they are always the same", "neither has any"], "Warm, wet places often have more kinds of life."],
      ["🐊 Which animal lives in Arkansas Delta swamps and bayous?", "an alligator", ["a polar bear", "a camel", "a penguin"], "It likes warm, wet places."],
      ["🐟 Catfish, herons and turtles live in which Arkansas habitat?", "rivers and wetlands", ["dry sand dunes", "icy glaciers", "hot desert rock"], "They need water."],
      ["🌳 Which habitat in the Ozarks has many tall trees?", "a forest", ["an ocean", "a desert", "a parking lot"], "Forests have trees."],
      ["🌾 A grassy field and a paved schoolyard: which has more kinds of living things?", "the grassy field", ["the paved schoolyard", "they are the same", "neither"], "Natural places have more variety."],
      ["🌸 Cypress trees grow well in…", "swamps with standing water", ["dry sand dunes", "icy tundra", "hot rocks with no water"], "Their roots can stand in water.", true],
      ["🦆 A heron wades in shallow water to catch fish. Its habitat is a…", "wetland", ["desert", "mountain top", "cave"], "Shallow water with plants is a wetland.", true],
      ["You count 4 kinds of animals in a pine woods and 2 in a bare parking lot. Which has more variety?", "the pine woods", ["the parking lot", "they are the same", "neither"], "Compare the numbers.", true],
    ],
  ),
  // A copy of wa-g2-earth-changes without its questions about other states' places.
  copyOf(
    from(washingtonScience2, "wa-g2-earth-changes"),
    {
      id: "ar-g2-earth-changes",
      title: "Fast & Slow Earth Changes",
      emoji: "🌋",
      blurb: "Floods in a day, canyons over ages.",
      parentNote:
        "Practices sorting Earth events into fast ones (floods, landslides, earthquakes) and slow ones (rivers carving valleys, wind wearing down rock), and comparing ways people slow wind and water from changing land, with Arkansas examples.",
      standards: ["2-ESS1-1; 2-ESS2-1", "Earth changes that happen quickly or slowly, and ways to slow wind and water changing the land"],
    },
    [
      ["The Buffalo River cut its tall rock bluffs. Fast or slow?", "Slow, over many years", ["Fast, in one day", "It never changed"], "Rivers wear rock away little by little."],
      ["A big rain makes the Arkansas River flood its banks. Fast or slow?", "Fast", ["Slow", "It takes a million years", "It never happens"], "A flood can come in a day."],
      ["Water slowly melted away rock to make Blanchard Springs Caverns. Fast or slow?", "Slow", ["Fast", "In one storm", "In one minute"], "Caves grow over a very long time."],
      ["What can a farmer plant to keep soil from washing away?", "Grass with strong roots", ["Nothing at all", "Bare dirt", "Loose sand"], "Roots hold soil in place."],
      ["People build a high bank of dirt beside the Mississippi River. It helps…", "keep floodwater off farms and towns", ["make the river flow faster", "dry up the river", "make the water warmer"], "It is called a levee.", true],
    ],
  ),
];
