import { lesson, type GradeLessons } from "../../lessons";

// Lessons for Utah's Grade 8 units that the shared lesson files don't cover: Utah's own units, Utah copies of
// other states' units (the original's lesson with Utah examples), and units Utah teaches in a different grade from the
// original (the lesson they have there).
export const LESSONS: GradeLessons = {
  "science/ut-g8-phase-change-design": lesson(
    ["Melting and evaporating need thermal energy flowing in; freezing and condensing need it flowing out.", "Insulation slows heat flow; more surface area, wind, sunlight on dark surfaces and salt can speed changes up.", "Test designs fairly: change one thing, keep the rest the same, repeat the trials, then improve the best design."],
    "Which cooler wall keeps ice frozen longer: thin metal or thick foam?",
    ["Metal carries heat in quickly.", "Foam traps air, which slows the flow of heat."],
    "thick foam",
  ),
  "science/ut-g8-carbon-energy-flow": lesson(
    ["Carbon moves from air to plants, through food webs, and back via respiration and decay.", "Fire, drought and land use can speed up or slow down parts of the cycle.", "Energy from the sun enters ecosystems when producers photosynthesize; only some energy passes to each next level."],
    "A wildfire burns pine trees in a Utah canyon. What happens to carbon that was in those trees?",
    ["Burning releases much of it as carbon dioxide gas.", "The carbon vanishes from Earth forever."],
    "much of it returns to the atmosphere as CO₂",
  ),
  "science/ut-g8-global-temperatures": lesson(
    ["Many factors affect Earth's temperature: greenhouse gases from fossil fuels, the Sun, volcanoes and land use.", "Scientists compare graphs of gases, ice, sea level and temperature over time.", "Warming can change Utah's snowpack, water supply and drought risk."],
    "Why do scientists look at several graphs instead of just one?",
    ["Together they show whether patterns support an explanation.", "One graph always proves everything alone."],
    "patterns across data sets give stronger evidence",
  ),
  "science/ut-g8-resources": lesson(
    ["Minerals, fuels and groundwater are found only where past geologic processes put them, like copper at Bingham Canyon.", "Scientists forecast hazards from data, such as sensors along the Wasatch Fault.", "Good designs reduce human impact by using less and polluting less."],
    "Why are some minerals found in only a few places?",
    ["Minerals collect through processes like volcanoes and ancient seas.", "Those happened in some places, not everywhere."],
    "past geologic processes concentrated them there",
  ),
  "science/plant-parts-ab": lesson(
    ["Roots take in water, stems hold the plant up, leaves make food, flowers make seeds.", "Xylem carries water up from the roots. Phloem carries sugar from the leaves.", "Stomata are tiny leaf openings that let carbon dioxide in and oxygen and water vapour out."],
    "Which tubes carry water from the roots to the leaves?",
    ["Phloem carries sugar.", "The water tubes are the other kind."],
    "xylem",
  ),
  "social/wa-g5-road-to-revolution": lesson(
    ["After 1763, Britain taxed the colonies to pay war debts. Colonists said “No taxation without representation.”", "Protests grew: the Boston Massacre (1770), the Boston Tea Party (1773), then the Intolerable Acts closed Boston's port.", "Patriots wanted change; Loyalists stayed loyal to the king."],
    "How did Britain punish Boston after the Tea Party?",
    ["Britain passed harsh laws in 1774.", "They closed Boston's port until the tea was paid for."],
    "It closed the port with the Intolerable Acts.",
  ),
  "social/wa-g6-americas-africa": lesson(
    ["The Maya, in southern Mexico and Central America, developed writing, a calendar and astronomy. Millions of Maya people live there today.", "The Aztec ruled from Tenochtitlan; the Inca ruled the Andes and used llamas. Cahokia was a large mound-building city.", "In Africa, Ghana and Mali grew rich on trade; Mansa Musa made a famous pilgrimage to Mecca."],
    "Which animal did the Inca use to carry loads in the Andes?",
    ["The Andes are high, steep mountains.", "The Inca raised llamas to carry goods."],
    "llamas",
  ),
};
