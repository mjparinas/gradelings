import type { Unit } from "../../types";
import { passage, readingUnit, type R } from "../own";

// Arkansas Grade 9 period/region literature (9.RC.10.RL) paired with matching informational reading (9.RC.17.RI).
// Passages are original practice texts inspired by Arkansas and regional themes; not excerpts from copyrighted books.

const RIVER_STORY = passage(
  "High Water on the White River",
  "When the White River rose past the marker on the old pier, Mama stacked quilts on the highest shelves and told Eli to move the feed sacks upstairs. The radio crackled with flood warnings for towns upriver.",
  "Eli wanted to stay and watch the water. Mama handed him a jar of peach preserves and said, “We keep what we can carry, and we come back for the rest.” He understood she meant more than jars.",
);

const OZARK_POEM = passage(
  "Hill Path at Dusk (original)",
  "The trail remembers every boot that pressed it flat. / Cedars lean like neighbours swapping news. / Somewhere a dog answers a truck, then hush.",
  "I walk until the porch light is a star I own. / Home is not a place that waits; it walks with me.",
);

const DELTA_STORY = passage(
  "Cotton Row Promise",
  "June promised her grandmother she would finish the last row before the afternoon heat. The soil held the day’s warmth like a held breath.",
  "When the school bus horn sounded from the highway, June looked once at the unfinished row, once at the bus, and chose the books waiting in her bag. “Tomorrow,” she whispered to the field, as if it could hear.",
);

const TOWN_PAPER = passage(
  "Why Small-Town Papers Still Matter",
  "Across Arkansas and the wider South, local newspapers still print high-school scores, county meeting notes and obituaries that big websites skip. Researchers who study rural news find that towns with a local paper tend to have higher voter turnout in local elections.",
  "When a paper closes, residents lose a shared place to check facts about school boards and floods. Digital start-ups help, but many still lean on the habits local papers built: naming sources, dating reports and correcting mistakes in public.",
);

const ORAL_TRADITION = passage(
  "Story Nights and Porch Talk",
  "Regional literature in Arkansas grew from more than books. Families traded tall tales, work songs and flood stories on porches and at church picnics long before those voices reached print.",
  "Writers who later set novels and poems in the Ozarks or the Delta often listened first. Their pages echo those spoken rhythms: short sentences, local place names and humour that softens hard news.",
);

const ITEMS: R[] = [
  [RIVER_STORY, "What is the strongest theme of this story?", "In a crisis, people protect what matters most and plan to return.", ["Floods are always fun to watch.", "Radios never work in storms.", "Peach preserves are more important than family."], "Look at Mama’s words about keeping and coming back."],
  [RIVER_STORY, "Which detail best supports that theme?", "“We keep what we can carry, and we come back for the rest.”", ["The radio crackled with flood warnings.", "Eli wanted to stay and watch the water.", "The White River rose past the marker."], "Mama’s line explains their choice."],
  [RIVER_STORY, "Why does Eli understand Mama “meant more than jars”?", "He sees that family safety and hope of return matter more than objects.", ["He thinks jars are worthless.", "He wants to throw the preserves away.", "He does not hear her."], "Read the last sentence of the second paragraph."],
  [RIVER_STORY, "What historical or regional significance does a White River flood story carry today?", "It connects readers to a real risk many Arkansas river towns still face.", ["It proves floods never happen now.", "It is only about peach farming.", "It has no link to place."], "Floods remain part of river-town life."],
  [OZARK_POEM, "What theme does the poem develop?", "Home can be a feeling you carry, not only a building you reach.", ["Dogs should not bark.", "Trucks are louder than dogs.", "Stars are better than porch lights."], "Read the last two lines."],
  [OZARK_POEM, "Which line best supports that theme?", "“Home is not a place that waits; it walks with me.”", ["“Cedars lean like neighbours swapping news.”", "“Somewhere a dog answers a truck, then hush.”", "“The trail remembers every boot that pressed it flat.”"], "The closing claim states the idea."],
  [OZARK_POEM, "What does “Cedars lean like neighbours swapping news” suggest about the hills?", "The landscape feels familiar and communal.", ["The trees are dying.", "Neighbours never talk.", "The path is empty of people."], "The simile turns trees into neighbours."],
  [OZARK_POEM, "Why might an Ozark hill-path poem still matter to readers today?", "It names a regional sense of belonging many still recognise.", ["It teaches highway driving.", "It replaces science class.", "It has no contemporary meaning."], "Place and belonging stay relevant."],
  [DELTA_STORY, "What conflict does June face?", "between finishing field work and catching the bus to school", ["between two different buses", "between quilts and jars", "between radio stations"], "The horn forces a choice."],
  [DELTA_STORY, "What does June’s choice suggest about her values?", "She puts education ahead of finishing the row that day.", ["She hates farming forever.", "She never keeps promises.", "She prefers heat to books."], "She chooses the books in her bag."],
  [DELTA_STORY, "Which detail shows the physical setting of the Delta field?", "The soil held the day’s warmth like a held breath.", ["The school bus horn sounded.", "“Tomorrow,” she whispered.", "books waiting in her bag"], "Heat in the soil paints the place."],
  [DELTA_STORY, "What contemporary significance can readers find in June’s choice?", "Young people in farming regions still balance work and school goals.", ["Buses no longer run.", "Fields never need work.", "Promises never matter."], "The tension is still familiar."],
  [TOWN_PAPER, "What is the central idea of this informational passage?", "Local newspapers still play a key role in civic life, especially where other news skips town details.", ["All newspapers have closed.", "Only sports matter in print.", "Digital sites never help."], "Put both paragraphs together."],
  [TOWN_PAPER, "Which evidence best supports that central idea?", "towns with a local paper tend to have higher voter turnout in local elections", ["obituaries that big websites skip", "Digital start-ups help", "dating reports"], "Look for the research finding."],
  [TOWN_PAPER, "According to the passage, what is lost when a local paper closes?", "a shared place to check facts about school boards and floods", ["all high-school sports", "every digital start-up", "county borders"], "Read the second paragraph’s opening."],
  [TOWN_PAPER, "How does this informational text connect to Arkansas or regional literature?", "It explains the civic setting that regional stories and reporting grow from.", ["It is only about national TV.", "It bans local writers.", "It has no link to place."], "Local news shapes the world writers and readers share."],
  [ORAL_TRADITION, "What is the central idea of this passage?", "Arkansas regional writing draws on spoken storytelling traditions as well as books.", ["Books never mattered in Arkansas.", "Porches replaced schools.", "Only humour appears in print."], "Both paragraphs develop that claim."],
  [ORAL_TRADITION, "Which detail best supports that central idea?", "Writers who later set novels and poems in the Ozarks or the Delta often listened first.", ["church picnics", "short sentences", "local place names"], "Listening links oral talk to later pages."],
  [ORAL_TRADITION, "What traits of porch talk appear later on the page, according to the text?", "short sentences, local place names and humour that softens hard news", ["long legal codes only", "foreign place names only", "silence with no humour"], "The last sentence lists them."],
  [ORAL_TRADITION, "Why does the author mention floods and work songs?", "to show the kinds of lived experience oral stories carried into literature", ["to teach farming tools", "to list every Arkansas river", "to argue against reading"], "Those examples are content of the tradition."],
  [null, "When a Grade 9 standard asks for Arkansas or regional literature, what should a reader look for?", "stories, poems or dramas shaped by Arkansas or nearby regional life and themes", ["only books set in other countries", "only math textbooks", "only national weather maps"], "Region means place and culture on the page."],
  [null, "How can an informational text “about” regional literature help a reader of a story?", "It can explain the history or traditions that give the story’s theme weight.", ["It replaces the story entirely.", "It proves themes never matter.", "It bans fiction."], "Informational context deepens literary reading."],
  [RIVER_STORY, "Which word best describes Mama’s tone?", "steady and practical", ["careless", "joyful about the flood", "angry at Eli"], "She gives clear steps without panic.", true],
  [OZARK_POEM, "What does calling the porch light “a star I own” suggest?", "The speaker claims a small, personal sense of arrival and belonging.", ["The light is literally a star.", "The speaker owns the whole sky.", "The porch light is broken."], "Metaphor turns a light into something claimed.", true],
  [DELTA_STORY, "Why might the author have June speak to the field?", "to show respect for the work even while she chooses school for now", ["to prove fields can talk", "to scare the reader", "to end farming forever"], "The whisper softens the broken promise.", true],
  [TOWN_PAPER, "Which statement best explains the historical significance of local papers in the region?", "They have long been how towns shared verified local facts that outsiders missed.", ["They only printed comics.", "They never named sources.", "They replaced schools."], "The passage stresses civic habits over time.", true],
  [ORAL_TRADITION, "How do the literary and informational passages in this unit work as a pair?", "Stories show regional themes in action; informational texts explain why those themes matter.", ["Only poems count.", "Only research counts.", "They contradict each other on purpose."], "RC.10 and RC.17 are meant to be read together.", true],
  [null, "A student claims a story set on an Arkansas river has no contemporary significance. What is the best reply?", "River floods and family choices still shape communities, so the theme remains timely.", ["Old settings never matter.", "Only poems have themes.", "Significance means the author’s birthday."], "Significance can be historical and present.", true],
];

export const UNITS: Unit[] = [
  readingUnit({
    id: "ar-g9-arkansas-literature",
    title: "Arkansas & Regional Literature",
    emoji: "📖",
    blurb: "Themes in regional stories and central ideas in related nonfiction.",
    parentNote:
      "Your student practises Arkansas English language arts 9.RC.10.RL and 9.RC.17.RI: finding themes in original, adapted-style stories and poems inspired by Arkansas or regional life, and central ideas in nonfiction about that literary tradition. Passages are original practice texts, not excerpts from copyrighted books; parent notes mark them as inspired by period and place themes.",
    standards: [
      "9.RC.10.RL; 9.RC.17.RI",
      "theme in Arkansas or regional literature, and central idea in nonfiction from or about that literature, with historical or contemporary significance",
    ],
    items: ITEMS,
  }),
];
