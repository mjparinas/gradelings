import type { Unit } from "../../types";
import { SOCIAL_9 as MAINE_9 } from "../../maine/units/social-g9";
import { bankUnit, type Q } from "../own";
import { copyOf, from } from "./kit";

// New Jersey Grade 9 social studies, civics: how New Jersey governs itself under its three constitutions, and how its
// 1947 constitution, courts and laws worked to end segregation (6.1.12.CivicsPI.2.a, 6.1.12.CivicsPI.13.a,
// 6.1.12.CivicsPI.14.a, 6.1.12.CivicsDP.13.a), a New Jersey industrialization and labor pilot after Reconstruction
// (6.1.12.HistoryCC.6.a, including the Paterson Silk Strike), plus copies of Maine's United States government, personal
// finance and economics units without their Maine items, with New Jersey items added (6.1.12.CivicsPR.2.a and
// CivicsPI.14.b and 14.c; 9.1.12; 6.1.12.EconNE.9).

const GOVERNING: Q[] = [
  ["New Jersey has had how many state constitutions?", "three", ["one", "seven"], "They were adopted in 1776, 1844 and 1947."],
  ["Under New Jersey's 1776 constitution, the governor was chosen by…", "the legislature", ["the voters directly", "the king"], "The 1844 constitution let voters elect the governor."],
  ["Under the 1776 constitution, some women and free Black men could vote because it allowed…", "all inhabitants who owned enough property", ["only white men", "only soldiers"], "A law ended this in 1807."],
  ["New Jersey's current constitution was adopted in…", "1947", ["1776", "1970"], "Voters approved it after a convention in New Brunswick."],
  ["The 1947 constitution made New Jersey's governor stronger by…", "giving a four-year term and broad appointment powers", ["removing the veto", "ending elections"], "Earlier governors had shorter terms."],
  ["New Jersey voters elect only two statewide executive officials:", "the governor and lieutenant governor", ["the governor and attorney general", "six officers"], "The governor appoints the attorney general and secretary of state."],
  ["A New Jersey governor may serve…", "two terms in a row", ["unlimited terms in a row", "one term only for life"], "After a break, a governor may run again."],
  ["The office of lieutenant governor was first filled in…", "2010", ["1776", "1947"], "Voters approved creating it in 2005."],
  ["How many legislative districts does New Jersey have?", "40", ["21", "100"], "Each elects one senator and two Assembly members."],
  ["Members of the General Assembly serve terms of…", "two years", ["six years", "life"], "Senators usually serve four years."],
  ["To override a governor's veto, the Legislature needs…", "a two-thirds vote of each house", ["a simple majority of one house", "a court's approval"], "This is a check on the executive."],
  ["A line-item veto lets the governor…", "cut single spending items from the budget", ["write a new law alone", "cancel an election"], "Many governors have this power."],
  ["A conditional veto lets the governor…", "return a bill with changes that would earn a signature", ["fire a lawmaker", "change the constitution alone"], "The Legislature may accept the changes."],
  ["New Jersey Supreme Court justices are…", "appointed by the governor with the Senate's consent", ["elected by voters", "chosen by the US President"], "After seven years, a justice may be given tenure until age 70."],
  ["The 1947 constitution was one of the first state constitutions to ban…", "segregation in public schools", ["all taxes", "elections for governor"], "It also banned segregation in the state militia."],
  ["In the 1944 case Hedgepeth and Williams v. Trenton Board of Education, the court ruled that…", "a school could not turn away Black students because of race", ["segregated schools were fair", "only Trenton had schools"], "It came ten years before Brown v. Board of Education."],
  ["New Jersey's Law Against Discrimination, first passed in 1945, bans discrimination in…", "jobs, housing and public places", ["only sports", "nothing at all"], "A state division enforces it."],
  ["In the Abbott v. Burke cases, New Jersey's Supreme Court required more state aid for…", "schools in poorer urban districts", ["private schools only", "colleges in other states"], "The constitution promises a thorough and efficient education."],
  ["The Mount Laurel decisions require New Jersey towns to…", "allow their fair share of affordable housing", ["ban new homes", "stop collecting taxes"], "Zoning cannot shut out families with low incomes."],
  ["New Jersey elects its governor in…", "odd-numbered years, like 2025", ["presidential election years", "every two years"], "Only New Jersey and Virginia hold governor races the year after a presidential election."],
  ["How can New Jersey's constitution be amended?", "the Legislature proposes and the voters approve", ["the governor signs a decree", "citizens petition without the Legislature"], "New Jersey has no statewide citizen initiative."],
  ["New Jersey's 21 counties are led by…", "boards of county commissioners", ["kings", "the Supreme Court"], "Before 2021 they were called freeholders."],
  ["How many electoral votes does New Jersey have in presidential elections?", "14", ["12", "40"], "12 House seats plus 2 senators."],
  ["Federalism means…", "power is divided between the national and state governments", ["all power belongs to the states", "all power belongs to the President"], "New Jersey and the United States each have a constitution."],
  ["Which power belongs to the federal government, not to New Jersey?", "coining money", ["setting up school districts", "issuing driver's licenses"], "The US Constitution gives Congress that power."],
  ["Why did the authors of the 1776 constitution keep the governor weak?", "they feared power like the king's", ["they wanted a king", "they forgot to add a governor"], "Colonists distrusted royal governors.", true],
  ["Why might the 1947 constitution's ban on school segregation matter for the whole country?", "it showed a state outlawing segregation before Brown v. Board", ["it ended segregation everywhere at once", "it was never enforced anywhere"], "Laws and courts in New Jersey came before the national ruling.", true],
  ["Why do the Abbott decisions remain debated?", "people disagree about how to fund schools fairly", ["they ended public schools", "everyone agrees on taxes"], "School funding mixes fairness and cost.", true],
  ["Which is a civic responsibility rather than a legal duty?", "voting in elections", ["paying taxes", "serving on a jury when summoned"], "Voting is voluntary but vital.", true],
  ["Why might a citizen go to a town council meeting?", "to speak about a local decision before it is made", ["to vote for President", "to change the US Constitution"], "Local government is closest to the people.", true],
  ["Paul Robeson, born in Princeton, used concerts and speeches to…", "call for civil rights and fair treatment of workers", ["ban public schools", "end all elections"], "He was a singer, actor, athlete and activist."],
  ["During the Great Migration, many Black families moved to New Jersey cities to…", "find factory jobs and escape Jim Crow laws in the South", ["mine gold on the beach", "close northern schools"], "Cities such as Newark grew with new neighborhoods and churches."],
  ["A fair classroom rule treats people equally when it…", "applies the same expectation to everyone and listens to different voices", ["favors only one friend group", "ignores someone who is left out"], "Diversity and inclusion laws ask schools to practice respect."],
  ["If a rumor says 'people from that neighborhood never try,' a better response is to…", "reject the stereotype and judge people by their own actions", ["repeat the rumor louder", "ban everyone from that place"], "Stereotypes erase individual effort.", true],
  ["Why do Hedgepeth and Williams and the Law Against Discrimination both matter for equal opportunity?", "courts and statutes worked together to challenge racial barriers in New Jersey", ["they only applied to sports teams", "they ended all taxes"], "Laws and court cases both protect civil liberties.", true],
];

const NATION_EXTRA: Q[] = [
  ["How many representatives does New Jersey send to the US House?", "12", ["14", "2"], "Seats are divided by population after each census."],
  ["Which New Jersey governor became the 28th President?", "Woodrow Wilson", ["Grover Cleveland", "Abraham Lincoln"], "He had been president of Princeton University."],
  ["Supreme Court justices Antonin Scalia and Samuel Alito were both born in…", "Trenton, New Jersey", ["Boston", "Chicago"], "Justice William Brennan was also from New Jersey.", true],
];

const FINANCE_EXTRA: Q[] = [
  ["New Jersey high school students must earn credits in…", "financial, economic, business and entrepreneurial literacy", ["only sports", "only grammar"], "It is part of the state's graduation requirements."],
  ["New Jersey's college savings plan, a 529 plan, is called…", "NJBEST", ["Fast Lane", "Gold Coast"], "Money in a 529 plan grows for education.", true],
  ["A 2019 New Jersey law requires financial literacy lessons in…", "grades 6 through 8", ["kindergarten only", "college only"], "Students learn budgeting, saving, credit and debt.", true],
];

const ECONOMICS_EXTRA: Q[] = [
  ["A shipping slowdown at the Port of New York and New Jersey would most likely…", "raise the prices of imported goods in the region", ["lower all prices", "end demand for goods"], "Supply falls, so prices tend to rise."],
  ["Many medicine companies in New Jersey sell their products around the world. That shows…", "economic interdependence", ["self-sufficiency", "a command economy"], "Countries rely on each other for goods."],
  ["New Jersey's beach towns earn most of their money in summer. That is an example of…", "seasonal demand", ["inflation", "a monopoly"], "Demand rises and falls with the seasons.", true],
];

const INDUSTRY: Q[] = [
  ["Paterson was planned in the 1790s as a factory city that would use the power of the…", "Great Falls of the Passaic River", ["Atlantic Ocean tides only", "Pine Barrens sand"], "Alexander Hamilton backed the plan."],
  ["By the late 1800s, Paterson was nicknamed Silk City because its mills made…", "silk cloth and ribbons", ["only farm tools", "gold coins"], "Thousands of people worked in the mills."],
  ["Industrialization means…", "making more goods in factories with machines", ["ending all factories", "farming only by hand"], "Machines changed where and how people worked."],
  ["Entrepreneurs who started mills in New Jersey hoped to…", "earn a profit by selling goods made with new machines", ["ban all trade", "close the ports"], "Innovation and risk go together."],
  ["The 1913 Paterson Silk Strike began when workers wanted…", "an eight-hour day and better pay", ["longer hours with less pay", "to end all silk making forever"], "Weavers and dyers walked out together."],
  ["During the Silk Strike, many mill owners…", "refused the workers' main demands at first", ["gave every demand at once", "moved the city to Florida"], "The walkout lasted for months."],
  ["A labor union is an organization of workers that…", "bargains together for pay, hours and safety", ["owns every factory alone", "elects the President"], "Collective action was a new force in industrial cities."],
  ["Which factor most helped New Jersey industrialize after the Civil War?", "railroads, ports and waterpower close to big markets", ["having no people", "banning inventions"], "Location and transport cut costs."],
  ["Thomas Edison's labs at Menlo Park and West Orange showed how…", "inventors and investors could turn ideas into products", ["factories never change", "New Jersey banned electricity"], "Entrepreneurship linked science to business."],
  ["Immigrants who came to work in New Jersey mills often…", "filled dangerous jobs for low pay", ["were banned from every city", "owned every mill on arrival"], "Many lived near the factories."],
  ["Put these in order: (1) Paterson founded as a factory city, (2) Civil War ends, (3) Paterson Silk Strike.", "1, then 2, then 3", ["3, then 1, then 2", "2, then 3, then 1"], "1791, then 1865, then 1913."],
  ["A short passage says: 'Smoke rose over Paterson's brick mills while children carried bobbins.' This evidence best supports the claim that…", "factory work shaped daily life in the city", ["Paterson had no factories", "everyone farmed only"], "Details about mills and child labor show industrial life."],
  ["Which claim is best supported by 'Weavers left their looms and filled the streets for months'?", "workers organized a long strike", ["mills never used silk", "no one lived in Paterson"], "Leaving the looms and staying out shows a strike."],
  ["A company that invents a faster loom is an example of…", "innovation that can raise output", ["ending all industry", "banning entrepreneurship"], "New tools change production."],
  ["Why did silk companies choose Paterson?", "waterpower, skilled workers and nearby buyers in New York", ["it had no rivers", "silk grows on every tree there"], "Resources and markets matter."],
  ["Which was a cost of rapid industrialization for many workers?", "long hours, low pay and unsafe conditions", ["unlimited vacations for all", "no factories at all"], "Growth and hardship came together."],
  ["The Industrial Workers of the World (IWW) helped lead the Silk Strike by…", "organizing workers across skill and language lines", ["closing every school", "banning silk cloth worldwide"], "Broad unions tried to unite mill hands."],
  ["After Reconstruction, New Jersey cities grew mainly because…", "factories offered jobs that drew people from farms and abroad", ["all farms closed by law", "people fled industry"], "Urbanization followed industry."],
  ["Which source would best help you judge workers' demands in 1913?", "a diary from a silk weaver and a mill owner's letter from that year", ["a sports score from 2020", "a map of ancient Rome only"], "Compare points of view from the time."],
  ["A timeline entry '1913: Paterson Silk Strike' belongs after…", "the growth of silk mills in the late 1800s", ["the founding of New Jersey in 2020", "the end of all factories"], "Causes come before the strike."],
  ["How did industrialization change New Jersey's landscape?", "mills, rail yards and dense neighborhoods rose near power and ports", ["every factory moved to the desert", "rivers disappeared overnight"], "Industry reshaped cities.", true],
  ["Why might mill owners and strikers disagree about the same day's events?", "each group's interests and experiences shape what they emphasize", ["everyone always agrees", "newspapers never existed"], "Point of view matters in evidence.", true],
  ["Which conclusion follows from 'New Jersey's ports shipped factory goods worldwide'?", "the state's industry was tied to national and global markets", ["New Jersey never traded", "only farms used ports"], "Trade linked local mills to distant buyers.", true],
  ["Why is the Paterson Silk Strike still taught in New Jersey history?", "it shows how industrialization and labor conflict shaped the state", ["it banned all unions forever", "it ended every factory in one day"], "The standard names the strike as a key example.", true],
];

const MAINE = (id: string) => from(MAINE_9, id);

export const SOCIAL_9: Unit[] = [
  bankUnit({
    id: "nj-g9-governing-new-jersey",
    title: "Governing New Jersey",
    emoji: "🗳️",
    blurb: "Three constitutions, a strong governor and the courts",
    parentNote: "How New Jersey governs itself within the federal system: the 1776, 1844 and 1947 constitutions, the strong governor and lieutenant governor, the Legislature and vetoes, the appointed Supreme Court, the 1947 ban on school segregation, Hedgepeth and Williams, the Law Against Discrimination, the Abbott and Mount Laurel decisions, Black New Jerseyans' civic leadership and the Great Migration, age-appropriate fairness scenarios, amendments, counties and elections. Amistad and inclusion topics are woven into civics practice, not a separate mandate course.",
    standards: ["6.1.12.CivicsPI.2.a; 6.1.12.CivicsPI.13.a; 6.1.12.CivicsPI.14.a; 6.1.12.CivicsDP.13.a", "New Jersey's 1776 and 1947 constitutions, how its constitution, courts and laws worked to end segregation, how officials are elected, and national and state efforts that promote civil liberties and equal opportunity"],
    items: GOVERNING,
  }),
  bankUnit({
    id: "nj-g9-industry-and-labor",
    title: "Industry & Labor",
    emoji: "🏭",
    blurb: "Factories, strikes and New Jersey's industrial boom",
    parentNote: "Innovation, entrepreneurship and industrialization in New Jersey after Reconstruction: Paterson's Great Falls and silk mills, the 1913 Paterson Silk Strike, unions and working conditions, inventors and growing cities, short original passages for chronology and evidence selection. Cites 6.1.12.HistoryCC.6.a.",
    standards: ["6.1.12.HistoryCC.6.a; 6.1.12.HistoryCC.5.a", "factors that promoted innovation, entrepreneurship and industrialization and their impact on New Jersey (including the Paterson Silk Strike) and the United States, and how labor organizations affected workers' rights"],
    items: INDUSTRY,
  }),
  copyOf(
    MAINE("me-g9-us-government"),
    {
      id: "nj-g9-us-government",
      title: "How the Nation Governs",
      emoji: "🏛️",
      blurb: "Congress, the President, the courts and your rights",
      parentNote: "The United States government: the three articles that set up Congress, the presidency and the courts, terms and powers, checks and balances, judicial review, the Bill of Rights and later amendments, landmark cases, and how the US system compares with a parliamentary one.",
      standards: ["6.1.12.CivicsPR.2.a; 6.1.12.CivicsPI.14.b; 6.1.12.CivicsPI.14.c", "judicial review, checks and balances among the branches, and how the Supreme Court has defined and expanded individual rights"],
    },
    NATION_EXTRA,
  ),
  copyOf(
    MAINE("me-g9-personal-finance"),
    {
      id: "nj-g9-personal-finance",
      title: "Money Smarts",
      emoji: "💳",
      blurb: "Pay, interest, credit and risk",
      parentNote: "Personal finance: gross and net pay, simple and compound interest, the Rule of 72, discounts, credit cards and credit scores, budgets and emergency funds, banks and credit unions, insurance, and spreading risk across investments.",
      standards: ["9.1.12.PB.1; 9.1.12.CDM.8; 9.1.12.CP.3; 9.1.12.RM.3", "saving and investing, interest, credit ratings, and comparing insurance"],
    },
    FINANCE_EXTRA,
  ),
  copyOf(
    MAINE("me-g9-economics"),
    {
      id: "nj-g9-economics",
      title: "Markets & the Economy",
      emoji: "📈",
      blurb: "Supply, demand and economic indicators",
      parentNote: "Economics: supply and demand, shortages and surpluses, GDP, inflation and unemployment, the Federal Reserve and fiscal policy, specialization, comparative advantage and trade, and economic systems, with examples from New Jersey.",
      standards: ["6.1.12.EconNE.9.a; 6.1.12.EconNE.9.c; 6.1.12.EconNE.9.d", "economic indicators, how government adjusts taxes, interest rates and spending, and how the parts of a market economy depend on each other"],
    },
    ECONOMICS_EXTRA,
  ),
];
