import type { Unit } from "../../types";
import { bankUnit, type Q } from "../own";

// Wisconsin's own Grade 9 English language arts unit (`wi-` id): evaluating a speaker's point of view, reasoning,
// evidence and rhetoric, and spotting fallacious reasoning or distorted evidence (ELA.9-10.SL.3). Selected-response
// practice only; live discussion and presentations stay out of the bank.

const SPEAKER: Q[] = [
  ["A speaker's point of view is…", "the position or perspective they take on a topic", ["the volume of their voice", "the length of the speech", "the color of the slides"], "It is where they stand on the issue."],
  ["To find a speaker's claim, a listener looks for…", "the main idea the speaker wants the audience to accept", ["the first joke", "the longest sentence", "the slide count"], "The claim is the central position."],
  ["Reasoning is…", "how a speaker connects evidence to a claim", ["how loud they talk", "how many slides they use", "how long they pause"], "Reasons link proof to the point."],
  ["Relevant evidence…", "directly supports the claim being made", ["is always a personal story", "must be a joke", "is whatever is popular"], "It has to fit the claim."],
  ["Sufficient evidence means…", "there is enough support to make the claim believable", ["one weak example is fine", "feelings alone are enough", "a catchy title is enough"], "One thin example rarely proves a big claim."],
  ["Ethos is an appeal to…", "the speaker's credibility or character", ["the audience's fear only", "pure logic with no trust", "how colorful the charts are"], "Ethos asks: why trust this speaker?"],
  ["Pathos is an appeal to…", "the audience's emotions", ["only statistics", "dictionary definitions", "page numbers"], "Pathos stirs feelings."],
  ["Logos is an appeal to…", "logic, facts and clear reasoning", ["only the speaker's fame", "only pity", "only music"], "Logos uses evidence and sense."],
  ["A speaker says, “As a nurse with 20 years of experience…” Which appeal is this?", "ethos", ["pathos", "logos", "bandwagon"], "It highlights expertise and trust."],
  ["A speaker shows a chart of rising test scores after a new program. Which appeal is strongest here?", "logos", ["pathos alone", "ethos alone", "bandwagon"], "Data and reasoning are logos."],
  ["A speaker describes a family losing their home in a flood to urge aid. Which appeal is this?", "pathos", ["logos only", "ethos only", "a false dilemma"], "It aims at empathy."],
  ["A false dilemma (false choice) is when a speaker…", "presents only two options when more exist", ["offers many fair choices", "asks a clarifying question", "cites a study carefully"], "Real issues often have more than two paths."],
  ["“Either we ban all phones at school, or learning is impossible.” This is…", "a false dilemma", ["strong logos", "a fair summary", "ethos"], "Other options exist.", true],
  ["A bandwagon fallacy urges people to…", "agree because many others already do", ["check the evidence carefully", "ask for sources", "compare counterclaims"], "Popularity is not proof."],
  ["“Join the thousands of students who already switched!” This is mainly…", "a bandwagon appeal", ["a careful study", "a rebuttal", "a definition"], "It leans on what others do."],
  ["A straw man fallacy…", "twists an opponent's view into something easier to attack", ["quotes an opponent fairly", "adds more evidence", "defines a key term"], "It warps the other side's position."],
  ["A classmate suggested shorter homework. A speaker replies, “So you want zero learning at home!” This is…", "a straw man", ["accurate quoting", "logos", "ethos"], "The reply exaggerates the real suggestion."],
  ["Cherry-picking means…", "using only the facts that help one side and ignoring the rest", ["citing a full range of evidence", "naming every source", "asking for counterexamples"], "It hides inconvenient evidence."],
  ["A speaker cites only the warmest month to claim the year was not hot. That is…", "cherry-picking", ["balanced evidence", "a fair average", "a definition"], "One month is not the whole year.", true],
  ["Exaggerated evidence is…", "stretched beyond what the facts actually show", ["quoted with exact numbers", "checked against a second source", "left out on purpose"], "Overclaiming weakens trust."],
  ["A speaker says a small pilot study “proves every school in the country will double scores.” The problem is…", "the conclusion goes far beyond the evidence", ["the study used numbers", "the speaker used a chart", "the claim was short"], "One small study cannot prove a nationwide result.", true],
  ["Distorted evidence often…", "changes context or wording so the meaning shifts", ["keeps quotes exact and in context", "names the source clearly", "admits limits"], "Context matters."],
  ["A speaker cuts a quote so it seems to support them when the full quote does not. This is…", "distorting evidence", ["fair citation", "strong ethos", "a definition"], "Leaving out context misleads.", true],
  ["When evaluating rhetoric, a careful listener asks…", "which appeals and techniques the speaker uses and why", ["only how long they talked", "only how many jokes landed", "only the slide theme"], "Name the tools and their purpose."],
  ["Which question best tests a speaker's reasoning?", "Does each reason actually follow from the evidence?", ["Was the room cold?", "Were there many slides?", "Did people clap?"], "Check the logical link."],
  ["Which question best tests a speaker's point of view?", "What does the speaker want the audience to believe or do?", ["What color was the podium?", "How tall is the speaker?", "How many people stood?"], "Find the stance and purpose."],
  ["A speaker lists three peer-reviewed studies and explains limits of each. This mainly shows…", "careful logos and honesty about evidence", ["bandwagon", "a straw man", "a false dilemma"], "Strong reasoning owns limits.", true],
  ["A speaker attacks a rival's clothing instead of their plan. This is…", "an unfair personal attack, not sound reasoning", ["logos", "a careful rebuttal", "ethos based on expertise"], "Judge the idea, not the outfit.", true],
  ["Why might a speaker mix pathos with logos?", "to make evidence memorable without replacing it", ["to avoid all facts", "to hide the claim", "to invent sources"], "Emotion can support, not replace, proof.", true],
  ["The best response to a bandwagon claim is…", "“Many people agreeing doesn't prove it; what is the evidence?”", ["“Then it must be true.”", "“I'll join without questions.”", "“Length proves it.”"], "Ask for proof.", true],
  ["Which pair is matched correctly?", "ethos = credibility; logos = logic; pathos = emotion", ["ethos = emotion; logos = popularity; pathos = data", "ethos = fallacy; logos = joke; pathos = citation", "ethos = straw man; logos = bandwagon; pathos = cherry-picking"], "Match each appeal to its aim.", true],
  ["A listener who spots a false dilemma should…", "ask what other options the speaker left out", ["accept only the two choices given", "ignore the whole speech", "count the slides"], "Name the missing choices.", true],
];

export const LANGUAGE_9: Unit[] = [
  bankUnit({
    id: "wi-g9-speaker-evidence",
    title: "Evaluating Speakers",
    emoji: "🎙️",
    blurb: "Point of view, reasoning, evidence and fallacies in a speech",
    parentNote:
      "Wisconsin's Grades 9–10 speaking and listening standards ask students to evaluate a speaker's point of view, reasoning, and use of evidence and rhetoric, and to spot fallacious reasoning or exaggerated or distorted evidence. Practice is selected-response: naming claims, appeals (ethos, pathos, logos) and fallacies such as false dilemma, bandwagon, straw man and cherry-picking.",
    standards: [
      "ELA.9-10.SL.3",
      "evaluating a speaker's point of view, reasoning, and use of evidence and rhetoric, and identifying fallacious reasoning or exaggerated or distorted evidence",
    ],
    items: SPEAKER,
  }),
];
