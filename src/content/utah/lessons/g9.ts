import { lesson, type GradeLessons } from "../../lessons";

// Lessons for Utah's Grade 9 units that the shared lesson files don't cover: Utah's own units, Utah copies of
// other states' units (the original's lesson with Utah examples), and units Utah teaches in a different grade from the
// original (the lesson they have there).
export const LESSONS: GradeLessons = {
  "social/ut-g9-issues-and-movement": lesson(
    ["Geographic reasoning asks where a problem happens, why there and how people and places affect each other.", "Good actions fit the place: wetlands for floods, wildlife crossings for habitat loss, cleaner air on inversion days.", "Push factors drive people out and pull factors draw them in; migration changes both the cities people reach and the places they leave."],
    "War forces a family to leave home, and jobs draw them to a city. Which is the push factor?",
    ["A push factor drives people away.", "The war forced them out."],
    "the war",
  ),
  "social/ut-g9-globalization-development": lesson(
    ["Globalization connects the world through trade, travel, media and ideas.", "It brings opportunities, like new markets and shared ideas, and challenges, like local traditions fading.", "Judge development by poverty, standard of living, the environment, Indigenous peoples, gender equality and education, and ask if it can last."],
    "A new mine brings jobs but pollutes a river farmers use. What is this an example of?",
    ["There is a benefit and a cost.", "Gaining one thing means giving up another."],
    "a trade-off between economic benefits and environmental costs",
  ),
  "science/ut-g9-cells-at-work": lesson(
    ["Cells are built for their jobs: muscle cells have many mitochondria, leaf cells many chloroplasts, nerve cells long branches.", "The cell membrane controls what goes in and out. Diffusion and osmosis move particles from more crowded to less crowded areas.", "Active transport uses energy to pump particles the other way. Together these keep conditions inside the cell stable."],
    "A red blood cell is placed in pure water. What happens and why?",
    ["The cell has more dissolved material inside than pure water does.", "Water moves in by osmosis, so the cell swells."],
    "it swells as water moves in by osmosis",
  ),
  "science/ut-g9-biology-design": lesson(
    ["Biotechnology changes or reads genes to solve problems, such as bacteria that make human insulin.", "Natural selection can cause problems: when one drug or weed killer is overused, resistant individuals survive and spread.", "Judge a solution by its criteria (goals), its constraints (limits) and evidence comparing results with and without it."],
    "Why do bacteria resistant to an antibiotic become more common when it is overused?",
    ["The antibiotic kills the bacteria it can.", "Resistant bacteria survive and reproduce, so their share grows."],
    "the drug selects for resistant bacteria, which survive and multiply",
  ),
  "science/ut-g9-sun-and-space": lesson(
    ["The Sun shines by fusing hydrogen into helium in its core, turning a little mass into a lot of energy.", "It is about 4.6 billion years old, with about 5 billion years left before it swells into a red giant and ends as a white dwarf.", "To solve a space challenge, break it into smaller problems, set criteria and constraints, then test and improve."],
    "What process makes the Sun's energy?",
    ["It happens in the Sun's core.", "Hydrogen nuclei join to make helium."],
    "nuclear fusion",
  ),
  "science/ut-g9-water-and-oceans": lesson(
    ["Water expands when it freezes, so ice in cracks wedges rock apart. Water also dissolves and carries minerals.", "Water stores a lot of heat, so oceans and big lakes warm and cool slowly and keep nearby places milder.", "Wind drives surface currents; cold, salty water is denser and sinks, driving deep currents that move heat around Earth."],
    "Which is denser: warm fresh water or cold salty water?",
    ["Cooling water makes it denser.", "Adding salt makes it denser too."],
    "cold salty water",
  ),
  "science/ut-g9-weather-and-disasters": lesson(
    ["Latitude, elevation, mountains and nearby water all shape a place's weather. Air cools as elevation rises.", "Air masses carry the temperature and humidity of where they formed; wind blows from high pressure to low pressure.", "We can't stop most hazards, so good solutions reduce harm: building codes, defensible space, warnings and floodplain rules."],
    "Why is the dry side of a mountain range often called a rain shadow?",
    ["Moist air rises up the windward side and drops its rain.", "The air sinks and warms on the far side, so little rain falls."],
    "the mountains wring out the rain before the air reaches it",
  ),
  "science/ut-g9-carbon-and-climate-records": lesson(
    ["Carbon moves among the air, oceans, rocks and living things. Burning fossil fuels moves it from rocks to the air.", "More carbon dioxide strengthens the greenhouse effect and makes the ocean more acidic.", "Ice cores, tree rings and old shorelines record past climate; trends in those records support predictions."],
    "Fuels add 10 units of carbon to the air each year and sinks remove 5. What happens to the carbon in the air?",
    ["Find what is added minus what is removed.", "10 − 5 = 5."],
    "it rises by 5 units each year",
  ),
  "science/ut-g9-ecosystems": lesson(
    ["A population grows until limits stop it at the carrying capacity, so a logistic curve levels off.", "Density-dependent factors, like disease, grow stronger in crowds; density-independent ones, like storms, don't.", "Only about 10% of energy passes to each next trophic level. Producers are the first level."],
    "Disease spreads faster in a crowded population. Density-dependent or density-independent?",
    ["Its effect grows with crowding.", "That makes it density-dependent."],
    "density-dependent",
  ),
  "social/co-g6-world-regions": lesson(
    ["World regions share features like climate, landforms and culture. Know which countries are in which region: India in Asia, New Zealand in Oceania.", "People adapt to climate, like warm clothing and insulated homes in the cold.", "The Ring of Fire around the Pacific has many volcanoes and earthquakes. Trade connects regions."],
    "The Amazon rainforest is mostly in which country?",
    ["The Amazon is in South America.", "Most of it lies in the largest South American country."],
    "Brazil",
  ),
  "social/ga-g6-australia": lesson(
    ["Australia is a country and a continent, with the Great Barrier Reef and the Outback.", "Most Australians live near the coast, where the climate is milder.", "Aboriginal Australians have lived there for tens of thousands of years."],
    "Why do most Australians live near the coast?",
    ["The middle is hot and dry.", "The coast has more rain and milder weather."],
    "the coast has a milder climate and more water",
  ),
  "social/ga-g6-europe": lesson(
    ["Key features include the Alps, the Pyrenees, the Ural Mountains and the Rhine River.", "Europe has many languages and religions in a small area.", "The European Union helps member countries trade and work together."],
    "Which mountains are often called the line between Europe and Asia?",
    ["They run north to south through Russia.", "Their name starts with U."],
    "the Ural Mountains",
  ),
  "social/ga-g7-africa": lesson(
    ["Key features include the Sahara, the Sahel, the Nile and the Congo River.", "Desertification in the Sahel and unsafe water are big environmental issues.", "Many African countries gained independence in the 1950s and 1960s."],
    "What is desertification?",
    ["Desert means dry land.", "Land slowly becomes like a desert."],
    "good land turning into desert",
  ),
  "social/ga-g7-economies": lesson(
    ["In a command economy the government decides what to make; in a market economy buyers and sellers do; a mixed economy blends both.", "Exports are sold to other countries; imports are bought from them. A tariff is a tax on imports.", "Comparative advantage: make what you can produce at the lowest opportunity cost, then trade."],
    "In a command economy, who makes the main decisions about production?",
    ["“Command” means orders from the top.", "The government gives those orders."],
    "the government",
  ),
  "social/ga-g7-population": lesson(
    ["Demography is the study of human populations. Population density is how many people live in an area.", "Cities often grow along rivers and coasts for water and trade.", "Push factors drive people away; pull factors draw them. Newcomers keep culture alive with language and festivals."],
    "Why do cities often grow along rivers and coasts?",
    ["People need water.", "Rivers and coasts are also routes for trade."],
    "They offer water and trade routes",
  ),
  "social/ga-g7-southern-eastern-asia": lesson(
    ["Key features include the Himalayas, the Ganges and the Yangtze Rivers.", "The Ganges is polluted and the Yangtze has huge dams.", "China, India and Japan have large economies."],
    "Which mountains are the highest in the world?",
    ["They are in southern Asia.", "Mount Everest is part of them."],
    "the Himalayas",
  ),
  "social/ga-g7-southwest-asia": lesson(
    ["Key features include the Tigris and Euphrates Rivers, the Persian Gulf and the Arabian Peninsula.", "Oil is the region's most important export.", "Water is scarce, so sharing rivers is an important issue."],
    "What is Southwest Asia's most important export?",
    ["It is found under the desert and the Gulf.", "It is used for fuel."],
    "oil",
  ),
  "social/mn-g8-forms-of-government": lesson(
    ["In a monarchy a king or queen rules; in a republic citizens elect leaders; in a dictatorship one person holds all power.", "In a presidential system, the president is elected separately from the legislature; in a parliamentary system, the leader comes from the legislature.", "Popular sovereignty means power comes from the people, shown in free and fair elections."],
    "Citizens vote in free and fair elections. Which idea does this show?",
    ["It shows where power comes from.", "The people choose their leaders.", "Power from the people is popular sovereignty."],
    "popular sovereignty",
  ),
  "social/ny-g5-countries-capitals": lesson(
    ["North America: Canada, the US, Mexico. Panama connects Central and South America.", "Learn capitals in pairs: Bogotá, Colombia; Kingston, Jamaica; Belmopan, Belize; Georgetown, Guyana.", "Mexico borders the US to the south."],
    "What is the capital of Colombia?",
    ["Colombia is in the north of South America.", "Its capital is high in the Andes."],
    "Bogotá",
  ),
  "social/ny-g6-eastern-hemisphere": lesson(
    ["The Eastern Hemisphere holds Africa, Asia, Europe and Australia.", "The Ural Mountains divide Europe and Asia. The Nile is Africa's longest river; the Tigris and Euphrates flow through Iraq.", "A peninsula has water on three sides."],
    "What is a peninsula?",
    ["“Pen” means almost and “insula” means island.", "It is almost an island."],
    "land surrounded by water on three sides",
  ),
  "social/quality-of-life-8": lesson(
    ["Indicators measure quality of life: life expectancy, literacy rate, infant mortality, and access to clean water and health care.", "High literacy and long life expectancy usually mean higher quality of life; high infant mortality usually means lower.", "To estimate doubling time, divide 70 by the yearly growth rate."],
    "A population grows by 2% each year. About how many years will it take to double?",
    ["Doubling time ≈ 70 ÷ growth rate.", "70 ÷ 2 = 35."],
    "35",
  ),
  "social/tx-g6-economies": lesson(
    ["Factors of production: land (resources), labour (work people do) and capital (tools).", "Industries: agricultural (farming), manufacturing (factories), service.", "In free enterprise, private people own most businesses. GDP per capita is GDP divided by population."],
    "Is a car factory part of agriculture or manufacturing?",
    ["A factory makes goods from parts.", "Making goods is manufacturing."],
    "manufacturing",
  ),
  "social/wa-g6-trade-beliefs": lesson(
    ["The Silk Road and Indian Ocean routes carried goods, ideas, religions and diseases.", "Judaism, Christianity and Islam share belief in one God (monotheism).", "In medieval Europe, serfs were bound to a lord’s land. The Black Death (1340s) killed about a third of Europe."],
    "Besides goods, what else travelled along the Silk Road?",
    ["Traders met people from many lands.", "They shared ideas and beliefs, and carried germs."],
    "Ideas, religions and diseases",
  ),
  "social/wa-g6-world-regions": lesson(
    ["World regions share features like climate, landforms and culture. Know which countries are in which region: India in Asia, New Zealand in Oceania.", "People adapt to climate, like warm clothing and insulated homes in the cold.", "The Ring of Fire around the Pacific has many volcanoes and earthquakes. Trade connects regions."],
    "The Amazon rainforest is mostly in which country?",
    ["The Amazon is in South America.", "Most of it lies in the largest South American country."],
    "Brazil",
  ),
};
