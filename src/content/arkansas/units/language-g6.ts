import type { Unit } from "../../types";
import { passage, readingUnit, type R } from "../own";

// Arkansas Grade 6 world literature through ~1450 (6.RC.10.RL) with matching informational (6.RC.17.RI).
// Original practice passages inspired by early world literary traditions; not copyrighted excerpts.

const FLOOD_JOURNEY = passage(
  "The Clay Tablet Traveller (inspired by early flood tales)",
  "After the rains would not stop, Nuri sealed jars of grain in a reed boat and pushed off from the drowned fields. He kept a clay tablet listing every neighbour who had shared seed with his family.",
  "When the waters fell, he did not boast of surviving alone. He walked the muddy paths and returned the grain to those named on the tablet, saying, “A list is a promise you can hold.”",
);

const FABLE = passage(
  "The Fox and the Empty Well (original fable in an ancient style)",
  "A thirsty fox found a well too deep to climb. “Friend goat,” he called, “the water is sweetest at the bottom.” The goat jumped in. The fox climbed out on the goat’s horns and left him there.",
  "A sparrow watched and said, “Cleverness without kindness digs two traps: one for the neighbour, and one for the day you need help.”",
);

const HOMECOMING = passage(
  "Shore Lights (inspired by ancient homecoming stories)",
  "For ten years Maris followed trade winds, telling harbour keepers she would return when the olive trees bloomed again. Her son grew tall counting seasons by the height of the wall.",
  "On the night she rowed into the cove, she almost passed the house. Only the old dog’s bark, unchanged, told her which shore was hers.",
);

const EPIC_INFO = passage(
  "Why Early Epics Were Remembered",
  "Long before cheap paper, storytellers across early civilisations memorised long poems about journeys, floods and wars. Scholars who study oral tradition note that repeated lines helped performers keep the plot straight.",
  "Those epics mattered because they taught listeners what a community valued: loyalty, hospitality and courage. Modern readers still meet those ideas in new retellings and classroom adaptations.",
);

const FABLE_INFO = passage(
  "Fables as Teaching Stories",
  "From ancient collections onward, short animal tales ended with a clear lesson. Teachers used them because the animals made the moral easy to discuss without naming a neighbour.",
  "A fable’s central idea is rarely hidden: cleverness without care harms everyone. That pattern still shapes children’s stories and political cartoons today.",
);

const ITEMS: R[] = [
  [FLOOD_JOURNEY, "What is the theme of this story?", "Survival means little unless you honour the people who helped you.", ["Boats are always safer than fields.", "Clay tablets are only for kings.", "Neighbours should never share seed."], "Look at what Nuri does after the flood."],
  [FLOOD_JOURNEY, "Which detail best supports that theme?", "he returned the grain to those named on the tablet", ["He sealed jars of grain in a reed boat.", "the rains would not stop", "muddy paths"], "His action after surviving shows the idea."],
  [FLOOD_JOURNEY, "What does “A list is a promise you can hold” mean here?", "Writing names makes a duty hard to forget.", ["Lists are heavier than jars.", "Promises never matter.", "Only kings keep lists."], "Connect the tablet to his returns."],
  [FLOOD_JOURNEY, "Why might a flood-journey tale still matter today?", "Communities still face disasters and must decide whom to help first.", ["Floods never happen now.", "Grain is never stored.", "Lists are obsolete."], "Contemporary significance of loyalty after crisis."],
  [FABLE, "What is the theme of the fable?", "Tricks that hurt others also leave you without friends when you need them.", ["Goats should never drink water.", "Sparrows always lie.", "Wells are never deep."], "Read the sparrow’s closing line."],
  [FABLE, "Which evidence best supports that theme?", "“Cleverness without kindness digs two traps”", ["The goat jumped in.", "The water is sweetest at the bottom.", "A thirsty fox found a well."], "The moral states the theme."],
  [FABLE, "What character trait does the fox show?", "selfish cleverness", ["loyal kindness", "fear of birds", "love of farming"], "He uses the goat and leaves."],
  [FABLE, "How is this fable like other early teaching tales?", "Animals act out a clear moral for listeners to discuss.", ["It has no lesson.", "It is only about real farm reports.", "It never names a problem."], "Fables teach through animals."],
  [HOMECOMING, "What theme does the homecoming story develop?", "Home is recognised by living bonds, not only by landmarks.", ["Dogs never bark.", "Olive trees never bloom.", "Trade winds erase memory."], "The dog’s bark identifies the shore."],
  [HOMECOMING, "Which detail best supports that theme?", "Only the old dog’s bark, unchanged, told her which shore was hers.", ["ten years", "olive trees bloomed again", "harbour keepers"], "Recognition comes from the dog."],
  [HOMECOMING, "Why does the son count seasons by the wall’s height?", "Time passing at home is measured in ordinary growth while Maris is away.", ["He is building a tower for trade.", "He hates olive trees.", "He wants to leave forever."], "The wall marks years of waiting."],
  [HOMECOMING, "What contemporary significance can readers find here?", "People still recognise home through relationships after long absences.", ["Travel no longer exists.", "Dogs never matter.", "Harbours have no stories."], "Belonging after distance remains familiar."],
  [EPIC_INFO, "What is the central idea of this informational passage?", "Early epics survived through memory and taught communities their shared values.", ["Paper was always cheap.", "Epics had no lessons.", "Only wars were remembered."], "Combine both paragraphs."],
  [EPIC_INFO, "Which evidence best supports that central idea?", "repeated lines helped performers keep the plot straight", ["cheap paper", "classroom adaptations", "new retellings"], "That detail explains how oral epics worked."],
  [EPIC_INFO, "According to the passage, what values did many early epics teach?", "loyalty, hospitality and courage", ["silence only", "greed and isolation", "forgetting neighbours"], "The second paragraph lists them."],
  [EPIC_INFO, "How does this informational text help a reader of a flood or journey tale?", "It explains why such stories were remembered and what ideas they carried.", ["It bans fiction.", "It replaces every story.", "It says themes never matter."], "Context for RC.10 reading."],
  [FABLE_INFO, "What is the central idea of this passage?", "Fables use short animal plots to teach clear morals that still appear in modern media.", ["Animals cannot teach.", "Fables hide every lesson.", "Cartoons never use morals."], "Both paragraphs develop that claim."],
  [FABLE_INFO, "Which detail best supports that central idea?", "Teachers used them because the animals made the moral easy to discuss", ["political cartoons today", "ancient collections", "children’s stories"], "The teaching purpose is stated."],
  [FABLE_INFO, "What central idea pattern do many fables share, per the text?", "cleverness without care harms everyone", ["kindness is useless", "wells are safe", "sparrows cannot speak"], "The second paragraph names the pattern."],
  [FABLE_INFO, "Why might a modern cartoon still use animal characters?", "The fable pattern still makes morals easy to show without naming real people.", ["Animals replaced all news.", "Cartoons ban lessons.", "Only kings may draw."], "Link past form to present use."],
  [null, "Grade 6’s world-literature standard covers works from early civilisation through about which year?", "1450", ["1850", "1930", "2000"], "Arkansas 6.RC.10.RL names beginnings through 1450."],
  [null, "How should a reader treat an “inspired by” classroom passage?", "as an original practice text that echoes period themes, not as a quote from a famous book", ["as a word-for-word ancient manuscript", "as a math problem", "as a weather report"], "Attribution and originality matter."],
  [FLOOD_JOURNEY, "What is the historical significance of flood tales in early literature?", "They helped communities remember cooperation after disaster.", ["They banned boats.", "They only praised lonely heroes.", "They ignored neighbours."], "Nuri’s tablet shows communal memory.", true],
  [FABLE, "Why does the sparrow speak the moral instead of the fox?", "An outside voice can name the lesson the trickster will not admit.", ["Sparrows own the well.", "Foxes never speak in fables.", "Goats always tell morals."], "The watcher delivers the theme.", true],
  [HOMECOMING, "How do time and place work together in the story?", "Years abroad make the unchanged dog’s recognition more powerful.", ["Time never passes.", "Place never matters.", "Only olive trees change."], "Absence sharpens the homecoming.", true],
  [EPIC_INFO, "Which statement best states the contemporary significance named in the passage?", "Modern retellings still carry the old values into new classrooms.", ["Epics disappeared forever.", "Only paper mattered.", "Hospitality is obsolete."], "The last sentence looks forward.", true],
  [FABLE_INFO, "How do the literary fable and this informational passage form a pair?", "The fable shows a moral in action; the informational text explains why that form was used.", ["They disagree on every point.", "Only one can be read.", "Informational text bans animals."], "RL and RI standards pair theme with central idea.", true],
  [null, "A student says early world literature has no link to today. What is the best counterpoint from these texts?", "Ideas like loyalty after disaster and fair dealing still guide communities.", ["Old stories never taught values.", "Only dates matter.", "Themes expire after 1450."], "Significance can be contemporary.", true],
];

export const UNITS: Unit[] = [
  readingUnit({
    id: "ar-g6-world-literature",
    title: "World Literature to 1450",
    emoji: "🌍",
    blurb: "Themes in early world tales and central ideas in related nonfiction.",
    parentNote:
      "Your student practises Arkansas 6.RC.10.RL and 6.RC.17.RI: theme in original stories and fables inspired by world literature from early civilisation through about 1450, and central idea in nonfiction about that tradition. Passages are original practice texts, not copyrighted literary excerpts.",
    standards: [
      "6.RC.10.RL; 6.RC.17.RI",
      "theme in world literature through 1450, and central idea in nonfiction from or about that literature, with historical or contemporary significance",
    ],
    items: ITEMS,
  }),
];
