import type { Q } from "../own";

// How a federal bill becomes law, for Oklahoma's Grade 8 (8.C.4.4: the roles of Congress and the President in making laws
// and the steps of the process) and United States Government (USG.C.4.3: the steps, and the authority, responsibilities
// and influence of Congress, the President and special interest groups). The federal questions of Washington's lawmaking
// bank (wa-g9-lawmaking), without its Washington State items (governor, Olympia, partial veto, initiatives), plus
// Oklahoma-written ones. Lawmakers are taught by office, never by name, and examples are general, so nothing dates.

/** The steps of a federal bill and the roles of Congress and the President, for both grades. */
export const LAWMAKING: Q[] = [
  ["What is a bill?", "a proposed law", ["a law that has already passed", "a court ruling", "a tax receipt"], "It becomes law only after it is approved."],
  ["Who can introduce a bill in Congress?", "a member of Congress", ["any citizen, directly", "the Supreme Court", "a governor"], "Citizens ask members to sponsor bills."],
  ["What is the sponsor of a bill?", "the lawmaker who introduces it", ["a company that pays for it", "the judge who rules on it", "a voter who likes it"], "Co-sponsors add their support."],
  ["After a bill is introduced, it usually goes first to…", "a committee", ["the President", "the Supreme Court", "the voters"], "Committee members study the bill and can change it."],
  ["Why do committees hold hearings on bills?", "to hear facts and views from experts and the public", ["to vote in secret", "to skip debate", "to choose a president"], "Hearings come before the committee votes."],
  ["What is an amendment to a bill?", "a change to the bill's wording before it passes", ["a change to the Constitution", "a veto", "a court case"], "Lawmakers amend bills often."],
  ["A House committee approves a bill. What is the next step?", "debate and a vote by the full House", ["the President signs it", "the Supreme Court reviews it", "the governors vote on it"], "After the committee comes the floor."],
  ["During floor debate, members of the House or Senate…", "argue for and against a bill before they vote", ["sign the bill into law", "choose new judges", "count the ballots of an election"], "Debate comes before the vote."],
  ["How many votes does a bill usually need to pass the Senate when all 100 senators vote?", "a simple majority, 51", ["two-thirds, 67", "all 100", "10"], "Ending a filibuster takes 60."],
  ["What must happen before a bill goes to the President?", "the House and the Senate must pass the same version", ["only the House must pass it", "the Supreme Court must approve it", "the governors must sign it"], "Both chambers have to agree."],
  ["The Senate passes a bill, but the House passes a different version. What usually happens next?", "the two chambers work out one version, often in a conference committee", ["the President picks one", "the bill becomes law anyway", "the Supreme Court decides"], "Both must pass the same words."],
  ["A conference committee is formed to…", "settle differences between the House and Senate versions of a bill", ["choose the President", "hear court cases", "collect taxes"], "Its members come from both chambers."],
  ["What can the President do with a bill Congress has passed?", "sign it into law or veto it", ["rewrite it alone", "send it to the voters", "change the Constitution"], "A veto sends it back to Congress."],
  ["How can Congress pass a bill over the President's veto?", "with a two-thirds vote in both the House and the Senate", ["with a simple majority in the House only", "with a vote of the Supreme Court", "with a vote of the governors"], "Overriding a veto takes a supermajority."],
  ["Under Article I of the Constitution, bills for raising taxes must start in…", "the House of Representatives", ["the Senate", "the Supreme Court", "the White House"], "The House is elected every two years, closest to the voters."],
  ["Which order is right for a bill in Congress?", "introduced, committee, floor vote, other chamber, President", ["President, committee, floor vote, introduced", "floor vote, introduced, President, committee", "committee, President, introduced, floor vote"], "It starts with a member and ends with the President."],
  ["People ask for safer roads, and Congress passes a bill to pay for repairs. Which branch carries out the law?", "the executive branch", ["the judicial branch", "the legislative branch alone", "no branch"], "The President and federal agencies carry out laws."],
  ["What is a regulation?", "a detailed rule an agency makes to carry out a law", ["a constitutional amendment", "a court ruling", "a campaign slogan"], "Agencies fill in the details of a law."],
  ["Who decides what a law means when people disagree about it in a case?", "the courts", ["the voters", "lobbyists", "newspapers"], "Judges interpret laws."],
  ["Which is the best evidence to bring when testifying on a bill?", "facts, data and experience related to the bill", ["rumors", "insults", "stories unrelated to the bill"], "Be clear and stay on topic."],
  ["Why do most bills never become law?", "they stall in committee or never get a vote", ["the President vetoes all of them", "they are illegal to write", "voters reject them all"], "Thousands of bills are introduced; few become law.", true],
  ["A bill becomes law without the President's signature if…", "the President does not act on it within 10 days, Sundays excepted, while Congress is in session", ["the President is traveling", "only the House passes it", "the Supreme Court agrees"], "This rule is in Article I, Section 7.", true],
  ["What is a pocket veto?", "a bill dies unsigned when Congress adjourns and the bill cannot be returned", ["the Senate votes against a bill", "a court strikes down a law", "a bill is hidden in a committee"], "The President takes no action during the 10-day period, excluding Sundays.", true],
  ["Article I, Section 7 says a vetoed bill becomes law if \"two thirds of that House shall agree to pass the Bill\" and two-thirds of the other House agree too. What does this show?", "Congress can override a veto, so the President's power is checked", ["the President can never be overruled", "the Supreme Court writes the laws", "a veto ends a bill forever"], "Read what happens after the veto.", true],
  ["A senator speaks for hours to delay a vote on a bill. This is called…", "a filibuster", ["a veto", "a pocket veto", "an override"], "Sixty senators can vote to end it.", true],
  ["The House Rules Committee is powerful because it…", "sets the rules for how and when bills are debated on the House floor", ["writes amendments to the Constitution", "appoints federal judges", "signs bills into law"], "It controls the path to the floor.", true],
  ["Why do lawmakers compromise?", "bills need majorities, so they must win support from people with different views", ["compromise is against the law", "one person passes all laws", "it is never needed"], "Give and take builds a majority.", true],
];

/** The influence of the President, Congress's leaders, constituents and special interest groups, for United States Government. */
export const INFLUENCE: Q[] = [
  ["What is lobbying?", "trying to influence lawmakers' decisions", ["counting votes", "running a court", "printing money"], "Interest groups and citizens lobby."],
  ["A special interest group is…", "people organized to influence government on issues they care about", ["a committee of the Supreme Court", "a group of governors", "a political party's voters only"], "Farmers, teachers and businesses all form groups."],
  ["What is a constituent?", "a person a lawmaker represents", ["a lobbyist", "a bill", "a judge"], "The people in a member's district or state."],
  ["Which is a way citizens can influence a bill in Congress?", "contacting their members of Congress or testifying at a hearing", ["voting on the House floor", "signing the bill", "vetoing it"], "Lawmakers listen to the people they represent."],
  ["The Speaker of the House influences lawmaking by…", "deciding which bills reach the floor and when", ["signing bills into law", "vetoing bills", "appointing Supreme Court justices"], "The Speaker leads the House."],
  ["What is the role of a committee chair?", "leading a committee and deciding which bills it considers", ["signing bills into law", "running the Supreme Court", "counting ballots"], "Chairs have a lot of power over bills."],
  ["Why does the majority party have more say over which bills move?", "it holds the top leadership posts and every committee chair", ["its members get two votes each", "it can ignore the Constitution", "it chooses the Supreme Court alone"], "Leaders and chairs come from the majority."],
  ["The President can influence Congress by…", "recommending laws, as in the State of the Union address", ["voting on bills in the House", "writing laws alone", "removing members of Congress"], "Article II says the President recommends measures to Congress."],
  ["The threat of a veto can influence Congress because…", "lawmakers may change a bill so the President will sign it", ["a threat makes a bill law", "it ends the session of Congress", "it removes the bill's sponsor"], "Lawmakers want bills to survive."],
  ["An interest group gives lawmakers research on how a bill would affect farmers. This is an example of…", "lobbying", ["a veto", "judicial review", "a filibuster"], "Groups try to persuade lawmakers.", true],
  ["How does the lawmaking process reflect the principle of representative democracy?", "elected members, answerable to voters, debate and vote on bills", ["one leader writes every law", "judges are elected to pass bills", "laws are made in secret"], "Voters choose who makes the laws.", true],
  ["Why might a member of Congress vote against their own party's bill?", "the people they represent oppose it", ["members must always vote with their party", "the Supreme Court told them to", "the bill has no sponsor"], "Lawmakers answer to their constituents.", true],
  ["The Supreme Court can strike down a law Congress passed if the law…", "goes against the Constitution", ["is unpopular", "is very long", "was passed in winter"], "This is judicial review.", true],
  ["Critics say interest groups with more money can have too much influence. Which rule is meant to make lobbying open?", "lobbyists must register and report what they spend", ["lobbying is banned", "only judges may lobby", "lobbyists vote in Congress"], "Openness lets voters see who is lobbying.", true],
  ["Which is the best way to check whether a news story about a bill is accurate?", "read the bill's text and compare trusted sources", ["count how many times it was shared", "trust the headline", "read only the comments"], "Go to the source.", true],
];
