import type { Unit } from "../../types";
import { bankUnit, type Q } from "../own";

// Utah Grade 7 science: Earth's layers from density and composition with geologic hazards and safer structures
// (7.2.3, 7.2.4), and adaptations that raise the chance of successful reproduction (7.4.2).

const EARTH_INSIDE: Q[] = [
  ["From the outside in, Earth's layers are…", "crust, mantle, outer core, inner core", ["mantle, crust, inner core, outer core", "inner core, outer core, mantle, crust"], "Start at the surface you stand on and go toward the center."],
  ["Which of Earth's layers is the thinnest?", "crust", ["mantle", "outer core"], "The crust is like the skin of an apple compared with the rest."],
  ["Which of Earth's layers is the thickest?", "mantle", ["crust", "inner core"], "The mantle is almost 2,900 km thick."],
  ["Earth's core is made mostly of…", "iron, with some nickel", ["silicon and oxygen", "water and ice"], "The core is the densest layer, so it holds the heaviest common element."],
  ["The crust is made mostly of which two elements?", "oxygen and silicon", ["iron and nickel", "hydrogen and helium"], "Most crustal rocks are silicate minerals."],
  ["The mantle is rock rich in silicon, oxygen, iron and…", "magnesium", ["gold", "helium"], "Mantle rock has more iron and magnesium than crust rock."],
  ["As young Earth was partly melted, iron sank toward the center because it is…", "denser than the rock around it", ["lighter than the rock around it", "pulled up by the Moon"], "Denser materials sink below less dense ones."],
  ["Which layer of Earth is liquid?", "outer core", ["inner core", "crust"], "Earthquake waves show one core layer is liquid metal."],
  ["The inner core is hotter than the outer core, but it is solid because…", "the enormous pressure squeezes it solid", ["it is made of ice", "it is colder than the crust"], "Deep inside Earth, pressure keeps the metal from melting."],
  ["Going from Earth's surface toward its center, density…", "increases", ["decreases", "stays the same"], "Less dense rock floats on top; the densest metal is in the middle."],
  ["Which layer is the densest?", "inner core", ["crust", "mantle"], "It is iron and nickel under the greatest pressure."],
  ["Scientists learned most of what they know about Earth's interior from…", "how earthquake waves travel through it", ["drilling all the way to the core", "photos taken from space"], "Seismic waves bend, speed up, slow down and stop at the layer boundaries."],
  ["S waves from earthquakes cannot travel through the outer core. What does this show?", "the outer core is liquid", ["the outer core is empty", "the outer core is solid rock"], "S waves only move through solids.", true],
  ["In a scale model where Earth's radius (about 6,400 km) is 64 cm, how thick would the crust (about 30 km under land) be?", "less than half a centimeter", ["about 30 centimeters", "about 10 centimeters"], "Each centimeter stands for 100 km, so 30 km is 0.3 cm.", true],
  ["In a scale model where Earth's radius is 64 cm, the core (radius about 3,500 km) would have a radius of about…", "35 cm", ["6 cm", "60 cm"], "Divide by 100 km per centimeter: 3,500 ÷ 100.", true],
  ["A geologic hazard is…", "a natural Earth process that can harm people or buildings", ["a weather forecast", "a type of rock"], "Earthquakes, landslides and floods are examples."],
  ["Which hazard is the greatest risk along the Wasatch Fault?", "earthquakes", ["hurricanes", "tsunamis"], "A fault is a crack where rocks slip, shaking the ground."],
  ["Which is a constraint when designing a bridge in an earthquake zone?", "a limited budget and building materials", ["the goal of staying open after shaking", "the name of the bridge"], "A constraint is a limit the design has to work within."],
  ["Which design helps a wood-frame house survive an earthquake?", "bolting the frame to its foundation", ["stacking bricks with no steel inside", "adding a heavier roof"], "A house that stays attached to its foundation won't slide off when it shakes."],
  ["Base isolators are pads placed under a building. They help because they…", "let the ground move while the building shakes much less", ["stop earthquakes from happening", "make the building heavier"], "They absorb the motion between the ground and the building."],
  ["To retrofit an older school means to…", "strengthen it so it better withstands earthquakes", ["tear it down and leave the lot empty", "paint it a brighter color"], "Steel braces and stronger connections help older buildings hold together."],
  ["Which solution best protects a canyon road from landslides?", "a retaining wall and drains that keep the slope from getting soaked", ["removing all the plants from the slope", "piling extra rock at the top of the slope"], "Water and extra weight make slopes slide; walls and drains hold them."],
  ["Planting shrubs on a bare hillside helps prevent landslides because…", "roots hold the soil together", ["plants make the slope heavier so it slides", "plants pull more rain to the hill"], "Roots work like a net in the soil."],
  ["Which plan best keeps homes safe from river floods?", "building on higher ground or behind levees", ["building right at the river's edge", "draining nearby wetlands"], "Keep homes out of the water's path, and keep wetlands that soak up floodwater."],
  ["Builders avoid loose, wet sandy soil in earthquake zones because shaking can…", "make it act like a liquid so buildings sink or tip", ["turn it into solid rock", "make it dry out"], "This is called liquefaction.", true],
  ["When comparing two bridge designs for a fault zone, an engineer should choose the one that…", "best meets the safety goals within the budget and other limits", ["looks the most modern", "uses the most steel"], "Weigh each design against the criteria and constraints.", true],
  ["In 1983 a landslide near Thistle, Utah, dammed a river and flooded the town. What is one way engineers lower this risk today?", "watching slopes with sensors and draining water out of them", ["building more homes at the bottom of slopes", "cutting trees on the slopes"], "Most landslides start when slopes are soaked; monitoring gives warning.", true],
];

const REPRODUCTION: Q[] = [
  ["Why do many birds build nests?", "to protect eggs and young from cold and predators", ["to store food for winter", "to collect rainwater"], "A nest keeps eggs warm and hidden."],
  ["Bright, colorful flowers help a plant reproduce because they…", "attract animals that carry pollen", ["scare insects away", "make the seeds heavier"], "Pollinators carry pollen from flower to flower."],
  ["Flower nectar helps a plant reproduce because it…", "rewards insects and birds that carry pollen", ["poisons pollinators", "feeds the roots"], "Visitors come back for the sweet nectar and pick up pollen."],
  ["A male bird's brightly colored feathers mainly help it…", "attract a mate", ["hide from predators", "fly faster"], "Bright colors show off to possible mates."],
  ["Bird songs and frog calls in spring often help animals…", "find and attract mates", ["dig burrows", "digest food"], "Sounds can carry far to signal mates."],
  ["Bison keep their calves in the middle of the herd, surrounded by adults. This behavior…", "protects the young so more survive", ["helps the adults find water", "teaches the calves to hunt"], "Herding gives the young protection."],
  ["Squirrels bury nuts with hard shells and forget some. How does this help the tree?", "some buried nuts sprout into new trees", ["the shells make the tree grow taller", "the squirrels pollinate the tree"], "The hard shell protects the seed until it can sprout."],
  ["Seeds with tiny hooks that stick to fur help a plant by…", "spreading its seeds to new places", ["making more nectar", "keeping animals away"], "Animals carry the seeds and drop them somewhere else."],
  ["Dandelion seeds with fluffy tops are spread mainly by…", "wind", ["ants", "fish"], "The fluff acts like a parachute."],
  ["Animals eating fruit helps plants because…", "the seeds are dropped far away from the parent plant", ["the fruit stops the seeds from growing", "the animals water the plant"], "Seeds pass through the animal and land in a new place."],
  ["Why do sea turtles lay so many eggs?", "more eggs raise the chance that some young survive", ["every egg always hatches", "turtles cannot count their eggs"], "Most young turtles are eaten, so laying many helps some make it."],
  ["Mammals that feed and guard their young usually have…", "fewer young, each with a better chance of surviving", ["thousands of young at a time", "young that care for themselves at birth"], "Parental care is a trade-off with the number of young."],
  ["Some flowers smell like rotting meat. This helps them…", "attract flies that carry pollen", ["keep all animals away", "grow faster in the dark"], "Different smells attract different pollinators."],
  ["An emperor penguin keeps its egg on its feet under a warm flap of skin. This behavior…", "keeps the egg from freezing", ["makes the egg hatch in water", "hides the egg from its mate"], "Antarctic winters are freezing; the parent's warmth protects the egg."],
  ["Mule deer in Utah have their fawns in late spring. Why is this timing an advantage?", "plenty of food and milder weather help fawns survive", ["snow hides the fawns", "predators sleep in spring"], "Young born when food is plentiful grow quickly."],
  ["The sego lily, Utah's state flower, has open cup-shaped flowers. What do they attract?", "pollinators such as bees", ["snow", "squirrels"], "Open flowers give insects an easy landing spot."],
  ["A peacock spreads and shakes its huge tail feathers. This display is mainly to…", "attract a mate", ["scare away rain", "keep cool"], "Courtship displays show off to females."],
  ["Male bighorn sheep crash horns in the fall. This helps them…", "compete for a chance to mate", ["find food", "stay warm"], "The winners usually get to mate."],
  ["Pine trees and grasses are pollinated by wind. Which structure fits this?", "light pollen made in huge amounts", ["heavy, sticky pollen", "bright, sweet-smelling petals"], "Wind carries light pollen, and most of it is lost, so plants make a lot."],
  ["Which is a behavior, not a body structure, that helps animals reproduce?", "a courtship dance", ["sharp teeth", "thick fur"], "A behavior is something an animal does."],
  ["Some fish guard their eggs in a nest. Guarding…", "raises the chance the eggs survive", ["makes the eggs hatch into adults", "keeps the eggs from needing water"], "Predators eat unguarded eggs."],
  ["Hummingbirds visit red, tube-shaped flowers more often than other flowers. What does this suggest?", "the red tube shape helps attract hummingbird pollinators", ["other flowers cannot make seeds", "hummingbirds don't drink nectar"], "Flower shape and color can match a certain pollinator.", true],
  ["Plant A makes 50 seeds and plant B makes 200 seeds. One in ten seeds of each survives. Which plant probably has more young that survive?", "plant B, about 20 young", ["plant A, about 5 young", "they have the same number"], "Find one tenth of each: 50 ÷ 10 and 200 ÷ 10.", true],
  ["Which is the best source to check a claim about how an animal attracts mates?", "a study by scientists who observed the animals", ["an ad for pet food", "a post with no author"], "Look for evidence collected carefully by people who studied it.", true],
  ["Oak trees make huge crops of acorns in some years and few in others. How can this help the trees reproduce?", "in big years there are more acorns than animals can eat, so some sprout", ["it keeps squirrels from finding any acorns", "acorns only sprout in small years"], "Too many seeds at once means some escape being eaten.", true],
  ["Some plants make flowers that bloom at night and smell sweet. Which pollinators are they most likely to attract?", "moths and bats", ["bees that fly in daylight", "hummingbirds"], "Match the flower to animals that are active at night.", true],
];

export const SCIENCE_7: Unit[] = [
  bankUnit({
    id: "ut-g7-earth-interior-hazards",
    title: "Inside Earth and Geologic Hazards",
    emoji: "🌋",
    blurb: "Earth's layers, and building safely near faults and slopes",
    parentNote:
      "How density and composition (silicon, oxygen, iron and magnesium) formed Earth's crust, mantle and core, a scale model of the layers, and how engineers keep homes, roads and bridges stable against earthquakes, landslides and floods, with Utah examples such as the Wasatch Fault. Building and testing models goes further in class.",
    standards: ["7.2.3; 7.2.4", "geologic hazards and designs that keep structures stable, and a scale model of Earth's interior built from density and composition"],
    items: EARTH_INSIDE,
  }),
  bankUnit({
    id: "ut-g7-reproduction-adaptations",
    title: "Adaptations for Reproduction",
    emoji: "🪺",
    blurb: "How nests, flowers, songs and seeds help living things reproduce",
    parentNote:
      "Animal behaviors and plant structures that raise the chance of successful reproduction: nests, herds, courtship displays and calls, bright flowers, nectar and scents, and seeds that animals and wind carry, with Utah examples such as mule deer and the sego lily. Researching and presenting an adaptation goes further in class.",
    standards: ["7.4.2", "animal and plant adaptations and structures that affect the probability of successful reproduction"],
    items: REPRODUCTION,
  }),
];
