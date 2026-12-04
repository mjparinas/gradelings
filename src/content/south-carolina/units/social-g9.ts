import type { Unit } from "../../types";
import { bankUnit, type Q, type VisualQ } from "../own";

// South Carolina's own Grade 9 social studies unit (`sc-` id), for United States Government: how governments in South
// Carolina are organized and how they work within the American constitutional system (USG.2.CC).

const SC_GOVERNMENT: Q[] = [
  ["South Carolina's current state constitution was adopted in…", "1895", ["1776", "1868", "1990"], "It has been amended many times since."],
  ["Like the US government, South Carolina's government has…", "three branches", ["one branch", "two branches", "five branches"], "Legislative, executive and judicial."],
  ["South Carolina's legislature is called the…", "General Assembly", ["Congress", "Parliament", "Commons House"], "It meets at the State House in Columbia."],
  ["The General Assembly has two houses: the House of Representatives and the…", "Senate", ["Council", "Cabinet", "Court"], "It is bicameral."],
  ["How many members does the South Carolina Senate have?", "46", ["100", "124", "50"], "One for each of 46 districts, the same number as the counties."],
  ["How many members does the South Carolina House of Representatives have?", "124", ["46", "435", "100"], "Members serve two-year terms."],
  ["South Carolina senators serve terms of…", "four years", ["two years", "six years", "life"], "House members serve two."],
  ["The head of South Carolina's executive branch is the…", "governor", ["lieutenant governor", "chief justice", "speaker of the House"], "Elected every four years."],
  ["A South Carolina governor may serve at most…", "two terms in a row", ["one term ever", "unlimited terms", "ten terms"], "Then they must sit out a term."],
  ["The highest court in South Carolina is the…", "South Carolina Supreme Court", ["US Supreme Court", "Court of Appeals", "county council"], "It has five justices."],
  ["Unlike most states, South Carolina's judges are chosen by…", "the General Assembly", ["voters in each county", "the President", "the governor alone"], "Lawmakers elect them."],
  ["South Carolina has how many counties?", "46", ["50", "13", "100"], "Each has a county council."],
  ["A city with an elected mayor and city council uses a…", "mayor-council government", ["monarchy", "parliament", "Supreme Court"], "Many South Carolina cities use it."],
  ["In a council-manager city, the day-to-day work is run by a…", "hired city manager", ["king", "governor", "judge"], "The council sets policy."],
  ["The governor can veto single spending items in a budget bill. This is the…", "line-item veto", ["filibuster", "pocket veto", "judicial review"], "The General Assembly can override it."],
  ["To override a governor's veto, the General Assembly needs a…", "two-thirds vote in each house", ["simple majority in one house", "vote of the voters", "Supreme Court ruling"], "The same rule as for the President's veto in Congress."],
  ["Which is a power reserved to the states rather than the federal government?", "running public schools", ["printing money", "declaring war", "making treaties"], "The 10th Amendment reserves powers to the states."],
  ["Which is a power of the federal government, not South Carolina?", "coining money", ["issuing driver's licenses", "setting up counties", "running elections for the General Assembly"], "Article I gives it to Congress."],
  ["Powers shared by the state and federal governments, such as taxing, are called…", "concurrent powers", ["reserved powers", "enumerated powers only", "implied powers only"], "Both levels can use them."],
  ["To change the South Carolina constitution, an amendment must pass the General Assembly and then be approved by…", "the voters", ["the President", "the Supreme Court", "the governor alone"], "Voters decide at an election.", true],
  ["The Home Rule Act of 1975 gave South Carolina counties…", "more power to run their own affairs", ["less power than before", "control of the army", "the right to print money"], "Before, the legislature ran much of county government.", true],
  ["If a South Carolina law conflicts with the US Constitution, which wins?", "the US Constitution", ["the state law", "the county ordinance", "whichever is newer"], "The Supremacy Clause.", true],
  ["Since 2018, candidates for governor in South Carolina run on the same ticket as their choice for…", "lieutenant governor", ["chief justice", "attorney general", "senator"], "Before, they were elected separately.", true],
  ["South Carolina's constitution requires the state budget to be…", "balanced", ["larger every year", "set by the President", "paid only by counties"], "Spending cannot exceed revenue.", true],
  ["School districts and special purpose districts, such as water or fire districts, are forms of…", "local government", ["federal government", "state courts", "political parties"], "They serve one area.", true],
  ["The 1895 constitution was written to take the vote from Black citizens. Those parts no longer apply because of…", "federal amendments, court rulings and the Voting Rights Act", ["a vote in Britain", "a governor's order", "a county council rule"], "Federal law protects the right to vote.", true],
];

const EPF_CHOICES: (Q | VisualQ)[] = [
  ["Scarcity means…", "wants are greater than the resources available to meet them", ["everything is free", "nobody ever chooses", "prices never change"], "Limited resources force choices."],
  ["You can spend one Saturday volunteering or working a paid shift, not both. Choosing to work, the opportunity cost is…", "the volunteering you gave up", ["the money you earned", "the day of the week", "nothing at all"], "Opportunity cost is the next-best option given up."],
  ["A production possibilities curve (PPC) shows…", "the combinations of two goods an economy can produce with its resources", ["only what one person wants", "stock prices for a day", "the number of banks in a city"], "Points on the curve use resources fully."],
  ["A point inside a PPC means resources are…", "not being used fully", ["impossible to reach", "growing without limit", "only for exports"], "Inside the curve means idle resources."],
  ["A point outside a PPC is…", "not reachable with current resources and technology", ["always the best choice", "where every economy starts", "required by law"], "Outside means more than current capacity."],
  ["Moving along a PPC toward more bikes and fewer computers shows…", "a trade-off: more of one good means less of the other", ["unlimited production of both", "that prices never change", "that scarcity disappeared"], "The slope reflects opportunity cost."],
  ["Marginal analysis compares…", "the extra benefit of one more unit with the extra cost", ["only total costs from last year", "the names of companies", "weather forecasts"], "Decide at the margin: one more or one fewer."],
  ["You already studied two hours. One more hour raises your quiz score a little but costs sleep. A rational choice…", "compares that small score gain with the cost of less sleep", ["ignores both costs and benefits", "always studies forever", "never studies again"], "Weigh the next hour, not only the first ones."],
  ["A market with many sellers of nearly identical products, where no single firm sets the price, is closest to…", "perfect competition", ["a monopoly", "a pure command economy", "barter only"], "Many firms; price takers."],
  ["A single seller of a product with no close substitute is a…", "monopoly", ["perfectly competitive firm", "household only", "credit union"], "One seller controls the market."],
  ["A few large firms dominate an industry such as wireless service. That market structure is an…", "oligopoly", ["perfectly competitive farm market", "household chore chart", "unlimited gift economy"], "A small number of firms."],
  ["Many restaurants sell meals that are similar but branded differently. That is closest to…", "monopolistic competition", ["a pure monopoly on all food", "no markets at all", "a single price set by one farm"], "Many sellers; differentiated products."],
  ["A price ceiling set below the equilibrium price tends to create a…", "shortage", ["surplus", "perfect match of supply and demand", "free good with no scarcity"], "Below-equilibrium prices raise quantity demanded and cut quantity supplied."],
  ["A price floor set above the equilibrium price tends to create a…", "surplus", ["shortage", "guarantee that nobody produces", "fall in all costs to zero"], "Above-equilibrium prices raise quantity supplied and cut quantity demanded."],
  ["Rent control that caps apartment rents below the market price is an example of a…", "price ceiling", ["price floor", "tariff", "stock split"], "A legal maximum price."],
  ["A minimum wage above the market wage for some jobs is an example of a…", "price floor", ["price ceiling", "sales tax only", "import quota only"], "A legal minimum price for labor."],
  ["At equilibrium price…", "quantity demanded equals quantity supplied", ["demand is always zero", "supply is illegal", "nobody trades"], "The market clears."],
  ["If a storm ruins a peach harvest, the supply curve for peaches shifts left and, all else equal, the price…", "rises", ["falls to zero", "cannot change", "is set only by ads"], "Less supply usually raises price."],
  ["If more buyers want electric bikes, demand shifts right and, all else equal, the price…", "rises", ["must fall", "disappears", "is banned"], "More demand usually raises price."],
  ["Choosing one more worker for a shop only if the extra sales cover the extra wage is…", "a marginal decision", ["ignoring all costs", "a production possibilities curve itself", "a price ceiling"], "Compare added benefit with added cost."],
  [
    {
      text: "If the workshop switches from plan A to plan B, what is the opportunity cost of making 5 more chairs?",
      visual: {
        type: "table",
        title: "Daily production possibilities",
        headers: ["Plan", "Chairs", "Tables"],
        rows: [["A", 10, 12], ["B", 15, 8], ["C", 20, 2]],
      },
    },
    "4 tables",
    ["2 tables", "5 tables", "8 tables"],
    "Table production falls from 12 to 8.",
  ],
  [
    {
      text: "A club already prints 50 posters. Which statement about printing 10 more is supported by the table?",
      visual: {
        type: "table",
        title: "Expected revenue and cost",
        headers: ["Posters", "Revenue", "Cost"],
        rows: [[50, "$125", "$75"], [60, "$145", "$90"], [70, "$150", "$105"]],
      },
    },
    "The extra $20 in revenue is greater than the extra $15 in cost.",
    ["The extra $5 in revenue is less than the extra $15 in cost.", "The extra $20 in revenue equals the extra $20 in cost.", "The extra $15 in revenue is less than the extra $20 in cost."],
    "Compare the change in each dollar column between 50 and 60 posters.",
  ],
  [
    {
      text: "A legal maximum sets the price at $3. What outcome does the table predict?",
      visual: {
        type: "table",
        title: "Local strawberry market",
        headers: ["Price per carton", "Cartons demanded", "Cartons supplied"],
        rows: [["$3", 90, 50], ["$4", 70, 70], ["$5", 55, 85]],
      },
    },
    "A shortage of 40 cartons",
    ["A surplus of 40 cartons", "A shortage of 30 cartons", "No shortage or surplus"],
    "At $3, buyers want 90 cartons and sellers supply 50.",
    true,
  ],
  [
    {
      text: "A legal minimum sets the price at $6. What outcome does the table predict?",
      visual: {
        type: "table",
        title: "Local peach market",
        headers: ["Price per basket", "Baskets demanded", "Baskets supplied"],
        rows: [["$4", 80, 50], ["$5", 65, 65], ["$6", 50, 90]],
      },
    },
    "A surplus of 40 baskets",
    ["A shortage of 40 baskets", "A surplus of 30 baskets", "No shortage or surplus"],
    "At $6, sellers supply 90 baskets and buyers want 50.",
    true,
  ],
  [
    "A PPC for rice and textiles bows outward. Moving from mostly rice to more textiles usually means the opportunity cost of each extra textile…",
    "rises as resources less suited to textiles are used",
    ["falls to zero", "stays undefined", "removes scarcity"],
    "Increasing opportunity cost shows up as a bowed curve.",
    true,
  ],
  [
    "A firm in monopolistic competition can raise its price a little because…",
    "its product is differentiated, so some buyers stay",
    ["it is the only legal seller of everything", "prices are illegal", "scarcity never exists"],
    "Brand and style create some pricing power.",
    true,
  ],
  [
    "If a price ceiling on milk causes empty shelves, the shortage equals…",
    "quantity demanded minus quantity supplied at the ceiling price",
    ["price times tax only", "the number of farms in the country", "equilibrium quantity alone"],
    "Shortage size is the gap at that controlled price.",
    true,
  ],
  [
    "A student skips a $12 movie to study. In scarcity terms, which statement is best?",
    "The opportunity cost of studying includes the movie she gave up",
    ["Studying has no opportunity cost", "The movie price is the only possible cost", "Scarcity never applies to time"],
    "Time is scarce; the next-best use is part of the cost.",
    true,
  ],
];

export const UNITS: Unit[] = [
  bankUnit({
    id: "sc-g9-sc-government",
    title: "Governing South Carolina",
    emoji: "🏛️",
    blurb: "The General Assembly, the governor, the courts and local government",
    parentNote:
      "How South Carolina's government is organized under its 1895 constitution: the General Assembly, the governor and the line-item veto, judges chosen by the legislature, counties, cities and special districts, and how state and federal powers fit together.",
    standards: ["USG.2.CC", "how governments in South Carolina are organized and work within the American constitutional system"],
    items: SC_GOVERNMENT,
  }),
  bankUnit({
    id: "sc-g9-epf-choices",
    title: "Economic Choices",
    emoji: "📈",
    blurb: "Scarcity, trade-offs, market structures and price controls",
    parentNote:
      "Practices scarcity and opportunity cost, reading production possibilities, weighing extra costs against extra benefits, comparing market structures, and using market data to predict shortages or surpluses under price controls.",
    standards: [
      "EPF.1.ER; EPF.1.CC; EPF.1.IP; EPF.3.IN; EPF.3.CC",
      "scarcity and opportunity cost, production possibilities, marginal decisions, market structures, and how price controls affect market output and price",
    ],
    items: EPF_CHOICES,
  }),
];
