import type { Unit } from "../../types";
import { SCIENCE_COPIES as oregonCopies } from "../../oregon/units/science-copies";
import { SCIENCE_4 as washingtonScience4 } from "../../washington/units/science-35";
import { copyOf, from } from "./kit";

/** Arkansas's own Grade 4 science units (`ar-` ids): copies of other states' units without their places, plus Arkansas items. */
export const UNITS: Unit[] = [
  // A copy of wa-g4-earth-hazards without its questions about other states' places.
  copyOf(
    from(washingtonScience4, "wa-g4-earth-hazards"),
    {
      id: "ar-g4-earth-hazards",
      title: "Maps, Features & Hazards",
      emoji: "🗺️",
      blurb: "Earth's features on maps, and staying safer from hazards.",
      parentNote:
        "Practices reading maps of mountains, volcanoes, earthquakes and ocean features to find patterns (4-ESS2-2), and comparing solutions that reduce hazard impacts (4-ESS3-2), with Arkansas examples such as levees and tornado shelters. Building physical models of landforms is an offline companion; the app uses map diagrams and datasets only.",
      standards: ["4-ESS2-2; 4-ESS3-2", "patterns of Earth's features on maps, and solutions that reduce the impacts of natural hazards"],
    },
    [
      ["On a world map, many volcanoes and earthquakes cluster…", "along the edges of plates", ["only in the middle of every continent", "nowhere near coasts", "only at the South Pole"], "Like the Ring of Fire."],
      ["Levees along the Mississippi River help protect towns from…", "floods", ["volcanoes", "blizzards", "earthquakes in the ocean"], "They hold back high water."],
      ["A tornado warning in Arkansas tells people to…", "go to a sturdy shelter right away", ["go outside to watch", "open all windows", "ignore it"], "Follow the safety plan."],
      ["Mountain ranges on a map often form…", "long chains", ["perfect circles", "single dots in oceans only", "squares"], "Look for lines of high land."],
      ["Deep ocean trenches are often near…", "plate edges", ["the middle of continents", "deserts", "farm fields"], "Plates meet there."],
      ["Buildings can be made safer from earthquakes by…", "building them to bend and sway", ["making them of loose bricks", "adding only heavy roofs", "removing all supports"], "Flexible designs are safer.", true],
      ["Which map would best show where earthquakes happen often?", "a map of past earthquakes", ["a road map of one town", "a map of schools", "a bus map"], "Patterns show up in data.", true],
    ],
  ),
  // A copy of or-g4-rocks-erosion without its questions about other states' places.
  copyOf(
    from(oregonCopies["4"] ?? [], "or-g4-rocks-erosion"),
    {
      id: "ar-g4-rocks-erosion",
      title: "Rock Layers & Erosion",
      emoji: "🏞️",
      blurb: "Weathering, erosion and what rock layers tell us.",
      parentNote:
        "Practices how water, ice, wind and plants break down and move rock, and how patterns in rock layers and fossils show how a landscape changed over time, with Arkansas examples such as the Buffalo River bluffs.",
      standards: ["4-ESS1-1; 4-ESS2-1", "rock layers and fossils as clues to change over time, and weathering and erosion"],
    },
    [
      ["Over a very long time, the Buffalo River cut tall bluffs into the rock of the Ozarks. This is an example of…", "erosion by running water", ["a volcano erupting", "an earthquake", "rock melting"], "Moving water carries rock away bit by bit."],
      ["Fossils of sea animals are found in rock layers in the Ozarks. This tells us that long ago the area was…", "covered by a shallow sea", ["always a desert", "covered by a city", "on the moon"], "Sea animals lived in the sea."],
      ["Blanchard Springs Caverns formed when water slowly…", "dissolved limestone underground", ["froze the rock solid", "piled up sand", "built a volcano"], "Slightly acidic water dissolves limestone."],
      ["The flat, rich soil of the Arkansas Delta was laid down by…", "floods of the Mississippi River dropping mud and sand", ["glaciers carving it", "a volcano erupting", "wind blowing it from the ocean"], "When a river floods and slows, it drops what it carried."],
      ["In a cliff with many rock layers, which layer is usually the oldest?", "The bottom layer", ["The top layer", "The middle layer", "They are all the same age"], "Layers pile up one on top of another.", true],
    ],
  ),
];
