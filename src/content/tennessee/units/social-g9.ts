import type { Unit } from "../../types";
import { bankUnit, type Q } from "../own";

// Tennessee Grade 9 social studies, United States Government and Civics: Tennessee in Congress (GC.16), the structures
// and functions of Tennessee's executive, legislative and judicial departments (GC.39), local governments in Tennessee
// (GC.40) and finding current officials (GC.41). Officials are taught by office, not by name, so the unit stays true
// after an election.

const GOVERNING: Q[] = [
  ["How many US senators does Tennessee have?", "2", ["9", "33"], "Every state has two."],
  ["How many members does Tennessee send to the US House of Representatives?", "9", ["2", "99"], "Seats depend on population."],
  ["The number of Tennessee's US House seats is set by…", "the census every ten years", ["the governor", "a coin toss"], "This is apportionment."],
  ["US senators from Tennessee serve terms of…", "six years", ["two years", "four years"], "A third of the Senate is elected every two years."],
  ["Tennessee's legislative department is the…", "General Assembly", ["Supreme Court", "Cabinet"], "It meets in the State Capitol in Nashville."],
  ["Tennessee's state Senate has how many members?", "33", ["99", "100"], "State senators serve four-year terms."],
  ["Tennessee's state House of Representatives has how many members?", "99", ["33", "435"], "House members serve two-year terms."],
  ["The head of Tennessee's executive department is the…", "governor", ["lieutenant governor", "attorney general"], "The governor serves a four-year term."],
  ["In Tennessee, the lieutenant governor is also…", "the Speaker of the state Senate", ["the mayor of Nashville", "a Supreme Court justice"], "The Senate elects its speaker."],
  ["Tennessee's highest court is the Tennessee Supreme Court, with…", "five justices", ["nine justices", "one judge"], "It hears appeals on state law."],
  ["Tennessee has three grand divisions. The state constitution says no more than two Supreme Court justices may come from…", "the same grand division", ["the same family", "the same county"], "It keeps the court balanced across the state."],
  ["The governor's power to reject a bill passed by the General Assembly is the…", "veto", ["census", "filibuster"], "In Tennessee, a simple majority of each house can override it."],
  ["Tennessee has how many counties?", "95", ["50", "100"], "Each county has its own government."],
  ["A county government in Tennessee is led by a county mayor and a…", "county commission", ["state senate", "school board only"], "The commission sets the county budget."],
  ["A metro government, such as Nashville-Davidson County, is…", "a city and county joined into one government", ["a subway system", "a state agency"], "Nashville joined with its county in 1963."],
  ["Cities and towns in Tennessee get their powers from…", "the state, through charters and state law", ["the federal government alone", "the county commission alone"], "Local governments are created by the state."],
  ["Which level of government in Tennessee usually runs public schools day to day?", "local school districts", ["the US Congress", "the Tennessee Supreme Court"], "Districts are run by elected school boards."],
  ["Tennessee does not tax wages, so the state relies heavily on…", "the sales tax", ["a wage tax", "a tariff"], "Tennessee has one of the highest combined sales tax rates."],
  ["How can you find out who represents your district in the General Assembly?", "look up your address on the General Assembly's or the county election office's website", ["ask the President", "check a road map"], "Districts are drawn by address."],
  ["Which officials are elected statewide in Tennessee?", "the governor", ["the attorney general", "the secretary of state"], "The other two are chosen in other ways.", true],
  ["Tennessee's attorney general is chosen by…", "the Tennessee Supreme Court", ["the voters", "the governor alone"], "Tennessee is unusual in this.", true],
  ["Tennessee's secretary of state, treasurer and comptroller are elected by…", "the General Assembly", ["the voters", "the Supreme Court"], "They are chosen in a joint session.", true],
  ["Under Tennessee's Plan, appellate judges are appointed by the governor, confirmed by the General Assembly and then…", "face yes-or-no retention elections", ["serve for life with no vote", "are chosen by lottery"], "Voters decide whether to keep them.", true],
  ["How are federal and state powers shared in Tennessee?", "the federal government handles matters like defense, and the state handles matters like driver's licenses", ["the state runs the army", "the federal government sets every local speed limit"], "This is federalism.", true],
  ["Why do Tennessee's county and city budgets depend on the state?", "the state shares tax money and sets rules on what local taxes they may raise", ["the state sets no rules", "local governments print their own money"], "Local and state finances are linked.", true],
  ["A Tennessee voter who disagrees with a state law can…", "contact their state legislators or vote in the next election", ["ignore it with no consequence", "veto it personally"], "Citizens take part in many ways.", true],
];

// Economics E.33: how price stability, full employment and economic growth shape fiscal (Congress/president:
// taxes and spending) and monetary (Federal Reserve: interest rates) policy. Scenario practice beyond the
// adopted units that introduce those tools.

const INFLATION_JOBS: Q[] = [
  ["Inflation means…", "prices across the economy keep rising", ["only one product gets cheaper", "everyone gets a raise with no price change"], "A general rise in the price level."],
  ["Full employment means…", "almost everyone who wants a job can find one", ["nobody ever changes jobs", "the government hires every worker"], "Some short-term job changes still happen."],
  ["Economic growth usually means…", "the economy's output rises over time", ["prices fall to zero", "banks close"], "GDP is one common measure."],
  ["Fiscal policy is set mainly by…", "Congress and the president, through taxes and spending", ["the Federal Reserve alone", "city mayors alone"], "Budgets and tax laws are fiscal tools."],
  ["Monetary policy is set by…", "the Federal Reserve", ["state legislatures", "school boards"], "It steers interest rates and the money supply."],
  ["If inflation is rising fast, the Federal Reserve often…", "raises interest rates to slow borrowing and spending", ["cuts every tax to zero", "orders stores to lower prices"], "Higher rates cool demand."],
  ["Raising interest rates usually makes loans…", "more expensive", ["free", "illegal"], "Borrowers pay more."],
  ["When borrowing costs more, people and businesses often…", "spend and invest less", ["buy more on credit", "ignore prices"], "That can slow inflation."],
  ["If unemployment is high in a recession, Congress and the president might…", "cut taxes or increase spending to boost demand", ["raise interest rates", "ban all hiring"], "Fiscal stimulus aims to create jobs."],
  ["Cutting income taxes in a downturn is an example of…", "expansionary fiscal policy", ["monetary policy by the Fed", "a tariff on imports"], "Taxes and spending are fiscal."],
  ["Increasing federal spending on roads during high unemployment is…", "fiscal policy meant to support jobs and growth", ["the Fed setting bank rates", "a state sales-tax holiday only"], "Congress passes spending bills."],
  ["If the Fed lowers interest rates, borrowing usually becomes…", "cheaper", ["impossible", "more expensive"], "Lower rates can encourage spending and hiring."],
  ["Lowering interest rates is often used when…", "unemployment is high and growth is weak", ["inflation is already runaway", "prices are falling too slowly for no reason"], "Easy money can support demand."],
  ["Price stability as a policy goal means leaders try to…", "keep inflation low and steady", ["freeze every wage forever", "ban all price tags"], "Stable prices help planning."],
  ["When inflation is the bigger worry, policy makers often…", "tighten money (higher rates) rather than add big stimulus", ["print money with no limit", "cut every interest rate to zero"], "Stimulus can heat prices further."],
  ["When joblessness is the bigger worry, policy makers often…", "ease credit or use tax cuts and spending to support demand", ["raise rates to slow hiring", "raise every tax at once"], "They trade off growth and price goals."],
  ["Who can change the federal funds interest-rate target?", "the Federal Reserve", ["Tennessee's governor alone", "a county commission"], "Monetary policy is the Fed's job."],
  ["Who can pass a federal tax cut?", "Congress, with the president's role in lawmaking", ["the Federal Reserve's board alone", "a state supreme court"], "Tax law is fiscal."],
  ["A rising inflation report is most likely to push the Fed to…", "consider higher interest rates", ["order Congress to hire more workers", "erase the national debt overnight"], "Rates are its main tool."],
  ["High unemployment with weak growth is most likely to push Congress toward…", "tax cuts or more public spending", ["raising the Fed's interest-rate target itself", "banning overtime"], "Fiscal tools aim at demand and jobs."],
  ["Why might leaders hesitate to cut taxes when inflation is already high?", "extra demand could push prices up further", ["taxes never affect spending", "interest rates cannot change"], "Goals can conflict.", true],
  ["Why might the Fed hesitate to raise rates when unemployment is already high?", "tighter credit can cost more jobs even as it cools prices", ["rates never affect hiring", "Congress sets every bank rate"], "Policy trades off goals.", true],
  ["Tennessee has no state wage tax and leans on the sales tax. A temporary state sales-tax holiday is closest to…", "a state fiscal choice about taxes and spending", ["the Federal Reserve raising rates", "a US Supreme Court ruling"], "States use fiscal tools too.", true],
  ["If prices rise quickly while jobs are plentiful, which mix fits best?", "the Fed raises rates; Congress avoids big new stimulus", ["the Fed cuts rates and Congress spends much more", "nobody changes policy"], "Fight inflation first when the labor market is strong.", true],
  ["If jobs are scarce and inflation is mild, which mix fits best?", "lower rates and/or tax cuts or spending to support demand", ["raise rates sharply and cut all public hiring", "freeze every price by court order"], "Support employment and growth.", true],
  ["\"Economic growth influences policy\" means leaders watch…", "whether output and incomes are rising, then adjust fiscal or monetary tools", ["only the weather in Nashville", "stock tips from classmates"], "Growth is one of the three goals in E.33.", true],
];

export const SOCIAL_9: Unit[] = [
  bankUnit({
    id: "tn-g9-governing-tennessee",
    title: "Governing Tennessee",
    emoji: "🏛️",
    blurb: "Tennessee's government, from Congress to county",
    parentNote:
      "Tennessee's two US senators and nine US representatives, the General Assembly, the governor and the Tennessee Supreme Court, how state officials and judges are chosen, and the county, city and metro governments of Tennessee and how they relate to the state. Officials are taught by office, so look up your own representatives together.",
    standards: ["GC.16; GC.39; GC.40; GC.41", "Tennessee in Congress, the three departments of Tennessee's government, local governments in Tennessee, and finding current officials"],
    items: GOVERNING,
  }),
  bankUnit({
    id: "tn-g9-inflation-jobs-policy",
    title: "Inflation, Jobs and Policy",
    emoji: "📉",
    blurb: "How inflation and jobs shape fiscal and monetary choices",
    parentNote:
      "How price stability, full employment and economic growth push Congress and the president (taxes and spending) and the Federal Reserve (interest rates) toward different responses—raising rates when inflation runs hot, or easing credit and using fiscal support when unemployment is high. Practice is not a report-card mark.",
    standards: ["E.33", "how price stability, full employment and economic growth influence fiscal and monetary policy making"],
    items: INFLATION_JOBS,
  }),
];
