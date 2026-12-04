import type { Unit } from "../../types";
import { bankUnit, type Q } from "../own";

// Iowa Grade 8 social studies, U.S. History and Civics: how Iowa became a state (SS.8.24), how Iowa's government is
// organized under its constitution compared with the US Constitution (SS.8.17), and Iowa's part in the struggle over
// slavery and the Civil War (SS.8.29, SS.8.32, SS.8.33); plus personal finance (SS.8.38 to SS.8.42). The rest of the
// course is practised with adopted units (see ../plan/social.ts).

const IOWA_AND_NATION: Q[] = [
  ["The land that is now Iowa became part of the United States through the…", "Louisiana Purchase of 1803", ["Treaty of Paris of 1783", "Mexican Cession of 1848", "Gadsden Purchase"], "The United States bought it from France."],
  ["Before it was its own territory, Iowa was part of the Michigan Territory and then the…", "Wisconsin Territory", ["Oregon Territory", "Texas Republic", "Northwest Territory of Canada"], "Iowa Territory was split off in 1838."],
  ["The first governor of the Iowa Territory was…", "Robert Lucas", ["Ansel Briggs", "Samuel Kirkwood", "Herbert Hoover"], "He had been governor of Ohio."],
  ["In the Honey War of 1839, Iowa and Missouri argued over…", "the border between them", ["a beehive contest", "railroad tracks", "the state capital"], "Trees with honey stood in the disputed strip."],
  ["Iowa voters rejected the first state constitution in 1844 mainly because…", "Congress wanted a much smaller state", ["it banned farming", "it had no governor", "it made Iowa a slave state"], "They wanted the Missouri River as the western border."],
  ["Iowa became the 29th state on December 28, 1846, when the bill was signed by President…", "James K. Polk", ["Abraham Lincoln", "Thomas Jefferson", "George Washington"], "He was President during the war with Mexico."],
  ["Iowa entered the Union as a free state soon after which slave state joined?", "Florida", ["Missouri", "Texas", "Kentucky"], "Free and slave states were often admitted in pairs."],
  ["Iowa's first state governor was…", "Ansel Briggs", ["Robert Lucas", "Samuel Kirkwood", "Kim Reynolds"], "He took office in 1846."],
  ["Iowa's current constitution, adopted in 1857, also moved the capital to…", "Des Moines", ["Iowa City", "Burlington", "Dubuque"], "Des Moines was closer to the center of the state."],
  ["Like the US Constitution, Iowa's constitution divides power among…", "three branches", ["two kings", "four councils", "one ruler"], "Legislative, executive and judicial."],
  ["Iowa's legislature, made up of a Senate and a House of Representatives, is called the…", "General Assembly", ["Congress", "Parliament", "City Council"], "It meets in the Capitol in Des Moines."],
  ["The Iowa Senate has 50 members, and the Iowa House has…", "100 members", ["50 members", "435 members", "99 members"], "House districts are half the size of Senate districts."],
  ["Unlike the US Constitution, which puts the Bill of Rights in amendments, Iowa's constitution begins with…", "a Bill of Rights in Article I", ["the governor's powers", "a list of counties", "tax rates"], "Rights come first in Iowa's constitution."],
  ["Iowa Supreme Court justices are chosen by…", "the governor from a list made by a nominating commission", ["a coin toss", "the President", "the State Fair"], "Voters later decide whether each justice stays."],
  ["In Iowa, voters decide in retention elections whether…", "judges keep their jobs", ["the state keeps its name", "schools stay open", "counties merge"], "Judges don't run against opponents."],
  ["The governor of Iowa serves a term of…", "four years", ["two years", "six years", "life"], "Iowa has no term limit for governor."],
  ["About how many Iowans served in the Union army during the Civil War?", "76,000", ["760", "7,600", "7.6 million"], "That was a large share of Iowa's men."],
  ["Iowa's Civil War governor, who raised regiments for the Union, was…", "Samuel Kirkwood", ["Robert Lucas", "Ansel Briggs", "Jefferson Davis"], "He was elected in 1859."],
  ["During the war, Annie Wittenmyer of Keokuk organized…", "special kitchens to feed sick and wounded soldiers", ["a navy", "the first railroad", "a gold rush"], "She also helped start homes for soldiers' orphans."],
  ["In Tabor, Grinnell and Salem, some Iowans helped freedom seekers escape slavery on the…", "Underground Railroad", ["Pony Express", "Erie Canal", "Oregon Trail"], "They hid people on the way to Canada."],
  ["In 1859, Josiah Grinnell sheltered the abolitionist John Brown and freedom seekers in…", "Grinnell, Iowa", ["Richmond, Virginia", "Boston, Massachusetts", "St. Louis, Missouri"], "The town is named for Grinnell."],
  ["The 1st Iowa African Infantry was a regiment of…", "Black soldiers who fought for the Union", ["Confederate soldiers", "sailors", "doctors only"], "It later became the 60th U.S. regiment."],
  ["Iowa was a free state, but many white Iowans before the war still supported laws that…", "kept Black people from voting or settling freely", ["gave everyone equal rights", "banned all farming", "welcomed everyone"], "Iowa's early laws restricted Black residents."],
  ["After the war, in 1868, Iowa changed its constitution to let…", "Black men vote", ["women vote", "children vote", "no one vote"], "Iowa did this before the Fifteenth Amendment."],
  ["The Dred Scott decision of 1857 tried to preserve slavery by ruling that…", "Black Americans could not be citizens", ["slavery was illegal everywhere", "Iowa was a slave state", "all enslaved people were free"], "It angered many people in free states like Iowa.", true],
  ["Grenville Dodge of Council Bluffs was a Union general who later…", "helped build the transcontinental railroad", ["became President", "founded the State Fair", "wrote the Constitution"], "Council Bluffs became an eastern start of the Union Pacific.", true],
  ["Why did Iowa's fertile land and rivers make it important to the Union during the war?", "it supplied food, horses and soldiers", ["it built warships", "it mined gold", "it was the capital"], "Farms fed the armies.", true],
  ["How is choosing Iowa's judges different from choosing federal judges?", "federal judges are appointed by the President and confirmed by the Senate", ["both are chosen by coin toss", "Iowa judges serve no terms", "federal judges are elected by voters"], "Iowa uses a commission and retention votes.", true],
];

const FINANCE: Q[] = [
  ["A personal budget is a plan that compares…", "income with expenses", ["two sports scores", "two passwords", "two area codes"], "It shows what comes in and what goes out."],
  ["In a budget, rent and groceries are usually…", "expenses", ["income", "loans only", "interest rates"], "Expenses are money you spend."],
  ["Pay from a job before taxes are taken out is…", "gross pay", ["net pay", "interest", "a premium"], "Net pay is what you take home."],
  ["If expenses are higher than income, a budget is…", "in the red and needs cuts or more income", ["perfect", "impossible to fix", "a type of insurance"], "Spending more than you earn does not last."],
  ["Interest on a loan is…", "the extra cost of borrowing money", ["a free gift from the bank", "a tax refund", "take-home pay"], "Borrowing is rarely free."],
  ["A higher interest rate on the same loan means you…", "pay more over time", ["pay less over time", "owe nothing", "earn a bonus"], "Compare rates before borrowing."],
  ["Paying only the minimum on a credit card each month often…", "stretches the debt and adds interest", ["erases the balance overnight", "earns stock", "stops all fees"], "Paying more reduces interest."],
  ["Before borrowing for a purchase, calculate…", "the total cost including interest", ["only the sticker color", "only the store name", "only the logo"], "Sticker price is not the full cost."],
  ["Saving money in a bank account usually…", "earns a little interest with low risk", ["guarantees stock market gains", "removes all risk forever", "pays your rent automatically"], "Savings are steadier than many investments."],
  ["Investing in a single company's stock can…", "grow faster but also lose value", ["never lose value", "replace all insurance", "end budgets"], "Higher possible reward brings higher risk."],
  ["An emergency fund helps you…", "cover surprise costs without new debt", ["skip all budgets", "avoid every job", "erase interest laws"], "Cash reserves reduce panic borrowing."],
  ["Opportunity cost means…", "what you give up when you choose one option", ["a bank fee only", "a type of insurance", "gross pay"], "Choosing A means not choosing B."],
  ["Insurance works by…", "sharing risk so one loss does not wipe you out", ["erasing every accident", "printing money", "ending budgets"], "Many people pay premiums; a few get large help."],
  ["A premium is…", "the regular payment to keep insurance", ["what you pay after a claim before coverage starts", "take-home pay", "a stock dividend"], "Premiums keep the policy active."],
  ["A deductible is…", "what you pay first before insurance pays", ["the monthly premium", "gross income", "a career path"], "Higher deductibles often mean lower premiums."],
  ["Health, auto and renters insurance all…", "limit financial damage from costly surprises", ["guarantee profits", "replace budgeting", "end saving"], "Different policies cover different risks."],
  ["Without insurance, a major accident could…", "force a family into large unexpected debt", ["raise everyone's grades", "create free cars", "end interest"], "Risk transfer matters."],
  ["A career pathway is…", "a plan of education, training and jobs over time", ["a single video game level", "a type of PIN", "a weather map"], "Paths can change as you learn."],
  ["More education or training often…", "raises lifetime earnings but has upfront costs", ["guarantees happiness", "removes all taxes", "ends budgets"], "Weigh costs, aid and future pay."],
  ["Long-term financial goals might include…", "saving for education, a home or retirement", ["only today's snack", "ignoring all bills", "sharing PINs"], "Goals guide monthly choices."],
  ["Diversifying investments means…", "spreading money across different assets", ["putting everything in one stock", "spending everything", "avoiding all banks"], "Diversifying lowers one-company risk."],
  ["A fictional teen budget with $80 income and $50 expenses has…", "$30 left to save or spend carefully", ["$130 left", "−$30 left", "$0 always"], "Income minus expenses is the remainder."],
  ["Borrowing $200 at 10% simple interest for one year costs…", "$20 in interest", ["$2", "$200", "$0"], "10% of 200 is 20."],
  ["Choosing a lower monthly payment that lasts more years usually…", "increases total interest paid", ["always decreases total cost", "erases the loan", "raises your salary"], "Time multiplies interest."],
  ["Why might someone buy disability insurance?", "to replace income if they cannot work for a while", ["to win a contest", "to skip career planning", "to raise interest rates"], "Income protection is a form of risk cover.", true],
  ["A student comparing a trade program and a four-year college should weigh…", "costs, time, likely pay and personal fit", ["only the mascot", "only the building color", "only friends' jokes"], "Pathways differ in tradeoffs.", true],
  ["If investing can beat saving over decades, why still keep savings?", "for near-term needs and lower short-term risk", ["because investing never works", "because banks ban investing", "because interest is illegal"], "Liquidity and safety still matter.", true],
  ["A budget that funds both needs and a small savings goal each month is…", "more sustainable than spending every dollar", ["a sign you earn too much", "illegal for teens", "the same as a loan"], "Pay yourself in the plan.", true],
];

export const SOCIAL_8: Unit[] = [
  bankUnit({
    id: "ia-g8-iowa-and-the-nation",
    title: "Iowa & the Nation",
    emoji: "🎖️",
    blurb: "Statehood, Iowa's constitution and the Civil War",
    parentNote: "How Iowa became a state (the Louisiana Purchase, the Iowa Territory, the Honey War, the rejected 1844 constitution and statehood in 1846 as a free state), how Iowa's government works under its 1857 constitution compared with the US Constitution, and Iowa's part in the struggle over slavery and the Civil War: the Underground Railroad in Tabor, Grinnell and Salem, about 76,000 Union soldiers, the 1st Iowa African Infantry, Annie Wittenmyer and the vote for Black men in 1868.",
    standards: ["SS.8.24; SS.8.17; SS.8.29; SS.8.32; SS.8.33", "the factors behind Iowa's statehood, the structure of government under the US and Iowa constitutions, and Iowa's part in the struggle over slavery and the Civil War"],
    items: IOWA_AND_NATION,
  }),
  bankUnit({
    id: "ia-g8-personal-finance",
    title: "Money Decisions",
    emoji: "💵",
    blurb: "Budgets, borrowing, saving and insurance",
    parentNote: "Grade 8 financial literacy: building a personal budget, calculating borrowing costs, weighing saving versus investing, how insurance reduces risk, and exploring career pathways toward long-term goals.",
    standards: ["SS.8.38; SS.8.39; SS.8.40; SS.8.41; SS.8.42", "personal budgets, the costs of borrowing, saving and investing tradeoffs, insurance, and career pathways"],
    items: FINANCE,
  }),
];
