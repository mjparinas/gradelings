import { shuffle } from "../../random";
import type { Unit } from "../../types";
import { passage, readingUnit, type R } from "../../california/units/language-kit";
import { LANGUAGE_7 as CALIFORNIA_LANGUAGE_7 } from "../../california/units/language-g7";
import { SCIENCE_7 as WASHINGTON_SCIENCE_7 } from "../../washington/units/science-68";
import { from, localCopy } from "./kit";

// Hawaiʻi copies of Grade 7 units that fit Hawaiʻi except for a few questions naming another state's places.

// California's story unit compares a novel with a history text about the 1906 San Francisco earthquake, which another
// state's place leaves out of Hawaiʻi's copy. These two pairs about events every reader shares take its place, each a
// novel excerpt beside a history excerpt, so every set still compares fiction with history (7.RL.9).

const MOON = passage(
  "Two Texts About July 1969",
  "From a novel: Rosa pressed her nose almost to the television. The picture was gray and fuzzy, but she could see a ghostly figure climbing down a ladder. Her grandfather, who had been born before most people had ever flown, gripped the arm of his chair. “I never thought I'd live to see this,” he whispered.",
  "From a history text: On July 20, 1969, the Apollo 11 lunar module landed on the Moon. Astronauts Neil Armstrong and Buzz Aldrin spent about two and a half hours walking on the surface while Michael Collins circled above. Hundreds of millions of people around the world watched on television.",
);
const SHIP = passage(
  "Two Texts About April 1912",
  "From a novel: Tom heard the scrape before he felt it, a long groan under his feet. Upstairs, the band kept playing, and nobody seemed worried. Only when the crew began uncovering the lifeboats, and Tom counted them twice, did his stomach go cold.",
  "From a history text: Late on April 14, 1912, the passenger ship Titanic struck an iceberg in the North Atlantic on its first voyage. It sank in less than three hours. About 2,200 people were on board, but there were lifeboats for only about half of them, and more than 1,500 people died.",
);

const FICTION_AND_HISTORY: R[] = [
  [MOON, "How does the novel's view of the Moon landing differ from the history text's?", "It shows the event through one family's feelings at home.", ["It gives the date and the astronauts' names.", "It says the landing never happened.", "It describes a different mission."], "Fiction centers on a character's experience."],
  [MOON, "Which fact from the history text does the novel also show?", "People watched the landing on television.", ["The landing was on July 20, 1969.", "Michael Collins circled above.", "The walk lasted about two and a half hours."], "Rosa watches the gray, fuzzy picture."],
  [MOON, "What does the history text give that the novel does not?", "the date, the astronauts' names and how long they walked", ["Rosa's feelings", "the grandfather's words", "the fuzzy look of the screen"], "History gives facts and numbers."],
  [MOON, "Why might the novelist include the grandfather?", "to show how amazing the event felt to someone who remembered life before it", ["to give the exact date", "to name the astronauts", "to show the landing was fake"], "His age and his words carry meaning."],
  [MOON, "Which part of the novel is most likely invented by the author?", "Rosa and her grandfather watching together", ["the landing on the Moon", "people watching it on television", "that it happened in 1969"], "Historical fiction puts made-up characters inside real events."],
  [MOON, "A student wants to know how long the astronauts walked on the Moon. Which text should she use, and why?", "the history text, because it reports facts about the event", ["the novel, because it has more feeling", "the novel, because Rosa watched it", "neither, because both are made up"], "Which text is about facts?", true],
  [MOON, "How do the two texts work together?", "The history text gives the facts, and the novel shows what living through them felt like.", ["They disagree about what happened.", "The novel corrects the history text.", "They are about different years."], "Think about what each kind of text does well.", true],
  [SHIP, "Why does Tom count the lifeboats twice?", "He realizes there may not be enough for everyone.", ["He is bored.", "He wants to choose the biggest one.", "He is checking the crew's work for fun."], "His stomach goes cold."],
  [SHIP, "Which fact in the history text explains Tom's fear?", "There were lifeboats for only about half the people.", ["The ship struck an iceberg late at night.", "It was the ship's first voyage.", "It was in the North Atlantic."], "Connect his counting to a number."],
  [SHIP, "How does the novel's view of the sinking differ from the history text's?", "It shows one boy's senses and growing fear.", ["It gives the number of people who died.", "It names the ship and the date.", "It says the ship did not sink."], "Fiction centers on a character's experience."],
  [SHIP, "Why might the novelist include the band that kept playing?", "to build tension by showing calm while danger grows", ["to show the ship was a concert hall", "to give the date of the voyage", "to prove the history text wrong"], "Contrast can create suspense."],
  [SHIP, "Which detail would a history text include but a novel might leave out?", "the exact number of people on board", ["what Tom felt in his stomach", "the sound under Tom's feet", "the band playing upstairs"], "History reports facts and numbers."],
  [SHIP, "Which part of the novel is most likely invented by the author?", "Tom and what he noticed", ["the ship striking an iceberg", "the lifeboats on the ship", "the sinking in 1912"], "Historical fiction puts made-up characters inside real events."],
  [SHIP, "A reader says the novel proves the band kept playing. What is the best response?", "A novel can't prove it; check a history source for that detail.", ["The novel is always right.", "The history text says the band stopped.", "Novels and history texts never agree."], "Fiction may add details for the story.", true],
  [null, "Why do authors of historical fiction set made-up characters in real events?", "to help readers imagine what living through the events felt like", ["to replace history books", "because no facts are known", "to turn history into fantasy"], "Fiction adds a personal view."],
  [null, "When a novel and a history text describe the same event, a careful reader should…", "compare them and use the history text to check facts", ["believe whichever is longer", "ignore the history text", "assume the novel is all made up"], "Each kind of text has a job.", true],
];

/** Three fiction-and-history questions for each set. */
const PAIRS = readingUnit({
  id: "hi-g7-fiction-and-history",
  title: "Fiction and History",
  emoji: "📜",
  blurb: "",
  parentNote: "",
  standards: ["RL.7.9", "fiction compared with history"],
  items: FICTION_AND_HISTORY,
  size: 3,
});

const STORY_COPY = localCopy(
  from(CALIFORNIA_LANGUAGE_7, "ca-g7-story-analysis"),
  "hi-g7-story-analysis",
  [
    "7.RL.1; 7.RL.2; 7.RL.7; 7.RL.9",
    "citing several pieces of evidence, theme and objective summary, comparing a text with its staged, filmed or audio version, and fiction compared with history",
  ],
  [],
  {
    omit: /1906/,
    parentNote:
      "Your child supports an analysis of a story with several pieces of evidence, traces how a theme develops and summarizes objectively, compares a story with a staged, filmed or audio version, and compares historical fiction with a history text about the same event, such as the Moon landing.",
  },
);

/** The story copy, five questions from California's stories and three comparing fiction with history. */
export const STORY_ANALYSIS: Unit = {
  ...STORY_COPY,
  generate: (opts) => shuffle([...STORY_COPY.generate(opts).slice(0, 5), ...PAIRS.generate(opts)]),
};

export const LANGUAGE_COPIES: Unit[] = [
  STORY_ANALYSIS,
  localCopy(
    from(CALIFORNIA_LANGUAGE_7, "ca-g7-info-analysis"),
    "hi-g7-info-analysis",
    [
      "7.RI.1; 7.RI.2; 7.RI.3; 7.RI.4; 7.RI.5; 7.RI.7; 7.RI.9; 7.L.5",
      "evidence, central ideas, how people, events and ideas interact, word choice, text structure, comparing media versions, comparing two writers, and academic words",
    ],
    [
      [
        "The central idea of an article is…",
        "the most important point it makes",
        ["the first word", "the title only"],
        "Supporting details explain it.",
      ],
      [
        "An author who lists events in time order is using… structure.",
        "chronological",
        ["compare and contrast", "problem and solution"],
        "First, next, then, finally.",
      ],
      [
        "To support a claim about a text, you should cite…",
        "evidence from the text",
        ["your own guess", "a random fact"],
        "Quote or paraphrase the text.",
      ],
      [
        "An objective summary…",
        "leaves out your opinions",
        ["adds your feelings", "retells every detail"],
        "Stick to the main points.",
      ],
      [
        "Two authors write about the first voyage of Hōkūleʻa. Comparing them helps you see…",
        "how they present the facts differently",
        ["which one is longer", "who has more pages"],
        "Authors choose what to stress.",
        true,
      ],
      [
        "A word with a strong feeling, like 'disaster', shows the author's…",
        "tone or point of view",
        ["page number", "headline size"],
        "Word choice shapes meaning.",
        true,
      ],
    ],
  ),
];

export const SCIENCE_COPIES: Unit[] = [
  localCopy(
    from(WASHINGTON_SCIENCE_7, "wa-g7-earth-surface"),
    "hi-g7-earth-surface",
    [
      "MS-ESS2-1; MS-ESS2-2; MS-ESS2-3",
      "the rock cycle, surface processes at different scales, and evidence for plate motion",
    ],
    [
      [
        "The rock cycle shows how rocks…",
        "change from one type to another",
        ["never change", "only melt"],
        "Igneous, sedimentary and metamorphic rocks.",
      ],
      [
        "Sedimentary rock like the limestone made from old reefs on Oʻahu forms from…",
        "layers of sediment pressed together",
        ["cooled lava", "melted metal"],
        "Limestone forms from layers of shells and coral.",
      ],
      [
        "Rock that forms from cooled magma or lava is…",
        "igneous",
        ["sedimentary", "metamorphic"],
        "Granite and basalt are igneous.",
      ],
      [
        "Heat and pressure change rock into… rock.",
        "metamorphic",
        ["igneous", "sedimentary"],
        "Marble forms from limestone.",
      ],
      [
        "Matching fossils on continents now far apart are evidence that…",
        "the continents were once joined",
        ["fossils can swim oceans", "the oceans are new"],
        "Plates move slowly.",
        true,
      ],
      [
        "A stream dropping sand and mud where it meets the sea at Hanalei Bay is an example of…",
        "deposition",
        ["melting rock", "a volcano"],
        "Water carries and drops sediment.",
        true,
      ],
    ],
    {
      blurb: "Plates, the rock cycle and changing landforms.",
      parentNote:
        "Practices plate tectonics and evidence from fossils, rocks and continent shapes, the rock cycle, and how processes at different speeds shape Earth's surface.",
    },
  ),
];
