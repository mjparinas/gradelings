import type { Unit, Visual } from "../../types";
import { bankUnit, type Q, type VisualQ } from "../own";

// South Carolina Grade 9 English 1: analyzing an author's argument with fixed-answer practice
// (ELA.E1.AOR.5.3). Sustained original writing, live discussion and oral fluency stay out of scope.

const PARK = {
  type: "passage",
  paragraphs: [
    "City parks improve health. After Oak Street Park opened, nearby clinic visits for stress fell 12%. In a survey, residents within a half mile reported walking outdoors three more days each week than people farther away. Volunteers painted the park benches green.",
  ],
} satisfies Visual;

const BUS = {
  type: "passage",
  paragraphs: [
    "Later school start times help teenagers. In one district that moved first bell from 7:20 to 8:30, first-period absences fell 14% and students slept an average of 35 minutes longer. Coaches still held practices after school.",
  ],
} satisfies Visual;

const CLAIM_AND_EVIDENCE: (Q | VisualQ)[] = [
  [
    { text: "What is the author's main claim?", visual: PARK },
    "City parks improve health.",
    ["Clinic visits rose after the park opened.", "Nobody walks near parks.", "Parks are always expensive."],
    "The first sentence states the position.",
  ],
  [
    { text: "Which detail most directly supports the claim about stress?", visual: PARK },
    "Nearby clinic visits for stress fell 12%.",
    ["The park has a name.", "Streets can be oak-lined.", "Clinics exist in cities."],
    "A percent change is concrete evidence.",
  ],
  [
    { text: "Which detail is unrelated to the author's claim about health?", visual: PARK },
    "Volunteers painted the park benches green.",
    ["Stress clinic visits fell 12%.", "Nearby residents reported walking outdoors more often.", "The author compares walking habits of people who live at different distances from the park."],
    "Bench color does not support a health claim.",
  ],
  [
    { text: "What claim does the author make?", visual: BUS },
    "Later school start times help teenagers.",
    ["Coaches cancelled sports.", "Teenagers never sleep.", "First bell should be at dawn."],
    "The opening sentence states the claim.",
  ],
  [
    { text: "Which evidence most directly shows an improvement in attendance?", visual: BUS },
    "First-period absences fell 14% after the later start.",
    ["The buses are yellow.", "Coaches held practices.", "Bells make sound."],
    "Attendance data connects to the claimed benefit.",
  ],
  [
    "An editorial says a recycling plan \"failed\" but gives no examples, records or other supporting details. What is missing?",
    "sufficient evidence",
    ["a title", "a claim", "a byline"],
    "Claims need enough support.",
  ],
  [
    "Which sentence is the most precise claim?",
    "The library should stay open later on weeknights because teens need a quiet place to study after practice.",
    ["Libraries are buildings.", "Some people like books.", "Nights come after day."],
    "A precise claim states a clear position and a reason.",
  ],
  [
    "An editorial calls a closed public pool a lifeline for neighborhood kids. What is the effect of the word lifeline?",
    "It makes the pool sound essential to the children who use it.",
    ["It explains why the pool closed.", "It calculates the cost of reopening the pool.", "It shows how many children can swim."],
    "The metaphor compares the pool to something that keeps people safe.",
  ],
  [
    "Which reasoning flaw appears here: \"A famous actor uses this app, so it must be the best study tool\"?",
    "an appeal to an irrelevant authority",
    ["a strong statistic", "valid scientific evidence", "a clear definition"],
    "Ask whether the speaker is an expert on the topic.",
  ],
  [
    "Which reasoning is valid?",
    "All mammals breathe air; whales are mammals; so whales breathe air.",
    [
      "Some birds can't fly; penguins are birds; so all birds can't fly.",
      "It rained after I washed my car, so washing it causes rain.",
      "Everyone likes summer, so summer is best.",
    ],
    "Valid reasoning follows logically from the premises.",
  ],
  [
    "Which sentence best introduces a counterclaim?",
    "Some critics argue that later starts disrupt after-school sports.",
    ["Sports are fun.", "Later start times exist.", "Attendance is a number."],
    "Name the opposing view before answering it.",
  ],
  [
    "After naming a counterclaim, a strong next move is to…",
    "answer it with evidence that shows why your claim is still stronger",
    ["delete your claim", "ignore the other side", "repeat the title"],
    "Develop both sides, then show which is stronger.",
  ],
  [
    "Which detail best supports the claim that a park needs more trash cans?",
    "Visitors left litter beside full bins on three weekend mornings.",
    ["Parks are green.", "I like weekends.", "Trash cans are metal."],
    "Use concrete observations.",
  ],
  [
    "Which evidence is weakest for the claim \"reading aloud helps fluency\"?",
    "My cousin once held a book.",
    [
      "A classroom study found faster oral reading after six weeks of practice.",
      "Teachers recorded fewer word skips after daily read-alouds.",
      "Students who practiced aloud improved timed passage scores.",
    ],
    "Weak evidence is vague or unrelated.",
  ],
  [
    "An argument says, \"Because this rule is old, it must be wise.\" What is the fallacy?",
    "appeal to tradition",
    ["valid deduction", "strong statistics", "expert testimony"],
    "Age alone does not make something right.",
  ],
  [
    "Which sentence distinguishes a claim from an opposing claim?",
    "Although some say the plan costs too much, the savings grow within two years.",
    ["Plans cost money.", "Savings are numbers.", "Years have twelve months."],
    "Name both positions in one clear sentence.",
  ],
  [
    "When two pieces of evidence disagree, a careful reader should…",
    "weigh both and explain which is more reliable",
    ["delete all evidence", "pick the first detail only", "ignore the conflict"],
    "Point out strengths and limits of each side.",
  ],
  [
    "Which concluding sentence best follows from a claim and its evidence?",
    "Because the data show clearer benefits than costs, the board should adopt the change.",
    ["The board is a group.", "Data are numbers.", "Changes happen."],
    "A conclusion rests on the claim and evidence.",
  ],
  [
    "Quoting a source without naming it is a problem because readers…",
    "cannot check where the words came from",
    ["prefer longer quotes only", "dislike all evidence", "need more adjectives"],
    "Credit lets others verify.",
  ],
  [
    "Which move develops both a claim and a counterclaim fairly?",
    "give evidence for each, then explain which evidence is stronger for your audience",
    ["delete the counterclaim", "shout the claim", "add three extra titles"],
    "Fair development compares strengths and limits.",
  ],
  [
    { text: "Why is the walking survey stronger evidence than a single neighbor's story?", visual: PARK },
    "It compares how often two groups reported walking outdoors.",
    ["It uses more adjectives.", "It never names a place.", "It is shorter."],
    "Compared measures are stronger than one anecdote.",
    true,
  ],
  [
    { text: "A critic says sports will suffer. Which reply best answers that counterclaim with the passage?", visual: BUS },
    "The district kept after-school practices, and students got more sleep.",
    ["Sports do not matter.", "Bells are loud.", "Teenagers dislike coaches."],
    "Use the passage to answer the other side.",
    true,
  ],
  [
    "Which sentence points out a limitation of the writer's own claim?",
    "The study was small, so its results should be confirmed.",
    ["The study proves everything.", "No one could disagree.", "Size never matters."],
    "Anticipating limits strengthens the argument.",
    true,
  ],
  [
    { text: "What does the walking survey leave unanswered about the park's effect?", visual: PARK },
    "Whether nearby residents already walked more before the park opened.",
    ["Whether the two groups reported the same walking habits.", "Whether the park opened before clinic visits fell.", "Whether the volunteers painted the benches."],
    "A comparison after the park opened leaves the groups' earlier habits unknown.",
    true,
  ],
];

export const LANGUAGE_9: Unit[] = [
  bankUnit({
    id: "sc-g9-claim-and-evidence",
    title: "Claims and Evidence",
    emoji: "⚖️",
    blurb: "Judge an author's claim, reasoning and evidence",
    parentNote:
      "Uses short passages and fixed-answer questions to practice identifying claims, evaluating evidence and reasoning, recognizing rhetorical choices, and judging responses to counterclaims.",
    standards: [
      "ELA.E1.AOR.5.3",
      "analyzing an author's argument and judging the effectiveness of the reasoning and rhetoric in an informational text",
    ],
    items: CLAIM_AND_EVIDENCE,
  }),
];
