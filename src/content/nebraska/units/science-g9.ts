import type { Unit } from "../../types";
import { OWN_SCIENCE, SCIENCE_COPIES } from "../../california/units/science-g9";
import { PHYSICAL_SCIENCE } from "../../california/units/science-g9-physical";
import { copyOf, from } from "./kit";

// Nebraska Grade 9 science: copies of California units without California places, with Nebraska examples and
// questions that cite the high-school indicators other states' units leave thin (solar energy transfer, climate-model
// checks, and multiple causes of plate motion).

const CA = [...SCIENCE_COPIES, ...OWN_SCIENCE];
const PHYSICAL = PHYSICAL_SCIENCE;

export const SCIENCE_9: Unit[] = [
  copyOf(
    from(CA, "ca-g9-ecosystems"),
    {
      id: "neb-g9-ecosystems",
      title: "Ecosystem Dynamics",
      emoji: "🦬",
      blurb: "Carrying capacity, energy pyramids and human impacts.",
      parentNote:
        "Practices carrying capacity, energy flow and the 10% rule, how ecosystems respond to disturbance, and solutions that reduce human impacts, with Nebraska examples like bison on the Niobrara Valley prairie, prairie burning and zebra mussels in Lewis and Clark Lake.",
      standards: ["SC.HS.7.2.a; SC.HS.8.3.e; SC.HS.7.2.c; SC.HS.7.2.e", "carrying capacity, energy flow, ecosystem stability and reducing human impacts on biodiversity"],
    },
    [
      ["If prairie grasses store 10,000 units of energy, about how much reaches the grasshoppers that eat them?", "1,000 units", ["10,000 units", "100 units", "5,000 units"], "Only about 10% passes to the next level."],
      ["Planned spring burns on the tallgrass prairie help because fire…", "keeps out trees and returns nutrients to the soil", ["kills every grass root", "turns the prairie into a lake", "adds plastic to the soil"], "Prairie grasses regrow from deep roots."],
      ["The largest bison herd a prairie preserve can support over time is its…", "carrying capacity", ["food web", "biome", "trophic level"], "Limited food, water and space set the limit."],
      ["Zebra mussels can ride on boats from one Nebraska lake to another. Which solution would best protect the other lakes?", "cleaning and draining boats before they enter new water", ["adding more mussels", "draining every lake", "removing all native fish"], "Stopping spread protects other ecosystems."],
      ["After a farm field is left alone, prairie plants return in stages. This is…", "ecological succession", ["extinction", "photosynthesis", "migration"], "Communities rebuild over time."],
      ["Fertilizer running off fields into a lake can cause algae blooms that…", "use up oxygen fish need", ["add oxygen", "cool the water", "clean the water"], "Too many nutrients upset the balance.", true],
      ["Why do top predators like red-tailed hawks have smaller populations than the mice they eat?", "less energy reaches higher trophic levels", ["hawks eat only plants", "mice are bigger than hawks", "energy grows at each level"], "Energy is lost at each step.", true],
    ],
  ),
  copyOf(
    from(PHYSICAL, "ca-g9-climate-feedbacks"),
    {
      id: "neb-g9-climate-feedbacks",
      title: "Feedbacks & Climate",
      emoji: "🌡️",
      blurb: "Energy flow, feedbacks and checking climate models.",
      parentNote:
        "Practices how the sun's energy moves among Earth's systems, how feedbacks amplify or stabilize climate changes, and how scientists judge climate models by comparing their projections with observations. Practice with evidence and reasoning, not a lab write-up.",
      standards: [
        "SC.HS.13.3.a; SC.HS.12.2.b; SC.HS.12.2.a; SC.HS.12.2.d",
        "feedbacks between Earth's systems, solar energy moving among Earth's systems, and checking climate models against observations",
      ],
    },
    [
      ["Sunlight warms land and ocean; that heat then warms the air above. This is evidence that…", "the sun's energy moves among Earth's systems", ["Earth makes its own sunlight", "heat never leaves the ground", "only the air absorbs sunlight"], "Energy from the sun is transferred between systems."],
      ["Plants on the prairie store the sun's energy as chemical energy. Animals that eat those plants…", "receive some of that stored solar energy", ["create new sunlight", "block all energy transfer", "turn soil into sunlight"], "Energy moves from the sun to plants to animals."],
      ["A climate model projected warmer summers, and later weather records matched that pattern. Scientists use this to…", "judge that the model's projection is more reliable", ["prove weather never changes", "replace all thermometers", "stop collecting data"], "Matching observations supports a model's reliability."],
      ["One climate model said winters would cool, but decades of Nebraska records show warmer winters. The best next step is to…", "treat that model's projection as less reliable for winter trends", ["ignore all models forever", "throw out the temperature records", "assume the model is perfect"], "Projections that disagree with observations lose trust.", true],
      ["Evaporation from the Platte River moves water (and heat) into the air. This shows solar-driven energy…", "transferring between the hydrosphere and atmosphere", ["staying only in the ground", "leaving Earth instantly with no transfer", "skipping the air entirely"], "The sun drives evaporation that moves energy between systems.", true],
    ],
  ),
  copyOf(
    from(PHYSICAL, "ca-g9-earth-interior"),
    {
      id: "neb-g9-earth-interior",
      title: "Earth's Interior & Plates",
      emoji: "🌏",
      blurb: "Earth's layers, mantle flow and why plates move.",
      parentNote:
        "Practices Earth's layers and seismic evidence, mantle convection, and how more than one process—mantle flow, slab pull and ridge push—moves tectonic plates. Practice with evidence and reasoning, not a lab write-up.",
      standards: [
        "SC.HS.14.4.c; SC.HS.13.3.b; SC.HS.13.3.c",
        "how internal and surface processes form continents and ocean floors, mantle convection, and multiple processes that move Earth's plates",
      ],
    },
    [
      ["Hot mantle rock rises and cooler rock sinks. This convection…", "helps drag tectonic plates along the surface", ["stops all plate motion", "only cools the crust with no motion", "pulls the Moon closer"], "Mantle flow is one driver of plate motion."],
      ["A dense ocean plate sinks into the mantle and pulls the rest of the plate with it. That process is…", "slab pull", ["ridge push only", "wind erosion", "tidal locking"], "The sinking slab tugs on the plate."],
      ["New crust at a mid-ocean ridge is higher and denser material farther away is lower, so gravity helps push plates apart. That process is…", "ridge push", ["slab pull only", "magnetic reversal", "comet impact"], "Gravity on the sloping ridge helps drive plates."],
      ["The strongest explanation for plate motion uses…", "mantle convection, slab pull and ridge push together", ["only wind at the surface", "only the Moon's gravity", "only earthquakes with no ongoing forces"], "More than one process moves plates.", true],
      ["Earthquake and volcano belts lining plate edges are evidence that…", "plate motion is ongoing where plates interact", ["Earth's interior is frozen solid everywhere", "plates never move", "only the atmosphere causes earthquakes"], "Activity at boundaries supports moving plates.", true],
    ],
  ),
];
