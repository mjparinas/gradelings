import type { Unit } from "../../types";
import { bankUnit, type Q } from "../own";

// Utah Grade 2 social studies: natural resources and the ways people care for them (2.2.6).

const STEWARDSHIP: Q[] = [
  ["Which of these is a natural resource?", "water", ["a plastic toy", "a video game"], "Natural resources come from nature, not factories."],
  ["Which of these is a natural resource?", "soil", ["a sidewalk", "a backpack"], "Plants grow in soil, and soil comes from nature."],
  ["Wood for houses comes from…", "trees", ["rocks", "clouds"], "Trees are a natural resource."],
  ["Snow on the Wasatch Mountains melts into rivers. That gives Utah…", "water for drinking and farms", ["more sand", "more oil"], "Melting snow fills Utah's rivers and reservoirs."],
  ["Taking care of natural resources so they last is called…", "stewardship", ["shopping", "racing"], "A steward looks after something."],
  ["Turning off the faucet while you brush your teeth helps…", "save water", ["make more trash", "use more water"], "Using only what you need is responsible use."],
  ["Turning off the lights when you leave a room is an example of…", "responsible use", ["wasting energy", "planting a tree"], "Using less helps resources last."],
  ["Putting cans and paper in the recycling bin helps because…", "they can be made into new things", ["they disappear", "trash trucks like heavy bins"], "Recycling reuses materials."],
  ["Planting a new tree after one is cut down is called…", "replenishment", ["littering", "wasting"], "Replenish means to put back."],
  ["Keeping trash out of the Jordan River helps…", "protect the water and the animals that live there", ["the river flow faster", "fish grow legs"], "Protecting means keeping something safe from harm."],
  ["Which choice protects a habitat?", "staying on the trail in a park", ["picking every wildflower", "chasing the deer"], "Trails keep plants and animals safe."],
  ["Using a refillable water bottle instead of a new plastic one each day…", "makes less trash", ["makes more trash", "uses more plastic"], "Reusing saves resources."],
  ["Watering the lawn in the cool morning instead of the hot afternoon…", "saves water, because less dries up in the sun", ["wastes water", "makes the grass blue"], "Hot sun makes water evaporate fast."],
  ["Conservation means…", "using resources carefully so they don't run out", ["using as much as you want", "throwing things away"], "Conserve means save."],
  ["Farmers in Utah use water from rivers and reservoirs to…", "grow crops", ["make snow", "build roads"], "Utah is dry, so farms need stored water."],
  ["Which is the best way to keep a park clean?", "put trash in the bin or take it home", ["leave it on the grass", "throw it in the stream"], "Pack it in, pack it out."],
  ["Giving old clothes to someone who can use them is…", "reusing", ["wasting", "littering"], "Reuse gives things a second life."],
  ["Bees help farms grow fruit. Planting flowers for bees is a way to…", "protect a natural resource", ["waste water", "hurt crops"], "Pollinators help plants make fruit and seeds."],
  ["Which natural resource do we breathe?", "air", ["copper", "wood"], "Clean air is a resource too."],
  ["Utah has copper mines. Copper is a natural resource used to make…", "wires", ["apples", "clouds"], "Copper carries electricity."],
  ["Which choice wastes water?", "leaving the hose running", ["fixing a drippy faucet", "taking shorter showers"], "Running water nobody uses is wasted."],
  ["Composting food scraps turns them into…", "rich soil for gardens", ["plastic", "rocks"], "Compost puts nutrients back into the soil."],
  ["Why do people in Utah save water in dry summers?", "there is less rain, so water must last", ["water is free forever", "rain falls every day"], "Utah is one of the driest states."],
  ["Which word means putting back what was used?", "replenish", ["waste", "spend"], "Replenish means to fill up again."],
  ["A town builds a reservoir to store spring snowmelt. Later, in summer, the water is used for farms. Which kind of stewardship is this?", "responsible use of a resource", ["wasting a resource", "littering"], "Storing water lets people use it when they need it.", true],
  ["Which three are all ways to show stewardship?", "recycling, planting trees and saving water", ["littering, wasting and polluting", "picking flowers, leaving trash and running taps"], "Each one helps resources last.", true],
  ["If everyone in a class takes one shorter shower each day, the class will…", "save a lot of water together", ["use more water", "change nothing"], "Small choices add up.", true],
  ["Why is it important to replant forests after trees are cut?", "so there will be trees and wood in the future", ["so the forest gets smaller", "so animals leave"], "Replenishing keeps the resource going.", true],
];

export const SOCIAL_2: Unit[] = [
  bankUnit({
    id: "ut-g2-resource-stewardship",
    title: "Caring for Natural Resources",
    emoji: "🌲",
    blurb: "Water, soil, trees and air, and how we help them last",
    parentNote:
      "What natural resources are (water, soil, trees, air, minerals like Utah's copper) and the ways people care for them: using them responsibly, conserving, protecting and replenishing. At home, look for one way your family saves water or energy each day.",
    standards: ["2.2.6", "identifying natural resources and ways people show stewardship through responsible use, conservation, protection and replenishment"],
    items: STEWARDSHIP,
  }),
];
