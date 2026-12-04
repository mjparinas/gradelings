import { fromBank } from "../../bank";
import type { OwnUnits } from "../../placement";
import { shuffle } from "../../random";
import type { SubjectId, Unit } from "../../types";
import { mss } from "../cite";

type Item = [prompt: string, right: string, wrong: string[], hint: string];

const BODY_PARTS: Item[] = [
  ["What helps a bee fly to a flower?", "wings", ["feet", "eyes"], "Wings let the bee fly."],
  ["What does a bee use to sip nectar?", "tongue", ["wing", "leg"], "A bee reaches into a flower with its tongue."],
  ["What can pollen stick to on a bee?", "body hairs", ["shadow", "buzz"], "Tiny grains can catch on the bee's hairs."],
  ["What does a butterfly unroll to sip nectar?", "a long mouth tube", ["a wing", "a foot"], "The tube works a little like a straw."],
  ["Which part helps a bee hang on to a flower?", "feet", ["eyes", "tongue"], "A bee can grip the flower with its feet."],
  ["Which parts carry a butterfly between flowers?", "wings", ["feet", "mouth tube"], "A butterfly flies from flower to flower."],
  ["What helps a bee spot a flower from the air?", "eyes", ["feet", "tongue"], "The bee sees the flower before it lands."],
  ["Pollen dust is caught in a bee's fur. What is holding it?", "tiny hairs", ["wing beats", "the bee's eyes"], "Fur is made of hairs."],
];

const NECTAR: Item[] = [
  ["What sweet liquid does a bee sip from a flower?", "nectar", ["rain", "mud"], "Nectar is a sweet liquid many flowers make."],
  ["Why does a butterfly sip nectar?", "it gives the butterfly energy", ["it dries its wings", "it makes the flower fall"], "Nectar is food."],
  ["Where might a hungry bee look for nectar?", "in a flower", ["under a pebble", "in a puddle"], "Many flowers make nectar."],
  ["A bee lands on a flower. What food can it sip there?", "nectar", ["seeds", "leaves"], "The bee can drink the flower's sweet liquid."],
  ["How does a flower help a butterfly?", "it offers nectar", ["it lends wings", "it makes a nest"], "The butterfly gets food from the flower."],
  ["A butterfly is looking for nectar. Where should it fly?", "to a patch of flowers", ["to a bare rock", "to a fence post"], "Look for flowers that can feed it."],
  ["What can draw a hungry bee to a flower?", "the nectar inside", ["the dirt below it", "the shade beside it"], "The bee can feed on the flower's nectar."],
  ["A bee sips from one flower, then visits another. What might it seek?", "more nectar", ["a bit of bark", "a dry seed"], "The next flower may have more food."],
];

const POLLEN: Item[] = [
  ["What can a bee carry from one flower to another?", "pollen", ["roots", "petals"], "Tiny grains of pollen can stick to a bee."],
  ["How can a bee help a flower make seeds?", "by bringing pollen", ["by pulling off petals", "by eating its leaves"], "Moving pollen helps many flowers make seeds."],
  ["A bee has pollen on its hairs. Where can it leave some?", "on the next flower it visits", ["in the next flower's roots", "in the shade without touching anything"], "Some pollen can rub off when the bee lands."],
  ["What is it called when pollen reaches the right part of a flower?", "pollination", ["drinking", "hatching"], "Pollination happens when pollen reaches that part."],
  ["How might fewer bee visits affect flowers that need bees?", "fewer may make seeds", ["their roots will grow wings", "they will make seeds faster"], "Fewer visits can mean less pollen reaches the flowers."],
  ["How can a butterfly help two flowers of the same kind?", "carry pollen between them", ["move their roots", "take away their petals"], "Pollen can rub off when the butterfly lands."],
  ["A bee sips nectar and leaves pollen. What does the flower get?", "pollen that can help it make seeds", ["food to sip", "a new leaf"], "The bee gets food. The flower gets pollen."],
  ["What can happen after a bee brings pollen to an apple blossom?", "the blossom can start making seeds", ["the blossom turns into a bee", "the blossom grows feathers"], "The pollen can help the apple blossom make seeds."],
];

const pictureBank = (items: Item[], emoji: string) =>
  items.map(([prompt, right, wrong, hint]) => ({ prompt, right, wrong, hint, emoji }));

const bodyParts = pictureBank(BODY_PARTS, "🐝🦋");
const nectar = pictureBank(NECTAR, "🌼");
const pollen = pictureBank(POLLEN, "🐝🌼");

const pollinators: Unit = {
  id: "ms-g1-pollinators",
  title: "Flowers and Pollinators",
  emoji: "🐝",
  blurb: "How flowers and insects help each other.",
  parentNote: "Practices how bees and butterflies use their body parts to gather nectar or carry pollen, and how moving pollen helps flowering plants make seeds.",
  standards: mss("L.1.3B; L.1.3B.1", "how flowering plants and pollinating insects depend on each other"),
  generate: ({ difficulty = 2 } = {}) => shuffle([
    ...fromBank(bodyParts, 3),
    ...fromBank(nectar, 4 - difficulty),
    ...fromBank(pollen, 1 + difficulty),
  ]),
};

export const OWN: Partial<Record<SubjectId, OwnUnits>> = {
  science: { units: [pollinators] },
};
