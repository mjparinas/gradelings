import type { Unit } from "../../types";
import { passage, readingUnit, type R } from "../own";

// Arkansas Grade 8 American literature 1850–1930 (8.RC.10.RL) with matching informational (8.RC.17.RI).
// Original practice passages inspired by the period; not copyrighted literary excerpts.

const FIELD_HOSPITAL = passage(
  "Bandages by Lamplight (inspired by Civil War home-front stories)",
  "Ruth tore sheets into strips while the clock struck two. Outside, wagons rattled toward the field hospital. She had promised her brother she would not cry where the wounded could hear.",
  "When a boy her age asked for water, she held the cup steady. “Home is still out there,” she told him, though she was not sure which home she meant.",
);

const CITY_TENEMENT = passage(
  "Stairs and Smoke (inspired by Gilded Age city tales)",
  "Leo climbed five flights with a newspaper under his arm, selling headlines about steel and strikes. The hallway smelled of cabbage and coal.",
  "At the top landing his sister had chalked a sum on the wall for practice. Leo added a star beside her answer. Tomorrow’s paper could wait one minute for pride.",
);

const MIGRATION_POEM = passage(
  "Northbound Ticket (original, early twentieth-century tone)",
  "The depot clock does not care who leaves. / Suitcases hold recipes, photographs, a sister’s laugh folded small. / We buy a seat toward factory whistles and call it hope.",
);

const PERIOD_INFO = passage(
  "American Literature, 1850 to 1930",
  "Between the Civil War and the Great Depression, American writers turned from frontier romance toward war, cities, factories and migration. Magazines carried short stories into millions of homes.",
  "The period’s central questions—Who belongs? What is progress worth?—still shape novels, films and classrooms. Knowing the history helps readers hear why a bandage, a tenement stair or a train ticket can carry a theme.",
);

const PRESS_INFO = passage(
  "Newsprint and the National Conversation",
  "From the 1850s through the 1920s, cheaper printing and faster trains let newspapers and magazines reach readers far from New York or Chicago. Reform writers used those pages to expose unsafe factories and crowded housing.",
  "Fiction often answered the same headlines. A story about a sister’s chalk sum on a tenement wall could make a labour report feel personal. Readers learned to move between fact and story on the same kitchen table.",
);

const ITEMS: R[] = [
  [FIELD_HOSPITAL, "What is the theme of this story?", "Care for others can hold people together when home feels uncertain.", ["Clocks stop during war.", "Wagons never help.", "Water cures every wound."], "Ruth’s steady cup and words about home."],
  [FIELD_HOSPITAL, "Which detail best supports that theme?", "she held the cup steady… “Home is still out there,” she told him", ["wagons rattled toward the field hospital", "She tore sheets into strips", "the clock struck two"], "Care plus hope appear together."],
  [FIELD_HOSPITAL, "Why might Ruth be unsure which home she means?", "War has unsettled both the hospital and the idea of returning unchanged.", ["She forgot her address.", "Homes never existed.", "She dislikes her brother."], "Uncertainty is part of the line."],
  [FIELD_HOSPITAL, "What historical significance does a Civil War home-front scene carry?", "It shows how civilians, including young people, shared the war’s burden.", ["Only battles mattered.", "Hospitals banned helpers.", "Sheets were never reused."], "Home-front labour is period history."],
  [CITY_TENEMENT, "What theme does Leo’s story develop?", "Family pride and small kindnesses matter amid hard city labour.", ["Newspapers never sell.", "Stairs erase learning.", "Coal smells like success."], "He pauses for his sister’s sum."],
  [CITY_TENEMENT, "Which evidence best supports that theme?", "Leo added a star beside her answer. Tomorrow’s paper could wait one minute for pride.", ["five flights", "cabbage and coal", "headlines about steel and strikes"], "The star shows values."],
  [CITY_TENEMENT, "What do the steel-and-strikes headlines add to the setting?", "They place the family inside industrial conflict of the era.", ["They prove Leo hates news.", "They end all factories.", "They are unrelated decoration."], "Period context in the paper."],
  [CITY_TENEMENT, "What contemporary significance can readers find?", "Families still balance work pressure with supporting a child’s learning.", ["Tenements banned chalk.", "Pride never matters.", "Papers replaced schools."], "The tension remains familiar."],
  [MIGRATION_POEM, "What theme does the poem express?", "Leaving home for work mixes loss with hopeful reinvention.", ["Clocks love travellers.", "Factories ban hope.", "Suitcases hold only clothes."], "Hope toward factory whistles, memories in the bag."],
  [MIGRATION_POEM, "Which line best supports that theme?", "We buy a seat toward factory whistles and call it hope.", ["The depot clock does not care who leaves.", "photographs", "a sister’s laugh folded small"], "Naming hope states the idea."],
  [MIGRATION_POEM, "What do “recipes, photographs, a sister’s laugh folded small” suggest?", "Migrants carry culture and relationships, not only objects.", ["Suitcases are empty.", "Laughs are literal paper.", "Recipes ban memory."], "Contents = memory."],
  [MIGRATION_POEM, "How does this poem fit American literature 1850–1930?", "Migration to industrial cities was a major experience of the period.", ["Trains did not exist.", "Poetry banned depots.", "Only farms were written about."], "Great Migration / industrial move themes."],
  [PERIOD_INFO, "What is the central idea of this informational passage?", "American writing from 1850 to 1930 turned toward war, cities and migration, and those questions still matter.", ["Frontier romance never changed.", "Magazines never spread stories.", "Themes expired in 1930."], "Both paragraphs."],
  [PERIOD_INFO, "Which evidence best supports that central idea?", "The period’s central questions—Who belongs? What is progress worth?—still shape novels, films and classrooms.", ["frontier romance", "Magazines carried short stories", "a train ticket"], "Contemporary reach of the questions."],
  [PERIOD_INFO, "According to the passage, what helps readers hear a story’s theme?", "Knowing the history behind details like bandages, stairs or tickets", ["Ignoring history", "Reading only titles", "Skipping short stories"], "Last sentence."],
  [PERIOD_INFO, "How does this text support reading the literary passages?", "It explains why Civil War, city and migration details carry thematic weight.", ["It bans fiction.", "It says themes are random.", "It replaces every story."], "Informational frame for RL."],
  [PRESS_INFO, "What is the central idea of this passage?", "Cheaper print let fact and fiction share a national conversation about industrial life.", ["Only New York had readers.", "Reform writers never used magazines.", "Fiction ignored headlines."], "Both paragraphs."],
  [PRESS_INFO, "Which detail best supports that central idea?", "A story about a sister’s chalk sum on a tenement wall could make a labour report feel personal.", ["faster trains", "kitchen table", "unsafe factories"], "Fiction answering headlines."],
  [PRESS_INFO, "What change allowed newspapers to reach more readers?", "cheaper printing and faster trains", ["banning magazines", "closing kitchens", "ending reform"], "First paragraph."],
  [PRESS_INFO, "Why does the author mention reading “on the same kitchen table”?", "to show families moved between news and stories in daily life", ["to sell tables", "to ban newspapers", "to end fiction"], "Shared reading space."],
  [null, "Arkansas 8.RC.10.RL covers American literature from about which years?", "1850 to 1930", ["beginnings through 1450", "beginnings through 1850", "only after 2000"], "The standard names 1850–1930."],
  [null, "Why might a teacher pair a tenement story with a passage about newspapers?", "The informational text shows how stories and headlines shaped each other in that era.", ["Stories need no history.", "Newspapers ban themes.", "Only poems count for RI."], "Paired RL/RI purpose."],
  [FIELD_HOSPITAL, "How does Ruth’s promise not to cry deepen the theme?", "It shows care includes protecting others’ dignity under strain.", ["It proves she never feels sad.", "It ends the war.", "It is only about clocks."], "Self-control as care.", true],
  [CITY_TENEMENT, "What does pausing for “one minute for pride” reveal about Leo?", "He values his sister’s learning as much as his next sale.", ["He hates newspapers.", "He refuses all work.", "He cannot climb stairs."], "Choice under pressure.", true],
  [MIGRATION_POEM, "What tone does “The depot clock does not care who leaves” set?", "impersonal time against personal loss", ["cheerful celebration", "anger at recipes", "boredom with trains"], "Cold clock vs packed memories.", true],
  [PERIOD_INFO, "Which statement best captures the contemporary significance claimed here?", "Questions about belonging and the cost of progress still drive art and school discussion.", ["Those questions ended in 1930.", "Only films matter now.", "Classrooms ban history."], "Still shape novels, films and classrooms.", true],
  [PRESS_INFO, "How do the literary and informational pieces form a pair for 8.RC.10 and 8.RC.17?", "Stories embody period themes; nonfiction explains the print world that carried them.", ["Only one code matters.", "They contradict on purpose.", "Informational text bans cities."], "Theme + central idea pair.", true],
  [null, "A student says literature from 1850–1930 is “just old news.” What is the best reply from these texts?", "Its questions about war, work, belonging and progress still shape how we read today.", ["Old years have no themes.", "Only headlines matter.", "Stories never teach."], "Contemporary significance.", true],
];

export const UNITS: Unit[] = [
  readingUnit({
    id: "ar-g8-american-literature-1850",
    title: "American Literature 1850–1930",
    emoji: "📰",
    blurb: "Themes in 1850–1930 American stories and central ideas in related nonfiction.",
    parentNote:
      "Your student practises Arkansas 8.RC.10.RL and 8.RC.17.RI: theme in original stories and poems inspired by American literature from about 1850 to 1930, and central idea in nonfiction about that tradition. Passages are original practice texts, not copyrighted literary excerpts.",
    standards: [
      "8.RC.10.RL; 8.RC.17.RI",
      "theme in American literature 1850–1930, and central idea in nonfiction from or about that literature, with historical or contemporary significance",
    ],
    items: ITEMS,
  }),
];
