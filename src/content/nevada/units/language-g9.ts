import type { Unit } from "../../types";
import { bankUnit, type Q } from "../own";

// Nevada Grade 9 English language arts: choosing precise claims, matching evidence, and ordering a fair
// counterclaim response in the existing multiple-choice format (W.9-10.1). Sustained original writing and live
// speaking stay out of scope; an adult can pair this practice with a short writing prompt at home or in class.

const ARGUMENT_MOVES: Q[] = [
  ["Which sentence is the most precise claim?", "School start times should move later because teenagers learn better with more sleep.", ["School starts in the morning.", "Sleep is something people do.", "Some students are tired."], "A precise claim states a clear position and a reason."],
  ["A claim says later start times improve attendance. Which evidence matches best?", "After one district moved its start time, absences fell by 14 percent.", ["The buses are yellow.", "Mornings can be cold.", "The school has a gym."], "Relevant evidence connects directly to the claim."],
  ["Which sentence best introduces a counterclaim?", "Some critics argue that later starts disrupt after-school sports.", ["Sports are fun.", "Later start times exist.", "Attendance is a number."], "Name the opposing view before answering it."],
  ["After naming a counterclaim, a strong next move is to…", "answer it with evidence that shows why your claim is still stronger", ["delete your claim", "ignore the other side", "repeat the title"], "Develop both sides, then show which is stronger."],
  ["Which order best builds a fair counterclaim response?", "state the opposing view, give its evidence, then explain its limits", ["attack the speaker first", "hide the other side", "list unrelated jokes"], "Treat the other side fairly before you answer it."],
  ["Which sentence distinguishes a claim from an opposing claim?", "Although some say the plan costs too much, the savings grow within two years.", ["Plans cost money.", "Savings are numbers.", "Years have twelve months."], "Name both positions in one clear sentence."],
  ["Evidence for a counterclaim should…", "support the other side honestly before you respond", ["be invented to look fair", "only attack the writer", "repeat your claim twice"], "Fair arguments supply evidence for both sides."],
  ["Which detail best supports the claim that a park needs more trash cans?", "Visitors left litter beside full bins on three weekend mornings.", ["Parks are green.", "I like weekends.", "Trash cans are metal."], "Use concrete observations."],
  ["A vague claim like “some people say homework is bad” should be revised to…", "a clear, specific position with a reason", ["an even vaguer sentence", "a list of adjectives", "a longer title only"], "Precision makes evidence easier to match."],
  ["Which transition best signals a response to a counterclaim?", "however", ["for example", "meanwhile", "in addition"], "However shows you are turning to answer the other side."],
  ["When two pieces of evidence disagree, a careful writer should…", "weigh both and explain which is more reliable", ["delete all evidence", "pick the first detail only", "ignore the conflict"], "Point out strengths and limits of each side."],
  ["Which sentence supplies evidence for a counterclaim fairly?", "Opponents note that the new route adds ten minutes for some riders.", ["Opponents are wrong and silly.", "Routes are lines on a map.", "Ten is a number."], "State the other side’s point without mocking it."],
  ["Which concluding sentence best follows from a claim and its evidence?", "Because the data show clearer benefits than costs, the board should adopt the change.", ["The board is a group.", "Data are numbers.", "Changes happen."], "A conclusion rests on the claim and evidence."],
  ["A note that best records evidence for later writing is…", "River levels fell 2 m by 2020 (Water Report, p. 14).", ["River levels fell.", "Water is important.", "I read something."], "Good notes are specific and name the source."],
  ["Which sentence points out a limitation of the writer’s own claim?", "The study was small, so its results should be confirmed.", ["The study proves everything.", "No one could disagree.", "Size never matters."], "Anticipating limits strengthens the argument."],
  ["Which evidence is weakest for the claim “reading aloud helps fluency”?", "My cousin once held a book.", ["A classroom study found faster oral reading after six weeks of practice.", "Teachers recorded fewer word skips after daily read-alouds.", "Students who practiced aloud improved timed passage scores."], "Weak evidence is vague or unrelated."],
  ["Organization that establishes clear relationships among claim, reasons and evidence usually…", "groups reasons under the claim and places matching evidence beside each reason", ["scatters unrelated facts at random", "hides the claim at the end only", "lists every source title twice"], "Readers need to see how parts connect."],
  ["Which sentence anticipates an audience concern?", "Families who need earlier childcare can use the free before-school program the district already funds.", ["Families exist.", "Childcare is a word.", "Districts have buildings."], "Answer a likely worry before readers raise it."],
  ["Quoting a source without naming it is a problem because readers…", "cannot check where the words came from", ["prefer longer quotes only", "dislike all evidence", "need more adjectives"], "Credit lets others verify."],
  ["Which move develops both a claim and a counterclaim fairly?", "give evidence for each, then explain which evidence is stronger for your audience", ["delete the counterclaim", "shout the claim", "add three extra titles"], "Fair development compares strengths and limits."],
  ["Which sentence shows a writer choosing stronger evidence?", "I swapped a vague “many people” for a counted survey result.", ["I made the title purple.", "I deleted the claim.", "I added “very” six times."], "Specific data beats vague wording.", true],
  ["When sources conflict, the best next step in an argument draft is to…", "acknowledge the conflict and explain which source is more reliable", ["pretend there is no conflict", "delete all citations", "copy both paragraphs unchanged"], "Credibility work belongs in the draft.", true],
  ["Which adult-led follow-up best extends this practice?", "write a short paragraph with a precise claim, two pieces of evidence and one answered counterclaim", ["skip writing and only memorize definitions", "never read the text again", "grade an essay with no draft"], "Practice here prepares a short writing task with a grown-up.", true],
  ["Which order best answers a sports-schedule counterclaim to later start times?", "name the sports concern, note the shared-facility fix, then return to the attendance evidence", ["ignore sports entirely", "delete the attendance claim", "list every team mascot"], "Address the other side, then restate why your claim still holds.", true],
];

export const LANGUAGE_9: Unit[] = [
  bankUnit({
    id: "nv-g9-argument-moves",
    title: "Argument Moves",
    emoji: "⚖️",
    blurb: "Choose precise claims, matching evidence and fair counterclaim responses",
    parentNote:
      "Choosing a precise claim, matching relevant evidence, and ordering a fair response to a counterclaim. Practice only: it does not score original essays or live speaking. Pair it with a short adult-led writing prompt when you want a full draft.",
    standards: [
      "W.9-10.1",
      "introducing precise claims, distinguishing them from opposing claims, and developing claims and counterclaims with relevant evidence",
    ],
    items: ARGUMENT_MOVES,
  }),
];
