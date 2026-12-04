import type { Unit } from "../../types";
import { bankUnit, type Q } from "../own";

// New Jersey Grade 9 English language arts: choosing text evidence, revising a paragraph, and listening
// comprehension from short spoken claims in the existing multiple-choice format (RI.CR.9–10.1; W.WP.9–10.4;
// RI.AA.9–10.7; SL.ES.9–10.3; SL.II.9–10.2). Sustained original writing, live speaking and oral fluency stay out of
// scope; an adult can pair this practice with a short writing or discussion prompt at home or in class.

const EVIDENCE_LISTENING: Q[] = [
  ["The strongest evidence for a claim is usually…", "a specific detail or quotation from the text", ["your guess with no support", "the longest unrelated sentence"], "Point to words that back the claim."],
  ["A claim says the narrator feels lonely. Which is the best evidence?", "“The empty chairs lined the quiet hall.”", ["“The hall was a hall.”", "“Chapter 2 begins.”"], "Choose the line that shows the feeling."],
  ["When two details disagree, a careful reader should…", "weigh both and explain which is stronger", ["ignore all evidence", "pick the first detail only"], "Compare evidence before deciding."],
  ["Which note best records evidence for later writing?", "River levels fell 2 m by 2020 (Water Report, p. 14).", ["River levels fell.", "I read something."], "Good notes are specific and name the source."],
  ["A paragraph's topic sentence should…", "state the main idea the details will support", ["list every source in full", "only ask a question"], "Details then develop that idea."],
  ["To revise a paragraph that jumps between three topics, you should…", "give each topic its own paragraph", ["add a fourth topic", "delete all evidence"], "One main idea per paragraph keeps writing clear."],
  ["Revision is mainly about…", "improving ideas, organization and wording", ["only fixing commas", "choosing a new notebook"], "Editing comes after the big changes."],
  ["Editing a draft usually focuses on…", "spelling, punctuation and grammar", ["inventing a new claim", "removing all evidence"], "Proofreading cleans the surface."],
  ["Which sentence best supports a claim that a park needs more trash cans?", "Visitors left litter beside full bins on three weekend mornings.", ["Parks are green.", "I like weekends."], "Use concrete observations."],
  ["Quoting a source without naming it is a problem because readers…", "cannot check where the words came from", ["prefer longer quotes only", "dislike all evidence"], "Credit lets others verify."],
  ["A draft repeats “very, very, very” in every sentence. A useful revision is to…", "replace some intensifiers with precise words", ["add more “very”s", "remove every noun"], "Precise wording strengthens writing."],
  ["If a detail is interesting but does not support the claim, you should…", "cut it or move it to another place", ["keep it to make the paragraph longer", "repeat it twice"], "Relevance matters more than length."],
  ["An outline before drafting helps you…", "plan the claim and the order of evidence", ["skip revision forever", "avoid reading the sources"], "Planning is part of strengthening writing."],
  ["Which is the best evidence that two authors disagree?", "Author A calls the ferry “vital”; Author B calls it “outdated.”", ["Both use the word “the.”", "Both wrote in English."], "Compare how they present the same topic."],
  ["A classmate says: “We should add a late bus because three clubs end after the last ride.” What is the speaker's main claim?", "the school needs a later bus for after-school clubs", ["clubs should end forever", "buses should never run"], "Listen for the request and the reason."],
  ["A speaker says: “The survey of 200 students shows most want quieter study halls.” Which evidence did the speaker use?", "a counted survey of students", ["a joke about lunch", "a guess with no numbers"], "Numbers from a survey are evidence."],
  ["A podcast host says: “Everyone knows this law is useless, so ignore the data.” A careful listener should notice…", "the host dismisses evidence instead of evaluating it", ["data never matters in any argument", "the host proved the claim with numbers"], "Watch for weak reasoning."],
  ["A speaker lists two news clips and one chart, then asks you to decide which source is most trustworthy. You should…", "compare who made each source and whether the facts can be checked", ["pick the loudest clip only", "ignore every source"], "Credibility depends on accuracy and origin."],
  ["Which change improves audience focus for a school board letter?", "state the request early and keep a respectful tone", ["use only slang and jokes", "hide the request at the end"], "Purpose and audience shape the writing."],
  ["A summary that adds your opinions is…", "not objective and should be revised", ["always better", "required by every rubric"], "Keep summaries close to the text."],
  ["A peer says your ending feels abrupt. A strong next step is to…", "reread the ending and try a clearer closing thought", ["ignore the feedback", "delete the whole essay"], "Use feedback, then revise."],
  ["Which sentence shows a writer choosing stronger evidence?", "I swapped a vague “many people” for a counted survey result.", ["I made the title purple.", "I deleted the claim."], "Specific data beats vague wording.", true],
  ["A paragraph ends with a new idea never introduced. A strong revision is to…", "move that idea to a new paragraph or cut it", ["underline it three times", "add it to the title only"], "Endings should fit what came before.", true],
  ["When sources conflict, the best revision for a research paragraph is to…", "acknowledge the conflict and explain which source is more reliable", ["pretend there is no conflict", "delete all citations"], "Credibility work belongs in the draft.", true],
  ["A speaker claims a ferry is “outdated” but only quotes one angry rider. A careful response is to…", "ask whether more riders and official data support the claim", ["accept the claim with no check", "ban all ferries at once"], "One anecdote may not be enough evidence.", true],
  ["Which adult-led follow-up best extends this practice?", "write a short paragraph with a claim and two pieces of text evidence, then revise it once", ["skip writing and only memorize definitions", "never read the text again"], "Practice here prepares a short writing task with a grown-up.", true],
];

export const LANGUAGE_9: Unit[] = [
  bankUnit({
    id: "nj-g9-evidence-and-listening",
    title: "Evidence & Listening",
    emoji: "🎧",
    blurb: "Choose strong evidence, revise, and listen carefully",
    parentNote:
      "Choosing text evidence that supports a claim, planning and revising paragraphs for clarity and audience, and evaluating a speaker's claim, reasoning and evidence from short spoken lines. Practice only: it does not score original essays, live discussions or oral reading fluency. Pair it with a short adult-led writing or discussion prompt when you want a full draft.",
    standards: [
      "RI.CR.9–10.1; W.WP.9–10.4; RI.AA.9–10.7; SL.ES.9–10.3; SL.II.9–10.2",
      "citing textual evidence, strengthening writing by planning and revising, evaluating arguments and a speaker's reasoning, and integrating information from diverse formats",
    ],
    items: EVIDENCE_LISTENING,
  }),
];
