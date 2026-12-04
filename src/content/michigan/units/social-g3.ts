import type { Unit, Visual } from "../../types";
import { bankUnit, type Q } from "../own";
import { timelineUnit, type Dated } from "./kit";

// Michigan Grade 3 social studies, Michigan Studies: Michigan's land, regions and resources (3 – G1.0.1 to G5.0.2), the
// Anishinaabek and other Indigenous Peoples who live in Michigan (3 – H3.0.4 to H3.0.6, 3 – G4.0.4), early Michigan to
// statehood with a timeline (3 – H3.0.1 to H3.0.10), Michigan's economy (3 – E1.0.1 to E3.0.1), how Michigan is
// governed (3 – C1.0.1 to C5.0.1), and public issues (3 – P3.1.1 to P3.1.3). Indigenous content is light, in the present
// tense, about living nations, with nothing sacred or ceremonial.

const LAND: Q[] = [
  ["Michigan is made of two large peninsulas. What is a peninsula?", "land with water on three sides", ["land with water all around", "a tall mountain", "a dry desert"], "Michigan's two parts are nearly surrounded by lakes."],
  ["Michigan touches four of the five…", "Great Lakes", ["oceans", "deserts", "mountain ranges"], "Lake Ontario is the only one it doesn't touch."],
  ["Which Great Lake does NOT touch Michigan?", "Lake Ontario", ["Lake Superior", "Lake Huron", "Lake Erie"], "It is the farthest east."],
  ["Which Great Lake is the largest?", "Lake Superior", ["Lake Erie", "Lake Michigan", "Lake Huron"], "It is north of the Upper Peninsula."],
  ["The Lower Peninsula is often said to look like a…", "mitten", ["boot", "star", "teapot"], "People point to their hand to show where they live."],
  ["The Upper and Lower Peninsulas are joined by the…", "Mackinac Bridge", ["Golden Gate Bridge", "Brooklyn Bridge", "Ambassador Bridge"], "It crosses the Straits of Mackinac."],
  ["Which states share a land border with Michigan?", "Ohio, Indiana and Wisconsin", ["Texas and Florida", "Maine and Vermont", "Utah and Nevada"], "Two are south, one is west of the Upper Peninsula."],
  ["Which country is Michigan's neighbor across the lakes and rivers?", "Canada", ["Mexico", "Brazil", "Russia"], "The province of Ontario is across the water."],
  ["Michigan is in which region of the United States?", "the Midwest", ["New England", "the Southwest", "the Pacific Northwest"], "It is one of the Great Lakes states."],
  ["Michigan is in which part of North America?", "north of the equator, in the middle of the continent", ["south of the equator", "on the Pacific coast", "in South America"], "Use a world map."],
  ["Michigan's nickname is the…", "Great Lakes State", ["Sunshine State", "Lone Star State", "Golden State"], "Water is all around it."],
  ["What shaped Michigan's lakes and hills long ago?", "glaciers", ["volcanoes", "earthquakes", "hurricanes"], "Huge sheets of ice covered the land."],
  ["Which part of Michigan has more forests and fewer people?", "the Upper Peninsula", ["the Detroit area", "the Thumb", "the southwest corner"], "The U.P. is wild and rocky."],
  ["The Thumb is a part of the Lower Peninsula that sticks out into…", "Lake Huron", ["Lake Superior", "Lake Erie", "Lake Ontario"], "Look at the mitten's thumb."],
  ["A thematic map that shows where crops grow is a…", "product or resource map", ["road map", "weather map", "time zone map"], "Its key shows crops and products."],
  ["A compass rose shows…", "the cardinal directions", ["how far it is", "the temperature", "the population"], "North, south, east and west."],
  ["Sleeping Bear Dunes along Lake Michigan is known for its…", "giant sand dunes", ["volcanoes", "glaciers", "deserts of rock"], "Wind piled up the sand.", true],
  ["Iron ore and copper are mined mostly in the…", "Upper Peninsula", ["Detroit area", "Thumb", "Lansing area"], "Old, hard rocks there hold metals.", true],
  ["Why did many Michigan cities grow on rivers and lakes?", "boats could carry people and goods", ["water kept people away", "there were no roads anywhere", "lakes are warm all year"], "Water was the easiest way to travel.", true],
  ["Forests are a natural resource. What do people make from Michigan's trees?", "lumber and paper", ["glass", "steel", "plastic toys only"], "The lumber boom was in the 1800s.", true],
  ["Cutting down too many trees at once can cause…", "soil to wash away and habitats to be lost", ["more trees to grow by themselves", "the lakes to freeze", "more snow"], "People replant forests today.", true],
  ["Isle Royale, a national park, is an island in…", "Lake Superior", ["Lake Erie", "Lake Michigan", "the Detroit River"], "It is home to moose and wolves.", true],
  ["Michigan can be divided into regions by…", "land, climate, and the work people do", ["only by the color of houses", "only by people's names", "only by sports teams"], "A region shares features.", true],
  ["The Soo Locks at Sault Ste. Marie help ships…", "move between Lake Superior and Lake Huron", ["fly over the lakes", "drive on highways", "sail to the Pacific"], "Lake Superior is higher than Lake Huron.", true],
];

const PEOPLES: Q[] = [
  ["The Anishinaabek in Michigan include the Ojibwe, the Odawa and the…", "Potawatomi", ["Inca", "Maya", "Vikings"], "These three nations are called the Three Fires."],
  ["The Ojibwe, Odawa and Potawatomi together are called the…", "Three Fires Confederacy", ["Thirteen Colonies", "Great Lakes Navy", "Northwest Company"], "They are allies and relatives."],
  ["How many federally recognized Tribes are in Michigan today?", "12", ["1", "50", "100"], "Each has its own government."],
  ["Long ago, Anishinaabe families traveled the lakes and rivers in…", "birchbark canoes", ["steamships", "airplanes", "cars"], "Canoes were light and strong."],
  ["Many Anishinaabe families made… from the sap of maple trees in spring.", "maple sugar", ["iron", "salt", "copper wire"], "Sap runs when days warm and nights are cold."],
  ["Wild rice, called manoomin, grows in…", "shallow lakes and rivers", ["deserts", "high mountains", "the ocean"], "People harvest it from canoes in late summer."],
  ["Long ago, many Anishinaabe families lived in homes made of bent saplings covered with bark or mats called…", "wigwams", ["castles", "igloos", "skyscrapers"], "They could be built from forest materials."],
  ["Anishinaabe people moved with the seasons to…", "fish, hunt, harvest and gather in the best places", ["visit the ocean", "find gold", "go to school"], "Each season had its work."],
  ["Today, Michigan's Tribal nations run…", "their own governments, schools and businesses", ["no governments", "only farms", "only museums"], "Tribal nations are living communities."],
  ["The Anishinaabe language is…", "Anishinaabemowin", ["Latin", "Spanish", "French"], "Some schools teach it today."],
  ["Which of these is a Michigan place name that comes from an Anishinaabe word?", "Michigan", ["Detroit", "Lansing", "Grand Rapids"], "It comes from a word meaning big lake."],
  ["When French explorers and fur traders came to Michigan, Native people traded…", "furs for metal tools, kettles and cloth", ["cars for horses", "phones for maps", "gold for oil"], "Beaver fur was wanted in Europe."],
  ["Native peoples taught many settlers how to…", "travel the waterways and find food", ["build railroads", "make electricity", "drive trucks"], "They knew the land well."],
  ["Why do we say Native nations 'live' in Michigan, not only 'lived'?", "they are still here today", ["they left long ago", "they are only in stories", "they live only in museums"], "Use the present tense for living nations."],
  ["Which is true about the Ojibwe, Odawa and Potawatomi?", "each nation has its own government and history", ["they are all one nation", "they no longer exist", "they came from Europe"], "Never treat all nations as one."],
  ["Early settlers changed the land by…", "clearing forests for farms and towns", ["planting more forests than they cut", "never building anything", "draining the Great Lakes"], "Settlers modified the environment."],
  ["Anishinaabe people used the land by…", "fishing, hunting, gathering and growing crops like corn and squash", ["mining coal for factories", "building highways", "running car plants"], "They adapted to each season.", true],
  ["Treaties between Tribes and the United States…", "are agreements that are still the law today", ["were only songs", "never happened", "were about sports"], "Tribes kept rights to fish and hunt in some treaties.", true],
  ["Why do some Michigan Tribes manage fish in the Great Lakes today?", "treaties kept their right to fish there", ["they own all the lakes", "fishing is not allowed for anyone else", "the lakes have no fish"], "Tribes work with the state to protect fish.", true],
  ["Many Michigan rivers, towns and counties have names from…", "Native languages", ["Chinese", "German only", "Greek"], "Saginaw, Kalamazoo and Muskegon are examples.", true],
  ["A powwow today is a gathering where people share…", "music, dance, food and friendship", ["only shopping", "car races", "tests"], "Many are open to visitors.", true],
  ["When fur trading grew, why did beaver numbers fall?", "too many beavers were trapped", ["beavers moved to the ocean", "beavers became fish", "the lakes froze forever"], "Overuse can harm a resource.", true],
  ["Many Native people today live in cities like Detroit and Grand Rapids as well as on reservations. This shows they…", "are part of every part of Michigan life", ["only live in one place", "never travel", "moved away"], "Communities can be anywhere.", true],
  ["Who lived in Michigan first?", "Native peoples", ["French explorers", "British soldiers", "car makers"], "They lived here for thousands of years.", true],
];

const EARLY: Q[] = [
  ["Which European country sent the first explorers and fur traders to Michigan?", "France", ["Spain", "Portugal", "China"], "Many Michigan places have French names."],
  ["What did French fur traders want most?", "beaver furs", ["gold coins", "cotton", "oil"], "Fur hats were popular in Europe."],
  ["The oldest European settlement in Michigan is…", "Sault Ste. Marie", ["Detroit", "Lansing", "Flint"], "Father Marquette founded a mission there in 1668."],
  ["Antoine de la Mothe Cadillac founded Detroit in…", "1701", ["1492", "1837", "1900"], "It began as a French fort."],
  ["The name Detroit comes from a French word meaning…", "strait", ["lake", "mountain", "car"], "The Detroit River is a narrow strait."],
  ["After the French and Indian War, Michigan came under the control of…", "Great Britain", ["Spain", "Mexico", "Canada"], "The British took over the forts."],
  ["Fort Michilimackinac guarded the…", "Straits of Mackinac", ["Mississippi River", "Atlantic coast", "Rocky Mountains"], "It stood where the lakes meet."],
  ["After the American Revolution, Michigan became part of the…", "Northwest Territory", ["Louisiana Territory", "Oregon Country", "Florida Territory"], "The Northwest Ordinance set it up in 1787."],
  ["The Northwest Ordinance said the new territory would have no…", "slavery", ["schools", "rivers", "farms"], "It also promised schools."],
  ["During the War of 1812, Detroit was captured by the…", "British", ["Spanish", "French", "Dutch"], "The Americans took it back in 1813."],
  ["The Erie Canal brought many settlers to Michigan because…", "it made travel from New York to the Great Lakes easy", ["it went to the Pacific", "it was made of gold", "it closed Michigan to visitors"], "It opened in 1825."],
  ["In the 1830s, Michigan and Ohio argued over a strip of land in the…", "Toledo War", ["Civil War", "Gold Rush", "Fur War"], "Hardly anyone was hurt."],
  ["To settle the Toledo War, Michigan gave up Toledo and got…", "the western Upper Peninsula", ["Chicago", "Lake Ontario", "Canada"], "The land later gave Michigan copper and iron."],
  ["Michigan became a state in…", "1837", ["1776", "1701", "1912"], "It was January 26."],
  ["Michigan was the… state to join the United States.", "26th", ["1st", "13th", "50th"], "It joined in 1837."],
  ["Stevens T. Mason was Michigan's first governor. He was nicknamed the…", "Boy Governor", ["Iron Governor", "Old Governor", "Lumber King"], "He was in his twenties."],
  ["Why do historians use primary sources?", "they were made by people who were there", ["they are always shorter", "they are made up", "they are newer"], "A letter from 1837 is a primary source."],
  ["Which is a primary source about early Detroit?", "a letter written by a French settler in 1710", ["a website from last year", "a movie made today", "a new textbook"], "Who was there?"],
  ["One cause and effect in Michigan's past: the Erie Canal opened, so…", "more settlers came, and Michigan could become a state", ["everyone left Michigan", "the lakes dried up", "the fur trade began"], "More people meant enough for statehood.", true],
  ["Father Jacques Marquette was a French…", "missionary and explorer", ["king", "car maker", "governor"], "He traveled the lakes by canoe.", true],
  ["Why did early settlers build homes near rivers?", "for water, travel and mills", ["to hide from the sun", "rivers were warm", "there were no lakes"], "Rivers powered sawmills and gristmills.", true],
  ["Michigan's first capital was…", "Detroit", ["Lansing", "Marquette", "Kalamazoo"], "The capital moved to Lansing in 1847.", true],
  ["Why did the capital move from Detroit to Lansing?", "to be closer to the middle of the state and safer from Canada", ["Detroit disappeared", "Lansing was bigger", "Lansing was on the ocean"], "Lawmakers chose a central spot.", true],
  ["A question historians ask is…", "What happened, and why?", ["What's for dinner?", "What color is my bike?", "How tall am I?"], "They look for causes and effects.", true],
];

const ECONOMY: Q[] = [
  ["Detroit is called the Motor City because it…", "makes cars", ["has the most boats", "has no roads", "makes candy"], "Ford, General Motors and Stellantis are there."],
  ["Traverse City is known as the cherry capital because…", "farms there grow many cherries", ["it makes cherry cars", "cherries grow in the lake", "it has no farms"], "Lake Michigan's climate helps fruit trees."],
  ["Which crops grow well in Michigan?", "apples, cherries and blueberries", ["bananas and coconuts", "pineapples", "coffee beans"], "Michigan's summers are warm enough."],
  ["Visitors coming to Michigan's beaches, parks and ski hills is called…", "tourism", ["mining", "farming", "fishing"], "Tourists spend money on hotels and food."],
  ["Workers who cut trees and make lumber work in…", "forestry", ["tourism", "banking", "fishing only"], "Forests cover much of the north."],
  ["A natural resource is…", "something from nature that people use", ["a factory", "a computer", "a store"], "Water, trees and soil are examples."],
  ["Workers and their skills are called…", "human resources", ["natural resources", "capital resources", "lakes"], "People are a resource too."],
  ["Tools, machines and factories used to make goods are…", "capital resources", ["natural resources", "human resources", "wants"], "A car factory is one."],
  ["Scarcity means…", "there is not enough of something for everyone who wants it", ["everyone has everything", "prices are free", "nobody wants anything"], "Choices come from scarcity."],
  ["Opportunity cost is…", "the next best thing you give up when you choose", ["the price tag", "free money", "a tax"], "Choosing one thing means not choosing another."],
  ["A farmer in Michigan chooses to grow cherries instead of corn. The corn she didn't grow is the…", "opportunity cost", ["profit", "tax", "resource"], "It's what she gave up."],
  ["An entrepreneur is a person who…", "starts a business and takes a risk", ["never works", "only buys things", "makes laws"], "Henry Ford was one."],
  ["Henry Ford built cars on a moving…", "assembly line", ["ship", "railroad bridge", "farm"], "It made cars faster and cheaper."],
  ["Michigan's location on the Great Lakes helped its economy because…", "ships could carry goods to many places", ["the lakes stopped trade", "nobody could travel", "ships can't carry heavy goods"], "Location matters."],
  ["When people in Michigan make cars and other states make other goods, they depend on each other. This is…", "interdependence", ["scarcity", "independence", "a tax"], "Specialization leads to trade."],
  ["When workers each do one job in a factory, that is…", "specialization", ["opportunity cost", "scarcity", "taxes"], "Each worker gets good at one task."],
  ["Which is a product made in another country that people in Michigan buy?", "bananas from Ecuador", ["Michigan cherries", "Michigan apples", "Michigan lumber"], "Michigan imports goods too."],
  ["An incentive is something that…", "makes people want to do something", ["stops all choices", "is always a tax", "is a kind of lake"], "A sale price is an incentive to buy."],
  ["Why do many companies build car parts near Detroit?", "the car factories that need them are there", ["there are no cars there", "parts grow on trees there", "it is warm all year"], "Being close saves shipping costs.", true],
  ["Michigan's salt mines and beds formed because…", "an ancient sea dried up", ["glaciers made salt", "factories buried salt", "it rained salt"], "Detroit has a huge salt mine under the city.", true],
  ["Why are new businesses important for Michigan's future?", "they create jobs and new products", ["they close schools", "they stop trade", "they use up lakes"], "Entrepreneurs bring new ideas.", true],
  ["Michigan grows more tart cherries than any other state. This is an example of…", "using land and climate to specialize", ["scarcity of cherries", "importing cherries", "a government service"], "Places specialize in what they do well.", true],
  ["If gas prices go up, more people might buy cars that use less gas. The high price is…", "an incentive", ["a resource", "a region", "a tax law"], "Prices change choices.", true],
  ["Kellogg's cereal company began in which Michigan city?", "Battle Creek", ["Detroit", "Marquette", "Holland"], "It is called Cereal City.", true],
];

const GOVERNMENT: Q[] = [
  ["Michigan's state government meets in the capital city of…", "Lansing", ["Detroit", "Ann Arbor", "Mackinac Island"], "The Capitol building has a tall dome."],
  ["The leader of Michigan's executive branch is the…", "governor", ["mayor", "President", "principal"], "The governor is elected for four years."],
  ["Michigan's laws are made by the…", "Legislature", ["Supreme Court", "governor alone", "city council"], "It has a Senate and a House of Representatives."],
  ["Michigan's Legislature has two parts, the Senate and the…", "House of Representatives", ["Cabinet", "Supreme Court", "School Board"], "Voters elect members to both."],
  ["The branch of state government that decides what laws mean is the…", "judicial branch", ["legislative branch", "executive branch", "township board"], "The Michigan Supreme Court leads it."],
  ["Michigan's highest court is the…", "Michigan Supreme Court", ["city council", "Senate", "governor's office"], "It has seven justices."],
  ["The plan for Michigan's state government is the…", "Michigan Constitution", ["Declaration of Independence", "a city map", "a school rule"], "It explains the branches and people's rights."],
  ["In a representative government, voters…", "elect people to make laws for them", ["make every law themselves each day", "never vote", "choose a king"], "Michigan elects its lawmakers."],
  ["State government provides…", "state highways and state parks", ["movie tickets", "pizza delivery", "video games"], "It also helps pay for schools."],
  ["How does Michigan pay for state services?", "with taxes, like sales tax and income tax", ["with lottery winnings only", "with free money", "with candy"], "Citizens and businesses pay taxes."],
  ["Which is a responsibility of citizens?", "obeying laws", ["skipping school", "littering", "breaking rules"], "Rights come with responsibilities."],
  ["Which is a right of citizens?", "freedom of speech", ["breaking laws", "taking others' things", "ignoring court rules"], "It is in both constitutions."],
  ["Tribal governments in Michigan…", "make decisions for their own nations", ["are part of city councils", "do not exist", "are run by the governor"], "Michigan has 12 federally recognized Tribes."],
  ["Who runs a Michigan city, the state or a local government?", "a local government", ["the President", "a Tribal court", "a foreign country"], "Cities and townships have their own leaders."],
  ["A state court helps people…", "settle disagreements under the law", ["build roads", "make new laws", "choose a governor"], "Judges listen to both sides."],
  ["One purpose of government is to…", "keep people safe", ["sell cars", "pick everyone's job", "make all the food"], "State police are one example."],
  ["Who signs or vetoes bills passed by Michigan's Legislature?", "the governor", ["the mayor", "the President", "a judge"], "A veto means saying no.", true],
  ["Why does Michigan have three branches of government?", "so no one branch has too much power", ["so laws are never made", "so there are more holidays", "to confuse people"], "Each branch checks the others.", true],
  ["A state service paid for with gas taxes is…", "fixing state roads", ["buying toys", "running a movie theater", "making cereal"], "Drivers help pay for roads.", true],
  ["Michigan's state government and Tribal governments both…", "provide services to their people", ["are part of Canada", "make laws for other states", "choose the President"], "Each is a government.", true],
  ["How do Michigan's citizens choose their state lawmakers?", "by voting in elections", ["by a coin toss", "the President picks them", "by a race"], "Adults 18 and older can vote.", true],
  ["How old must you be to vote in Michigan?", "18", ["10", "16", "65"], "It is the same in every state.", true],
  ["Which is a public issue in Michigan that people might disagree about?", "how to keep the Great Lakes clean", ["what color your socks are", "your favorite song", "your lunch"], "A public issue affects many people.", true],
  ["Michigan has had more than one constitution. The one used today was written in…", "1963", ["1776", "1837", "2020"], "It replaced older ones.", true],
];

const EVENTS: readonly Dated[] = [
  ["Father Marquette founds a mission at Sault Ste. Marie", 1668],
  ["Cadillac founds Detroit as a French fort", 1701],
  ["Great Britain takes control of Michigan after the French and Indian War", 1763],
  ["The Northwest Ordinance sets up the Northwest Territory", 1787],
  ["The British leave Detroit and the American flag flies there", 1796],
  ["Michigan Territory is created", 1805],
  ["The Erie Canal opens and brings settlers west", 1825],
  ["The Toledo War between Michigan and Ohio begins", 1835],
  ["Michigan becomes the 26th state", 1837],
  ["Lansing becomes Michigan's capital", 1847],
];

const TIMELINE_ITEMS: Q[] = [
  ["Which happened first, the founding of Detroit or Michigan statehood?", "the founding of Detroit", ["Michigan statehood", "they happened the same year"], "Detroit was founded in 1701."],
  ["How many years after Detroit was founded did Michigan become a state?", "136", ["36", "100"], "1837 − 1701."],
  ["The Erie Canal opened in 1825. Which century is that?", "the 1800s", ["the 1700s", "the 1900s"], "The 1800s are the 19th century."],
  ["Michigan became a state in 1837. What happened right before, in 1835?", "the Toledo War began", ["Detroit was founded", "the Erie Canal closed"], "The quarrel with Ohio came first.", true],
];

const PARK_VISITS: Visual = {
  type: "bars",
  title: "State park visits (thousands)",
  bars: [
    { label: "Sleeping Bear", value: 18 },
    { label: "Tahquamenon", value: 12 },
    { label: "Porcupine", value: 7 },
  ],
};

const BRIDGE_REPAIR: Visual = {
  type: "table",
  title: "Bridge repair votes (made-up)",
  headers: ["Choice", "Votes"],
  rows: [
    ["Fix old bridges first", 62],
    ["Build a new highway", 28],
    ["Do nothing this year", 10],
  ],
};

const FISHING_LIMITS: Visual = {
  type: "bars",
  title: "Fish kept per trip (limit = 5)",
  bars: [
    { label: "Boat A", value: 5 },
    { label: "Boat B", value: 3 },
    { label: "Boat C", value: 7 },
  ],
};

const LIBRARY_HOURS: Visual = {
  type: "table",
  title: "Library evening hours (made-up)",
  headers: ["Day", "Open until"],
  rows: [
    ["Monday", "6 pm"],
    ["Wednesday", "8 pm"],
    ["Saturday", "4 pm"],
  ],
};

const LAKE_CLEANUP: Visual = {
  type: "bars",
  title: "Beach cleanup bags collected",
  bars: [
    { label: "Lake Michigan", value: 40 },
    { label: "Lake Huron", value: 25 },
    { label: "Lake Erie", value: 15 },
  ],
};

const ROAD_TAX: Visual = {
  type: "table",
  title: "How people would pay for roads (made-up)",
  headers: ["Idea", "Support (%)"],
  rows: [
    ["Higher gas tax", 35],
    ["Toll bridges", 40],
    ["Cut other spending", 25],
  ],
};

const PUBLIC_ISSUES: Q[] = [
  ["A public issue in Michigan is a problem that…", "affects many people in the community or state", ["only one family", "is a secret homework question", "never needs a decision"], "Traffic, parks and lakes are examples."],
  ["Which is a public issue many Michiganders discuss?", "how to keep the Great Lakes clean", ["your favorite sock color", "what you ate for lunch", "your pet's name"], "A public issue touches many people."],
  ["Deciding whether to repair the Mackinac Bridge or other aging bridges is a…", "public issue about roads and safety", ["private family chore", "sports score", "weather forecast"], "Bridges serve many travelers."],
  ["A town arguing about longer library evening hours is debating a…", "public issue about community services", ["personal bedtime", "private diary", "secret password"], "Libraries serve the public."],
  ["Fishing limits on Great Lakes fish are a public issue because they…", "affect fish stocks and many fishers", ["only affect one boat forever", "are never about rules", "only change the weather"], "Limits try to protect a shared resource."],
  ["State parks along Lake Michigan raise a public issue when people disagree about…", "how much land to keep for parks versus other uses", ["one person's picnic menu", "a private birthday party", "a single bike color"], "Parks and development both matter to many people."],
  ["Which is NOT a public issue?", "what color socks you wear today", ["how to fund road repairs", "whether to expand a library", "Great Lakes water quality"], "Personal choices that affect only you are not public issues."],
  ["Citizens learn about a public issue by…", "reading facts, charts and different viewpoints", ["guessing only", "ignoring all news", "never asking questions"], "Good decisions need information."],
  [
    "Which park had the most visits in this made-up chart?",
    "Sleeping Bear",
    ["Tahquamenon", "Porcupine", "they are tied"],
    "Find the tallest bar.",
    ,
    PARK_VISITS,
  ],
  [
    "According to the made-up vote table, which choice got the most votes?",
    "Fix old bridges first",
    ["Build a new highway", "Do nothing this year", "they tied"],
    "Compare the numbers in the Votes column.",
    ,
    BRIDGE_REPAIR,
  ],
  [
    "The fishing limit is 5 fish. Which boat kept more than the limit?",
    "Boat C",
    ["Boat A", "Boat B", "none of them"],
    "Compare each bar to 5.",
    ,
    FISHING_LIMITS,
  ],
  [
    "On which day does this library stay open latest?",
    "Wednesday",
    ["Monday", "Saturday", "they are the same"],
    "Compare the closing times.",
    ,
    LIBRARY_HOURS,
  ],
  [
    "Which lake's beaches collected the fewest cleanup bags?",
    "Lake Erie",
    ["Lake Michigan", "Lake Huron", "they tied"],
    "Find the shortest bar.",
    ,
    LAKE_CLEANUP,
  ],
  [
    "In the made-up table, which idea for paying for roads had the least support?",
    "Cut other spending",
    ["Higher gas tax", "Toll bridges", "they tied at 40%"],
    "Find the smallest percentage.",
    ,
    ROAD_TAX,
  ],
  ["People can disagree on a public issue and still…", "share democratic values like fairness and the common good", ["never talk again", "break every law", "stop being citizens"], "Values can lead to different resolutions."],
  ["One reason people differ on Great Lakes cleanup is that some value…", "jobs and industry costs, while others value cleaner water first", ["only sock colors", "never reading charts", "hiding all facts"], "Democratic values can conflict in real choices."],
  ["A resolution to a public policy issue is…", "a plan for what government or the community should do", ["a bedtime story", "a sports trophy", "a secret password"], "Resolutions propose how to handle the issue.", true],
  ["Why might two fair people disagree about fishing limits?", "one values more fish for families now; another values protecting fish for the future", ["charts are never useful", "public issues never matter", "only one person can care"], "Both care about the common good in different ways.", true],
  ["Using a bar graph about park visits helps citizens…", "compare data before they choose a resolution", ["ignore all numbers", "guess without evidence", "hide the issue"], "Graphic data supports analysis.", true],
  ["A town meeting about library hours lets people…", "share different resolutions and listen to others", ["ban all opinions", "skip the facts", "make the issue private"], "Public discourse includes many voices.", true],
  ["If a chart shows most voters want bridge repairs first, a fair next step is to…", "weigh that evidence along with cost and safety facts", ["throw the chart away", "never repair anything", "ignore safety"], "Data informs, but leaders still weigh values and facts.", true],
  ["Common good means…", "what helps the community as a whole", ["only what helps one friend", "never sharing resources", "keeping parks closed forever"], "Public issues often ask what helps everyone.", true],
  ["Why is funding state parks a public issue?", "taxes and park access affect many Michiganders", ["only one camper ever visits", "parks have no rules", "parks never need money"], "Shared places need shared decisions.", true],
  ["When people disagree about a toll on a bridge, they may both value…", "fairness, but differ on who should pay", ["never using bridges", "hiding the vote totals", "ending all travel"], "Same value, different resolution.", true],
];

export const SOCIAL_3: Unit[] = [
  bankUnit({
    id: "mi-g3-michigan-land",
    title: "Michigan's Land & Lakes",
    emoji: "🗺️",
    blurb: "Peninsulas, Great Lakes and regions",
    parentNote: "Michigan's land and water: the Upper and Lower Peninsulas, the four Great Lakes that touch the state, its neighbors, its regions, its natural resources, and how people have used and changed the land.",
    standards: ["3-G1.0.1; 3-G1.0.2; 3-G1.0.3; 3-G2.0.1; 3-G2.0.2; 3-G5.0.1; 3-G5.0.2", "Michigan's location, physical and human characteristics, regions and natural resources, and how people adapt to and change its environment"],
    items: LAND,
  }),
  bankUnit({
    id: "mi-g3-first-peoples",
    title: "Michigan's First Peoples",
    emoji: "🛶",
    blurb: "The Anishinaabek, long ago and today",
    parentNote: "The Anishinaabek (the Ojibwe, Odawa and Potawatomi) and other Indigenous Peoples who live in Michigan: how they used the land and waters long ago, how they met European traders and settlers, and Michigan's 12 federally recognized Tribes today. Kept light and in the present tense.",
    standards: ["3-H3.0.5; 3-H3.0.6; 3-G4.0.4", "how Indigenous Peoples and newcomers used the environment, how they interacted, and Indigenous Peoples living in Michigan today"],
    items: PEOPLES,
  }),
  bankUnit({
    id: "mi-g3-early-michigan",
    title: "Early Michigan",
    emoji: "🏰",
    blurb: "Fur traders, forts and the road to statehood",
    parentNote: "Early Michigan history from the French fur trade and the founding of Detroit to British and then American rule, the Northwest Territory, the Erie Canal, the Toledo War and statehood in 1837, and how historians use sources to learn about it.",
    standards: ["3-H3.0.1; 3-H3.0.2; 3-H3.0.3; 3-H3.0.7; 3-H3.0.8; 3-H3.0.9", "asking historical questions, using sources, and how early Michigan grew and became a state"],
    items: EARLY,
  }),
  timelineUnit({
    id: "mi-g3-michigan-timeline",
    title: "Early Michigan Timeline",
    emoji: "📜",
    blurb: "Put early Michigan's big moments in order",
    parentNote: "Ordering events in early Michigan history from 1668 to 1847, reading years and centuries, and working out how long ago things happened.",
    standards: ["3-H3.0.10; 3-H3.0.3", "creating a timeline of early Michigan history and describing causes and effects"],
    events: EVENTS,
    items: TIMELINE_ITEMS,
  }),
  bankUnit({
    id: "mi-g3-michigan-economy",
    title: "Working in Michigan",
    emoji: "🚗",
    blurb: "Cars, cherries, forests and tourism",
    parentNote: "Michigan's economy: its cars, farms, forests and tourism, natural, human and capital resources, scarcity and opportunity cost, entrepreneurs, specialization and trade with other places.",
    standards: ["3-E1.0.1; 3-E1.0.2; 3-E1.0.3; 3-E1.0.4; 3-E1.0.5; 3-E2.0.1; 3-E3.0.1; 3-G4.0.1", "economic activity in Michigan, how location and resources shaped it, entrepreneurs, specialization and trade"],
    items: ECONOMY,
  }),
  bankUnit({
    id: "mi-g3-michigan-government",
    title: "Governing Michigan",
    emoji: "🏛️",
    blurb: "The governor, Legislature and courts in Lansing",
    parentNote: "How Michigan's state government works: the three branches in Lansing, the Michigan Constitution, representative government, state services and taxes, Tribal, state and local governments, and the rights and responsibilities of citizens.",
    standards: ["3-C1.0.1; 3-C2.0.1; 3-C3.0.1; 3-C3.0.2; 3-C3.0.3; 3-C3.0.4; 3-C3.0.5; 3-C5.0.1", "the purposes, structure and services of Michigan's state government, Tribal, state and local governments, and citizenship"],
    items: GOVERNMENT,
  }),
  bankUnit({
    id: "mi-g3-public-issues",
    title: "Michigan Public Issues",
    emoji: "🗣️",
    blurb: "Issues that affect many Michiganders",
    parentNote: "Identifying public issues in Michigan (Great Lakes, roads and bridges, parks, fishing limits, libraries), reading simple charts about them, and seeing how democratic values lead people to different resolutions. Practice only: children do not write scored position paragraphs here.",
    standards: [
      "3-P3.1.1; 3-P3.1.2; 3-P3.1.3",
      "identifying public issues in Michigan, using graphic data to analyze them, and how conflicts over democratic values lead people to differ on resolutions",
    ],
    items: PUBLIC_ISSUES,
  }),
];
