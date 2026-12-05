import type { Unit } from "../../types";
import { bankUnit, type Q } from "../own";

// Kentucky Grade 7 social studies, Afro-Eurasia and the Americas 600–1600: spatial organization and human–environment
// relationships on maps (7.G.GR.1; 7.G.GR.2), and an inquiry pilot on supporting questions by discipline, evidence
// and source limits (7.I.Q.3; 7.I.UE.2; 7.I.UE.3). Period content is practised with adopted units (see ../plan/social.ts).

const MAPS_600_1600: Q[] = [
  ["Between 600 and 1600, the Silk Road connected…", "China, Central Asia, the Middle East and Europe", ["only the Americas", "only Africa south of the Sahara", "Antarctica and Australia"], "Traders carried silk, spices and ideas."],
  ["Cities along the Silk Road grew wealthy partly because they…", "taxed and supplied passing traders", ["banned all visitors", "had no fresh water", "were far from roads"], "Location on trade routes matters."],
  ["The Mongol Empire in the 1200s and 1300s made travel safer across much of…", "Asia", ["only South America", "only the Arctic", "the Moon"], "Pax Mongolica helped trade."],
  ["Medieval European towns often grew beside…", "rivers and crossroads", ["ocean trenches", "volcano craters", "deserts with no water"], "Trade and transport need routes."],
  ["The Andes Mountains in South America forced Inca builders to…", "terrace hillsides for farming", ["grow rice in oceans", "farm only on beaches", "ignore all food"], "Steep land needs terraces."],
  ["Mesoamerican cities such as Tenochtitlan were built on…", "lakes and islands with causeways", ["floating ice sheets", "deserts with no water", "the open ocean only"], "Aztecs adapted to wetlands."],
  ["Islamic empires between 600 and 1600 often lay along…", "trade routes linking Africa, Asia and Europe", ["only the South Pole", "uninhabited deserts only", "paths with no people"], "Cities like Baghdad were trade hubs."],
  ["A map showing dense cities around the Mediterranean Sea suggests…", "sea trade connected many peoples", ["no one used boats", "the sea was empty", "cities avoid water"], "Ports link regions."],
  ["During the Song Dynasty, China's advances in navigation helped…", "expand sea trade in East Asia", ["stop all sailing forever", "move cities underwater", "end all farming"], "Technology and trade go together."],
  ["West African kingdoms such as Mali grew rich partly from…", "controlling desert trade routes and gold", ["mining ice", "banning all markets", "hiding from traders"], "Ghana and Mali taxed gold and salt routes."],
  ["On a map, a narrow strip of land between two seas is a…", "isthmus", ["delta", "plateau", "tundra"], "Isthmuses are shortcuts for travel."],
  ["Feudal manors in medieval Europe were often…", "spread across farmland near a lord's castle", ["floating in the ocean", "built only on mountain peaks", "underground only"], "Most people farmed nearby."],
  ["The trans-Saharan trade carried…", "gold north and salt south", ["only snow", "only books from the Americas", "nothing of value"], "Camels crossed the desert."],
  ["Japanese medieval society used mountains and seas to…", "separate regions and shape travel", ["make the islands disappear", "stop all fishing", "remove all cities"], "Geography shapes political units."],
  ["A physical map of Afro-Eurasia 600–1600 would show the Himalayas as a barrier between…", "South Asia and Central Asia", ["Europe and the Moon", "the Atlantic and Pacific", "North and South America"], "High mountains block easy travel."],
  ["Why did many markets in medieval towns sit at crossroads?", "more travelers passed through to buy and sell", ["crossroads had no people", "laws banned markets elsewhere", "roads were invisible"], "Traffic brings customers."],
  ["The Hanseatic League connected port cities around…", "the North and Baltic Seas", ["the Sahara Desert", "the Amazon River", "the Great Lakes only"], "German and Scandinavian merchants traded by sea."],
  ["A map legend showing camel icons on a desert route means…", "traders used camels there", ["camels lived only in cities", "deserts had no trade", "maps cannot show animals"], "Symbols stand for real features."],
  ["Settlement in the Mississippi region before 1600 was shaped by…", "fertile river valleys and trade networks", ["deep ocean trenches", "year-round blizzards", "no water sources"], "Rivers give food and transport."],
  ["Venice and other Italian city-states profited from…", "Mediterranean sea trade", ["mining coal in Kentucky", "building railroads in 1800", "space travel"], "They linked Europe, Africa and Asia by sea."],
  ["Using scale on a map, 1 inch = 200 miles helps you…", "estimate real distances between places", ["predict the weather", "name every king", "count every tree"], "Scale links map to ground."],
  ["Which feature best explains why the Inca Empire spread along the Andes?", "mountain ridges and valleys channel movement", ["flat prairie with no hills", "open ocean harbors", "polar ice caps"], "People follow usable land.", true],
  ["A map of Mongol trade routes shows relays of horses and rest stations. This tells you the empire…", "organized transport to move messages and goods quickly", ["banned all travel", "had no roads", "lived only on islands"], "Infrastructure supports trade.", true],
  ["Comparing a climate map with a population map of medieval Europe shows people clustered where…", "farming was possible and trade routes met", ["glaciers covered the land", "no rivers existed", "every place was identical"], "Layer maps to see patterns.", true],
  ["Why did Indian Ocean trade grow between 600 and 1600?", "monsoon winds helped sailors time voyages east and west", ["sailors never left port", "the ocean dried up", "winds never changed"], "Monsoons are predictable seasonal winds.", true],
  ["A map showing salt mines in the Sahara and gold fields farther south explains…", "why caravan routes linked those regions", ["why trade never happened", "why deserts have no people", "why maps are useless"], "Valuable goods pull traders.", true],
  ["Medieval Kyoto sat inland but still connected to trade through…", "rivers and coastal ports nearby", ["tunnels to the moon", "frozen oceans year-round", "no routes at all"], "Rivers link inland cities to sea trade.", true],
];

const INQUIRY_600_1600: Q[] = [
  ["A compelling question about 600–1600 might be: \"How did trade change empires?\" A supporting question from geography could be…", "\"Where did major trade routes run?\"", ["\"What is your favorite color?\"", "\"How many letters are in Rome?\"", "\"Who won a video game?\""], "Geography asks where and how place matters."],
  ["A supporting question from economics might be…", "\"How did trade affect prices and jobs?\"", ["\"What did the sky look like?\"", "\"How tall is a tree?\"", "\"What is 2 + 2?\""], "Economics asks about choices, costs and markets."],
  ["A supporting question from civics might be…", "\"How did rulers make laws and share power?\"", ["\"What animals live in caves?\"", "\"How fast does light travel?\"", "\"What is the weather tomorrow?\""], "Civics asks about government and citizenship."],
  ["A supporting question from history might be…", "\"What events led to an empire's rise or fall?\"", ["\"How many stars are in the sky?\"", "\"What shape is a wheel?\"", "\"How loud is thunder?\""], "History asks about change over time."],
  ["Which discipline is most likely to ask \"How did the environment limit farming on a plateau?\"", "geography", ["economics only", "music", "sports"], "Geography links land and human activity."],
  ["Which discipline is most likely to ask \"Why did merchants specialize in certain goods?\"", "economics", ["astronomy", "gym class", "spelling"], "Specialization is an economic idea."],
  ["Source A: a merchant's diary describing a busy Silk Road town in 1320. Source B: a modern textbook chapter. For the claim \"The town was a trade center,\" which is stronger firsthand evidence?", "Source A", ["Source B only", "neither source", "a fictional movie"], "A diary from the time is primary evidence."],
  ["Two sources agree that Baghdad was a major market. That agreement…", "makes the claim stronger", ["proves nothing", "means both are lying", "ends all research"], "Corroboration builds confidence."],
  ["A Byzantine emperor's letter praising his own army might be limited because…", "the writer favors his side", ["letters never tell the truth", "all sources are useless", "emperors never wrote"], "Bias can shape what is said."],
  ["A single painting of a medieval market shows crowds but not…", "everyday prices or laws in full detail", ["any people at all", "any buildings", "any colors"], "One source rarely shows everything."],
  ["An Islamic traveler's account from the 1300s and a Chinese customs record from the same century both mention spices moving west. Together they best support…", "that spice trade was real and widespread", ["that spices never moved", "that only one person traded", "that travel was impossible"], "Multiple sources strengthen a claim."],
  ["Which is a limitation of using only one map from 2020 to study trade in 1200?", "modern borders and roads may not match the past", ["maps never show land", "all maps are identical", "the past had no trade"], "Match the time period when you can."],
  ["To answer \"Did the Mongols improve travel safety?\", the strongest evidence would come from…", "records of merchants and officials who traveled then", ["a comic book from today", "a recipe with no dates", "a random guess"], "Pick evidence close to the question."],
  ["Source 1: A Song Dynasty official's report on shipbuilding. Source 2: A poem about the moon. For learning about sea trade, which is more relevant?", "Source 1", ["Source 2", "neither", "both equally without reading"], "Relevance matters."],
  ["When sources disagree on whether a battle was a victory, a historian should…", "compare each source's author, date and purpose", ["ignore both", "flip a coin", "only read the shortest"], "Context explains differences."],
  ["A law code carved in stone in the 800s is strong evidence about…", "what rules leaders wanted people to follow", ["today's sports scores", "future inventions", "ocean temperatures"], "Match the source to the claim."],
  ["Which supporting question helps answer \"Why did the Mali Empire grow rich?\"", "\"How did control of trade routes affect wealth?\"", ["\"What is the capital of Kentucky?\"", "\"How do plants photosynthesize?\"", "\"What is a prime number?\""], "Trade routes tie to economics and history."],
  ["Evidence from archaeology (coins found along a route) is limited because…", "it shows trade happened but not every conversation or law", ["coins never exist", "archaeology is always wrong", "routes never had trade"], "Every source type has gaps."],
  ["A chronicle written fifty years after an emperor died may be less precise about…", "exact dates of minor events", ["the emperor's name", "that an empire existed", "that paper was used"], "Later writers may forget details."],
  ["Gathering sources from different perspectives on the Crusades helps you…", "see more than one side of a complex event", ["avoid all thinking", "hide evidence", "ignore geography"], "Multiple perspectives reduce one-sided answers."],
  ["For the claim \"Monsoons shaped Indian Ocean trade,\" a geography supporting question is…", "\"How do seasonal winds affect sailing schedules?\"", ["\"Who invented the telephone?\"", "\"What is the deepest cave?\"", "\"How many planets are there?\""], "Winds are a geographic factor.", true],
  ["A European monk's account of a medieval town fair might miss details about…", "prices and goods valued most by non-Christian traders", ["the fact that a fair happened", "that people attended", "that buildings existed"], "One viewpoint cannot see everything.", true],
  ["Why list where each source came from when you answer a question?", "so others can check authority and bias", ["to make answers longer only", "to hide weak evidence", "because sources must stay secret"], "Origin guides how much to trust a source.", true],
  ["Two sources: a tax record listing camel caravans and a map of oasis towns. Together they best show…", "how desert trade connected settlements", ["that deserts have no people", "that maps never help", "that taxes never existed"], "Combine kinds of evidence.", true],
  ["A limitation of using only victory poems written by a sultan's court poets is…", "they may exaggerate wins and ignore losses", ["poems are never written", "sultans never had courts", "wars never happened"], "Purpose and audience shape writing.", true],
  ["When refuting the claim \"No one traded across the Sahara before 1600,\" the strongest counter-evidence is…", "records and archaeology of trans-Saharan caravans", ["a modern novel", "a single opinion with no proof", "silence with no sources"], "Use specific, dated evidence.", true],
];

export const SOCIAL_7: Unit[] = [
  bankUnit({
    id: "ky-g7-maps-600-1600",
    title: "Maps & Trade Routes, 600–1600",
    emoji: "🧭",
    blurb: "Settlement, trade and geography in empires",
    parentNote: "How people, places and environments fit together between 600 and 1600: Silk Road and Indian Ocean trade, Mongol relays, Mediterranean and trans-Saharan routes, medieval European and Japanese settlement, and Andean and Mesoamerican geography, using maps and spatial thinking.",
    standards: ["7.G.GR.1; 7.G.GR.2", "the spatial organization of societies and empires from 600 to 1600, and using maps and geographic tools to interpret human–environment relationships"],
    items: MAPS_600_1600,
  }),
  bankUnit({
    id: "ky-g7-inquiry-600-1600",
    title: "Inquiry & Sources, 600–1600",
    emoji: "🔍",
    blurb: "Questions, evidence and source limits",
    parentNote: "A Grade 7 inquiry pilot: supporting questions by social studies discipline (history, geography, economics and civics), choosing strong evidence from paired sources, and noticing limitations such as bias, relevance and incomplete records. Multiple choice only; no independent research project.",
    standards: ["7.I.Q.3; 7.I.UE.2; 7.I.UE.3", "comparing supporting questions by discipline, analyzing evidence from multiple sources, and using source origin and structure to guide choices"],
    items: INQUIRY_600_1600,
  }),
];