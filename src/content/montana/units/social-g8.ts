import type { Unit } from "../../types";
import { bankUnit, type Q } from "../own";
import { timelineUnit, type Dated } from "./kit";

// Montana Grade 8 social studies: how Montana changed from the fur trade to today and how that history shapes the
// present (SS.H.6-8.5), how events and policies since European contact affected American Indian and settler societies
// in Montana (SS.H.6-8.3), the 1972 Montana Constitution and its key principles (SS.CG.6-8.2), with a timeline, and
// strategies for civic involvement on state, local or national issues (SS.CG.6-8.7).

const MONTANA_STORY: Q[] = [
  ["Horses reached the Plains Nations of Montana in the 1700s and changed…", "how they hunted bison and traveled", ["the language they spoke", "where the rivers flowed"], "Horses spread north from Spanish colonies."],
  ["In 1837, a smallpox epidemic carried up the Missouri by steamboat…", "killed many Blackfeet, Assiniboine and other people", ["made settlers leave Montana", "ended the fur trade at once"], "Native people had no immunity to the disease."],
  ["St. Mary's Mission, founded in the Bitterroot Valley in 1841, was started by…", "Jesuit missionaries", ["gold miners", "railroad workers"], "Salish people had asked for the 'Black Robes' to come."],
  ["In January 1870, US soldiers attacked Heavy Runner's peaceful Piikani camp on the Marias River. This is called the…", "Marias Massacre", ["Battle of the Greasy Grass", "Hard Winter"], "Most of those killed were women, children and elders."],
  ["During the Starvation Winter of 1883–84, many Blackfeet died because…", "the bison were gone and promised food did not arrive", ["the rivers flooded", "the railroad brought too much food"], "The government failed to send enough rations."],
  ["The copper kings, William A. Clark, Marcus Daly and F. Augustus Heinze, fought for control of…", "the mines of Butte", ["the fur trade", "Glacier National Park"], "Copper made Butte one of the richest places on Earth."],
  ["The Anaconda Copper Mining Company was so powerful in Montana that people called it…", "the Company", ["the Railroad", "the Ranch"], "It owned mines, forests and most daily newspapers."],
  ["William A. Clark's bribing of legislators to win a US Senate seat helped build support for…", "letting voters elect senators directly", ["ending statehood", "closing the mines"], "The 17th Amendment was ratified in 1913."],
  ["Montana women won the right to vote in…", "1914", ["1776", "1970"], "That was six years before the 19th Amendment."],
  ["Jeannette Rankin voted against the United States entering…", "both World War I and World War II", ["the Civil War", "no war ever"], "She was the only member of Congress to vote against war in 1941."],
  ["In 1917, a fire in Butte's Granite Mountain and Speculator mines…", "killed 168 miners", ["closed all US mines", "started the Gold Rush"], "It is the worst hard-rock mining disaster in US history."],
  ["The Berkeley Pit in Butte is now…", "a huge pit lake of acidic, metal-laden water", ["a ski area", "a national park"], "Open-pit copper mining there stopped in 1982."],
  ["Mike Mansfield of Montana was the longest-serving…", "Senate Majority Leader", ["Chief Justice", "President"], "He led the Senate from 1961 to 1977."],
  ["Montana's 1972 constitution was written by…", "100 elected citizen delegates", ["the US Congress", "the governor alone"], "The convention met in Helena in 1972."],
  ["Montana's 1972 constitution gives every person the right to a…", "clean and healthful environment", ["free college degree", "job for life"], "It is in Article II, the Declaration of Rights."],
  ["Article X of Montana's constitution commits the state to…", "preserve the cultural integrity of American Indians in education", ["teach only state history", "close tribal colleges"], "This led to Indian Education for All."],
  ["Montana's constitution protects a right to privacy that…", "can't be infringed without a compelling state interest", ["applies only to the governor", "was removed in 2000"], "Montana's privacy right is stronger than the US Constitution's."],
  ["Montana's constitution says citizens have a right to examine government documents and observe meetings. This is the…", "right to know", ["right to bear arms", "right to vote"], "It keeps state government open."],
  ["The 1972 constitution replaced the constitution Montana had used since…", "1889", ["1776", "1950"], "Delegates wanted a more modern, open government.", true],
  ["Why did many Montanans want a new constitution in 1972?", "the old one gave too much power to mining companies and limited citizens", ["Montana had no constitution", "Congress ordered it"], "Reformers wanted a government more answerable to citizens.", true],
  ["How did the fur trade affect Tribal Nations in the 1800s?", "it brought new goods and also disease and conflict", ["it had no effect", "it ended all hunting"], "Contact changed both societies.", true],
  ["How did the end of the bison change life for Plains Nations?", "it took away food and forced dependence on government rations", ["it made hunting easier", "it brought more bison to Canada"], "Commercial hunters killed millions of bison for their hides.", true],
  ["How did Butte's mining history shape Montana today?", "it left jobs, strong unions and a costly environmental cleanup", ["it left no traces", "it made Butte a farm town"], "History affects the present.", true],
  ["Montana's Indian Education for All Act became law in…", "1999", ["1889", "1950"], "The legislature first funded it in 2005.", true],
  ["How has Montana's economy changed since the copper days?", "health care, tourism and services now employ more people than mining", ["mining now employs everyone", "farms have disappeared"], "Montana's work has shifted over time.", true],
  ["In 2015, the Confederated Salish and Kootenai Tribes bought a major dam on the Flathead River and renamed it…", "Séliš Ksanka Qlispé Dam", ["Fort Peck Dam", "Hoover Dam"], "It was the first such dam owned by a Tribal Nation.", true],
];

const EVENTS: readonly Dated[] = [
  ["Smallpox sweeps the upper Missouri", 1837],
  ["St. Mary's Mission is founded in the Bitterroot Valley", 1841],
  ["The Hellgate Treaty is signed", 1855],
  ["Gold is found at Grasshopper Creek", 1862],
  ["Montana Territory is created", 1864],
  ["The Marias Massacre", 1870],
  ["The Battle of the Little Bighorn", 1876],
  ["The Blackfeet Starvation Winter begins", 1883],
  ["Montana becomes the 41st state", 1889],
  ["The Salish are forced from the Bitterroot Valley", 1891],
  ["William A. Clark resigns his US Senate seat over bribery", 1900],
  ["Montana women win the right to vote", 1914],
  ["Jeannette Rankin is elected to Congress", 1916],
  ["The Speculator Mine fire in Butte", 1917],
  ["Fort Peck Dam is finished", 1940],
  ["The Anaconda Company sells its newspapers", 1959],
  ["Mike Mansfield becomes Senate Majority Leader", 1961],
  ["Montana adopts its new constitution", 1972],
  ["Mining in the Berkeley Pit stops", 1982],
  ["The Indian Education for All Act is passed", 1999],
  ["The Little Shell Chippewa Tribe is recognized", 2019],
];

const TIMELINE_ITEMS: Q[] = [
  ["How many years before the 19th Amendment (1920) did Montana women win the vote?", "6", ["4", "16"], "1920 − 1914 = 6."],
  ["How many years passed between the 1972 constitution and the Indian Education for All Act?", "27", ["17", "37"], "1999 − 1972 = 27."],
  ["Which came first, the Marias Massacre or the Battle of the Little Bighorn?", "the Marias Massacre", ["the Battle of the Little Bighorn", "they happened the same year"], "1870 comes before 1876."],
  ["How many years did the Little Shell Chippewa wait between statehood and their recognition?", "130", ["100", "150"], "2019 − 1889 = 130.", true],
];

const TAKING_PART: Q[] = [
  ["What is civic involvement?", "taking part in community and government life to address public issues", ["only voting once in life", "avoiding the news"], "Volunteering, speaking up, researching and voting all count."],
  ["Which is a way to take part in civic life before you can vote?", "volunteering on a community project", ["serving in Congress", "signing state bills"], "Young people can help without holding office."],
  ["What is a petition?", "a written request to a government, signed by many people", ["a court verdict", "a tax bill"], "The First Amendment protects petitioning."],
  ["A Montana family wants safer crosswalks near school. A good first step is to…", "research crash data and present it to the city or county commission", ["skip school until it is fixed", "write only to the President"], "Local streets are a local issue."],
  ["Which official is the best match for a complaint about a Helena city park?", "the mayor or city commissioners", ["a US senator alone", "the Supreme Court"], "Match the issue to the level that runs parks."],
  ["A letter about Montana highway funding should go mainly to…", "state legislators and the governor", ["the school principal", "a county dog catcher"], "State roads are a state issue."],
  ["A letter about a national park entrance fee is most useful when sent to…", "members of Congress or the federal agency that runs the park", ["only the town clerk", "a county assessor"], "National parks are a national issue."],
  ["What is a public hearing?", "a meeting where the public can speak to officials about a decision", ["a private court trial", "a school dance"], "Cities, counties and agencies hold them."],
  ["What is a town hall meeting?", "a meeting where officials answer questions from the public", ["a private party", "a court sentence"], "Ask questions and share views."],
  ["When writing to an elected official, which is most effective?", "a short, respectful letter with facts and a clear request", ["an angry message with no facts", "an anonymous threat"], "Clear and courteous works best."],
  ["Before taking a position on a Montana issue, you should…", "research it from several reliable sources", ["ask only one friend", "guess from a rumor"], "Check more than one perspective."],
  ["How can you tell if a news source is reliable?", "it names its sources, corrects mistakes and separates news from opinion", ["it uses all capital letters", "it agrees with you every time"], "Look for evidence and corrections."],
  ["What is misinformation?", "false or misleading information, shared whether or not the person knows it is false", ["any news you dislike", "a true government report"], "Check before you share."],
  ["What is the first thing to check about a viral post on a political issue?", "who made it and whether reliable sources confirm it", ["how many likes it has", "how long it is"], "Likes are not proof."],
  ["What is lateral reading?", "leaving a site to see what other sources say about it", ["reading only one site forever", "skimming headlines once"], "Fact-checkers do this."],
  ["Which action shows responsible use of social media for civic purposes?", "sharing information only after checking it", ["spreading rumors quickly", "posting insults at officials"], "Verify first."],
  ["Which is a peaceful way to protest a law?", "a permitted march or rally", ["damaging property", "threatening officials"], "Peaceful assembly is protected."],
  ["A nonprofit that runs a Bozeman food bank is an example of…", "people organizing outside government to help neighbors", ["a branch of Congress", "a political party only"], "Nonprofits are part of civic life."],
  ["Why do people join neighborhood associations?", "to work with others on local issues", ["to pass federal laws alone", "to avoid their neighbors"], "Strength in numbers helps local problems."],
  ["A stakeholder in a community issue is…", "anyone affected by the issue or its outcome", ["only the mayor", "only reporters"], "Neighbors, students and businesses can all be stakeholders."],
  ["Montana's constitution protects a right of participation so that…", "citizens can take part in agency decisions before they are final", ["only agencies may speak", "courts ban public comment"], "Agencies must allow public comment.", true],
  ["Students want later school start times. Which strategy best fits SS.CG.6-8.7?", "research the issue and speak at a school board or town hall", ["skip class until the board agrees", "ask a foreign government to decide"], "Match the strategy to the local decision maker.", true],
  ["Which source is most likely biased on a ballot measure?", "an ad paid for by one side's campaign", ["the official voters' pamphlet's neutral explanation", "the text of the measure itself"], "Ask who paid and why.", true],
  ["Why might two reliable sources report different numbers on the same Montana wildfire?", "they used different times or methods, so check how each count was gathered", ["one must always be lying", "numbers never matter in news"], "Compare methods, not only headlines.", true],
  ["What is a primary source for a city council decision in Missoula?", "the official meeting minutes or video", ["a friend's summary", "a meme"], "Go to the original record.", true],
  ["Confirmation bias is…", "favoring information that agrees with what you already think", ["checking facts carefully every time", "a kind of ballot"], "Watch for it in yourself.", true],
  ["Why does civil discourse matter when Montanans disagree?", "people with different views can still solve problems together", ["only one view is ever allowed", "disagreement must stop forever"], "Disagree respectfully.", true],
  ["Volunteering to clean a trail after a wildfire season is civic involvement because it…", "addresses a local public need without waiting to vote", ["replaces the governor", "is only for tourists"], "Action can be local and practical.", true],
];

export const SOCIAL_8: Unit[] = [
  bankUnit({
    id: "mt-g8-montana-story",
    title: "Montana's Story",
    emoji: "⛏️",
    blurb: "Contact, copper kings and the 1972 constitution",
    parentNote:
      "How contact, disease, the fur trade, the loss of the bison and government policy affected Montana's Tribal Nations; the copper kings and the Anaconda Company; women's suffrage, Jeannette Rankin and Mike Mansfield; and the 1972 Montana Constitution with its rights to a clean environment, privacy and open government and its commitment to Indian education.",
    standards: ["SS.H.6-8.5; SS.H.6-8.3; SS.CG.6-8.2", "how Montana changed over time, how events since contact affected American Indian and European societies, and the Montana Constitution"],
    items: MONTANA_STORY,
  }),
  timelineUnit({
    id: "mt-g8-montana-timeline",
    title: "Montana from Contact to Today",
    emoji: "📜",
    blurb: "Put Montana's history in order",
    parentNote:
      "Ordering events in Montana history from the smallpox epidemic of 1837 to the Little Shell recognition in 2019 (treaties, statehood, the copper era, suffrage, the 1972 constitution) and working out how far apart they are.",
    standards: ["SS.H.6-8.5; SS.H.6-8.2", "how Montana changed over time, and how historical events relate to one another"],
    events: EVENTS,
    items: TIMELINE_ITEMS,
  }),
  bankUnit({
    id: "mt-g8-taking-part",
    title: "Taking Part",
    emoji: "📣",
    blurb: "Research, speak up and check sources on public issues",
    parentNote:
      "Practice (not a real campaign) for civic involvement: researching local, state and national issues, petitions, public hearings and town halls, letters to officials, volunteering, peaceful protest, matching issues to the right level of government, and checking news and social media before sharing.",
    standards: ["SS.CG.6-8.7", "employ strategies for civic involvement that address a state or local, or national issues"],
    items: TAKING_PART,
  }),
];
