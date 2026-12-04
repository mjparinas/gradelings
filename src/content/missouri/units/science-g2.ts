import type { Question, Unit } from "../../types";
import { SCIENCE_COPIES as CALIFORNIA_SCIENCE_2 } from "../../california/units/science-g2";
import { pick, randInt, sample, textChoice } from "../../random";
import { SCIENCE_2 as WASHINGTON_SCIENCE_2 } from "../../washington/units/science-k2";
import type { Q } from "../own";
import { copyOf, from, localCopy, mixUnit, type Difficulty } from "./kit";

// Missouri Grade 2 science: copies of Washington's Earth-changes unit and California's land-and-water unit without
// their own states' places, with Missouri examples added, plus a Missouri unit that analyses motion trial data for
// 2.PS2.A.1 (how an applied force or an object's mass changes motion).

/** Trial tables where either the push or the mass changes; children must use the results. */
function motionDataQ(d: Difficulty): Question {
  const useForce = d === 1 ? true : d === 2 ? randInt(0, 1) === 0 : randInt(0, 2) === 0;
  if (useForce) {
    const softDist = randInt(1, 3);
    const hardDist = softDist + randInt(2, 5);
    return textChoice(
      "A class pushed the same toy car with a soft push and a hard push. Which claim matches the data?",
      "A harder push made the car go farther",
      ["A softer push made the car go farther", "Both pushes made the car go the same distance", "The car never moved"],
      "Compare the distances: the harder push went farther.",
      {
        type: "table",
        title: "Toy-car push trials",
        headers: ["Push", "How far it rolled"],
        rows: [
          ["Soft", `${softDist} m`],
          ["Hard", `${hardDist} m`],
        ],
      },
    );
  }

  const light = pick([1, 2, 3]);
  const heavy = light + pick([2, 3, 4]);
  const lightDist = randInt(4, 8);
  const heavyDist = Math.max(1, lightDist - randInt(2, 4));
  return textChoice(
    "Two carts got the same push. Cart A is lighter than cart B. Which claim matches the data?",
    "The lighter cart rolled farther",
    ["The heavier cart rolled farther", "Both carts rolled the same distance", "Mass does not change motion"],
    "With the same push, less mass means a bigger change in motion.",
    {
      type: "table",
      title: "Same push, different mass",
      headers: ["Cart", "Mass", "Distance"],
      rows: [
        ["A", `${light} kg`, `${lightDist} m`],
        ["B", `${heavy} kg`, `${heavyDist} m`],
      ],
    },
  );
}

const MOTION_BANK: Q[] = [
  ["A push or a pull that changes how something moves is a…", "force", ["color", "sound", "shadow"], "Forces change motion."],
  ["If you give a ball a harder push, it usually…", "speeds up more or goes farther", ["stops at once", "gets lighter", "changes color"], "A bigger force changes motion more."],
  ["Two boxes get the same push. The lighter box…", "speeds up more", ["speeds up less", "never moves", "gets heavier"], "Less mass means a bigger change for the same force."],
  ["A class writes distances in a table after each push. They are…", "collecting data", ["guessing with no trials", "painting the car", "changing the rules"], "Tables hold trial results."],
  ["To decide whether a harder push changes motion, you should…", "compare the trial results", ["ignore the table", "only look at the car's color", "ask once and stop"], "Use the data."],
  ["Mass is…", "how much matter is in an object", ["how loud it is", "its color", "how old it is"], "Heavier objects usually have more mass."],
  ["A soft push and a hard push on the same wagon are a fair test of…", "how force changes motion", ["how color changes mass", "how sound changes temperature", "how light makes shadows"], "Only the push strength changed."],
  ["Keeping the push the same while changing the load tests…", "how mass changes motion", ["how color changes sound", "how time of day changes mass", "how names change speed"], "Only mass changed.", true],
  ["If the data show a hard push went 5 m and a soft push went 2 m, the hard push…", "changed the motion more", ["changed the motion less", "did nothing", "made the car lighter"], "Farther means a bigger change.", true],
  ["Why do scientists record trials in a table?", "so they can compare results", ["to hide the answer", "to make the car heavier", "to change the force later"], "Data must be readable.", true],
];

function motionMake(d: Difficulty): Question[] {
  const fromBank = MOTION_BANK.filter((q) => (d === 1 ? !q[4] : true));
  const bankQs = sample(fromBank, Math.min(3, fromBank.length)).map(([prompt, right, wrong, hint]) =>
    textChoice(prompt, right, wrong, hint),
  );
  const dataQs = Array.from({ length: 5 }, () => motionDataQ(d));
  return [...dataQs, ...bankQs];
}

export const SCIENCE_2: Unit[] = [
  mixUnit({
    id: "mo-g2-motion-data",
    title: "Motion from Pushes",
    emoji: "🚗",
    blurb: "Read trial data about force, mass and motion",
    parentNote:
      "Practices reading short trial tables to explain how a stronger push or a different mass changes an object's motion, matching Missouri's Grade 2 expectation to analyze data about applied force and mass.",
    standards: ["2.PS2.A.1", "analyzing data to determine how an applied force or an object's mass changes its motion"],
    make: motionMake,
  }),
  localCopy(
    from(WASHINGTON_SCIENCE_2, "wa-g2-earth-changes"),
    "mo-g2-earth-changes",
    ["2.ESS1.C.1; 2.ESS2.A.1", "Earth events happen quickly or slowly, and ways to stop wind and water from changing the land"],
    [
      ["Water slowly dissolving rock to make a cave in the Ozarks is a… change.", "slow", ["fast", "sudden"], "Caves take thousands of years to form."],
      ["A tornado knocking down trees is a… change.", "fast", ["slow", "very slow"], "It happens in minutes."],
      ["Planting grass on a hillside helps stop…", "soil washing away", ["the wind from blowing", "rain from falling"], "Roots hold the soil in place."],
      ["A flood on the Missouri River changes the land…", "quickly", ["over millions of years", "never"], "Floods can move a lot of soil in days."],
      ["Farmers plant rows of trees beside fields to slow the…", "wind", ["sun", "moon"], "Trees break the wind so soil stays put.", true],
      ["Rocks piled along a riverbank help stop the river from…", "wearing the bank away", ["flowing", "freezing"], "Rocks protect the soil behind them.", true],
    ],
    {
      parentNote:
        "Practices telling fast Earth changes (floods, tornadoes, landslides) from slow ones (caves forming, rivers carving valleys), and comparing ways to keep wind and water from changing the land, with Missouri examples.",
    },
  ),
  copyOf(
    from(CALIFORNIA_SCIENCE_2, "ca-g2-land-water"),
    {
      id: "mo-g2-land-water",
      title: "Land & Water Maps",
      emoji: "🗺️",
      blurb: "Hills, valleys, rivers, lakes and oceans.",
      parentNote:
        "Practices naming kinds of land and bodies of water and showing them on a simple map, using Missouri places like the Missouri and Mississippi rivers, the Ozark hills and the Lake of the Ozarks.",
      standards: ["2.ESS2.B.1", "modeling the shapes and kinds of land and bodies of water in an area"],
    },
    [
      ["The Mississippi is a long…", "river", ["mountain", "island", "glacier"], "It flows south to the Gulf."],
      ["The Mississippi River makes Missouri's eastern…", "border", ["mountain", "island", "desert"], "Rivers often mark borders."],
      ["The Missouri River flows across the state and joins the…", "Mississippi River", ["Pacific Ocean", "Lake of the Ozarks", "Great Salt Lake"], "They meet just north of St. Louis."],
      ["Southern Missouri has rolling, rocky land called the Ozark…", "hills", ["glaciers", "beaches", "volcanoes"], "The Ozarks are old, worn-down highlands."],
      ["Land with water all around it is an…", "island", ["ocean", "river", "valley"], "Islands are surrounded by water."],
      ["Low land between hills, often with a river, is a…", "valley", ["peak", "island", "lake"], "Rivers carve valleys."],
      ["On a map, which color usually shows water?", "blue", ["brown", "red", "yellow"], "Water is blue on most maps."],
      ["Most of the water on Earth is in…", "the oceans", ["lakes", "rivers", "glaciers"], "Ocean water is salty.", true],
      ["The Lake of the Ozarks was made when people built a dam on a…", "river", ["mountain", "glacier", "desert"], "A dam holds back river water to make a lake.", true],
      ["Is the water in the Missouri River fresh or salty?", "fresh", ["salty", "frozen all year", "boiling"], "Rivers carry fresh water.", true],
    ],
  ),
];
