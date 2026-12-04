import type { Unit } from "../../types";
import { OWN_SCIENCE as CA7_OWN, SCIENCE_COPIES as CA7_COPIES } from "../../california/units/science-g7";
import { OWN_SCIENCE as CA8_OWN, SCIENCE_COPIES as CA8_COPIES } from "../../california/units/science-g8";
import { SCIENCE_6 as OREGON_SCIENCE_6 } from "../../oregon/units/science-68";
import { SCIENCE_6 as WASHINGTON_SCIENCE_6 } from "../../washington/units/science-68";
import { copyOf, from, localCopy } from "./kit";

// Iowa Grade 7 science: copies of California's biodiversity and space-systems units without their California places,
// plus water-cycle, reproduction and thermal-investigation units from Washington and Oregon sources. Iowa's science
// standards (2025) place ecosystems, the solar system, the water cycle, reproduction evidence and thermal fair tests
// in Grade 7.

const CA = [...CA7_COPIES, ...CA7_OWN, ...CA8_COPIES, ...CA8_OWN];

export const SCIENCE_7: Unit[] = [
  copyOf(
    from(CA, "ca-g7-biodiversity"),
    {
      id: "ia-g7-biodiversity",
      title: "Biodiversity & Habitats",
      emoji: "🌾",
      blurb: "Healthy ecosystems and protecting variety of life.",
      parentNote:
        "Practices why biodiversity and ecosystem services matter, and how to evaluate solutions that protect them, with Iowa examples like restored prairies, prairie pothole wetlands, monarch butterflies and invasive zebra mussels.",
      standards: ["7-LS2-5", "evaluating solutions that maintain biodiversity and ecosystem services"],
    },
    [
      ["Less than one percent of Iowa's original tallgrass prairie is left. Restoring prairie helps…", "bring back the many plants and animals that depend on it", ["make more parking lots", "stop all insects", "raise the ocean"], "A prairie holds hundreds of species."],
      ["Planting milkweed along Iowa roadsides helps…", "monarch butterflies, whose caterpillars eat it", ["stop all rain", "keep deer away", "grow more corn"], "Monarchs lay eggs only on milkweed."],
      ["Prairie pothole wetlands provide ecosystem services such as…", "filtering water and holding flood water", ["making sand", "creating earthquakes", "blocking sunlight"], "Wetlands clean and store water."],
      ["Zebra mussels in the Mississippi River harm the ecosystem because they…", "filter out food native animals need", ["make the water cold", "help native mussels grow", "plant new trees"], "Invasive species compete with native ones."],
      ["Prairie strips in a cornfield help a farm's ecosystem by…", "giving bees and birds habitat and keeping soil in place", ["using up all the water", "blocking the sun", "making the field bigger"], "Small strips of prairie do a lot of work."],
      ["Which solution would best help a pollinator that is losing habitat?", "planting native flowers along roadsides", ["spraying more insect poison", "paving more parking lots", "mowing every field weekly"], "Food and shelter support pollinators.", true],
      ["Why does a forest with many species recover better after a disease than a forest of one tree type?", "other species survive and keep the ecosystem working", ["diseases never reach mixed forests", "one species always dies", "mixed forests grow faster"], "Biodiversity makes ecosystems stable.", true],
    ],
  ),
  copyOf(
    from(CA, "ca-g8-space"),
    {
      id: "ia-g7-space",
      title: "Space Systems",
      emoji: "🪐",
      blurb: "Moon phases, eclipses, seasons, gravity and scale.",
      parentNote:
        "Practices the Earth-sun-moon system (phases, eclipses and seasons), gravity's role in the solar system, and its scale, with Iowa examples like its long summer days and dark country night skies.",
      standards: ["7-ESS1-1; 7-ESS1-2; 7-ESS1-3", "the Earth-sun-moon system, gravity in the solar system, and its scale"],
    },
    [
      ["In June, Iowa has long days because…", "the Northern Hemisphere tilts toward the sun", ["Earth is closest to the sun", "the sun is bigger in June", "the moon blocks the night"], "Seasons come from Earth's tilt."],
      ["In a solar eclipse…", "the moon passes between the sun and Earth", ["Earth passes between the sun and the moon", "the sun goes behind Earth", "the moon disappears"], "The moon's shadow falls on Earth."],
      ["In a lunar eclipse…", "Earth's shadow falls on the moon", ["the moon blocks the sun", "the sun hides behind the moon", "the moon becomes a star"], "Earth is between the sun and moon."],
      ["We see moon phases because…", "we see different parts of its sunlit half", ["Earth's shadow covers it", "the moon changes size", "clouds cover part of it"], "The moon orbits Earth."],
      ["What keeps the planets in orbit around the sun?", "gravity", ["magnetism", "wind", "sunlight"], "The sun's mass pulls on the planets."],
      ["Why is it summer in Iowa when it is winter in Australia?", "the hemispheres tilt toward the sun at different times", ["Australia is closer to the moon", "Iowa is closer to the sun", "the sun moves north"], "When one hemisphere tilts toward the sun, the other tilts away.", true],
      ["If the sun were the size of a basketball, Earth would be about the size of…", "a peppercorn", ["a car", "a house", "another basketball"], "The sun is far larger than Earth.", true],
    ],
  ),
  localCopy(
    from(WASHINGTON_SCIENCE_6, "wa-g6-weather"),
    "ia-g7-water-cycle",
    ["7-ESS2-4", "developing a model of the water cycle driven by energy from the sun and the force of gravity"],
    [
      ["Energy from the sun mainly drives the water cycle by…", "heating water so it evaporates", ["pulling rivers downhill", "making gravity stronger", "freezing every cloud"], "Heat turns liquid water into vapor."],
      ["Rain that falls on an Iowa field returns to a creek mainly because of…", "gravity pulling water downhill", ["magnetism", "the moon's light", "plant roots pushing upward"], "Runoff flows downhill."],
      ["Water vapor cooling into cloud droplets is…", "condensation", ["evaporation", "precipitation", "sublimation"], "Gas becomes liquid."],
      ["Corn leaves releasing water vapor into Iowa's summer air is…", "transpiration", ["precipitation", "a cold front", "an earthquake"], "Plants add vapor to the air."],
      ["Which pair best models what powers the water cycle?", "sunlight lifts water; gravity brings it back down", ["wind alone; magnetism", "earthquakes; volcanoes", "moonlight; ocean salt"], "Sun up, gravity down.", true],
      ["Dew on Iowa grass forms when…", "water vapor condenses on cool surfaces", ["groundwater shoots upward", "clouds melt into ice", "soil turns into vapor"], "Cooling causes condensation.", true],
    ],
    {
      title: "Water Cycle",
      blurb: "How the sun and gravity drive Earth's water cycle.",
      parentNote:
        "Practices modeling the water cycle as energy from the sun and gravity move water between land, air and living things, with Iowa examples like field runoff, dew and plant transpiration. Fronts and storms are covered in Grade 8 weather.",
    },
  ),
  localCopy(
    from(OREGON_SCIENCE_6, "or-g6-growth"),
    "ia-g7-reproduction",
    ["7-LS1-4", "using argument based on empirical evidence and scientific reasoning to support an explanation for how characteristic animal behaviors and specialized plant structures affect the probability of successful reproduction"],
    [
      ["Bright prairie flowers and sweet nectar mainly help plants…", "attract pollinators so seeds can form", ["scare away all insects", "make shade for corn", "stop wind"], "Pollination leads to seeds."],
      ["A bird building a nest and feeding chicks is evidence that the behavior…", "raises the chance the young survive", ["makes the weather change", "stops all predators forever", "changes the bird's genes overnight"], "Parental care supports reproduction."],
      ["Milkweed seeds with fluffy hairs ride the wind. This structure helps the plant…", "spread seeds to new places", ["make nectar", "grow thicker stems", "attract only bats"], "Structures aid seed dispersal."],
      ["Which claim is best supported by watching bees move pollen between apple blossoms?", "pollinator behavior increases successful plant reproduction", ["bees cool the flowers", "apples grow without flowers", "pollen stops seeds from forming"], "Pollen transfer is needed for seeds.", true],
      ["A male bird sings and displays in spring. The strongest argument for why is that the behavior…", "helps attract a mate", ["heats the nest alone", "makes rain fall", "changes the plant's genes"], "Mating behaviors support reproduction.", true],
      ["Hooks on burdock seeds catch on a deer's fur. What does that structure most improve?", "the chance seeds travel away from the parent plant", ["how fast the plant photosynthesizes", "the deer's running speed", "soil temperature"], "Animals carry seeds farther.", true],
    ],
    {
      title: "Reproduction Success",
      blurb: "Animal behaviors and plant structures that help reproduction.",
      parentNote:
        "Practices using evidence to argue how animal behaviors and plant structures raise the chance of successful reproduction, with Iowa examples like prairie flowers, milkweed, apple blossoms and nesting birds. Genes and growth are covered in Grade 8.",
    },
  ),
  localCopy(
    from(WASHINGTON_SCIENCE_6, "wa-g6-thermal"),
    "ia-g7-thermal",
    ["7-PS3-4", "planning an investigation to determine the relationships among the energy transferred, the type of matter, the mass, and the change in the average kinetic energy of the particles as measured by the temperature of the sample"],
    [
      ["A fair classroom test of two cup designs should keep the same…", "starting temperature and amount of liquid in each cup", ["starting temperature only, with different amounts", "amount only, with different start temperatures", "nothing the same"], "Control the variables you are not testing."],
      ["Two pots get the same heat. The 1 L pot's temperature rises more than the 3 L pot because…", "less mass needs less energy to warm the same amount", ["more mass always heats faster", "volume does not matter", "heat only flows uphill"], "More mass shares the energy."],
      ["Students compare sand and water under the same lamp. Measuring temperature every minute lets them…", "see which material's temperature changes faster", ["skip recording mass", "prove gravity is stronger", "make the lamp hotter"], "Data link matter type to temperature change."],
      ["Which change would make a heat-transfer investigation unfair?", "using different starting temperatures in each trial", ["keeping mass the same", "using the same thermometer", "timing each trial the same way"], "Unequal starts hide the real cause."],
      ["A bathtub and a cup hold water at 40 °C. The bathtub has more thermal energy mainly because it has…", "more mass of water", ["a higher temperature", "less mass", "no molecules"], "Same temperature, more matter means more energy.", true],
      ["After testing foam versus metal lids on identical cocoa cups, the fair next step is to…", "revise one lid design and retest under the same conditions", ["change mass, temperature and lid all at once", "stop measuring", "throw out the data"], "Improve, then test again.", true],
    ],
    {
      title: "Heat Investigations",
      blurb: "Plan fair tests of heat, mass, matter and temperature.",
      parentNote:
        "Practices planning fair classroom investigations of how energy transferred, type of matter and mass relate to temperature change, including revising a physical insulation design from test data.",
    },
  ),
];
