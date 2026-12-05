import type { Unit } from "../../types";
import { SOCIAL_9 as MAINE_9 } from "../../maine/units/social-g9";
import { UNITS as MINNESOTA_9 } from "../../minnesota/units/social-g9";
import { bankUnit, type Q } from "../own";
import { copyOf, from } from "./kit";

// Idaho Grade 9 social studies, American Government with Economics: how Idaho governs itself under the Constitution of
// the State of Idaho (9-12.GOV.45), its counties, cities and special districts (9-12.GOV.47), and the sovereignty of the
// five federally recognized tribes and the federal responsibility toward them, such as hunting and fishing rights
// (9-12.GOV.44); Progressive Era reforms (9-12.US2.2), the Greek polis (9-12.WC.3) and federal Indian policy periods
// (9-12.US2.1); plus copies of Maine's United States government, personal finance and economics units and Minnesota's
// supply and demand unit without their state's items, with Idaho items added.

const GOVERNING: Q[] = [
  ["Idaho's constitution, still in force with many amendments, was written in…", "1889", ["1776", "1863", "1959"], "It took effect when Idaho became a state in 1890."],
  ["Article I of Idaho's constitution is a…", "Declaration of Rights", ["list of counties", "description of the governor's powers", "table of tax rates"], "Rights come first in Idaho's constitution."],
  ["Idaho's legislative branch, the Idaho Legislature, has a Senate and a…", "House of Representatives", ["General Assembly", "Grand Council", "Parliament"], "Both houses meet in the Capitol in Boise."],
  ["Idaho has 35 legislative districts. Each district elects one senator and…", "two representatives", ["one representative", "five representatives", "no representatives"], "That makes 35 senators and 70 representatives."],
  ["Members of both houses of the Idaho Legislature serve terms of…", "two years", ["four years", "six years", "life"], "The whole Legislature is elected every two years."],
  ["Idaho's regular legislative session begins each year in…", "January", ["July", "September", "December"], "Lawmakers usually finish by spring."],
  ["Idaho's governor serves a four-year term with…", "no limit on the number of terms", ["a one-term limit", "a two-term limit", "a ten-term limit"], "Idaho's lawmakers repealed term limits in 2002."],
  ["Idaho's governor can strike out a single item in a spending bill. This is called a…", "line-item veto", ["pocket veto", "filibuster", "recall"], "It applies to appropriation bills."],
  ["The Idaho Legislature can override the governor's veto with…", "a two-thirds vote in each house", ["a simple majority in one house", "a vote of the Supreme Court", "a vote of the counties"], "It is the same fraction as in Congress."],
  ["Which statewide elected officer runs Idaho's elections?", "the secretary of state", ["the attorney general", "the state controller", "the treasurer"], "The office also keeps official records."],
  ["Which statewide elected officer is Idaho's chief lawyer?", "the attorney general", ["the governor", "the secretary of state", "the superintendent"], "The attorney general represents the state in court."],
  ["Idaho voters also elect the leader of the state's public schools, the…", "superintendent of public instruction", ["chief justice", "lieutenant governor", "mayor of Boise"], "Not every state elects this office."],
  ["Idaho Supreme Court justices are chosen by…", "voters in nonpartisan elections", ["the President", "the Idaho Legislature", "the tribal councils"], "The governor fills a seat that opens between elections."],
  ["The Idaho Supreme Court has…", "five justices", ["nine justices", "three justices", "fifteen justices"], "They serve six-year terms."],
  ["To amend Idaho's constitution, an amendment must pass both houses of the Legislature by two-thirds and then…", "be approved by a majority of voters", ["be signed by the President", "be approved by the US Supreme Court", "be approved by every county"], "Voters have the final say."],
  ["Idaho citizens can put a proposed law on the ballot themselves by…", "collecting signatures for an initiative", ["writing to the President", "voting for a new governor", "asking the Supreme Court"], "Voters used an initiative to expand Medicaid in 2018."],
  ["A referendum lets Idaho voters…", "approve or reject a law the Legislature passed", ["choose a new state bird", "pick the President alone", "close the Legislature"], "Signatures put it on the ballot."],
  ["Idaho has 44 counties, each governed by an elected…", "board of county commissioners", ["king", "Supreme Court", "school board"], "Most boards have three commissioners."],
  ["Besides commissioners, Idaho counties elect officers such as the…", "sheriff, assessor and clerk", ["governor and lieutenant governor", "president and vice president", "chief justice"], "County officers run local services."],
  ["Idaho's cities are run by an elected mayor and…", "city council", ["state senate", "county sheriff", "federal judge"], "The council passes city ordinances."],
  ["Highway districts, fire districts and irrigation districts in Idaho are examples of…", "special districts", ["tribal governments", "federal agencies", "state courts"], "They provide one service in an area."],
  ["Idaho's local school districts are governed by elected…", "boards of trustees", ["county sheriffs", "state senators", "federal judges"], "They set budgets and hire superintendents."],
  ["Cities and counties in Idaho get their powers from…", "the state constitution and state laws", ["the US President", "tribal councils", "other states"], "Local governments are created by the state."],
  ["Much of the money for Idaho's cities, counties and school districts comes from…", "property taxes", ["tariffs", "the sale of stamps", "federal judges"], "The state also shares sales tax money with them."],
  ["The five federally recognized tribes in Idaho are sovereign nations, which means they…", "govern themselves within the United States", ["are part of the state government", "must follow every county ordinance", "are foreign countries"], "Tribes deal with the federal government government-to-government."],
  ["Treaties, such as the Nez Perce Treaty of 1855, reserved tribal rights to…", "hunt and fish at their usual places, even off the reservation", ["tax the state of Idaho", "elect Idaho's governor", "print money"], "Courts still uphold these rights."],
  ["The federal government's trust responsibility to tribes means it must…", "protect tribal lands, resources and treaty rights", ["run tribal governments", "choose tribal leaders", "collect tribal taxes"], "It comes from treaties and federal law."],
  ["Tribal land held in trust by the federal government can be leased for farming or grazing, usually with…", "approval of the tribe and the federal government", ["no rules at all", "the governor's permission only", "a vote of the state Legislature"], "Leasing earns income for tribes and landowners."],
  ["The State of Idaho and the tribes work together through agreements and through the Legislature's…", "Council on Indian Affairs", ["Board of Pardons", "Fish and Game licenses only", "county fair board"], "It brings lawmakers and tribal leaders together.", true],
  ["How does Idaho's constitution differ from the US Constitution?", "it can be amended by Idaho's Legislature and voters alone", ["it has no rights", "it creates no courts", "it has no governor"], "The US Constitution needs three-fourths of the states.", true],
  ["Why might a county and a tribe both claim a role in a road on a reservation?", "both have responsibilities to the people who use it", ["roads belong to no one", "only the President decides", "tribes have no authority"], "Overlapping governments often cooperate.", true],
  ["How are Idaho's local governments different from the tribes in their relationship to the state?", "local governments are created by the state, while tribes are sovereign", ["they are exactly the same", "tribes are created by counties", "counties are sovereign nations"], "Sovereignty comes from different sources.", true],
];

const NATION_EXTRA: Q[] = [
  ["Idaho has how many seats in the US House of Representatives?", "2", ["1", "4", "10"], "Seats are divided by population after each census."],
  ["Idaho has how many electoral votes for President?", "4", ["2", "6", "10"], "Its House seats plus its two senators."],
  ["Like every state, Idaho sends how many senators to the US Senate?", "2", ["4", "6", "50"], "Each state has equal votes in the Senate.", true],
];

const FINANCE_EXTRA: Q[] = [
  ["An Idaho worker's paycheck has both federal and state income tax taken out, because…", "Idaho has a state income tax", ["Idaho has no taxes", "taxes are paid only in Boise", "only farmers pay tax"], "Idaho has one flat income tax rate."],
  ["IDeal, Idaho's 529 plan, helps families save for…", "education after high school", ["a new car", "a vacation", "a house"], "Earnings grow without federal tax when used for school.", true],
  ["Because Idaho adds a 6% state sales tax to most purchases, a family's budget should plan for…", "sales tax on what they buy", ["no taxes at all", "taxes only on cars", "taxes only once a year"], "Idaho taxes groceries too, with a credit on income taxes.", true],
];

const ECONOMICS_EXTRA: Q[] = [
  ["When world prices for potatoes, milk and wheat fall, Idaho's economy is hurt because…", "many jobs depend on farming and food processing", ["Idaho has no farms", "prices never matter", "Idaho imports all its food"], "A specialized economy feels market swings."],
  ["Idaho leads the nation in potatoes and farm-raised trout. This is an example of…", "specialization based on natural resources", ["a traditional economy", "barter only", "a command economy"], "Places specialize in what their land offers."],
  ["The growth of computer chip making and other technology jobs in the Boise area helps Idaho…", "diversify its economy beyond farming", ["end all farming", "close its factories", "stop trading"], "A more varied economy is less risky.", true],
];

const SUPPLY_EXTRA: Q[] = [
  ["A drought cuts the Idaho potato harvest while demand stays the same. The price of potatoes will likely…", "rise", ["fall", "stay the same", "drop to zero"], "Less supply with the same demand raises prices."],
  ["When more restaurants around the world want french fries, demand for Idaho potatoes…", "rises", ["falls", "disappears", "stays fixed by law"], "French fries are made from potatoes.", true],
];

const PROGRESSIVE: Q[] = [
  ["The Progressive Era, roughly 1890 to 1920, was a time when reformers tried to\u2026", "fix problems caused by industrial growth and political corruption", ["end all factories", "bring back monarchy", "stop every election"], "Progressives pushed for cleaner government and safer workplaces."],
  ["Child labor laws aimed to\u2026", "keep young children out of dangerous jobs and in school", ["make children work longer hours", "close all schools", "end farming"], "Many children had worked in mills and mines."],
  ["A spoils system of government hiring meant jobs went mainly to\u2026", "supporters of the winning party, not always to the most qualified people", ["the tallest applicants", "foreign kings", "random lottery winners only"], "Reformers wanted a civil service based on merit."],
  ["The Pendleton Act (1883) began to replace the spoils system with\u2026", "exams and rules for many federal jobs", ["lifetime jobs for one family", "no government workers at all", "hiring only by the president's friends"], "It started a professional civil service."],
  ["Machine politics often meant local party bosses\u2026", "traded favors and jobs for votes", ["refused to talk to voters", "ran only sports teams", "banned elections"], "Cities like New York had powerful machines such as Tammany Hall."],
  ["Muckraking journalists exposed\u2026", "corruption, unsafe food and harsh working conditions", ["only sports scores", "gardening tips", "fashion trends"], "Their reporting pushed Congress to act."],
  ["Upton Sinclair's novel The Jungle helped lead to\u2026", "federal meat inspection and pure food laws", ["the end of farming", "a ban on newspapers", "statehood for Idaho"], "Readers were shocked by conditions in meatpacking plants."],
  ["The 16th Amendment (1913) allowed a\u2026", "federal income tax", ["ban on all taxes", "king for life", "national religion"], "It gave the national government a steadier source of money."],
  ["The 17th Amendment (1913) let voters\u2026", "elect US senators directly", ["choose the Supreme Court", "end the Senate", "pick state capitals"], "Before, state legislatures chose senators."],
  ["The 18th Amendment began Prohibition, which\u2026", "banned the manufacture and sale of alcoholic drinks", ["required everyone to drink", "taxed only tea", "closed all schools"], "It was later repealed by the 21st Amendment."],
  ["The 19th Amendment (1920)\u2026", "guaranteed women the right to vote nationwide", ["ended slavery", "created Social Security", "banned immigration"], "Idaho women had already won state suffrage in 1896."],
  ["Ida B. Wells risked her life to investigate and write about\u2026", "lynching and racial violence", ["baseball scores", "railroad schedules", "fashion in Paris"], "She was a journalist and civil rights leader."],
  ["Booker T. Washington and W. E. B. Du Bois both sought better lives for Black Americans but\u2026", "disagreed about the best path to equality", ["agreed on every detail", "supported slavery", "opposed all schools"], "Their debate shaped Progressive-era race politics."],
  ["Settlement houses such as Hull House offered\u2026", "classes, childcare and help for immigrants in crowded cities", ["free land in the West", "military training only", "bank loans to factories"], "Jane Addams helped lead the movement."],
  ["Trust-busting Progressive presidents such as Theodore Roosevelt used antitrust laws to\u2026", "limit monopolies that crushed competition", ["create one giant monopoly", "end all business", "ban trade"], "The Sherman Antitrust Act was a key tool."],
  ["Workers formed labor unions to\u2026", "bargain together for better pay, hours and safety", ["own the government", "close every factory forever", "end public schools"], "Strikes and collective bargaining were tools."],
  ["Eugenics ideas in this era wrongly claimed that\u2026", "some people were biologically \"unfit\" and should be controlled by the state", ["all people deserve equal rights", "science should never guide policy", "immigration always helps"], "Those ideas later fueled cruel sterilization laws."],
  ["Immigration tension in the Progressive Era included\u2026", "laws and quotas that limited who could enter the United States", ["open borders with no debate", "a ban on all travel inside the US", "free tickets for every newcomer"], "Nativists feared job competition and cultural change."],
  ["Initiative, referendum and recall gave voters more power to\u2026", "propose laws, approve or reject laws and remove officials", ["appoint the president alone", "rewrite the Constitution overnight", "ban newspapers"], "Several western states, including Idaho, adopted these tools."],
  ["How did Progressivism change everyday government hiring?", "more jobs required exams instead of party loyalty alone", ["every job became temporary", "only children could be hired", "parties gained total control"], "Merit systems spread from the federal level.", true],
  ["Why did many reformers support women's suffrage?", "they believed women voters would back cleaner government and social reforms", ["they wanted to end all elections", "they opposed every reform", "they wanted fewer voters"], "Suffrage was tied to other Progressive goals.", true],
  ["What was one unintended cost of Prohibition?", "illegal alcohol trade and crime rose in many cities", ["alcohol became free", "all crime ended", "factories closed forever"], "The amendment was hard to enforce.", true],
  ["How did Progressive reforms respond to machine politics?", "secret ballots, civil service rules and investigative journalism weakened bosses' grip", ["machines were made permanent by law", "voting was banned", "only bosses could run for office"], "Transparency and rules were the tools.", true],
  ["Put these Progressive goals in a sensible order of reform focus: (1) expose a problem, (2) pass a law, (3) enforce the law. The sequence is\u2026", "1, then 2, then 3", ["3, then 1, then 2", "2, then 3, then 1", "3, then 2, then 1"], "Public pressure often came before legislation.", true],
  ["Which Progressive change still shapes Idaho elections today?", "voters can put initiatives and referendums on the ballot", ["only the governor writes every law", "senators are chosen by the Legislature alone", "women may not vote"], "Direct democracy tools remain in the state constitution.", true],
];
const POLIS: Q[] = [
  ["In ancient Greece, a polis was\u2026", "a city-state with its own government and surrounding land", ["a single house", "a Roman province", "a type of ship"], "Athens and Sparta were famous poleis."],
  ["Citizenship in a Greek polis usually belonged to\u2026", "free adult men who met the city's rules", ["every resident including enslaved people", "only foreign traders", "children under ten"], "Women, foreigners and enslaved people were usually shut out."],
  ["Athenian democracy was unusual because\u2026", "many male citizens could vote directly on laws in an assembly", ["one king decided everything alone", "no one ever voted", "only generals could speak"], "It is an early example of civic participation."],
  ["The Athenian assembly, or ekklesia, was where citizens\u2026", "debated and voted on laws and war", ["built temples only", "farmed olive trees", "trained Olympic athletes"], "Participation was a civic duty."],
  ["Sparta focused its civic life on\u2026", "military training and discipline", ["sea trade alone", "building libraries first", "electing a president"], "Its government mixed kings, a council and an assembly."],
  ["The rule of law in a polis meant\u2026", "laws, not a ruler's sudden whim, were supposed to guide decisions", ["laws never applied to citizens", "kings could ignore every rule", "only poets made laws"], "Written laws made power more predictable."],
  ["Solon of Athens is remembered for\u2026", "reforms that eased debt and opened more roles to citizens", ["founding Rome", "inventing the alphabet alone", "conquering Persia by himself"], "His changes prepared the way for wider democracy."],
  ["Cleisthenes helped shape Athenian democracy by\u2026", "reorganizing citizens into new tribes so old family power mattered less", ["banning all voting", "crowning himself pharaoh", "moving Athens to Egypt"], "His reforms widened participation."],
  ["Pericles praised Athens for\u2026", "citizen involvement, equality before the law and public debate", ["having no laws", "refusing to educate anyone", "ending all assemblies"], "His Funeral Oration described civic ideals."],
  ["Civic participation in Athens could include\u2026", "serving on juries, holding office by lot and speaking in the assembly", ["only watching sports", "paying no attention to laws", "leaving the city forever"], "Public service was expected of citizens."],
  ["Compared with many monarchies, a polis tied political identity to\u2026", "membership in one city community with shared laws", ["loyalty to a distant emperor alone", "having no laws", "living as a nomad with no city"], "Citizens belonged to their city-state."],
  ["A metic in Athens was\u2026", "a free foreigner who lived there but was not a full citizen", ["a king of Sparta", "an enslaved person who voted", "a child under five"], "Metics paid taxes but lacked full political rights."],
  ["Enslaved people in Greek city-states\u2026", "did much of the labor and had no political voice", ["ran the assembly", "chose the generals alone", "wrote all the laws"], "Citizenship rested on excluding many residents."],
  ["Ostracism in Athens let citizens\u2026", "vote to exile a powerful person for ten years", ["elect a king for life", "ban all trade", "end the jury system"], "It was meant to protect the democracy from tyranny."],
  ["The agora was\u2026", "the open marketplace and gathering place of a polis", ["a warship", "a mountain pass", "a Persian palace"], "Citizens met, traded and talked politics there."],
  ["Sparta's dual kings shared power with\u2026", "a council of elders and an assembly of citizens", ["the Athenian assembly alone", "the Persian emperor", "no other body"], "Checks limited any one ruler."],
  ["Helots in Sparta were\u2026", "a large dependent population that farmed under Spartan control", ["full voting citizens", "foreign ambassadors", "Olympic judges"], "Their labor freed Spartan citizens for military life."],
  ["Direct democracy means citizens\u2026", "vote on laws themselves rather than only through representatives", ["never vote", "let one family rule forever", "ban public debate"], "Athens practiced a form of it among male citizens."],
  ["How did Athens and Sparta differ on citizenship and power?", "Athens gave more male citizens a direct vote; Sparta kept tighter military control", ["Sparta invented democracy and Athens banned it", "both had identical governments", "neither had laws"], "Compare who could take part.", true],
  ["Why is the Greek idea of the polis still studied in civics?", "it linked citizenship, participation and the rule of law in one community", ["it banned all government", "it invented modern cars", "it ended written law"], "Later republics borrowed some of these ideas.", true],
  ["What is one limit of using Athens as a model for modern democracy?", "most residents, including women and enslaved people, could not vote", ["Athens had no assembly", "Athens never wrote laws", "Athens banned public speech"], "Who counted as a citizen mattered.", true],
  ["How did the rule of law support civic life in a polis?", "shared rules made decisions more predictable than one person's whim", ["laws removed all citizen duties", "laws banned assemblies", "laws applied only to foreigners"], "Predictable rules make participation safer.", true],
  ["Put these Athenian civic acts in a logical day: (1) hear a proposal, (2) debate it, (3) vote. The order is\u2026", "1, then 2, then 3", ["3, then 1, then 2", "2, then 3, then 1", "3, then 2, then 1"], "Debate comes before the vote.", true],
  ["How does US representative democracy differ from Athenian direct democracy?", "Americans mostly elect people to make laws for them", ["Americans never vote", "only generals may speak", "there are no written laws"], "Scale and representation changed the model.", true],
  ["Why might two Greek city-states share a language yet fight each other?", "each polis guarded its own independence and interests", ["they had no armies", "they were one single government", "they refused all trade forever"], "Autonomy defined the polis.", true],
];
const TRIBAL_POLICY: Q[] = [
  ["From about 1879 to 1934, federal \"allotment and assimilation\" policy tried to\u2026", "divide reservation land into individual plots and push Native people to adopt non-Native ways", ["return all land to tribes", "create new treaties that grew every reservation", "ban all farming"], "The Dawes Act of 1887 was a key allotment law."],
  ["Allotment on the Nez Perce and Coeur d'Alene reservations in the 1890s\u2026", "opened \"surplus\" land to non-Native settlers after plots were assigned", ["gave tribes more land than before", "ended all settlement nearby", "created Idaho Territory"], "Tribes lost large parts of their reservations."],
  ["Boarding schools in the assimilation period aimed to\u2026", "separate Native children from their languages and cultures", ["teach only tribal languages", "strengthen tribal governments", "return children to hunt bison"], "Many survivors later described harsh treatment."],
  ["The Indian Reorganization Act of 1934 encouraged tribes to\u2026", "write constitutions and strengthen their own governments", ["give up every acre of land", "move only to cities", "end all hunting rights"], "It marked the Tribal Reorganization period."],
  ["During the Termination and Relocation period (about 1953 to 1971), federal policy tried to\u2026", "end federal recognition for some tribes and move people to cities for jobs", ["expand every reservation", "create new treaties that grew tribal land", "ban all cities"], "Idaho's five federally recognized tribes kept recognition."],
  ["Self-determination policy from the late 1960s onward supports\u2026", "tribal governments running more of their own programs and services", ["ending tribal governments", "state control of every tribal election", "closing tribal schools"], "Tribes contract to run schools, health care and other services."],
  ["The federal trust responsibility means the United States must\u2026", "protect tribal lands, resources and treaty rights", ["choose every tribal leader", "collect tribal taxes for cities", "print tribal money"], "It grows out of treaties and federal law."],
  ["Treaty fishing and hunting rights for tribes such as the Nez Perce\u2026", "remain part of US law even off the reservation at usual places", ["ended when Idaho became a state", "apply only to tourists", "were never written down"], "Courts still uphold those promises."],
  ["In 2001, the US Supreme Court confirmed that the Coeur d'Alene Tribe owns\u2026", "the southern part of Lake Coeur d'Alene", ["the city of Boise", "Yellowstone National Park", "all of Montana"], "The case turned on reservation boundaries and the lakebed."],
  ["Tribal sovereignty means a tribe\u2026", "governs itself as a nation within the United States", ["is a department of the state government", "must follow every city ordinance without its own laws", "is a foreign country outside the US"], "Tribes deal government-to-government with the United States."],
  ["The five federally recognized tribes in Idaho are the Coeur d'Alene, Kootenai, Nez Perce, Shoshone-Bannock and\u2026", "Shoshone-Paiute", ["Cherokee", "Navajo", "Seminole"], "Each has its own government today."],
  ["An intended goal of allotment was individual farming; an unintended outcome was\u2026", "massive loss of tribal land to non-Native buyers", ["instant wealth for every tribal government", "the end of all settlement", "a ban on railroads"], "Much allotted land left tribal ownership."],
  ["Relocation programs promised city jobs but often\u2026", "left families without enough support far from their communities", ["built new reservations in every city", "ended all poverty overnight", "banned Native languages by choice of families alone"], "Outcomes fell short of the promises."],
  ["Self-determination differs from termination because it\u2026", "keeps federal recognition while expanding tribal control of programs", ["ends tribal governments", "gives all power to counties alone", "bans tribal businesses"], "Recognition and tribal authority both matter."],
  ["Idaho's Council on Indian Affairs brings together\u2026", "state lawmakers and tribal leaders", ["only city mayors", "foreign ambassadors", "school sports coaches"], "It supports government-to-government work."],
  ["Put these federal policy periods in time order: (1) Self-Determination, (2) Allotment and Assimilation, (3) Tribal Reorganization. The order is\u2026", "2, then 3, then 1", ["1, then 2, then 3", "3, then 1, then 2", "1, then 3, then 2"], "Allotment came first; self-determination is the most recent.", true],
  ["How did allotment change maps of Idaho reservations?", "reservations shrank as \"surplus\" land opened to settlers", ["reservations doubled in size", "all reservations disappeared", "Idaho gained no settlers"], "Look at the Nez Perce and Coeur d'Alene examples.", true],
  ["Why do tribes and the State of Idaho still negotiate about rivers and fish?", "treaty rights and shared resources require government-to-government work", ["tribes have no interest in fish", "only the president may fish", "rivers have no rules"], "Salmon and water cross jurisdictions.", true],
  ["What is one difference between a reservation and federal public land?", "a tribe governs a reservation; federal agencies manage most public land for the nation", ["they are exactly the same", "cities own every reservation", "no one may enter either"], "Ask who makes the rules.", true],
  ["How did the Indian Reorganization Act respond to allotment?", "it stopped further allotment and supported tribal constitutions", ["it sped up allotment", "it banned all tribal governments", "it ended the United States"], "Reorganization followed the allotment era.", true],
  ["Why is boarding-school history part of understanding assimilation policy?", "schools were a tool meant to erase Native languages and family ties", ["schools only taught tribal languages", "schools returned all land", "schools banned English"], "Policy reached into children's daily lives.", true],
  ["Which statement best fits Self-Determination today in Idaho?", "tribal governments run courts, police, schools and businesses while keeping federal recognition", ["tribes no longer exist", "only the governor runs tribal courts", "treaties have no force"], "Tribes are living, self-governing nations.", true],
  ["An intended outcome of termination was to \"free\" tribes from federal oversight; an unintended outcome was\u2026", "loss of services and status that harmed many communities", ["instant prosperity for every family", "growth of every reservation", "an end to all state governments"], "Policy effects were often damaging.", true],
  ["How do treaty rights connect past agreements to present Idaho?", "promises about hunting, fishing and land still bind the United States", ["treaties expire automatically each year", "only tourists hold treaty rights", "states may cancel treaties alone"], "Treaties are part of supreme federal law.", true],
  ["Why study federal Indian policy periods in order?", "each period changed tribal land, power and daily life in different ways", ["the periods never changed anything", "only one year matters", "Idaho had no tribes"], "Sequence shows cause and effect.", true],
];
const MAINE = (id: string) => from(MAINE_9, id);

export const SOCIAL_9: Unit[] = [
  bankUnit({
    id: "id-g9-governing-idaho",
    title: "Governing Idaho",
    emoji: "🗳️",
    blurb: "The state constitution, local governments and tribal sovereignty",
    parentNote: "How Idaho governs itself under the Constitution of the State of Idaho: its Declaration of Rights, the Legislature, the governor, the line-item veto and statewide officers, the elected Supreme Court, amendments, initiatives and referendums; its counties, cities, school districts and special districts and the taxes that fund them; and the sovereignty of the five federally recognized tribes, treaty rights to hunt and fish, the federal trust responsibility and leasing of tribal lands.",
    standards: ["9-12.GOV.45; 9-12.GOV.47; 9-12.GOV.44; 9-12.GOV.46", "the organization and powers of Idaho's state and local governments, lawmaking at each level, and tribal sovereignty and the federal responsibility to tribes"],
    items: GOVERNING,
  }),
  bankUnit({
    id: "id-g9-progressive-era",
    title: "Progressive Era Reforms",
    emoji: "📰",
    blurb: "Labor, suffrage, corruption and the Progressive response",
    parentNote: "Progressivism's impact on circumstances and policies: exploitation of labor and child labor, the spoils system and machine politics, muckraking and pure food laws, immigration tension, women's suffrage, Prohibition, race relations and the dark turn of eugenics, with Idaho's early suffrage and initiative tools as local links.",
    standards: ["9-12.US2.2", "Progressivism's impact on labor, government hiring, corruption, immigration, suffrage, Prohibition, race relations and related policies"],
    items: PROGRESSIVE,
  }),
  bankUnit({
    id: "id-g9-greek-polis",
    title: "The Greek Polis",
    emoji: "🏺",
    blurb: "Citizenship, democracy and the rule of law in Greek city-states",
    parentNote: "The Hellenic concept of the polis: what a city-state was, who counted as a citizen, Athenian direct democracy and civic participation, Sparta's military order, the rule of law, and how these ideas compare with modern representative democracy. Complements Grade 6 ancient Greece with a civic focus.",
    standards: ["9-12.WC.3", "the Hellenic concept of the polis, including democracy, citizenship, civic participation and the rule of law"],
    items: POLIS,
  }),
  bankUnit({
    id: "id-g9-tribal-policy",
    title: "Federal Indian Policy",
    emoji: "🪶",
    blurb: "Allotment, reorganization, termination and self-determination",
    parentNote: "How federal policies shaped relations with American Indian tribes from allotment and assimilation through tribal reorganization, termination and relocation, and self-determination, with Idaho examples from the Nez Perce, Coeur d'Alene and the other federally recognized tribes, treaty rights and the federal trust responsibility. Tribes are named as living, self-governing nations. Nothing sacred or ceremonial.",
    standards: ["9-12.US2.1", "federal policies that shaped relations with American Indian tribes from allotment through self-determination, and their intended and unintended outcomes"],
    items: TRIBAL_POLICY,
  }),
  copyOf(
    MAINE("me-g9-us-government"),
    {
      id: "id-g9-us-government",
      title: "How the Nation Governs",
      emoji: "🏛️",
      blurb: "Congress, the President, the courts and your rights",
      parentNote: "The United States government: the three articles that set up Congress, the presidency and the courts, terms and powers, checks and balances, the Bill of Rights and later amendments, landmark cases, and how the US system compares with a parliamentary one.",
      standards: ["9-12.GOV.7; 9-12.GOV.8; 9-12.GOV.9; 9-12.GOV.43", "limited government and checks and balances, the structure of the Constitution and amendments, the Bill of Rights, and federalism"],
    },
    NATION_EXTRA,
  ),
  copyOf(
    MAINE("me-g9-personal-finance"),
    {
      id: "id-g9-personal-finance",
      title: "Money Smarts",
      emoji: "💳",
      blurb: "Pay, interest, credit and risk",
      parentNote: "Personal finance: gross and net pay, simple and compound interest, the Rule of 72, discounts, credit cards and credit scores, budgets and emergency funds, banks and credit unions, insurance, and spreading risk across investments.",
      standards: ["9-12.EC.14; 9-12.EC.15; 9-12.EC.16; 9-12.EC.17; 9-12.EC.19; 9-12.EC.20; 9-12.EC.21; 9-12.EC.23", "financial goals and budgets, bank accounts, investments, credit and credit scores, insurance, and the taxes each citizen pays"],
    },
    FINANCE_EXTRA,
  ),
  copyOf(
    MAINE("me-g9-economics"),
    {
      id: "id-g9-economics",
      title: "Markets & the Economy",
      emoji: "📈",
      blurb: "GDP, inflation, the Fed and trade",
      parentNote: "Economics: GDP, inflation and unemployment, the Federal Reserve and fiscal policy, specialization, comparative advantage and trade, and economic systems, with examples from Idaho.",
      standards: ["9-12.EC.5; 9-12.EC.6; 9-12.EC.8; 9-12.EC.10; 9-12.EC.11", "the business cycle, economic systems, monetary and fiscal policy, and global trade and interdependence"],
    },
    ECONOMICS_EXTRA,
  ),
  copyOf(
    from(MINNESOTA_9, "mn-g9-supply-demand"),
    {
      id: "id-g9-supply-demand",
      title: "Supply & Demand",
      emoji: "⚖️",
      blurb: "How buyers and sellers set prices",
      parentNote: "Supply and demand: how prices change when buyers and sellers interact, equilibrium, shortages and surpluses, price ceilings and floors, and how scarcity and incentives shape choices, with examples from Idaho.",
      standards: ["9-12.EC.1; 9-12.EC.2; 9-12.EC.3", "supply and demand, scarcity and opportunity cost, how buyers and sellers set prices, and incentives in a market"],
    },
    SUPPLY_EXTRA,
  ),
];
