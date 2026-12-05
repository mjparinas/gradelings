import type { Question, Unit } from "../../types";
import { OWN_SCIENCE, SCIENCE_COPIES } from "../../california/units/science-g9";
import { pick, sample, textChoice } from "../../random";
import { bankUnit, type Q } from "../own";
import { copyOf, from, mixUnit, type Difficulty } from "./kit";

// Missouri Grade 9 science: a copy of California's ecosystem-dynamics unit without its California places, with Missouri
// examples added, plus Missouri units for high school heredity and embryo-pattern expectations that shared units only
// touch lightly (9-12.LS3.B.1, LS3.B.2, LS4.A.2).

const CA = [...SCIENCE_COPIES, ...OWN_SCIENCE];

const HEREDITY: Q[] = [
  ["Sexual reproduction mixes genes from…", "two parents", ["one parent only", "no parents", "only grandparents"], "Offspring get a new combination."],
  ["Asexual reproduction usually produces offspring that are…", "genetically identical to the parent", ["a mix of two parents", "always more varied", "missing DNA"], "One parent's genes are copied."],
  ["Which statement compares genetic variation correctly?", "Sexual reproduction makes more variation among offspring than asexual reproduction", ["Asexual reproduction always makes more variation", "Both always make identical offspring", "Sexual reproduction never varies"], "Two parents remix alleles."],
  ["Bacteria splitting in two is…", "asexual reproduction with little genetic variation", ["sexual reproduction with high variation", "not reproduction", "only mutation"], "One cell becomes two copies."],
  ["Flowering plants that join pollen and ovules are using…", "sexual reproduction", ["only asexual runners", "no genes", "cloning only"], "Two sex cells combine."],
  ["A strawberry runner that grows a new plant is…", "asexual, so the new plant matches the parent genetically", ["sexual, so it mixes two parents", "not related to genes", "always a different species"], "Runners copy one plant."],
  ["Why can sexual reproduction help a population survive a changing environment?", "varied offspring are more likely to include some that cope", ["every offspring is identical", "genes never change", "parents choose the weather"], "Variation gives options.", true],
  ["A mutation is…", "a change in the DNA sequence of a gene", ["a new organ that appears from nowhere", "a type of sugar", "a change in weather"], "The code itself changes."],
  ["Genes are instructions for building…", "proteins", ["only fats", "only water", "rocks"], "Proteins do most cell work."],
  ["If a gene's DNA letters change, the protein it codes for may…", "get a different sequence of amino acids", ["become a carbohydrate", "leave the cell forever", "turn into a chromosome"], "The code maps to amino acids."],
  ["A mutation that does not change how a protein works is…", "neutral", ["always harmful", "always beneficial", "impossible"], "Some letter changes have no effect."],
  ["A mutation that helps an organism survive and reproduce in its environment is…", "beneficial", ["always harmful", "never inherited", "only neutral"], "It can become more common."],
  ["A mutation that breaks a needed protein is often…", "harmful", ["always helpful", "ignored by cells forever", "a new species at once"], "Function can be lost."],
  ["Look at this model: gene change → different protein shape → slower enzyme. The mutation's effect on the organism is…", "likely harmful if that enzyme is needed", ["always beneficial", "impossible", "only about bone color"], "Link the steps in the model."],
  ["In a simple model, a changed base in a gene leads to a new codon. The next step is…", "a different amino acid may be added to the protein", ["the chromosome disappears", "the cell loses all DNA", "sugars become genes"], "Codons set amino acids."],
  ["Only mutations in sex cells (eggs or sperm) can…", "be passed to offspring", ["affect the parent's skin only forever", "never matter", "turn into sugars"], "Body-cell mutations stay with that person.", true],
  ["Chromosomes carry…", "genes made of DNA", ["only water", "only fat", "only minerals"], "DNA is packaged on chromosomes."],
  [
    "Comparing asexual and sexual offspring, which is true of genetic information?",
    "asexual offspring match one parent's genes; sexual offspring combine two sets",
    ["both always match one parent exactly", "both always combine four parents", "neither uses DNA"],
    "Count the parents.",
    true,
  ],
  ["A model shows gene A → protein A → dark pigment. A mutation stops protein A from working. The likely result is…", "less or no dark pigment", ["more of the same pigment for sure", "a new chromosome count", "no change possible"], "Follow the model's chain.", true],
  ["Why do scientists use models of gene → protein → trait?", "to explain how a DNA change can help, harm or do nothing", ["to avoid thinking about DNA", "to prove traits never change", "to measure the weather"], "Models link cause and effect.", true],
  ["Hydra budding and yeast budding are…", "asexual methods with offspring like the parent", ["sexual methods with two parents", "not reproduction", "only found in mammals"], "Buds copy one organism."],
  ["Meiosis and fertilization in animals produce…", "genetic variation among offspring", ["identical clones only", "no DNA", "only mutations"], "Sex cells remix alleles."],
  ["A silent mutation leaves the amino acid sequence the same. Its effect is…", "neutral for that protein", ["always deadly", "always an advantage", "a new organ"], "No protein change.", true],
  ["Which claim needs a gene–protein model to support it?", "this DNA letter change may alter the protein and the trait", ["the animal likes warm weather", "the rock is gray", "the day is Tuesday"], "Connect DNA to function.", true],
];

const EMBRYO_BANK: Q[] = [
  ["An embryo is…", "an organism in its earliest stage of development", ["a fully grown adult", "a rock layer", "a type of fossil only"], "Before birth or hatching."],
  ["Scientists compare embryo pictures across species to…", "find developmental patterns that hint at relationships", ["measure today's weather", "count adult teeth only", "ignore anatomy"], "Early stages show shared plans."],
  ["Early embryos of fish, birds and mammals often share…", "tails and throat pouches that later change", ["feathers at stage one", "fully formed adult hands", "identical adult diets"], "Shared early features."],
  ["Similarities that show up in embryos but not in adults can reveal…", "relationships not obvious from fully formed anatomy", ["that the species are unrelated", "that adults never grow", "that DNA does not exist"], "Hidden patterns."],
  ["If two species' embryos look alike for more stages, they are likely…", "more closely related", ["less related", "not alive", "the same adult shape always"], "Longer similarity, closer kinship."],
  ["Pictorial data of embryos means…", "labeled pictures or diagrams of developmental stages", ["only written opinions", "weather charts", "grocery lists"], "Side-by-side stage pictures."],
  ["Throat pouches in a fish embryo become…", "gills", ["wings", "feathers", "hooves"], "Fish breathe with them."],
  ["In humans, similar early throat structures become parts of the…", "ear, throat and neck", ["gills for breathing water", "fins", "scales"], "Same start, different adult parts."],
  ["Whale embryos briefly grow hind-limb buds that disappear. That pattern suggests…", "ancestors with hind legs", ["whales will grow legs as adults", "whales are fish", "embryos invent limbs at random"], "Leftover developmental steps."],
  ["Which is the best use of embryo-stage pictures?", "compare patterns across species at the same stages", ["guess favorite foods", "measure rock age only", "name cities"], "Match stages side by side."],
  ["Adult chickens and turtles look different, but early embryos can look alike. This supports…", "common ancestry with shared early development", ["no relationship", "identical adult anatomy", "that embryos never change"], "Early patterns remain."],
  ["Limb buds that become wings, flippers or arms in different species support…", "a shared developmental plan from a common ancestor", ["that the adults live in the same nest", "random unrelated growth", "no DNA role"], "Homologous starts."],
  ["Why is adult anatomy alone sometimes not enough?", "some relationships show up only in embryonic patterns", ["adults have no traits", "embryos never exist", "pictures are useless"], "Early stages add evidence.", true],
  ["A display shows three embryo stages for two species. Stage 1 looks almost the same; stage 3 looks different. What happened?", "differences appeared later in development", ["they became the same animal", "growth stopped forever", "stage numbers are random"], "Divergence later.", true],
  ["Choosing the closer relative from embryo panels means…", "picking the species whose stages match longer", ["picking the one with a different color only", "ignoring the pictures", "using adult size alone"], "Use the pictorial pattern.", true],
  ["Pharyngeal (throat) structures in early vertebrate embryos are evidence of…", "shared developmental ancestry among vertebrates", ["that fish and humans are the same adult", "no evolution evidence", "weather patterns"], "Shared early plans.", true],
  ["Embryo comparisons are one line of evidence for…", "common ancestry", ["daily temperature only", "the moon's phase", "soil type"], "Development records history."],
  ["A human embryo has a temporary tail. In the adult it becomes…", "the tailbone", ["a full swimming tail", "gills", "fins"], "A reduced leftover."],
  ["Which claim is weakest from embryo pictures alone?", "two animals prefer the same food brand", ["two animals share early developmental structures", "two animals diverge later in development", "early stages can look alike"], "Preference is not a developmental pattern.", true],
  ["Labeled embryo panels help students…", "spot which structures appear at which stage", ["skip comparing species", "avoid diagrams", "measure only mass"], "Labels guide the eye.", true],
  ["If species A and B match through mid-development but species C diverges early, which pair is closer?", "A and B", ["A and C only because of color", "B and C because of size", "none can be related"], "Longer match means closer.", true],
  ["Embryological similarity that disappears in adults is still useful because…", "it can reveal relationships adults hide", ["it proves adults are identical", "it replaces DNA evidence forever", "it measures rainfall"], "Hidden then gone.", true],
  ["Scientists place embryo drawings of different species in columns by stage so they can…", "compare the same stage across species", ["mix stages randomly", "hide differences", "count only feathers"], "Align the data.", true],
  ["A student ignores the embryo pictures and guesses from adult size. That approach…", "misses patterns only visible in early development", ["is the only valid method", "always finds the closest relatives", "replaces all evidence"], "Use the pictorial data.", true],
];

/** Side-by-side embryo stage panels; answers depend on the labeled display. */
function embryoPanelQ(_d: Difficulty): Question {
  const closer = pick(["A", "B"] as const);
  const other = closer === "A" ? "B" : "A";
  const matchMid = closer === "A" ? "almost the same as the human" : "already quite different";
  const otherMid = closer === "A" ? "already quite different" : "almost the same as the human";
  return textChoice(
    "The table shows notes from labeled embryo pictures. Which species is more closely related to humans, based on the patterns?",
    `Species ${closer}`,
    [`Species ${other}`, "Neither shows any pattern", "You cannot use embryo pictures"],
    "The species whose stages stay similar longer is the closer relative.",
    {
      type: "table",
      title: "Embryo stage notes",
      headers: ["Stage", "Human", `Species ${closer}`, `Species ${other}`],
      rows: [
        ["1", "tail + throat pouches", "tail + throat pouches", "tail + throat pouches"],
        ["2", "limb buds forming", matchMid, otherMid],
        [
          "3",
          "human-like face",
          closer === "A" ? "still similar head shape" : "very different head",
          closer === "A" ? "very different head" : "still similar head shape",
        ],
      ],
    },
  );
}

function embryoMake(d: Difficulty): Question[] {
  const easy = EMBRYO_BANK.filter((q) => !q[4]);
  const hard = EMBRYO_BANK.filter((q) => q[4]);
  const wantHard = d === 1 ? 0 : d === 2 ? 2 : 3;
  const bank: Q[] = [...sample(easy, 5), ...sample(hard, Math.min(wantHard, hard.length))];
  const bankQs = bank.map(([prompt, right, wrong, hint]) => textChoice(prompt, right, wrong, hint));
  const panels = Array.from({ length: 3 }, () => embryoPanelQ(d));
  return [...panels, ...bankQs];
}

export const SCIENCE_9: Unit[] = [
  bankUnit({
    id: "mo-g9-genes-variation",
    title: "Genes, Variation & Mutations",
    emoji: "🧬",
    blurb: "Sexual vs asexual variation, and gene changes that affect proteins",
    parentNote:
      "Practices comparing genetic information and variation in sexual and asexual reproduction, and using simple gene → protein → trait models to decide whether a mutation's effect is harmful, beneficial or neutral.",
    standards: [
      "9-12.LS3.B.1; 9-12.LS3.B.2",
      "comparing genetic information and variation in asexual and sexual reproduction, and modeling how gene changes may affect proteins and traits",
    ],
    items: HEREDITY,
  }),
  mixUnit({
    id: "mo-g9-embryo-patterns",
    title: "Embryo Patterns",
    emoji: "🐣",
    blurb: "Read pictorial embryo data to infer relationships",
    parentNote:
      "Practices analyzing labeled embryo-stage displays to compare developmental patterns across species and identify relationships that are not obvious from adult anatomy alone.",
    standards: ["9-12.LS4.A.2", "analyzing pictorial embryo data to compare developmental patterns and identify relationships"],
    make: embryoMake,
  }),
  copyOf(
    from(CA, "ca-g9-ecosystems"),
    {
      id: "mo-g9-ecosystems",
      title: "Ecosystem Dynamics",
      emoji: "🐟",
      blurb: "Carrying capacity, energy pyramids and human impacts.",
      parentNote:
        "Practices carrying capacity, energy flow and the 10% rule, how ecosystems respond to disturbance, and solutions that reduce human impacts, with Missouri examples like prairie and glade burns, its big rivers and invasive species.",
      standards: [
        "9-12.LS2.A.1; 9-12.LS2.B.2; 9-12.LS2.C.1; 9-12.LS2.C.2",
        "carrying capacity, energy flow, ecosystem stability and solutions that protect biodiversity",
      ],
    },
    [
      ["If prairie grasses store 10,000 units of energy, about how much reaches the grasshoppers that eat them?", "1,000 units", ["10,000 units", "100 units", "5,000 units"], "Only about 10% passes to the next level."],
      ["Controlled burns help a Missouri prairie or glade because fire…", "clears woody plants and recycles nutrients", ["kills every prairie plant", "turns the prairie into forest", "adds plastic to the soil"], "Prairie plants regrow from deep roots."],
      ["The largest population of deer a forest can support over time is its…", "carrying capacity", ["food web", "biome", "trophic level"], "Limited food and space set the limit."],
      ["Invasive carp have spread through Missouri's rivers. Which solution would best protect waters they haven't reached?", "barriers and fishing that stop them moving upstream", ["adding more carp", "draining the rivers", "removing all native fish"], "Stopping spread protects other ecosystems."],
      ["After a flood, plants return to a riverbank in stages. This is…", "ecological succession", ["extinction", "photosynthesis", "migration"], "Communities rebuild over time."],
      ["Fertilizer washing from farm fields down the Mississippi helps cause a low-oxygen dead zone in the…", "Gulf", ["Lake of the Ozarks only", "Arctic", "Pacific"], "Too many nutrients upset the balance.", true],
      ["Why do top predators like bald eagles have smaller populations than the fish they eat?", "less energy reaches higher trophic levels", ["eagles eat only plants", "fish are bigger than eagles", "energy grows at each level"], "Energy is lost at each step.", true],
    ],
  ),
];
