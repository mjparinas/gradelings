import type { Unit } from "../../types";
import { bankUnit, type Q } from "../own";

// Utah Grade 3 social studies: First Amendment rights (3.1.4) and taxes, budgets and spending (3.3.6).

const FIRST_AMENDMENT: Q[] = [
  ["The First Amendment is part of the…", "Bill of Rights", ["Constitution's article on voting only", "Utah state flag"], "The first ten amendments protect individual freedoms."],
  ["The First Amendment protects freedom of…", "speech", ["owning a car", "skipping all laws"], "People can express ideas."],
  ["Writing a letter to the editor of a Utah newspaper about a park is an example of freedom of the…", "press", ["army", "court"], "Press includes sharing news and opinions."],
  ["People meeting peacefully at the Utah Capitol to share their views use freedom of…", "assembly", ["speech only if alone", "religion only"], "Assembly means gathering peacefully."],
  ["Asking the Salt Lake City Council to fix a sidewalk is using the right to…", "petition the government", ["vote in a national election only", "ignore laws"], "Petition means asking leaders to act."],
  ["Freedom of religion means people in Utah may…", "practice their faith or choose not to", ["be forced to join one church", "never meet with others"], "The government cannot establish one religion for all."],
  ["A student respectfully disagrees with a class rule and explains why. That uses freedom of…", "speech", ["assembly only", "press only"], "Sharing ideas respectfully is speech."],
  ["A family attends worship in Provo or chooses not to. The First Amendment protects…", "religious freedom", ["only one denomination", "paying no taxes ever"], "Belief is a personal right."],
  ["A reporter interviews a mayor about water in the Great Salt Lake. This relates to freedom of the…", "press", ["petition", "military"], "Journalists share information with the public."],
  ["Marching in a peaceful parade on Pioneer Day to celebrate heritage uses freedom of…", "assembly", ["religion only", "taxes"], "Peaceful parades are gatherings."],
  ["A class collects signatures asking for safer crosswalks near school. That is a…", "petition", ["tax bill", "jury trial"], "Petitions ask government to respond."],
  ["Which is protected by the First Amendment?", "speaking at a public meeting", ["robbing a store", "vandalizing a sign"], "Rights come with following other laws."],
  ["Which is NOT a First Amendment freedom?", "the right to drive any speed", ["freedom of speech", "freedom of religion"], "Driving rules are not in the First Amendment."],
  ["The Bill of Rights limits government power so that…", "individuals keep important freedoms", ["only the President decides everything", "states have no laws"], "It protects people from government abuse."],
  ["Singing a song about caring for the Jordan River at a community fair is…", "protected expression", ["always illegal", "only for adults"], "Creative expression is often speech."],
  ["People with different beliefs can live in the same Utah neighborhood because…", "religious freedom lets them choose how to worship", ["everyone must think alike", "churches run the government"], "Diversity of belief is allowed."],
  ["A podcast episode explaining how dams affect Utah rivers relates to freedom of the…", "press", ["assembly", "jury"], "Media can inform the public."],
  ["When citizens peacefully protest a law at the Capitol, they use…", "assembly and speech", ["unlimited violence", "no rights at all"], "Peaceful protest is protected."],
  ["Writing to a state senator about school funding is exercising the right to…", "petition", ["remain silent forever", "avoid all taxes"], "Elected officials hear from citizens."],
  ["The First Amendment does NOT mean speech is…", "free from all consequences or harassment of others", ["allowed in many public forums", "part of being a citizen"], "Other laws still forbid threats and harm.", true],
  ["A student wears a shirt with a message about recycling in Logan. As long as school rules allow it, this is often…", "protected speech", ["always banned", "only for teachers"], "Schools have their own policies within the law.", true],
  ["Why might freedom of the press matter during a Wasatch Front wildfire?", "reporters share safety information and official updates", ["press stops all fires", "only the mayor may speak"], "People need trustworthy news.", true],
  ["A group meets at a library in Ogden to plan a food drive. Their meeting is an example of…", "peaceful assembly", ["petition only", "a court trial"], "They gathered for a cause.", true],
  ["Which pair are both First Amendment rights?", "religion and petition", ["taxes and voting age", "driving and fishing"], "Both appear in the First Amendment.", true],
  ["Utah's Constitution also protects rights, but the US First Amendment applies…", "nationwide, including in Utah", ["only in Washington, D.C.", "only on Tribal land"], "Federal rights cover all states.", true],
  ["A child asking the city to add playground equipment near the Jordan River Park is using…", "petition", ["freedom of the press only", "the right to vote at age eight"], "Anyone can ask leaders for change.", true],
];

const TAXES: Q[] = [
  ["Governments collect taxes to pay for…", "services such as schools, roads and firefighters", ["private birthday gifts only", "toys for one family"], "Taxes fund shared needs."],
  ["A budget is a plan for…", "how money will be spent and saved", ["ignoring all costs", "printing unlimited coins at home"], "Leaders decide priorities in a budget."],
  ["When a Utah city fixes potholes on streets near the Wasatch Front, it often uses…", "tax money", ["only lemonade stand profits", "foreign aid only"], "Local taxes maintain roads."],
  ["Salt Lake City parks with playgrounds are partly paid for by…", "taxes from residents and businesses", ["volunteers alone with no cost", "selling the Great Salt Lake"], "Public parks need public funding."],
  ["Utah public schools receive money from…", "state and local taxes", ["only student lunch payments", "only federal parks"], "Education is a major budget item."],
  ["If a town has limited tax money, leaders must make…", "trade-offs and choose what to fund first", ["everything free with no choices", "no decisions"], "Scarcity means choices."],
  ["Property taxes in Utah help pay for…", "schools and local services", ["only national defense alone", "private vacations"], "Home and business taxes support the community."],
  ["Sales tax on items bought in Provo helps…", "fund state and city services", ["only store owners personally", "hide all government spending"], "Each purchase adds a small tax."],
  ["Why can't every road and park project happen at once?", "there is only so much tax money each year", ["leaders refuse to plan", "taxes are illegal"], "Budgets set limits."],
  ["Voters and elected officials influence spending when they…", "choose leaders and give input on priorities", ["never speak to government", "only print money at home"], "Citizens take part in decisions."],
  ["Firefighters who protect neighborhoods near the Great Salt Lake are paid through…", "public funds from taxes", ["only bake sales", "ticket sales to movies"], "Emergency services are public."],
  ["A trade-off in a city budget might be…", "building a new library or fixing more bridges", ["getting everything with no cost", "ending all schools"], "Choosing one use means less for another."],
  ["State taxes help Utah maintain highways that connect…", "cities such as Salt Lake City and St. George", ["only hiking trails with no roads", "the Moon"], "Interstates need upkeep."],
  ["When tax money goes to cleaning air and water, it benefits…", "many people in the community", ["only one household", "no one"], "Public health is a shared goal."],
  ["A school board decides how to use its share of tax money for…", "teachers, supplies and buildings", ["private shopping sprees", "space travel only"], "Boards set school budgets."],
  ["Taxes are collected so government can provide services that…", "are hard for one person to provide alone", ["no one wants", "only tourists use"], "Think of roads and police."],
  ["If Utah has a dry year and less water, budgets may need to fund…", "drought relief and water projects", ["unrelated space missions only", "nothing at all"], "Emergencies shape spending."],
  ["Listening at a city council meeting in Ogden helps citizens understand…", "how leaders plan to spend tax money", ["secret passwords", "only sports scores"], "Meetings are public."],
  ["Income tax helps the state pay for education and…", "other programs lawmakers approve", ["only fireworks", "private cars for everyone"], "Legislatures set priorities."],
  ["A community wants both a new recreation center and lower taxes. That shows…", "trade-offs because more services often need more funding", ["unlimited free money", "no need for budgets"], "Wants can conflict.", true],
  ["When the Utah Legislature debates the state budget, they are deciding…", "how to divide tax revenue among schools, health and roads", ["only the color of the flag", "private bank accounts"], "The yearly budget is a big law.", true],
  ["Local taxes from businesses along the Wasatch Front also support…", "police, libraries and snow removal", ["only owners' homes personally", "foreign governments"], "Businesses contribute through taxes.", true],
  ["If citizens want more trail maintenance in the canyons, they might…", "ask leaders to put it in the budget and explain why it matters", ["expect trails to fix themselves", "avoid paying any taxes ever"], "Public input shapes priorities.", true],
  ["A family pays sales tax on groceries and goods; that money joins…", "pools that fund state and city services", ["one teacher's pocket only", "no public use"], "Small taxes add up.", true],
  ["When tax revenue is lower than planned, governments may…", "delay projects or find savings", ["ignore all bills", "close the entire country"], "Budgets must balance reality.", true],
  ["Understanding taxes and budgets helps Utah families…", "see how public decisions affect schools and services", ["avoid all community life", "never vote as adults"], "Civics connects to daily life.", true],
];

export const SOCIAL_3: Unit[] = [
  bankUnit({
    id: "ut-g3-first-amendment",
    title: "First Amendment Rights",
    emoji: "📜",
    blurb: "Speech, religion, press, assembly and petition",
    parentNote:
      "The five freedoms protected by the First Amendment, with examples from Utah communities. Role-plays and class discussions about using rights responsibly go beyond this practice.",
    standards: ["3.1.4", "identifying the rights protected by the First Amendment in the Bill of Rights"],
    items: FIRST_AMENDMENT,
  }),
  bankUnit({
    id: "ut-g3-taxes-and-budgets",
    title: "Taxes and Government Spending",
    emoji: "🏛️",
    blurb: "Why governments collect taxes and how budgets work",
    parentNote:
      "Why governments collect taxes, how budgets set trade-offs, and how Utah examples such as schools, roads and parks are funded. Simulating a class budget is best done at school.",
    standards: ["3.3.6", "why governments collect taxes and how they decide spending"],
    items: TAXES,
  }),
];