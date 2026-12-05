import type { Unit } from "../../types";
import { SOCIAL_9 as MAINE_9 } from "../../maine/units/social-g9";
import { bankUnit, type Q } from "../own";
import { copyOf, from } from "./kit";

// Rhode Island Grade 9 social studies, high school Civics: the history of voting rights in the United States, from
// Rhode Island's charter and the Dorr Rebellion to the amendments and the Voting Rights Act (SSHS.CVC.6.3); the Articles
// of Confederation and the compromises that shaped the Constitution (SSHS.CVC.2.3, SSHS.CVC.2.4, SSHS.CVC.3.1,
// SSHS.CVC.3.2, SSHS.CVC.3.3); plus a copy of Maine's United States government unit without its state's items, with
// Rhode Island items added. The rest of the course (foundations, elections, citizens and civic action, dissent and
// human rights) is practised with adopted units (see ../plan/social.ts).

const VOTING: Q[] = [
  ["Under its royal charter, Rhode Island let only men who owned land vote, so by 1840 most men…", "could not vote", ["voted twice", "had to vote every week", "voted for a king"], "Owning land was the rule for voting."],
  ["The Dorr Rebellion of 1841 and 1842 was a fight over…", "who had the right to vote", ["the price of tea", "the Erie Canal", "a border with Canada"], "Many working men were left out."],
  ["Thomas Wilson Dorr led a movement to…", "let more men vote", ["bring back a king", "close the State House", "end public schools"], "His followers wrote the People's Constitution."],
  ["After the Dorr Rebellion, Rhode Island adopted a new constitution in…", "1843", ["1663", "1776", "1920"], "It replaced the royal charter."],
  ["Which amendment said the right to vote cannot be denied because of race?", "the 15th Amendment", ["the 1st Amendment", "the 19th Amendment", "the 26th Amendment"], "It was ratified in 1870, after the Civil War."],
  ["Which amendment gave women the right to vote across the country?", "the 19th Amendment", ["the 13th Amendment", "the 15th Amendment", "the 24th Amendment"], "It was ratified in 1920."],
  ["Which amendment lowered the voting age to 18?", "the 26th Amendment", ["the 19th Amendment", "the 2nd Amendment", "the 15th Amendment"], "It was ratified in 1971, during the Vietnam War."],
  ["Which amendment ended poll taxes in federal elections?", "the 24th Amendment", ["the 19th Amendment", "the 10th Amendment", "the 26th Amendment"], "It was ratified in 1964."],
  ["A poll tax was a fee that people had to pay in order to…", "vote", ["drive", "go to school", "own a dog"], "It kept many poor voters from the polls."],
  ["The Voting Rights Act of 1965 banned…", "literacy tests used to keep people from voting", ["all elections", "voting by women", "secret ballots"], "It enforced the 15th Amendment."],
  ["The march from Selma to Montgomery in 1965 called for…", "voting rights for Black Americans", ["lower taxes on tea", "a new state flag", "the end of the Senate"], "Marchers crossed the Edmund Pettus Bridge."],
  ["The Seneca Falls Convention of 1848 is known for starting the movement for…", "women's rights, including the vote", ["the Revolution", "the Louisiana Purchase", "the railroad"], "It met in New York."],
  ["Susan B. Anthony was arrested in 1872 for…", "voting when women were not allowed to", ["stealing a horse", "starting a war", "printing money"], "She worked for women's suffrage for decades."],
  ["Suffrage means…", "the right to vote", ["the right to own land", "a type of tax", "a court case"], "Suffragists fought for it."],
  ["The 17th Amendment let voters choose their US senators directly instead of…", "state legislatures", ["the President", "the Supreme Court", "governors"], "It was ratified in 1913."],
  ["The Indian Citizenship Act of 1924 made Native Americans born in the United States…", "citizens", ["soldiers", "governors", "senators"], "Some states still blocked their votes for years."],
  ["Rhode Island's Elizabeth Buffum Chace led the state's campaign for…", "women's right to vote", ["a new capital", "lower taxes", "a bigger navy"], "She also worked to end slavery."],
  ["Voters who are not able to go to the polls on Election Day can often use…", "a mail ballot", ["a phone call to the President", "a letter to a newspaper", "a school vote"], "Rules for mail voting vary by state."],
  ["In the United States, who decides most rules for registering to vote?", "the states", ["the President alone", "other countries", "political parties"], "The Constitution limits what the rules can be."],
  ["The Dorr Rebellion led to the Supreme Court case Luther v. Borden (1849), which said deciding which state government was legitimate was a question for…", "Congress and the President, not the courts", ["the King of England", "the voters of Massachusetts", "the United Nations"], "The Court called it a political question.", true],
  ["Rhode Island's 1843 constitution let Black men vote again but kept a property rule for…", "men born in other countries", ["men born in Rhode Island", "all landowners", "veterans"], "Many Irish immigrants could not vote.", true],
  ["In 1888 Rhode Island's Bourn Amendment removed the property rule for voting by…", "naturalized citizens", ["women", "children", "senators"], "It ended a rule that kept many immigrants from voting.", true],
  ["In Shelby County v. Holder (2013), the Supreme Court ended the formula deciding which places needed approval before changing voting rules, from the…", "Voting Rights Act", ["Bill of Rights", "Articles of Confederation", "Homestead Act"], "Those places had to get federal approval first.", true],
  ["The 23rd Amendment gave electoral votes for President to…", "Washington, D.C.", ["Puerto Rico", "every city", "Canada"], "The capital is not a state.", true],
  ["Which change widened voting the most for young people?", "lowering the voting age from 21 to 18", ["ending the secret ballot", "adding a poll tax", "a literacy test"], "Many said if you can be drafted, you should vote.", true],
  ["Why did Dorr's supporters say the People's Constitution was legal?", "the people have the right to form their own government", ["the king approved it", "the Supreme Court wrote it", "it had no voters"], "They pointed to ideas in the Declaration of Independence.", true],
];

const NATION_EXTRA: Q[] = [
  ["After the 2020 census, Rhode Island has how many seats in the US House of Representatives?", "2", ["1", "38", "75"], "Seats are divided by population after each census."],
  ["Rhode Island has how many electoral votes for President?", "4", ["2", "38", "75"], "Its House seats plus its two senators."],
  ["Like every state, Rhode Island sends how many senators to the US Senate?", "2", ["4", "38", "75"], "Each state has equal votes in the Senate.", true],
];

const ARTICLES: Q[] = [
  ["The first written plan of government for the United States was the…", "Articles of Confederation", ["Bill of Rights", "Magna Carta", "Emancipation Proclamation"], "It took effect during the Revolution and afterward."],
  ["Under the Articles of Confederation, the national government could not…", "collect taxes on its own", ["make treaties at all", "send ambassadors", "declare war"], "It had to ask the states for money."],
  ["Under the Articles, each state in Congress had…", "one vote, no matter its size", ["votes by population only", "no vote", "votes by wealth only"], "Small and large states were equal."],
  ["Changing the Articles of Confederation required…", "agreement from all thirteen states", ["only the president", "a simple majority of cities", "approval from Britain"], "Unanimous consent made change almost impossible."],
  ["Under the Articles there was no…", "separate executive to carry out national laws", ["Congress", "state government", "army allowed anywhere"], "There was no national president."],
  ["Under the Articles there was also no…", "national court system", ["state courts", "Congress", "local towns"], "Disputes between states were hard to settle."],
  ["Congress under the Articles could…", "make treaties and settle western land claims", ["tax imports without asking", "force states to obey trade rules", "draft a national police force"], "Some powers existed; many key ones did not."],
  ["Shays' Rebellion (1786–1787) worried many leaders because it showed…", "the national government was too weak to keep order", ["taxes were too low", "states had no militias", "Britain still ruled"], "Farmers in Massachusetts rose against debt and courts."],
  ["A source from 1787 says Congress \"cannot raise a revenue.\" That complaint targets the Articles' lack of…", "taxing power", ["a capital city", "a flag", "state borders"], "Revenue means money from taxes."],
  ["Why did many merchants dislike the Articles?", "states set their own trade rules and taxed each other's goods", ["there were too many national taxes", "Congress banned all trade", "ports were closed forever"], "Trade barriers hurt business."],
  ["The Northwest Ordinance (1787), passed under the Articles, provided a plan to…", "admit new states from western lands", ["end all state governments", "restore the king", "ban all settlement"], "It was one lasting success of the Confederation Congress."],
  ["Rhode Island under the Articles often…", "blocked changes that needed every state's consent", ["led a strong national army", "collected national taxes for Congress", "wrote the Federalist Papers alone"], "Its \"no\" vote could stop amendments."],
  ["A timeline question: which came first?", "the Articles of Confederation", ["the Constitution of 1787", "the Bill of Rights", "the Louisiana Purchase"], "The Articles came before the Constitution."],
  ["Delegates met in Philadelphia in 1787 originally to…", "revise the Articles of Confederation", ["elect a king", "end all state governments", "join Canada"], "They soon wrote a new Constitution instead."],
  ["Which phrase best describes the Articles' national government?", "a loose league of states with a weak center", ["a strong unitary state", "a monarchy", "a military dictatorship"], "Sovereignty stayed mostly with the states."],
  ["Under the Articles, raising a national army usually meant…", "asking the states for troops and money", ["ordering a draft in every town", "hiring only foreign kings", "closing Congress"], "Congress lacked reliable funding."],
  ["A primary source complains that \"nine states must agree\" before Congress acts on important matters. That rule made…", "quick national action difficult", ["voting impossible", "state laws illegal", "treaties automatic"], "Supermajority rules slowed decisions."],
  ["Which power did the Confederation Congress lack that later hurt debt repayment?", "authority to collect national taxes", ["authority to meet", "authority to write letters", "authority to name a clerk"], "War debts went unpaid."],
  ["Why keep studying the Articles if they were replaced?", "they show why the Framers sought a stronger national government", ["they are still the only law", "they banned the Constitution", "they created the Supreme Court"], "Failures shaped the next design.", true],
  ["How did equal state votes under the Articles protect small states?", "Rhode Island's vote counted the same as Virginia's", ["only large states could vote", "cities outvoted states", "the king broke ties"], "Equality came with gridlock risks.", true],
  ["A merchant letter from 1785 says New York taxed goods from New Jersey. Under the Articles this was possible because…", "Congress could not regulate interstate commerce effectively", ["the Constitution already banned it", "only Britain set tariffs", "states had no ports"], "Trade fights pushed reform.", true],
  ["Which statement is a limitation of the Articles, not a strength?", "no independent national executive or judiciary", ["the Northwest Ordinance's path for new states", "Congress could declare war", "states kept local control of most daily life"], "Spot what the plan lacked.", true],
  ["Compared with the later Constitution, the Articles gave…", "far more power to the states than to the center", ["far more power to a president", "no role to the states", "a national income tax"], "Federalism later rebalanced power.", true],
  ["Which event sequence is correct?", "Articles → Shays' Rebellion → Constitutional Convention", ["Constitution → Articles → Declaration", "Bill of Rights → Articles → Revolution", "Louisiana Purchase → Articles → Jamestown"], "Pressure for reform grew in the 1780s.", true],
  ["A civics claim: \"The Articles failed mainly because Congress could not tax or regulate trade.\" The best supporting evidence is…", "Congress depended on state contributions and states taxed each other's goods", ["Congress built a huge navy alone", "every state begged for higher national taxes", "Britain collected US taxes"], "Match the claim to concrete limits.", true],
];

const COMPROMISES: Q[] = [
  ["At the Constitutional Convention, the Virginia Plan favored…", "representation in Congress based on population", ["one equal vote per state only", "rule by a king", "no national legislature"], "Large states liked it."],
  ["The New Jersey Plan favored…", "equal representation for every state", ["votes only by land area", "votes only by wealth", "no Congress"], "Small states liked it."],
  ["The Great Compromise created…", "a Senate with equal seats and a House by population", ["one house based only on wealth", "no elections", "a hereditary council"], "It blended both plans."],
  ["The Great Compromise is also called the…", "Connecticut Compromise", ["Missouri Compromise", "Compromise of 1850", "Kansas-Nebraska Act"], "Roger Sherman helped shape it."],
  ["Rhode Island did not send delegates to the 1787 Convention and was the…", "last of the thirteen states to ratify the Constitution", ["first state to ratify", "only state that wrote the Virginia Plan", "capital of the new nation"], "It waited until 1790."],
  ["The Three-Fifths Compromise counted enslaved people as…", "three-fifths of a person for representation and taxes", ["full voting citizens in every state", "not part of any population count", "double for northern seats"], "It increased Southern seats in the House."],
  ["Why is the Three-Fifths Compromise important to study?", "it wrote slavery into the structure of national power", ["it ended slavery immediately", "it gave women the vote", "it created Social Security"], "It shows compromise at a human cost."],
  ["Federalists supported the new Constitution because they wanted…", "a stronger national government", ["to restore the king", "to abolish all states", "to ban a Senate"], "Hamilton, Madison and Jay argued for ratification."],
  ["Anti-Federalists worried the Constitution…", "gave the national government too much power without clear rights", ["gave states too many rights already", "had too many presidents", "banned all taxes forever"], "Their pressure helped produce the Bill of Rights."],
  ["Influences on the Constitution included Enlightenment ideas, colonial charters, state constitutions and…", "experience under the Articles of Confederation", ["the Emancipation Proclamation", "the New Deal alone", "the United Nations Charter"], "Practice as well as theory shaped it."],
  ["\"We the People\" at the start of the Constitution expresses…", "popular sovereignty", ["divine right of kings", "rule by the largest army only", "colonial loyalty to Britain"], "Authority comes from the people."],
  ["Separation of powers divides government among…", "legislative, executive and judicial branches", ["only the states", "only cities", "only political parties"], "Each branch has its own role."],
  ["Federalism divides power between…", "the national government and the states", ["only the courts and the army", "only cities and towns", "only parties and newspapers"], "Both levels keep certain powers."],
  ["A short source: \"Equal suffrage in the Senate.\" That line points to the…", "Great Compromise", ["Three-Fifths Compromise", "Missouri Compromise", "Emancipation Proclamation"], "Two senators per state."],
  ["Which problem from the Articles did the commerce power in the Constitution address?", "states taxing and blocking each other's trade", ["too many national tariffs already", "a ban on all shipping", "a surplus of federal tax collectors"], "Congress gained power to regulate interstate commerce."],
  ["Which problem from the Articles did a national executive help address?", "no one person was clearly responsible for carrying out national laws", ["there were too many presidents already", "states had no governors", "courts ran the army alone"], "Article II created the presidency."],
  ["Ratification required approval by…", "nine of the thirteen states", ["all thirteen on the first day", "only Virginia", "only Rhode Island"], "Article VII set the rule."],
  ["The Federalist Papers were written mainly to…", "persuade New Yorkers (and others) to ratify the Constitution", ["repeal the Bill of Rights", "restore the Articles unchanged", "elect a king"], "They explained the new design."],
  ["A timeline: Constitutional Convention (1787), then…", "ratification debates and the Bill of Rights", ["the Articles of Confederation written for the first time", "Jamestown founded", "the Erie Canal opened first"], "Amendments followed soon after.", true],
  ["How did the Constitution \"fix\" the Articles' tax weakness?", "it gave Congress power to lay and collect taxes", ["it banned all taxes forever", "it let only cities tax", "it required British approval"], "Article I lists taxing power.", true],
  ["Why did small states accept the Great Compromise?", "the Senate gave every state equal power", ["the House ignored them forever", "they gained a king", "population no longer mattered anywhere"], "Equal Senate seats were the trade.", true],
  ["Why did large states accept the Great Compromise?", "the House of Representatives reflected population", ["the Senate erased their people count", "they lost all House seats", "only small states could tax"], "Population still shaped one chamber.", true],
  ["A fair reading of the Three-Fifths Compromise says it…", "increased slaveholding states' power without freeing enslaved people", ["abolished slavery in 1787", "gave enslaved people the vote", "had no effect on Congress"], "Tell the human and political truth.", true],
  ["Which claim best matches the idea that the Constitution was a product of compromise?", "competing state interests forced bargains on representation, commerce and slavery", ["everyone agreed on every clause at once", "Britain wrote the final draft", "no bargaining occurred"], "Compromise is the theme.", true],
  ["Rhode Island's late ratification shows that…", "consent of the states was contested, not automatic", ["the Constitution needed no states", "only one state mattered", "ratification was finished in 1776"], "Local politics shaped national union.", true],
];

const MAINE = (id: string) => from(MAINE_9, id);

export const SOCIAL_9: Unit[] = [
  bankUnit({
    id: "ri-g9-voting-rights",
    title: "Who Gets to Vote",
    emoji: "🗳️",
    blurb: "From the Dorr Rebellion to the Voting Rights Act",
    parentNote: "The history of voting rights: Rhode Island's landowner rule under its royal charter, the Dorr Rebellion and the 1843 constitution, the 15th, 17th, 19th, 23rd, 24th and 26th Amendments, Seneca Falls and Rhode Island suffragists, poll taxes and literacy tests, Selma and the Voting Rights Act, and recent court cases.",
    standards: ["SSHS.CVC.6.3", "the history of voting rights in the United States"],
    items: VOTING,
  }),
  bankUnit({
    id: "ri-g9-articles",
    title: "Articles of Confederation",
    emoji: "📜",
    blurb: "A weak national government and why it changed",
    parentNote: "The Articles of Confederation: structure and limits (no reliable taxing power, weak commerce power, no separate executive or national judiciary), equal state votes, successes such as the Northwest Ordinance, Shays' Rebellion, and Rhode Island's role in blocking unanimous amendments—practice with short sources and timelines.",
    standards: ["SSHS.CVC.2.3", "structure, provisions and limitations of the Articles of Confederation"],
    items: ARTICLES,
  }),
  bankUnit({
    id: "ri-g9-constitutional-compromises",
    title: "Constitutional Compromises",
    emoji: "⚖️",
    blurb: "From plans and bargains to ratification",
    parentNote: "Creating the Constitution: influences on the document, the Virginia and New Jersey plans, the Great Compromise, the Three-Fifths Compromise told plainly, federalism and separation of powers, Federalists and Anti-Federalists, and Rhode Island's late ratification.",
    standards: ["SSHS.CVC.2.4; SSHS.CVC.3.1; SSHS.CVC.3.2; SSHS.CVC.3.3", "creating the government of the new United States, influences on the Constitution, the Constitution as a product of compromise, and the Constitution and slavery"],
    items: COMPROMISES,
  }),
  copyOf(
    MAINE("me-g9-us-government"),
    {
      id: "ri-g9-us-government",
      title: "How the Nation Governs",
      emoji: "🏛️",
      blurb: "Congress, the President, the courts and your rights",
      parentNote: "The United States government: the three articles that set up Congress, the presidency and the courts, terms and powers, checks and balances, the Bill of Rights and later amendments, landmark cases, and how the US system compares with a parliamentary one, with Rhode Island's seats in Congress.",
      standards: ["SSHS.CVC.3.4; SSHS.CVC.4.1; SSHS.CVC.4.2; SSHS.CVC.4.3; SSHS.CVC.4.4", "civil rights and civil liberties, checks and balances, and the roles and powers of the legislative, executive and judicial branches"],
    },
    NATION_EXTRA,
  ),
];
