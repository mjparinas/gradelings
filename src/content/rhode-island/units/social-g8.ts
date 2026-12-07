import type { Unit } from "../../types";
import { bankUnit, type Q } from "../own";

// Rhode Island Grade 8 social studies, government and civic life: the state's own government within the federal
// system, from its 39 cities and towns (SS8.4.1) and the General Assembly, governor and courts (SS8.4.2) to the
// Narragansett Indian Tribe's own government (SS8.4.3) and which level of government handles what (SS8.4.4). The
// national side (rights, the branches, judicial review, civil rights and the media) is practised with adopted units
// (see ../plan/social.ts).

const GOVERNING: Q[] = [
  ["Rhode Island's lawmaking body, with a Senate and a House of Representatives, is called the…", "General Assembly", ["Town Meeting", "Parliament", "Supreme Court"], "Both chambers meet at the State House."],
  ["Rhode Island's State House, where the General Assembly meets, is in…", "Providence", ["Newport", "Westerly", "Boston"], "It is the capital city."],
  ["How many members sit in the Rhode Island Senate?", "38", ["2", "75", "100"], "The House is about twice as big."],
  ["How many members sit in the Rhode Island House of Representatives?", "75", ["38", "435", "13"], "It is the larger chamber."],
  ["Members of the General Assembly are elected for terms of…", "two years", ["six years", "life", "ten years"], "Every seat is on the ballot every other year."],
  ["The head of Rhode Island's executive branch is the…", "governor", ["mayor", "chief justice", "speaker"], "This leader is elected by the whole state."],
  ["Rhode Island's governor is elected for a term of…", "four years", ["one year", "ten years", "life"], "It used to be two years."],
  ["Which official takes over if the governor cannot serve?", "the lieutenant governor", ["the mayor of Providence", "the President", "a senator"], "This officer is next in line."],
  ["Rhode Island voters elect five general officers: the governor, lieutenant governor, attorney general, general treasurer and…", "secretary of state", ["chief of police", "school principal", "fire chief"], "This officer runs elections and keeps state records."],
  ["Rhode Island's highest court is the…", "Rhode Island Supreme Court", ["General Assembly", "town council", "school committee"], "It is the top of the state's judicial branch."],
  ["A bill passed by the General Assembly becomes law when it is…", "signed by the governor", ["printed in a newspaper", "read in school", "voted on by the Supreme Court"], "The executive approves or vetoes it."],
  ["When the governor rejects a bill, it is called a…", "veto", ["ballot", "census", "pledge"], "The General Assembly can try to override it."],
  ["Rhode Island is divided into how many cities and towns?", "39", ["5", "50", "100"], "Each has its own local government."],
  ["Rhode Island has five counties, but county governments…", "do not exist", ["run every school", "make state laws", "elect the governor"], "Cities and towns do the local work."],
  ["Many Rhode Island cities are led by a mayor and a…", "city council", ["royal court", "General Assembly", "Supreme Court"], "The council passes local rules."],
  ["Most Rhode Island towns make local decisions through a…", "town council", ["state senate", "federal court", "Congress"], "It is the town's lawmaking body."],
  ["In most Rhode Island cities and towns, public schools are run by an elected…", "school committee", ["state senate", "US Congress", "Supreme Court"], "It is a local body."],
  ["The Narragansett Indian Tribe has its own government, led by a chief sachem and a…", "tribal council", ["county board", "royal governor", "school committee"], "It is a sovereign nation."],
  ["The Narragansett Indian Tribe was recognized by the United States government in…", "1983", ["1663", "1776", "2020"], "Federal recognition means a government-to-government relationship."],
  ["Narragansett tribal lands are in the town of…", "Charlestown", ["Providence", "Newport", "Woonsocket"], "It is in southern Rhode Island."],
  ["Which level of government prints money and runs the post office?", "the national government", ["the town council", "the school committee", "the state government"], "These jobs are the same across the country."],
  ["Which level of government issues driver's licenses in Rhode Island?", "the state government", ["the national government", "a town council", "the school committee"], "The state's Division of Motor Vehicles does it."],
  ["Which level of government usually picks up trash and plows local streets?", "the city or town", ["the national government", "the Supreme Court", "Congress"], "These are local services."],
  ["Rhode Island's first constitution, written after the Dorr Rebellion, took effect in…", "1843", ["1663", "1776", "1986"], "Before that, the colony's royal charter was the plan of government.", true],
  ["Before 1843, Rhode Island was governed under a royal charter from King Charles II granted in…", "1663", ["1492", "1776", "1900"], "It promised freedom of religion.", true],
  ["In 2004 Rhode Island voters approved an amendment to strengthen…", "the separation of powers", ["the monarchy", "county governments", "the draft"], "It limited lawmakers serving on executive boards.", true],
  ["Rhode Island voters often see questions on the ballot asking whether the state may…", "borrow money for projects", ["choose a king", "close the post office", "print money"], "These are called bond questions.", true],
  ["When both the state and a tribal government have a say over the same land, they settle questions by…", "agreements and the courts", ["a coin toss", "ignoring the law", "asking another country"], "Sovereign governments work out jurisdiction.", true],
];

// The Narragansett Indian Tribe's government and the long question of who governs its land (SS8.4.3, SS8.4.4): the
// 1709 guardianship, the 1880 law, the 1975 land claim and the 1978 Rhode Island Indian Claims Settlement Act, federal
// acknowledgment in 1983, trust land and Carcieri v. Salazar. Facts follow the Bureau of Indian Affairs' petition record
// and press release, 25 U.S.C. § 1701 and following, and the Supreme Court's opinion. The tribe is described in the
// present tense as a living, self-governing nation; nothing sacred or ceremonial is asked.
const NARRAGANSETT: Q[] = [
  ["Which of these is a federally recognized tribal government in Rhode Island?", "the Narragansett Indian Tribe", ["the Providence City Council", "the Newport School Committee", "the Rhode Island Senate"], "It is the only federally recognized tribe in the state."],
  ["The Narragansett Indian Tribe today also includes descendants of the…", "Eastern Niantic", ["Inca", "Aztec", "Maya"], "The two peoples shared land and joined together after King Philip's War."],
  ["The Narragansett homeland once covered much of what is now…", "Rhode Island", ["Florida", "Alaska", "Oregon"], "Narragansett Bay carries the people's name."],
  ["In 1709, the Colony of Rhode Island placed the Narragansett under…", "colonial guardianship", ["the rule of France", "a United States treaty", "the city of Boston"], "The colony appointed people to oversee tribal land."],
  ["In 1880, the Rhode Island General Assembly passed a law that claimed to…", "end the tribe's government and buy its land", ["make the tribe a state", "give the tribe more land", "move the State House to Charlestown"], "The tribe never stopped working to win both back."],
  ["Under the 1880 law, the state paid $5,000 for nearly all the tribe's land, leaving it about…", "two acres", ["two thousand acres", "half the state", "all of Block Island"], "The tribe kept the lot around its meeting house."],
  ["After the 1880 law, the tribe began working almost at once to…", "regain its land and tribal status", ["move to Europe", "sell its last two acres", "become a town"], "The work took about a century."],
  ["The Rhode Island Indian Claims Settlement Act of 1978 gave the tribe…", "1,800 acres in Charlestown", ["the whole state", "Aquidneck Island", "the State House"], "Half came from the state and half was bought with federal money."],
  ["In exchange for the land in the 1978 settlement, the tribe agreed to…", "drop its other land claims in Rhode Island", ["leave Rhode Island", "give up its government", "stop speaking its language"], "Both sides gave something up."],
  ["Who signed the Rhode Island Indian Claims Settlement Act into law?", "President Jimmy Carter", ["King Charles II", "Roger Williams", "President George Washington"], "Congress passed it in 1978."],
  ["The 1978 settlement was worked out by the tribe, the State of Rhode Island, private landowners and…", "the Charlestown town council", ["the King of England", "a foreign country", "the Providence fire department"], "Many governments and people had a stake."],
  ["Narragansett tribal members choose their leaders by…", "voting in tribal elections", ["a coin toss", "an order from the governor", "a vote of the town council"], "The tribe runs its own elections."],
  ["Because the Narragansett Indian Tribe is federally recognized, it has a government-to-government relationship with…", "the United States", ["only the city of Providence", "the school committee", "a private company"], "Sovereign governments deal with each other directly."],
  ["Federal recognition lets the tribe run programs with federal support, such as…", "housing and health care for members", ["printing money", "running the US Navy", "choosing the governor"], "Tribal governments serve their people."],
  ["Which government decides who is a citizen of the Narragansett Indian Tribe?", "the tribe", ["the State of Rhode Island", "the town of Charlestown", "the US Congress"], "Deciding membership is a power of a sovereign nation."],
  ["A Narragansett tribal member who lives in Charlestown is also a citizen of…", "Rhode Island and the United States", ["no other government", "England", "only the tribe"], "A person can be a citizen of a tribe, a state and the nation at once."],
  ["Roger Williams's 1643 book A Key into the Language of America recorded…", "Narragansett words and phrases", ["the US Constitution", "Dutch sea charts", "French recipes"], "Williams learned the language from Narragansett neighbors."],
  ["The Tomaquag Museum in Exeter shares…", "the history and culture of Native peoples of southern New England", ["only dinosaur bones", "only race cars", "only sailing ships"], "It works closely with Native communities."],
  ["When the State of Rhode Island and the tribe disagree about which laws apply on tribal land, the question is often decided by…", "federal courts", ["a town festival", "the school committee", "a coin toss"], "Courts read the 1978 settlement and other laws."],
  ["Between 1927 and 1937, federal officials refused to help the Narragansett, saying the tribe was under the jurisdiction of…", "the state, not the federal government", ["another tribe", "the city of Boston", "England"], "This answer would matter again in 2009.", true],
  ["In 1975, the Narragansett sued to get back about 3,200 acres in Charlestown, arguing that the land was sold without…", "the approval of the federal government", ["a building permit", "a vote of the town library", "a newspaper ad"], "A federal law from 1790 requires that approval.", true],
  ["Why did the 1975 lawsuit worry many Charlestown landowners?", "it clouded who owned land in the town", ["it closed the beaches forever", "it moved the town", "it raised the speed limit"], "Unsettled claims made land hard to buy or sell.", true],
  ["Under the 1978 settlement, the tribe's settlement lands are subject to…", "Rhode Island's civil and criminal laws", ["no laws at all", "the laws of another country", "only town parking rules"], "That is different from many reservations in other states.", true],
  ["In 1988, the United States took the 1,800 acres into trust, which means the land is…", "held by the federal government for the tribe", ["sold to private owners", "owned by the town of Charlestown", "given to the state"], "Trust land can't be sold without federal approval.", true],
  ["In Carcieri v. Salazar (2009), the Supreme Court ruled that more land could not be taken into trust for the tribe because it was not under federal jurisdiction in…", "1934", ["1636", "1776", "2000"], "The Indian Reorganization Act was passed in 1934.", true],
  ["In 2006, a federal appeals court ruled that Rhode Island could enforce its cigarette tax on the tribe's settlement lands because of…", "the 1978 settlement", ["the 1663 charter", "the Dorr Rebellion", "the Treaty of Paris"], "The settlement made those lands subject to state law.", true],
  ["In 1924, Congress passed a law that made Native Americans born in the United States…", "US citizens", ["kings", "soldiers for life", "residents of Europe"], "It is called the Indian Citizenship Act.", true],
];

export const SOCIAL_8: Unit[] = [
  bankUnit({
    id: "ri-g8-governing-rhode-island",
    title: "Rhode Island's Government",
    emoji: "🏛️",
    blurb: "The State House, 39 cities and towns, and the Narragansett",
    parentNote: "How Rhode Island governs itself within the federal system: the General Assembly's 38 senators and 75 representatives, the governor and the other general officers, the state Supreme Court, how a bill becomes law, 39 cities and towns with no county government, school committees, the Narragansett Indian Tribe's own government, which level of government does which job, and the state's constitutions from the 1663 charter to today.",
    standards: ["SS8.4.1; SS8.4.2; SS8.4.3; SS8.4.4", "local governments, Rhode Island state government, tribal governments, and government jurisdiction"],
    items: GOVERNING,
  }),
  bankUnit({
    id: "ri-g8-narragansett-nation",
    title: "The Narragansett Nation & the State",
    emoji: "📜",
    blurb: "A tribal government and who governs its land",
    parentNote:
      "The Narragansett Indian Tribe as a self-governing nation and the long question of who governs its land: colonial guardianship in 1709, the 1880 law that claimed to end the tribe's government, the 1975 land claim, the 1978 Rhode Island Indian Claims Settlement Act and its 1,800 acres in Charlestown, federal acknowledgment in 1983, trust land, Carcieri v. Salazar, tribal elections and membership, and how tribal, state and federal law meet.",
    standards: ["SS8.4.3; SS8.4.4", "tribal governments, and which government has jurisdiction over what"],
    items: NARRAGANSETT,
  }),
];
