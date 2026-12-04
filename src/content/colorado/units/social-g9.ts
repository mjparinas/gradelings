import type { Unit } from "../../types";
import { SOCIAL_9 as MAINE_9 } from "../../maine/units/social-g9";
import { bankUnit, type Q } from "../own";
import { copyOf, from } from "./kit";

// Colorado Grade 9 social studies, civics: how Colorado governs itself under the 1876 constitution next to the federal
// and tribal governments (HS.C.1 to HS.C.3), plus copies of Maine's United States government, personal finance and
// economics units without their Maine items, with Colorado items added (HS.C.2, HS.PF.1 to HS.PF.5, HS.E.1 to HS.E.4).
// Two bounded high-school pilots add United States history since Reconstruction (HS.H.2.a, HS.H.2.b, HS.H.1.b) and
// people and places geography (HS.G.1.a, HS.G.2.b, HS.G.2.c).

const GOVERNING: Q[] = [
  ["Colorado's constitution was adopted in…", "1876", ["1970", "1912"], "It is still in force, with many amendments."],
  ["The Colorado Constitution's second article is its…", "Bill of Rights", ["tax code", "list of counties"], "Like the US Constitution, it protects individual rights."],
  ["Which statewide officers do Colorado voters elect besides the governor and lieutenant governor?", "the attorney general, secretary of state and treasurer", ["the chief justice and sheriff", "the mayor and city clerk"], "Five executive officers are elected statewide."],
  ["The governor and lieutenant governor of Colorado are elected…", "together on one ticket", ["in different years", "by the General Assembly"], "They run as a team, like the President and Vice President."],
  ["A Colorado governor may serve…", "two four-year terms in a row", ["one six-year term", "unlimited two-year terms"], "Term limits apply to statewide offices."],
  ["Colorado's secretary of state oversees…", "elections and business filings", ["the state courts", "the state police"], "The office also keeps official records."],
  ["How many members serve in the Colorado General Assembly?", "100", ["177", "435"], "35 senators and 65 representatives."],
  ["Colorado state senators serve terms of…", "four years", ["two years", "six years"], "Representatives serve two-year terms."],
  ["Colorado legislators are limited to…", "eight years in a row in each house", ["one term", "no limit at all"], "Voters added term limits in 1990."],
  ["The regular session of the General Assembly lasts at most…", "120 days", ["30 days", "a full year"], "It begins in January."],
  ["To override a governor's veto, the General Assembly needs…", "a two-thirds vote in each house", ["a simple majority in one house", "the Supreme Court's approval"], "Overrides are hard on purpose."],
  ["A line-item veto lets the Colorado governor…", "reject single items in a spending bill", ["write a new law alone", "cancel an election"], "It applies to appropriation bills."],
  ["How many justices sit on the Colorado Supreme Court?", "7", ["9", "5"], "It is the state's highest court."],
  ["Colorado Supreme Court justices are first chosen by…", "the governor from a list made by a nominating commission", ["voters in a party primary", "the US President"], "Then they face retention elections."],
  ["In a judicial retention election, voters decide…", "whether a judge stays in office", ["who runs for governor", "how much tax to pay"], "Judges do not run against an opponent."],
  ["Colorado citizens can put a new law or constitutional amendment on the ballot by…", "gathering enough petition signatures", ["writing to the governor", "asking a judge"], "This is the initiative."],
  ["Since 2016, a citizen-proposed amendment to the Colorado Constitution needs…", "55 percent of the vote", ["a simple majority", "the governor's signature"], "Voters raised the bar in Amendment 71."],
  ["The Taxpayer's Bill of Rights (TABOR) requires…", "voter approval for new state and local taxes", ["no taxes at all", "the President's approval of state taxes"], "It also limits how fast state revenue can grow."],
  ["Colorado voters can remove an elected official before the term ends by…", "a recall election", ["an executive order", "a court summons"], "It starts with a petition."],
  ["Home rule lets Colorado cities…", "write their own charters and local laws", ["ignore the US Constitution", "print their own money"], "Denver is a home rule city and county."],
  ["How many electoral votes does Colorado have in presidential elections?", "10", ["8", "2"], "8 House seats plus 2 senators."],
  ["Every registered voter in Colorado…", "is mailed a ballot", ["must vote in person only", "votes only every 10 years"], "Voters can also vote in person."],
  ["In Colorado, a 17-year-old may vote in a primary if they will…", "be 18 by the general election", ["turn 17 that day", "pass a test"], "Pre-registration starts at 16."],
  ["The Southern Ute Indian Tribe and the Ute Mountain Ute Tribe…", "are sovereign nations that work with Colorado government to government", ["are Colorado counties", "are run by the governor"], "Each has its own constitution and council."],
  ["Which power belongs to the federal government, not to Colorado?", "coining money", ["setting up school districts", "issuing driver's licenses"], "The US Constitution gives Congress that power."],
  ["Colorado's Sunshine Law requires public bodies to…", "hold their meetings in public with notice", ["meet in secret", "never vote"], "Citizens can watch local boards decide.", true],
  ["In 2013, two Colorado state senators lost their seats in…", "recall elections", ["impeachment trials", "a Supreme Court case"], "Voters used their recall power.", true],
  ["Why do some people say TABOR makes it harder to fund schools and roads?", "taxes and revenue can't grow without a vote", ["it bans all spending", "it ended state government"], "Supporters say it protects taxpayers; balance both views.", true],
  ["Which is a civic responsibility rather than a legal duty?", "voting in elections", ["paying taxes", "serving on a jury when summoned"], "Voting is voluntary but vital.", true],
  ["Why might a citizen go to a county commissioners' meeting?", "to speak about a local decision before it is made", ["to vote for President", "to change the US Constitution"], "Local government is closest to the people.", true],
];

const NATION_EXTRA: Q[] = [
  ["How many representatives does Colorado send to the US House?", "8", ["10", "2"], "Seats are divided by population after each census."],
  ["Neil Gorsuch, a US Supreme Court justice since 2017, was born in…", "Denver", ["Atlanta", "Boston"], "He also served on a federal appeals court in Denver."],
  ["Byron White, who served on the US Supreme Court from 1962 to 1993, grew up in…", "Colorado", ["Texas", "Maine"], "He was from Wellington."],
];

const FINANCE_EXTRA: Q[] = [
  ["Colorado's minimum wage goes up each year with…", "inflation", ["the price of gold", "the number of tourists"], "Voters tied it to the cost of living."],
  ["Colorado's 529 college savings program is called…", "CollegeInvest", ["Fast Lane", "Gold Coast"], "Money in a 529 plan grows for education.", true],
  ["Students who can't use the federal FAFSA may apply for Colorado aid with the…", "CASFA", ["W-2", "1040"], "The Colorado Application for State Financial Aid.", true],
];

const ECONOMICS_EXTRA: Q[] = [
  ["A drought on Colorado's wheat farms would most likely…", "raise the price of wheat", ["lower the price of wheat", "end demand for wheat"], "Supply falls, so the price tends to rise."],
  ["Seven states share the Colorado River's water under a 1922 compact. This is an example of…", "dividing a scarce resource", ["unlimited supply", "a command economy"], "Scarcity forces choices."],
  ["Colorado ranchers sell beef to other countries. That shows…", "economic interdependence", ["self-sufficiency", "a command economy"], "Countries rely on each other for goods.", true],
];

const US_SINCE_RECONSTRUCTION: Q[] = [
  ["The 13th Amendment…", "abolished slavery", ["gave women the vote", "created income tax"], "It was ratified in 1865."],
  ["The 14th Amendment promised…", "citizenship and equal protection of the laws", ["the right to bear arms", "an end to Prohibition"], "It was ratified in 1868."],
  ["The 15th Amendment said the right to vote could not be denied because of…", "race", ["age", "income"], "It was ratified in 1870."],
  ["Jim Crow laws…", "enforced racial segregation in the South", ["ended slavery", "gave land to freed people"], "They limited rights long after Reconstruction."],
  ["Literacy tests and poll taxes were used mainly to…", "keep many Black citizens from voting", ["raise money for schools only", "test new immigrants' English"], "They were voting barriers after Reconstruction."],
  ["Muckrakers of the Progressive Era were…", "journalists who exposed corruption and social problems", ["soldiers in World War I", "railroad builders"], "Their writing pushed reform."],
  ["A main goal of Progressive Era reforms was to…", "curb the power of big business and clean up government", ["end all taxes", "close public schools"], "Voters backed new rules and agencies."],
  ["The Great Migration was…", "the move of millions of African Americans from the South to Northern and Western cities", ["Europeans leaving for Africa", "farmers moving only to Canada"], "It reshaped cities in the 20th century."],
  ["Franklin Roosevelt's New Deal was a set of programs meant to…", "fight the Great Depression", ["win the Mexican-American War", "build the first railroads"], "It expanded the federal government's role."],
  ["Social Security, created in 1935, provides…", "retirement and disability benefits funded by payroll taxes", ["free land in the West", "a seat in Congress"], "It is still a major New Deal program."],
  ["During World War II, Japanese Americans from the West Coast were incarcerated at Amache in…", "southeastern Colorado", ["northern Maine", "coastal Florida"], "Amache was one of ten War Relocation Authority camps."],
  ["Incarceration at Amache meant Japanese Americans were…", "imprisoned without a criminal trial", ["elected to Congress", "sent as diplomats to Japan"], "Families lost homes, farms and businesses."],
  ["The Double V Campaign called for…", "victory over fascism abroad and over racism at home", ["two votes for every citizen", "victory in two sports"], "Black Americans pressed for rights while serving in World War II."],
  ["Brown v. Board of Education (1954) ruled that…", "segregated public schools are unconstitutional", ["states may ban all public schools", "only colleges may be segregated"], "It overturned \"separate but equal\" in education."],
  ["The Voting Rights Act of 1965…", "banned literacy tests and other barriers to voting", ["ended the New Deal", "closed the Supreme Court"], "Federal oversight helped enforce the 15th Amendment."],
  ["Keyes v. School District No. 1 (Denver) was about…", "school segregation outside the South", ["closing Denver's airport", "tax rates on gold mines"], "The Supreme Court addressed Denver's schools in 1973."],
  ["After World War II, many families left city centers for new housing outside them. That process is…", "suburbanization", ["the Columbian Exchange", "Reconstruction"], "Highways and housing loans sped it up."],
  ["A primary source is…", "a document or object from the time being studied", ["a textbook written decades later", "a made-up story with no evidence"], "Letters, photos and laws from the period count."],
  ["A secondary source is…", "an account written later that interprets the past", ["a diary from the day of an event", "the original Constitution"], "Historians' books are usually secondary."],
  ["Why do historians compare Army reports with Cheyenne and Arapaho accounts of Sand Creek?", "the sources tell very different stories", ["they are identical", "only one source exists"], "Weigh each source's point of view."],
  ["Which change shows continuity in the struggle for voting rights?", "barriers after Reconstruction and later federal protections in the Voting Rights Act", ["the invention of the telephone", "Colorado becoming a territory"], "Rights expanded and were limited again over time.", true],
  ["A cause of the Great Migration was…", "violence and limited opportunity under Jim Crow in the South", ["the end of all Northern factories", "a ban on living in cities"], "Pull factors included jobs in Northern industry.", true],
  ["How did the New Deal change the role of the federal government?", "it took a larger role in relief, recovery and reform", ["it ended all state governments", "it banned Social Security"], "Programs like Social Security lasted for generations.", true],
  ["Amache shows that wartime fear can lead to…", "the violation of civil liberties for a whole group", ["more rights for every citizen", "an end to all military service"], "Japanese Americans were incarcerated without due process.", true],
  ["Brown and Keyes both dealt with…", "unequal schooling tied to race", ["water rights on the Colorado River", "term limits for governors"], "Courts shaped how schools were organized.", true],
  ["Suburbanization after 1945 often meant…", "growth on the urban fringe and changes in who lived in city centers", ["everyone moving back onto farms", "the end of highways"], "Patterns of settlement and opportunity shifted.", true],
  ["Which pairing is cause and effect?", "New Deal programs → a larger federal role in the economy", ["Jim Crow → the Louisiana Purchase", "Amache → the 13th Amendment"], "Match events with what they produced.", true],
  ["Reading a 1940s camp newspaper next to a later history of Amache helps you…", "compare a primary voice with a later interpretation", ["skip all evidence", "prove sources never disagree"], "Primary and secondary sources answer different questions.", true],
];

const PEOPLE_AND_PLACES: Q[] = [
  ["A thematic map is designed mainly to…", "show a topic such as population or rainfall", ["list every street name in a city", "replace the need for a title"], "It highlights one theme across space."],
  ["GIS (Geographic Information Systems) helps people…", "layer and analyze spatial data on computers", ["print money", "write state constitutions"], "Maps, census counts and satellite images can be combined."],
  ["Latitude lines measure…", "distance north or south of the Equator", ["height above sea level only", "time zones east of Greenwich"], "The Equator is 0° latitude."],
  ["Most of Colorado's people live along the…", "Front Range", ["floor of the Grand Canyon", "Pacific coast"], "Cities such as Denver, Colorado Springs and Fort Collins sit there."],
  ["A pull factor is something that…", "draws people toward a new place", ["forces people to leave home", "erases a map legend"], "Jobs and family can be pull factors."],
  ["A push factor is something that…", "drives people away from a place", ["only appears on thematic maps", "raises latitude"], "Drought and job loss can push people to move."],
  ["The Dust Bowl of the 1930s pushed many families to leave…", "the southern Great Plains", ["Hawaii", "downtown Boston"], "Drought and ruined farms drove migration."],
  ["As a spatial story, the Great Migration shows…", "people moving from Southern rural areas to Northern and Western cities", ["rivers flowing uphill", "continents drifting apart"], "Maps of origin and destination make the pattern clear."],
  ["Urbanization means…", "a growing share of people living in cities", ["only farming for a living", "closing every highway"], "Towns and cities expand as people arrive."],
  ["Suburban sprawl describes…", "low-density growth spreading outward from a city", ["taller buildings only in downtown", "the end of all commuting"], "It changes land use and travel patterns."],
  ["The Continental Divide in Colorado separates…", "rivers that flow to the Pacific from those that flow to the Atlantic and Gulf", ["north from south forever", "every county seat"], "Snowmelt goes to different oceans."],
  ["Colorado water tunnels under the Divide move water…", "from the wetter West Slope toward Front Range cities and farms", ["only into Mexico", "into outer space"], "People reshape where water goes."],
  ["The 1922 Colorado River Compact…", "divides Colorado River water among several states", ["bans all farming in the West", "creates a new ocean"], "Scarcity forces agreements."],
  ["On a choropleth map, the legend tells you…", "what each shade or color stands for", ["who drew the compass rose", "the exact street address of every house"], "Without a legend, the shades are unclear."],
  ["Satellite images are useful to geographers because they…", "show land cover and change from above", ["replace the need to study history", "list every law in a state"], "They are one kind of geographic representation."],
  ["Interstate 70 across Colorado is an example of a…", "transportation corridor that links mountain and plains places", ["latitude line at the Equator", "tribal constitution"], "Corridors shape settlement and trade."],
  ["Long-term drought can influence migration by…", "pushing people to leave places with failing farms or water shortages", ["raising latitude", "ending all maps"], "Climate and settlement are linked."],
  ["Cultural diffusion is…", "the spread of ideas, technologies or practices from place to place", ["the melting of all glaciers overnight", "a type of compass"], "Migration and trade often carry culture with them."],
  ["Which tool would best show how Front Range population density differs by county?", "a choropleth map", ["a recipe book", "a single street photo with no scale"], "Shaded areas can show rates or totals.", true],
  ["Building a tunnel to move water across the Divide is a human–environment trade-off because…", "it helps thirsty cities but changes natural river flows", ["it has no effects on land or water", "it only changes the alphabet"], "Benefits and costs fall unevenly.", true],
  ["A map claim that \"everyone lives in the mountains\" fails for Colorado because…", "most people cluster along the Front Range, not across every peak", ["Colorado has no mountains", "maps never show population"], "Check claims against spatial data.", true],
  ["Why might a GIS layer of highways sit on top of a layer of cities?", "to see how transportation links settlements", ["to erase the cities", "to change the state's constitution"], "Layers reveal relationships.", true],
  ["Dust Bowl migrants and Great Migration movers both show…", "how push and pull factors reshape where people live", ["that no one ever leaves home", "that maps are useless"], "Different causes, similar spatial outcomes.", true],
  ["Suburban sprawl along the Front Range can create…", "longer commutes and pressure on open land and water", ["more ocean coastline", "a second Equator"], "Growth patterns have costs.", true],
  ["Using a satellite image next to a 1950s highway map of the I-70 corridor helps you…", "see how land use and connections changed over time", ["prove satellites invent laws", "measure latitude with a ruler only"], "Different representations answer different questions.", true],
  ["When culture spreads along a corridor like I-70, geographers call that pattern…", "diffusion along a transportation route", ["the end of latitude", "a judicial veto"], "Ideas often follow roads and rails.", true],
];

const MAINE = (id: string) => from(MAINE_9, id);

export const SOCIAL_9: Unit[] = [
  bankUnit({
    id: "co-g9-governing-colorado",
    title: "Governing Colorado",
    emoji: "🗳️",
    blurb: "The 1876 constitution, the governor and local government",
    parentNote: "How Colorado governs itself within the federal system: the 1876 constitution and its Bill of Rights, the elected executive officers, the General Assembly, term limits and vetoes, the courts and retention elections, initiatives, TABOR and recall, home rule, the Ute tribes as sovereign nations, and voting in Colorado.",
    standards: ["HS.C.1.b; HS.C.1.e; HS.C.2.b; HS.C.2.c; HS.C.2.e; HS.C.2.g; HS.C.2.j; HS.C.3.a; HS.C.3.c", "civic participation, the structure of local, state and national government, amending and the founding documents of Colorado, the courts, tribal governments, and elections"],
    items: GOVERNING,
  }),
  copyOf(
    MAINE("me-g9-us-government"),
    {
      id: "co-g9-us-government",
      title: "How the Nation Governs",
      emoji: "🏛️",
      blurb: "Congress, the President, the courts and your rights",
      parentNote: "The United States government: the three articles that set up Congress, the presidency and the courts, terms and powers, checks and balances, the Bill of Rights and later amendments, landmark cases, and how the US system compares with a parliamentary one.",
      standards: ["HS.C.2.a; HS.C.2.d; HS.C.2.f; HS.C.2.i; HS.C.3.d", "the origins and principles of government, the powers and limits of the branches of government, and the rights in the Constitution, the Bill of Rights and landmark cases"],
    },
    NATION_EXTRA,
  ),
  copyOf(
    MAINE("me-g9-personal-finance"),
    {
      id: "co-g9-personal-finance",
      title: "Money Smarts",
      emoji: "💳",
      blurb: "Pay, interest, credit and risk",
      parentNote: "Personal finance: gross and net pay, simple and compound interest, the Rule of 72, discounts, credit cards and credit scores, budgets and emergency funds, banks and credit unions, insurance, and spreading risk across investments.",
      standards: ["HS.PF.2.a; HS.PF.2.e; HS.PF.3.a; HS.PF.3.c; HS.PF.3.d; HS.PF.3.f; HS.PF.4.a; HS.PF.5.a; HS.PF.5.c", "earning income, paying for college, saving and investing, managing credit, and protecting against risk"],
    },
    FINANCE_EXTRA,
  ),
  copyOf(
    MAINE("me-g9-economics"),
    {
      id: "co-g9-economics",
      title: "Markets & the Economy",
      emoji: "📈",
      blurb: "Supply, demand and economic indicators",
      parentNote: "Economics: supply and demand, shortages and surpluses, GDP, inflation and unemployment, the Federal Reserve and fiscal policy, specialization, comparative advantage and trade, and economic systems, with examples from Colorado.",
      standards: ["HS.E.1.a; HS.E.2.a; HS.E.2.b; HS.E.3.a; HS.E.3.b; HS.E.4.a; HS.E.4.c", "scarcity, economic systems, markets and prices, economic indicators and policy, and trade between nations"],
    },
    ECONOMICS_EXTRA,
  ),
  bankUnit({
    id: "co-g9-us-since-reconstruction",
    title: "US since Reconstruction",
    emoji: "📜",
    blurb: "Rights, reform and change since the 1870s",
    parentNote:
      "A high-school history pilot from Reconstruction to recent decades: the Reconstruction amendments, Jim Crow and voting barriers, Progressive reformers, the Great Migration, the New Deal and Social Security, Amache, the Double V Campaign, Brown v. Board, the Voting Rights Act, Keyes v. Denver, suburbanization, and weighing primary and secondary sources.",
    standards: [
      "HS.H.2.a; HS.H.2.b; HS.H.1.b",
      "continuity and change and cause and effect in United States history since Reconstruction, and analyzing primary and secondary sources",
    ],
    items: US_SINCE_RECONSTRUCTION,
  }),
  bankUnit({
    id: "co-g9-people-and-places",
    title: "People & Places",
    emoji: "🗺️",
    blurb: "Maps, migration and Colorado's geography",
    parentNote:
      "A high-school geography pilot: thematic maps and GIS, latitude, Front Range settlement, push and pull factors, the Dust Bowl and Great Migration as spatial stories, urbanization and sprawl, the Continental Divide and water tunnels, the Colorado River Compact, choropleth legends, satellite images, the I-70 corridor, climate and migration, and cultural diffusion.",
    standards: [
      "HS.G.1.a; HS.G.2.b; HS.G.2.c",
      "geographic tools and spatial patterns, migration and population distribution, and settlement and diffusion of human activities",
    ],
    items: PEOPLE_AND_PLACES,
  }),
];
