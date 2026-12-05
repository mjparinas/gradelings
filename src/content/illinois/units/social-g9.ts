import type { Unit } from "../../types";
import { UNITS as ALABAMA_9 } from "../../alabama/units/social-g9";
import { SOCIAL_9 as MAINE_9 } from "../../maine/units/social-g9";
import { bankUnit, type Q } from "../own";
import { copyOf, from } from "./kit";

// Illinois Grade 9 social studies, civics: how Illinois governs itself under the 1970 constitution next to the federal
// system (SS.9-12.CV.1 to CV.5); high-school Asian American history for the TEAACH Act (SS.9-12.H); Holocaust education
// (School Code mandate; practice bank adapted from Alabama); plus copies of Maine's United States government, personal
// finance and economics units without their Maine items, with Illinois items added (SS.9-12.CV.3 and CV.4, SS.9-12.EC.FL,
// SS.9-12.EC).

const GOVERNING: Q[] = [
  ["Illinois's current constitution was adopted in…", "1970", ["1818", "1948"], "It is the state's fourth constitution."],
  ["The Illinois Constitution's first article is its…", "Bill of Rights", ["tax code", "list of counties"], "Like the US Constitution, it protects rights first."],
  ["How many statewide executive officers do Illinois voters elect?", "six", ["two", "twelve"], "Governor, lieutenant governor, attorney general, secretary of state, comptroller and treasurer."],
  ["The governor and lieutenant governor of Illinois are elected…", "together on one ticket", ["in different years", "by the General Assembly"], "They run as a team, like the President and Vice President."],
  ["How long is the Illinois governor's term?", "4 years", ["2 years", "6 years"], "Illinois has no term limit for governor."],
  ["Illinois's comptroller…", "pays the state's bills and keeps its accounts", ["leads the state police", "runs elections"], "The treasurer invests and holds state money."],
  ["Illinois's secretary of state is known for running…", "driver's licenses and vehicle registration", ["the state courts", "public schools"], "The office also keeps state records and the state library."],
  ["How many members serve in the Illinois General Assembly?", "177", ["100", "435"], "59 senators and 118 representatives."],
  ["To override a governor's veto, the General Assembly needs…", "a three-fifths vote in each house", ["a simple majority in one house", "the Supreme Court's approval"], "Congress needs two-thirds; Illinois needs three-fifths."],
  ["An amendatory veto lets the Illinois governor…", "send a bill back with suggested changes", ["write a new law alone", "cancel an election"], "The General Assembly can accept the changes or override."],
  ["A reduction veto lets the governor…", "lower an amount of money in a spending bill", ["raise taxes", "remove a judge"], "Governors use it on the budget."],
  ["How many justices sit on the Illinois Supreme Court?", "7", ["9", "5"], "Three are elected from Cook County."],
  ["Illinois Supreme Court justices are chosen by…", "voters in judicial districts", ["the governor alone", "the US President"], "After 10 years they stand for retention."],
  ["To keep their seats, Illinois judges in a retention election need…", "yes votes from three-fifths of voters", ["no votes at all", "the governor's signature"], "Voters decide if a judge stays."],
  ["The Illinois Constitution requires the state income tax to be…", "a flat rate", ["graduated, with higher rates on higher incomes", "zero"], "Voters rejected changing it in 2020."],
  ["Illinois citizens can use a petition to propose constitutional amendments only about…", "the legislative article", ["any article", "the US Constitution"], "Other amendments must start in the General Assembly."],
  ["A 2010 amendment to the Illinois Constitution allows voters to…", "recall the governor", ["recall any judge", "dissolve the General Assembly"], "It takes a petition and a special election."],
  ["Home rule in Illinois lets large cities and Cook County…", "pass many local laws without asking the state first", ["ignore the US Constitution", "print their own money"], "Cities over 25,000 people get it automatically."],
  ["Illinois has more units of local government than any other state, including…", "counties, townships, cities, villages and special districts", ["only counties", "only cities"], "Park, library and school districts count too."],
  ["How many electoral votes does Illinois have in presidential elections?", "19", ["17", "2"], "17 House seats plus 2 senators."],
  ["In Illinois, a 17-year-old may vote in a primary if they will…", "be 18 by the general election", ["turn 17 that day", "pass a test"], "Pre-registration starts at 16."],
  ["Illinois lets eligible people register to vote…", "on Election Day at their polling place", ["only a year before", "only by mail"], "This is same-day registration."],
  ["Federalism means…", "power is divided between the national and state governments", ["all power belongs to the states", "all power belongs to the President"], "Illinois and the United States each have a constitution."],
  ["Which power belongs to the federal government, not to Illinois?", "coining money", ["setting up school districts", "issuing driver's licenses"], "The US Constitution gives Congress that power."],
  ["Cook County created the first… in the United States in 1899.", "juvenile court", ["state lottery", "public library"], "It handles cases about young people separately from adults.", true],
  ["In 2009, the General Assembly impeached and removed a governor. This shows…", "a check by the legislature on the executive", ["that governors can't be removed", "the courts choosing governors"], "The House impeaches; the Senate holds the trial.", true],
  ["Illinois's Open Meetings Act requires public bodies to…", "hold their meetings in public with notice", ["meet in secret", "never vote"], "Citizens can watch local boards decide.", true],
  ["Why does the Illinois Constitution let voters call a constitutional convention every 20 years?", "so the people can decide whether to rewrite it", ["so judges can change it alone", "because it expires"], "Voters said no in 2008.", true],
  ["Which is a civic responsibility rather than a legal duty?", "voting in elections", ["paying taxes", "serving on a jury when summoned"], "Voting is voluntary but vital.", true],
  ["Why might a citizen go to a county board meeting?", "to speak about a local decision before it is made", ["to vote for President", "to change the US Constitution"], "Local government is closest to the people.", true],
];

const NATION_EXTRA: Q[] = [
  ["How many representatives does Illinois send to the US House?", "17", ["19", "2"], "Seats are divided by population after each census."],
  ["Which Illinoisan was the 16th President?", "Abraham Lincoln", ["Ulysses S. Grant", "Barack Obama"], "He led the nation through the Civil War."],
  ["Barack Obama represented Illinois in the US Senate before becoming the…", "44th President", ["Chief Justice", "Speaker of the House"], "He took office in 2009."],
];

const FINANCE_EXTRA: Q[] = [
  ["Illinois's minimum wage for adult workers reached $15 an hour in…", "2025", ["1990", "2040"], "It rose in steps from $8.25."],
  ["Illinois's college savings plan, a 529 plan, is called…", "Bright Start", ["Fast Lane", "Gold Coast"], "Money in a 529 plan grows for education.", true],
  ["Illinois requires high school students to learn consumer education, which covers…", "budgeting, credit and consumer rights", ["only sports", "only grammar"], "It is part of graduation requirements.", true],
];

const ECONOMICS_EXTRA: Q[] = [
  ["A drought in Illinois's corn fields would most likely…", "raise the price of corn", ["lower the price of corn", "end demand for corn"], "Supply falls, so the price tends to rise."],
  ["Futures contracts for corn and soybeans are traded at the Chicago Board of Trade so farmers can…", "lock in a price before harvest", ["avoid paying taxes", "grow crops faster"], "Futures help manage price risk."],
  ["Illinois exports many soybeans to other countries. That shows…", "economic interdependence", ["self-sufficiency", "a command economy"], "Countries rely on each other for goods.", true],
];


// Supplemental high-school practice for the TEAACH Act (105 ILCS 5/27-20.8): Asian American history in Illinois and
// the Midwest, and contributions toward civil rights from the 19th century onward.
const ASIAN_AMERICAN: Q[] = [
  ["\"Asian American\" is a pan-ethnic term that…", "groups people with roots in many Asian countries while each community keeps its own history", ["means everyone shares one language", "applies only to Chinese Americans"], "Diversity within the label matters."],
  ["In the 1800s, many Chinese workers in the United States…", "built railroads and faced exclusionary laws", ["held the presidency", "were barred from all work"], "Labor built infrastructure and met prejudice."],
  ["The Chinese Exclusion Act of 1882 was significant because it…", "was the first major US law to ban immigration by nationality", ["opened unlimited immigration from Asia", "ended all taxes"], "It reshaped Chinese American communities for decades."],
  ["Angel Island, unlike Ellis Island for many Europeans, often meant…", "long detention and harsh questioning for Asian immigrants", ["an automatic path to Congress", "a holiday resort"], "Processing differed by race and origin."],
  ["Filipino Americans in Chicago and the Midwest have long worked as…", "nurses, service workers and community builders", ["only seasonal tourists", "only colonial governors"], "Filipino communities are part of Illinois today."],
  ["Executive Order 9066 (1942) led to…", "the forced removal of about 120,000 Japanese Americans, most of them US citizens, to camps", ["Japanese Americans leading the army high command", "open immigration from Japan only"], "Fear and prejudice, not evidence of disloyalty, drove the policy."],
  ["After World War II, thousands of Japanese Americans resettled in…", "Chicago and other Midwestern cities", ["only California beach towns", "nowhere in Illinois"], "They rebuilt homes, jobs and organizations such as community service groups."],
  ["In Korematsu v. United States (1944), the Supreme Court…", "upheld the wartime removal of Japanese Americans", ["banned all camps immediately", "created the TEAACH Act"], "The ruling is widely condemned; the Court later repudiated its reasoning."],
  ["The Civil Liberties Act of 1988…", "apologized for wartime incarceration and paid reparations to surviving Japanese Americans", ["repealed the Bill of Rights", "banned Asian American history in schools"], "Congress named race prejudice as a cause."],
  ["The Immigration and Nationality Act of 1965…", "opened more legal paths for immigrants from Asia", ["closed all US borders forever", "applied only to Europe"], "Family reunification and skills visas changed demographics."],
  ["After 1975, many Vietnamese, Cambodian and Laotian families came to the United States as…", "refugees fleeing war and persecution", ["tourists on short visas", "colonial governors"], "Resettlement agencies and churches helped many reach Illinois."],
  ["Neighborhoods such as Argyle Street and Devon Avenue in Chicago show how…", "Southeast Asian and South Asian American communities shaped local economies and culture", ["immigration never changed cities", "only farms grew after 1900"], "Places record migration."],
  ["Korean American and Indian American families in Illinois suburbs illustrate…", "later-20th-century immigration and professional and business networks", ["that Asian Americans live only downtown", "a ban on suburban homes"], "Communities span the metro area."],
  ["Asian American civil rights organizing has included…", "fighting discriminatory laws, hate crimes and unfair housing or workplace treatment", ["asking to lose citizenship", "ending all public schools"], "Movements built coalitions across communities."],
  ["The murder of Vincent Chin in 1982 became a national civil rights turning point because…", "activists linked anti-Asian violence to the need for stronger hate-crime responses", ["it ended all immigration", "courts banned Asian American businesses"], "Organizing crossed state lines."],
  ["Illinois's TEAACH Act requires public schools to teach…", "Asian American history, including Illinois and the Midwest and civil rights contributions", ["only European monarchies", "only sports statistics"], "It took effect with the 2022-23 school year."],
  ["A high-school inquiry that compares a Chinese Exclusion-era newspaper with a family oral history is strong because…", "it weighs bias and multiple perspectives", ["one source is always enough", "oral histories are never useful"], "SS.9-12 inquiry stresses evaluating sources."],
  ["Contributions of Asian Americans to the United States include…", "labor, science, arts, business and public service", ["only one industry", "nothing after 1900"], "TEAACH names economic, cultural, social and political development."],
  ["Tammy Duckworth, a US senator from Illinois, is an example of…", "Asian American leadership in public office", ["a colonial British governor", "a 19th-century railroad owner"], "Filipino American and Thai American heritage is part of her story."],
  ["Why do historians avoid treating \"Asian American history\" as a single story?", "Chinese, Filipino, Japanese, Korean, Indian, Vietnamese and other communities had different paths", ["all Asian Americans arrived in 1965", "history has no communities"], "Disaggregate when evidence calls for it."],
  ["How did exclusion laws affect Chinese American families in Illinois?", "they limited new arrivals and kept many families separated for years", ["they doubled Chinatown overnight with no friction", "they had no local effects"], "National policy shaped local life.", true],
  ["What does Japanese American resettlement in Chicago reveal about the Midwest?", "the region became a place of rebuilding after incarceration", ["Illinois banned all Japanese Americans", "resettlement never happened here"], "Midwest cities mattered after the camps.", true],
  ["Why was a government apology in 1988 historically important?", "it officially named the injustice of incarceration and offered redress", ["it banned teaching the topic", "it restored the Exclusion Act"], "Acknowledgment is part of civic repair.", true],
  ["How can students evaluate a claim that \"all immigrants had the same experience at US entry points\"?", "compare Angel Island and Ellis Island evidence and note racial differences in treatment", ["ignore primary sources", "assume every port was identical"], "Evidence can challenge a sweeping claim.", true],
  ["Which civic skill does TEAACH practice most directly support?", "analyzing how laws and movements expanded or limited rights for Asian Americans", ["memorizing only state capitals", "avoiding all primary sources"], "Civil rights history is about power and participation.", true],
  ["A photo essay of Argyle Street businesses is useful as a source if students also…", "ask when it was made and whose stories it leaves out", ["treat it as covering every Asian American community", "refuse to read captions"], "Sources have limits.", true],
  ["How did the 1965 immigration law help change Illinois?", "more families from Asia could join relatives and build new communities", ["it ended Chicago", "it banned English"], "Policy shifts have demographic effects.", true],
  ["Why might an Asian American civil rights group partner with other communities?", "shared goals against discrimination can build broader coalitions", ["coalitions are illegal", "only one group may ever speak"], "Movements often cross identity lines.", true],
];

const MAINE = (id: string) => from(MAINE_9, id);
const ALABAMA = (id: string) => from(ALABAMA_9, id);

/** Illinois items that keep the Holocaust bank deep after copyOf filters out Alabama-named questions. */
const HOLOCAUST_EXTRA: Q[] = [
  ["Illinois's Holocaust education law requires schools to teach about…", "the Holocaust and other genocides", ["only Illinois state parks", "only the Civil War", "only ancient Greece"], "It is in the School Code."],
  ["The Illinois Holocaust Museum & Education Center is in…", "Skokie", ["Cairo", "Galena", "Carbondale"], "A major teaching museum near Chicago."],
  ["A bystander in Holocaust history is someone who…", "saw persecution and did not act to stop it", ["led a rescue network", "wrote the Nuremberg Laws", "liberated a camp alone"], "Upstanders chose to help."],
  ["Primary sources about the Holocaust include…", "survivor diaries, letters and photographs from the time", ["only textbooks written last year", "guesses with no evidence", "video games about the war"], "Firsthand records carry the story."],
  ["Why do Illinois schools teach the Holocaust?", "so students learn the facts and how hatred can grow", ["to replace math class", "to celebrate the Nazi party", "because it has no sources"], "Remembering supports human rights.", true],
  ["Which action best honors Holocaust remembrance?", "learning accurate history and rejecting antisemitism", ["denying that the camps existed", "ignoring survivor testimony", "treating propaganda as fact"], "Truth and respect for victims.", true],
];

export const SOCIAL_9: Unit[] = [
  bankUnit({
    id: "il-g9-governing-illinois",
    title: "Governing Illinois",
    emoji: "🗳️",
    blurb: "The 1970 constitution, the governor and local government",
    parentNote: "How Illinois governs itself within the federal system: the 1970 constitution and its Bill of Rights, the six elected executive officers, the General Assembly and vetoes, the courts and retention elections, the flat income tax, amendments and recall, home rule and local government, and voting in Illinois.",
    standards: ["SS.9-12.CV.1; SS.9-12.CV.2; SS.9-12.CV.3; SS.9-12.CV.5", "the roles of citizens, the powers and limits of state and federal government, and how Illinois's government works"],
    items: GOVERNING,
  }),
  bankUnit({
    id: "il-g9-asian-american-history",
    title: "Asian American History",
    emoji: "🌏",
    blurb: "Illinois, the Midwest and civil rights",
    parentNote:
      "Supplemental high-school practice for Illinois's TEAACH Act: Asian American communities in Illinois and the Midwest, exclusion and incarceration, the 1965 immigration law and refugee resettlement, civil rights organizing, and weighing primary and secondary sources. Practice, not a report-card mark. Grade 4 has a separate elementary TEAACH unit.",
    standards: ["SS.9-12.H.7; SS.9-12.H.8; SS.9-12.H.10; SS.9-12.H.11; SS.9-12.CV.5", "struggles for safety and rights, key events through multiple perspectives, representation of marginalized communities in sources, and democratic principles and human rights"],
    items: ASIAN_AMERICAN,
  }),
  copyOf(
    ALABAMA("al-g9-holocaust"),
    {
      id: "il-g9-holocaust",
      title: "The Holocaust",
      emoji: "🕯️",
      blurb: "Persecution and genocide, 1933–1945",
      parentNote:
        "Supplemental practice for Illinois's Holocaust education mandate: the state-sponsored persecution and murder of Europe's Jews and other victims by Nazi Germany—antisemitism and propaganda, the Nuremberg Laws, Kristallnacht, ghettos, the Final Solution and the camps—told plainly and respectfully. Practice, not a report-card mark. Elementary coverage and the separate study of other genocides remain distinct follow-ups.",
      standards: [
        "SS.9-12.H.7; SS.9-12.H.8; SS.9-12.H.11; SS.9-12.H.12; SS.9-12.CV.5",
        "struggles for safety and freedom, key events through multiple perspectives, primary and secondary sources, causes and effects of global conflict, and human rights",
      ],
    },
    HOLOCAUST_EXTRA,
  ),
  copyOf(
    MAINE("me-g9-us-government"),
    {
      id: "il-g9-us-government",
      title: "How the Nation Governs",
      emoji: "🏛️",
      blurb: "Congress, the President, the courts and your rights",
      parentNote: "The United States government: the three articles that set up Congress, the presidency and the courts, terms and powers, checks and balances, the Bill of Rights and later amendments, landmark cases, and how the US system compares with a parliamentary one.",
      standards: ["SS.9-12.CV.3; SS.9-12.CV.4", "the powers and limits of the branches of government, and the rights in the Constitution, the Bill of Rights and landmark cases"],
    },
    NATION_EXTRA,
  ),
  copyOf(
    MAINE("me-g9-personal-finance"),
    {
      id: "il-g9-personal-finance",
      title: "Money Smarts",
      emoji: "💳",
      blurb: "Pay, interest, credit and risk",
      parentNote: "Personal finance: gross and net pay, simple and compound interest, the Rule of 72, discounts, credit cards and credit scores, budgets and emergency funds, banks and credit unions, insurance, and spreading risk across investments.",
      standards: ["SS.9-12.EC.FL.2; SS.9-12.EC.FL.3; SS.9-12.EC.FL.4; SS.9-12.EC.FL.5", "earning income, saving and investing, managing credit, and protecting against risk"],
    },
    FINANCE_EXTRA,
  ),
  copyOf(
    MAINE("me-g9-economics"),
    {
      id: "il-g9-economics",
      title: "Markets & the Economy",
      emoji: "📈",
      blurb: "Supply, demand and economic indicators",
      parentNote: "Economics: supply and demand, shortages and surpluses, GDP, inflation and unemployment, the Federal Reserve and fiscal policy, specialization, comparative advantage and trade, and economic systems, with examples from Illinois.",
      standards: ["SS.9-12.EC.1; SS.9-12.EC.8; SS.9-12.EC.9; SS.9-12.EC.12", "markets and prices, economic indicators and policy, and trade between nations"],
    },
    ECONOMICS_EXTRA,
  ),
];
