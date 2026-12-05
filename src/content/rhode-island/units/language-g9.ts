import type { Unit } from "../../types";
import { bankUnit, type Q } from "../own";

// Rhode Island Grade 9 English language arts: choosing text evidence and revising a paragraph in the existing
// multiple-choice format (RI.9-10.1; W.9-10.4; W.9-10.5). Sustained original writing, live speaking and oral fluency
// stay out of scope; an adult can pair this practice with a short writing prompt at home or in class.

const EVIDENCE_REVISION: Q[] = [
  ["The strongest evidence for a claim is usually…", "a specific detail or quotation from the text", ["your guess with no support", "the longest unrelated sentence", "a joke about the title"], "Point to words that back the claim."],
  ["A claim says the narrator feels lonely. Which is the best evidence?", "\"The empty chairs lined the quiet hall.\"", ["\"The hall was a hall.\"", "\"I like chairs.\"", "\"Chapter 2 begins.\""], "Choose the line that shows the feeling."],
  ["Passage: \"Fog hung over Narragansett Bay until noon, and the ferry ran an hour late.\" Which detail best supports a claim that weather disrupted travel?", "\"the ferry ran an hour late\"", ["\"Fog hung\"", "\"Narragansett Bay\"", "\"until noon\""], "The late ferry shows the disruption."],
  ["When two details disagree, a careful reader should…", "weigh both and explain which is stronger", ["ignore all evidence", "pick the first detail only", "delete the claim"], "Compare evidence before deciding."],
  ["Which note best records evidence for later writing?", "River levels fell 2 m by 2020 (Water Report, p. 14).", ["River levels fell.", "Water is important.", "I read something."], "Good notes are specific and name the source."],
  ["A paragraph's topic sentence should…", "state the main idea the details will support", ["list every source in full", "only ask a question", "repeat the essay title three times"], "Details then develop that idea."],
  ["To revise a paragraph that jumps between three topics, you should…", "give each topic its own paragraph", ["add a fourth topic", "delete all evidence", "make the font smaller"], "One main idea per paragraph keeps writing clear."],
  ["Revision is mainly about…", "improving ideas, organization and wording", ["only fixing commas", "choosing a new notebook", "changing the page color"], "Editing comes after the big changes."],
  ["Editing a draft usually focuses on…", "spelling, punctuation and grammar", ["inventing a new claim", "removing all evidence", "changing the assignment"], "Proofreading cleans the surface."],
  ["A peer says your ending feels abrupt. A strong next step is to…", "reread the ending and try a clearer closing thought", ["ignore the feedback", "delete the whole essay", "add random adjectives"], "Use feedback, then revise."],
  ["Which sentence best supports a claim that a park needs more trash cans?", "Visitors left litter beside full bins on three weekend mornings.", ["Parks are green.", "I like weekends.", "Trash cans are metal."], "Use concrete observations."],
  ["Quoting a source without naming it is a problem because readers…", "cannot check where the words came from", ["prefer longer quotes only", "dislike all evidence", "need more adjectives"], "Credit lets others verify."],
  ["A draft repeats \"very, very, very\" in every sentence. A useful revision is to…", "replace some intensifiers with precise words", ["add more \"very\"s", "remove every noun", "delete the claim"], "Precise wording strengthens writing."],
  ["Which revision best strengthens a weak claim?", "replace \"some people say\" with a clear, specific claim", ["make the claim vaguer", "remove all evidence", "add three more titles"], "A clear claim is easier to support."],
  ["If a detail is interesting but does not support the claim, you should…", "cut it or move it to another place", ["keep it to make the paragraph longer", "repeat it twice", "turn it into the title"], "Relevance matters more than length."],
  ["An outline before drafting helps you…", "plan the claim and the order of evidence", ["skip revision forever", "avoid reading the sources", "hide weak points"], "Planning is part of strengthening writing."],
  ["Which is the best evidence that two authors disagree?", "Author A calls the ferry \"vital\"; Author B calls it \"outdated.\"", ["Both use the word \"the.\"", "Both wrote in English.", "Both have titles."], "Compare how they present the same topic."],
  ["A rubric lists \"uses evidence.\" To meet it you should…", "include facts or quotations that support your points", ["only lengthen the title", "add more adjectives", "change the font"], "Check your draft against each criterion."],
  ["After you gather notes, a smart revising move is to…", "drop notes that do not help the claim", ["keep every note no matter what", "stop reading", "copy a whole page"], "Select what serves the purpose."],
  ["Which change improves audience focus for a school board letter?", "state the request early and keep a respectful tone", ["use only slang and jokes", "hide the request at the end", "refuse to give any reasons"], "Purpose and audience shape the writing."],
  ["Passage: \"Although the bridge looked solid, inspectors found cracked beams under the deck.\" Which revision best leads with the main idea?", "Inspectors found cracked beams under a bridge that looked solid.", ["The bridge looked solid.", "Beams are under decks.", "Although is a word."], "Put the key finding where readers see it.", true],
  ["Which sentence shows a writer choosing stronger evidence?", "I swapped a vague \"many people\" for a counted survey result.", ["I made the title purple.", "I deleted the claim.", "I added \"very\" six times."], "Specific data beats vague wording.", true],
  ["A paragraph ends with a new idea never introduced. A strong revision is to…", "move that idea to a new paragraph or cut it", ["underline it three times", "add it to the title only", "ignore the problem"], "Endings should fit what came before.", true],
  ["When sources conflict, the best revision for a research paragraph is to…", "acknowledge the conflict and explain which source is more reliable", ["pretend there is no conflict", "delete all citations", "copy both paragraphs unchanged"], "Credibility work belongs in the draft.", true],
  ["Which adult-led follow-up best extends this practice?", "write a short paragraph with a claim and two pieces of text evidence, then revise it once", ["skip writing and only memorize definitions", "never read the text again", "grade the essay with no draft"], "Practice here prepares a short writing task with a grown-up.", true],
];

export const LANGUAGE_9: Unit[] = [
  bankUnit({
    id: "ri-g9-evidence-and-revision",
    title: "Evidence & Revision",
    emoji: "✏️",
    blurb: "Choose strong evidence and revise a paragraph",
    parentNote:
      "Choosing text evidence that supports a claim, planning and revising paragraphs for clarity and audience, and editing after the big changes. Practice only: it does not score original essays, live speaking or oral fluency. Pair it with a short adult-led writing prompt when you want a full draft.",
    standards: [
      "RI.9-10.1; W.9-10.4; W.9-10.5",
      "citing strong textual evidence, producing writing suited to purpose and audience, and strengthening writing by planning, revising and editing",
    ],
    items: EVIDENCE_REVISION,
  }),
];
