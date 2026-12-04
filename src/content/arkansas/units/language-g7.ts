import type { Unit } from "../../types";
import { passage, readingUnit, type R } from "../own";

// Arkansas Grade 7 American literature through ~1850 (7.RC.10.RL) with matching informational (7.RC.17.RI).
// Original practice passages inspired by early American themes; not copyrighted excerpts.

const CABIN_LETTER = passage(
  "Letter from a Clearing (inspired by early American settlement tales)",
  "Dear Mother, the cabin leaks when the wind turns north, but the corn is higher than Thomas’s shoulder. We trade eggs with a family two ridges over and sleep easier knowing their lantern answers ours.",
  "I still miss the church bell. Out here the whippoorwill keeps the hours. Tell Father the axe he sent still sings true.",
);

const MIDNIGHT_RIDE = passage(
  "Lanterns on the Road (inspired by Revolution-era night rides)",
  "Ava hid the message in her shoe and walked as if she were only late for milking. British patrols checked carts, not girls with empty pails.",
  "At the farmhouse she whispered the warning to the farmer’s son. He ran for the militia. Ava filled the pail at the well so her story would hold if anyone asked.",
);

const RIVER_POEM = passage(
  "Ferry Song (original, early republic tone)",
  "The river does not vote, yet it carries every rumour west. / Coins clink, babies cry, a fiddler starts a reel. / We pay the ferryman and pretend the far bank is already home.",
);

const PRINT_INFO = passage(
  "Pamphlets and the Early American Public",
  "Before 1850, many Americans met new ideas in short pamphlets and newspaper essays rather than long novels. Printers in port cities could spread an argument across colonies within weeks.",
  "Those texts mattered because ordinary readers argued about rights, taxes and faith in taverns and churches. Historians still study them to see how public opinion formed before radio or television.",
);

const FRONTIER_INFO = passage(
  "Why Settlement Stories Still Speak",
  "Tales of cabins, trade and lonely nights were more than adventure. They showed how neighbours depended on one another when governments were far away.",
  "Modern readers still recognise the theme: community is built by small favours under hard weather. That idea links early American literature to later regional writing.",
);

const ITEMS: R[] = [
  [CABIN_LETTER, "What is the strongest theme of this letter?", "Hard work and neighbourly ties make a rough new home bearable.", ["Axes never break.", "Church bells are useless.", "Corn grows without care."], "Look at trade, lanterns and the axe."],
  [CABIN_LETTER, "Which detail best supports that theme?", "We trade eggs with a family two ridges over and sleep easier knowing their lantern answers ours.", ["the cabin leaks", "whippoorwill keeps the hours", "Dear Mother"], "Mutual help is named clearly."],
  [CABIN_LETTER, "What does “the axe he sent still sings true” suggest?", "The father’s gift still works and connects the writer to home.", ["The axe is musical.", "Father is visiting.", "The cabin has a choir."], "Tool + memory of Father."],
  [CABIN_LETTER, "What historical significance does a settlement letter carry?", "It shows how early Americans built community far from old towns.", ["It proves nobody farmed.", "It bans neighbours.", "It is only about birds."], "Clearing life is part of the period."],
  [MIDNIGHT_RIDE, "What theme does Ava’s story develop?", "Courage can look ordinary while protecting a larger cause.", ["Milk pails stop patrols forever.", "Warnings never matter.", "Only soldiers can help."], "She hides a message in plain sight."],
  [MIDNIGHT_RIDE, "Which evidence best supports that theme?", "she walked as if she were only late for milking", ["He ran for the militia.", "British patrols checked carts", "Ava filled the pail at the well"], "Ordinary cover for brave work."],
  [MIDNIGHT_RIDE, "Why does Ava fill the pail after delivering the warning?", "so her excuse remains believable if she is questioned", ["because she is thirsty only", "to bribe the patrol", "to flood the road"], "She plans her cover story."],
  [MIDNIGHT_RIDE, "What contemporary significance can readers find?", "People still risk quiet courage for community safety.", ["Messages never travel.", "Farms have no wells.", "Patrols ended all stories."], "Quiet bravery stays relevant."],
  [RIVER_POEM, "What theme does the ferry poem suggest?", "Moving west mixes hope with uncertainty about what “home” will mean.", ["Rivers vote in elections.", "Fiddlers ban travel.", "Coins stop rumours."], "They pretend the far bank is already home."],
  [RIVER_POEM, "Which line best supports that theme?", "We pay the ferryman and pretend the far bank is already home.", ["The river does not vote", "Coins clink, babies cry", "a fiddler starts a reel"], "Pretending shows hope and doubt."],
  [RIVER_POEM, "What does “The river does not vote, yet it carries every rumour west” suggest?", "Geography spreads news and change even without formal politics.", ["Rivers hold elections.", "Rumours never travel.", "Only votes move people."], "The contrast of vote vs rumour."],
  [RIVER_POEM, "How does this poem fit American literature through 1850?", "Westward travel and new homes were central concerns of the period.", ["It is only about modern cars.", "Ferries never existed.", "Poems banned rivers."], "Expansion themes mark the era."],
  [PRINT_INFO, "What is the central idea of this informational passage?", "Short printed arguments shaped early American public debate before modern media.", ["Novels were the only texts.", "Printers never moved news.", "Taverns banned talk."], "Both paragraphs develop that claim."],
  [PRINT_INFO, "Which evidence best supports that central idea?", "Printers in port cities could spread an argument across colonies within weeks.", ["radio or television", "long novels", "Historians still study them"], "Speed of print is key evidence."],
  [PRINT_INFO, "According to the passage, where did readers continue the debate?", "in taverns and churches", ["only in royal courts", "only online", "nowhere"], "Ordinary places of argument."],
  [PRINT_INFO, "Why do historians still study early pamphlets?", "to see how public opinion formed before radio or television", ["to ban newspapers", "to replace elections", "to end reading"], "The last sentence states the reason."],
  [FRONTIER_INFO, "What is the central idea of this passage?", "Settlement stories teach interdependence, a theme that still resonates.", ["Cabins needed no neighbours.", "Weather never mattered.", "Later writing ignored the theme."], "Put both paragraphs together."],
  [FRONTIER_INFO, "Which detail best supports that central idea?", "community is built by small favours under hard weather", ["adventure", "governments were far away", "later regional writing"], "The modern recognition of the theme."],
  [FRONTIER_INFO, "How does this informational text connect to the cabin letter?", "It explains why neighbourly lanterns and trades matter in that kind of story.", ["It says letters are false.", "It bans farming.", "It ignores community."], "Pair story theme with explanation."],
  [FRONTIER_INFO, "What link does the passage draw to later regional writing?", "The same interdependence theme continues in later place-based literature.", ["Themes ended in 1850.", "Regional writing banned favours.", "Only cities have literature."], "Last sentence."],
  [null, "Arkansas 7.RC.10.RL focuses on American literature from beginnings through about…", "1850", ["1450", "1930", "2000"], "The standard names beginnings through 1850."],
  [null, "Why pair a Revolution-era story with an informational text about pamphlets?", "One shows lived courage; the other explains how ideas spread in that era.", ["Stories need no context.", "Pamphlets ban fiction.", "Only poems count."], "RL theme + RI central idea."],
  [CABIN_LETTER, "How does the whippoorwill detail deepen the letter’s mood?", "It replaces familiar town sounds with wilderness ones, underscoring distance from home.", ["It proves birds vote.", "It ends farming.", "It is unrelated."], "Church bell vs whippoorwill.", true],
  [MIDNIGHT_RIDE, "What makes Ava’s plan historically plausible in a Revolution-era tale?", "Patrols focused on carts, so an ordinary errand could hide a message.", ["Girls never walked roads.", "Militia never formed.", "Wells banned water."], "Cover matches the setting’s logic.", true],
  [RIVER_POEM, "What tone does “pretend the far bank is already home” create?", "hopeful but uncertain", ["purely comic", "angry at the ferryman", "bored"], "Pretend signals wish and doubt.", true],
  [PRINT_INFO, "What contemporary significance does the passage claim for early pamphlets?", "They help us understand how public opinion can form through shared texts.", ["They ended all debate.", "They replaced schools.", "They matter only as decoration."], "Historians’ use is present-tense significance.", true],
  [FRONTIER_INFO, "How do the literary and informational pieces in this unit work together?", "Literature enacts themes of early American life; nonfiction explains their lasting meaning.", ["Only one standard matters.", "They cancel each other.", "Informational text bans themes."], "Paired RL/RI practice.", true],
  [null, "A reader says early American literature is only about famous battles. What do these passages suggest instead?", "Everyday courage, neighbourly help and public argument also defined the period.", ["Only kings wrote.", "Themes never appear.", "Farms had no stories."], "Widen the view of the era.", true],
];

export const UNITS: Unit[] = [
  readingUnit({
    id: "ar-g7-american-literature-early",
    title: "American Literature to 1850",
    emoji: "📜",
    blurb: "Themes in early American stories and central ideas in related nonfiction.",
    parentNote:
      "Your student practises Arkansas 7.RC.10.RL and 7.RC.17.RI: theme in original stories and poems inspired by American literature from beginnings through about 1850, and central idea in nonfiction about that tradition. Passages are original practice texts, not copyrighted literary excerpts.",
    standards: [
      "7.RC.10.RL; 7.RC.17.RI",
      "theme in American literature through 1850, and central idea in nonfiction from or about that literature, with historical or contemporary significance",
    ],
    items: ITEMS,
  }),
];
