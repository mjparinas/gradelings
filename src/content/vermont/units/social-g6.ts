import type { Unit } from "../../types";
import { bankUnit, type Q } from "../own";

// Vermont Grade 6 inquiry: choosing and judging sources about Indian Ocean trade (D1.5.6-8, D3.2.6-8, D2.His.13.6-8).
// Eight short source cards (A–H): a cargo list, traveler diary, textbook, poem, coin find, monsoon map, ship log and
// boastful speech. Ancient civilizations and world regions are practised with adopted units (see ../plan/social.ts).

const SOURCES =
  "Sources: A, a 1320 cargo list from a merchant in Gujarat listing pepper, cotton and porcelain for East African ports; B, a diary entry by the traveler Ibn Battuta after sailing the Indian Ocean in the 1300s; C, a paragraph from a modern textbook on Indian Ocean trade; D, a poem praising a sultan's ships; E, a report on Chinese coins found at a ruin on the East African coast; F, a modern map of monsoon wind patterns; G, a ship log noting ports and dates; H, a ruler's boastful speech claiming his fleet ruled every sea.";

const OCEAN_TRADE: Q[] = [
  [`${SOURCES} Which source best answers: "What goods moved on Indian Ocean routes?"`, "Source A, the cargo list", ["Source D, the poem", "Source H, the boastful speech", "Source F, the monsoon map"], "A list names specific trade goods."],
  [`${SOURCES} Which source best answers: "What was it like to travel by ship?"`, "Source B, the traveler diary", ["Source E, the coin find", "Source C, the textbook", "Source A, the cargo list"], "A diary describes a personal journey."],
  [`${SOURCES} Which source best answers: "How do monsoon winds affect sailing?"`, "Source F, the monsoon map", ["Source G, the ship log", "Source D, the poem", "Source H, the boastful speech"], "A map shows wind patterns across seasons."],
  [`${SOURCES} Which source best answers: "What evidence shows China traded with East Africa?"`, "Source E, the coin find", ["Source D, the poem", "Source H, the boastful speech", "Source B, the diary only"], "Coins at a dig site are physical evidence of exchange."],
  [`${SOURCES} Which source best answers: "Which ports did one ship visit?"`, "Source G, the ship log", ["Source C, the textbook", "Source F, the monsoon map", "Source D, the poem"], "A log records stops on a particular voyage."],
  [`${SOURCES} Which source best answers: "How do historians summarize Indian Ocean trade today?"`, "Source C, the textbook", ["Source H, the boastful speech", "Source D, the poem", "Source G, the ship log"], "Textbooks gather many facts into an overview."],
  ["A supporting question asks what pepper and porcelain cost in one port. Which kind of source would help most?", "a merchant's cargo list or price record", ["a poem about a sultan", "a modern monsoon map", "a speech bragging about ships"], "Records from the time often list goods and amounts."],
  ["A supporting question asks how a traveler felt during a storm at sea. Which source type fits best?", "a personal diary or letter", ["a pile of coins from a dig", "a wind-pattern map", "a textbook overview"], "Firsthand accounts can describe feelings and events."],
  [`${SOURCES} Source A was written by a merchant listing goods for sale. Its main purpose is to…`, "record what is being shipped", ["praise a king's poetry", "predict tomorrow's weather", "tell a fictional adventure"], "Lists track business."],
  [`${SOURCES} Source D is a poem praising a sultan's wealth. Its audience is mostly…`, "people hearing praise for the ruler", ["scientists testing wind", "sailors writing logs", "archaeologists digging coins"], "Poems often honor leaders."],
  [`${SOURCES} Source H is a boastful speech by a ruler. Why might historians use it carefully?`, "the speaker wants to exaggerate power", ["it is too old to read", "it was written yesterday", "it has no author"], "Purpose can shape what someone says."],
  [`${SOURCES} Source C is from a modern textbook. An advantage for students is that it…`, "pulls together many facts clearly", ["was written on the voyage itself", "is always completely unbiased", "replaces every other source"], "Textbooks summarize; other sources add detail."],
  [`${SOURCES} Source B comes from Ibn Battuta, who actually traveled. That makes it a…`, "primary source from someone who was there", ["secondary source written centuries later", "work of fiction", "map made last year"], "Eyewitness accounts are primary sources."],
  [`${SOURCES} Source E reports coins found in East Africa. The place of origin matters because it…`, "shows where the coins were left behind", ["tells us the poet's name", "lists every ship captain", "proves the wind direction"], "Archaeology ties objects to locations."],
  ["When judging credibility, asking who made a source helps you learn…", "their point of view and knowledge", ["the color of the ocean", "tomorrow's homework", "only the date of a holiday"], "The maker shapes what is included."],
  ["When judging credibility, knowing when a source was made helps because…", "later writers may know more, but earlier ones were closer to events", ["all old sources are always wrong", "dates never matter", "only poems have dates"], "Date affects what someone could know."],
  ["A ship log from the 1400s and a textbook chapter both mention Malindi. The log is usually better for…", "the exact ports one crew visited", ["the whole thousand-year story in one page", "making up characters", "wind patterns across the whole ocean"], "Logs are narrow and specific."],
  [`${SOURCES} Which source leaves out the personal fear a sailor might feel in a monsoon storm?`, "Source F, the monsoon map", ["Source B, the traveler diary", "Source G, the ship log", "Source B and G both describe voyages"], "Maps show patterns, not emotions."],
  [`${SOURCES} Which source is least likely to name ordinary dockworkers?`, "Source H, the boastful speech", ["Source A, the cargo list", "Source G, the ship log", "Source B, the traveler diary"], "Grand speeches focus on rulers, not everyday workers.", true],
  [`${SOURCES} You need sources with different points of view. Which pair helps most?`, "Source B, the diary, and Source H, the boastful speech", ["Source C, the textbook, and another copy of the same textbook", "Source F, the map, and Source F again", "Source D and Source D"], "A traveler and a ruler may describe power differently.", true],
  [`${SOURCES} Source G lists ports but not prices. What is a sensible next source?`, "Source A, the cargo list", ["Source D, the poem only", "another speech with no goods listed", "no other source ever helps"], "Different questions need different sources.", true],
  [`${SOURCES} A student claims only poems tell the truth about trade. What is the best reply?`, "poems praise leaders; lists, logs and finds give other evidence", ["poems are the only real sources", "trade never happened", "maps and coins never matter"], "Corroboration uses many source types.", true],
  [`${SOURCES} Why might Source E and Source A together strengthen an answer about goods reaching Africa?`, "coins show contact while the list names what was shipped", ["they both are poems", "neither mentions the ocean", "only one can be used at a time"], "Multiple sources can support the same claim.", true],
  [`${SOURCES} Source C says monsoons timed voyages. Which source best checks that claim?`, "Source F, the monsoon map", ["Source D, the poem", "Source H, the speech", "Source E, the coins only"], "Maps can confirm patterns a textbook describes.", true],
  [`${SOURCES} Evaluating Source H, which detail is most useful for judging its purpose?`, "it claims the ruler's fleet ruled every sea", ["the coins are Chinese", "the map shows arrows", "the list names pepper"], "Extreme claims signal praise, not neutral fact.", true],
  ["A compelling question asks why Indian Ocean trade grew. A supporting question might be…", "what goods were exchanged between Asia and Africa", ["what color the sails were for fashion only", "whether pirates exist in stories", "how to build a spaceship"], "Supporting questions break a big question into parts.", true],
  ["When a source's intended audience was the ruler's court, the text might…", "flatter the ruler and leave out criticism", ["list every farmer's name", "be written in secret code only", "never mention ships"], "Audience and purpose affect tone.", true],
  ["Which pair best shows the difference between a primary and a secondary source about Indian Ocean trade?", "Ibn Battuta's diary and the modern textbook", ["two identical textbook pages", "a map and the same map", "a speech and another copy of the speech"], "Primary comes from the time; secondary interprets later.", true],
];

export const SOCIAL_6: Unit[] = [
  bankUnit({
    id: "vt-g6-ocean-trade-sources",
    title: "Ocean Trade Sources",
    emoji: "🔎",
    blurb: "Choose and judge sources about Indian Ocean trade",
    parentNote:
      "Inquiry on Indian Ocean trade: eight short sources (cargo list, traveler diary, textbook, poem, archaeological coin find, monsoon map, ship log and ruler's speech), matching sources to supporting questions, judging credibility using maker, date, place, audience and purpose, and noticing what a source leaves out.",
    standards: [
      "D1.5.6-8; D3.2.6-8; D2.His.13.6-8",
      "choosing helpful sources for compelling and supporting questions, evaluating credibility and relevance, and judging historical sources by maker, date, place, audience and purpose",
    ],
    items: OCEAN_TRADE,
  }),
];