import type { Unit } from "../../types";
import { bankUnit, type Q } from "../own";

// Idaho Grade 4 English language arts: opinion writing practice for 4.W.RW.2. Children do not compose long pieces
// here; they choose introductions, reasons that match an opinion, linking words, and concluding statements (choice and
// ordering). Extended composition, live discussion and oral fluency stay product gaps.

const OPINION: Q[] = [
  ["Which sentence best introduces an opinion about longer recess?", "Our school should give students a longer recess every day.", ["Recess is outside.", "Some schools have swings.", "The playground has a fence."], "Name the topic and state the opinion clearly."],
  ["Which sentence best introduces an opinion about school libraries?", "Every classroom should have its own library corner.", ["Libraries have shelves.", "Books have pages.", "Some books are thick."], "Lead with what you believe."],
  ["Which sentence best introduces an opinion about recycling at school?", "Our school should recycle paper and plastic every week.", ["Paper is white.", "Plastic can be molded.", "Bins have lids."], "The introduction takes a clear side."],
  ["Which reason best supports “Kids need more outdoor play”?", "Fresh air and movement help students focus when they return to class.", ["Playgrounds have grass.", "Some kids like tags.", "Outdoor play is on the schedule."], "A strong reason connects to the opinion."],
  ["Which reason best supports “Students should learn to type”?", "Typing helps students finish writing faster and more neatly.", ["Keyboards have letters.", "Some computers are black.", "Typing class meets on Friday."], "Pick the reason that backs the claim."],
  ["Which reason best supports “Our town needs a new bike path”?", "A safe path would let more families ride without sharing busy roads.", ["Bikes have two wheels.", "Paths are outdoors.", "Some bikes are red."], "Link the reason to safety and use."],
  ["Which detail is a fact that supports “Dogs make helpful pets”?", "Trained dogs can guide people who cannot see.", ["Dogs are the best.", "I love dogs.", "Dogs are cuter than cats."], "Facts can be checked; feelings alone are weak support."],
  ["Which detail is a fact that supports “School gardens help students”?", "Students who grow food learn how plants need water and sunlight.", ["Gardens are awesome.", "I like dirt.", "Vegetables are yummy."], "Use a detail readers can verify."],
  ["Which sentence is off-topic for an opinion piece about saving water?", "My favorite movie is about pirates.", ["Turning off the tap while brushing teeth saves gallons.", "Dry summers make every drop count.", "Leaking pipes waste water at home."], "Stay on the opinion's topic."],
  ["Which words best link a reason to an opinion?", "because, for example, since", ["red, blue, green", "yesterday, tomorrow", "run, jump, skip"], "These words connect ideas."],
  ["Which sentence uses a linking phrase well?", "Students should read every night because practice builds fluency.", ["Students should read every night bananas practice.", "Read night students because.", "Because students."], "Because joins the opinion to the reason."],
  ["Which order makes the strongest opinion paragraph?", "opinion, reasons with details, concluding sentence", ["joke, reasons, opinion", "conclusion, joke, opinion", "reasons, joke, opinion"], "State the claim, support it, then wrap up."],
  ["Put these parts in order: (1) closing, (2) reasons, (3) opinion. The best order is…", "3, then 2, then 1", ["1, then 2, then 3", "2, then 1, then 3", "1, then 3, then 2"], "Opinion first, then support, then a closing."],
  ["Which concluding sentence fits “Our cafeteria should offer more fruit”?", "That is why more fruit choices would help every student eat better.", ["Fruit grows on trees.", "I ate an apple.", "Cafeterias have trays."], "A conclusion restates the opinion."],
  ["Which concluding sentence fits “Kids should have quieter homework time”?", "For these reasons, a quiet homework time helps students do their best work.", ["Homework uses paper.", "Desks are wood.", "Some kids have pencils."], "Sum up without adding a new topic."],
  ["Which sentence expresses a clear opinion?", "I believe our class should take a field trip to the science museum.", ["Museums have doors.", "Science is a subject.", "Buses have wheels."], "Belief words signal an opinion."],
  ["Which sentence is a weak reason for “We should plant trees”?", "Trees are green.", ["Trees give shade on hot days.", "Trees help clean the air we breathe.", "Tree roots hold soil in place."], "Color alone does not support the claim."],
  ["A writer says, “Recess is the best part of the day.” What should come next?", "reasons and facts that explain why", ["a new topic about soccer scores only", "a list of unrelated animals", "the end of the piece with no support"], "An opinion needs support."],
  ["Which detail belongs in the middle of an opinion piece about helmets?", "Helmets lower the chance of head injuries in bike crashes.", ["The end.", "Once upon a time.", "Helmets exist."], "The middle develops reasons.", true],
  ["Which sentence best strengthens “Our school should start earlier”?", "Starting earlier would help bus routes finish before heavy traffic.", ["Schools have clocks.", "Morning comes after night.", "Bells ring."], "Add a useful reason.", true],
  ["Which closing is too weak for “Save the wetlands”?", "Wetlands are wet.", ["Protecting wetlands keeps homes for birds and fish.", "That is why wetlands deserve our care.", "Wetlands filter water for whole communities."], "A closing should echo the opinion.", true],
  ["Which plan is best before writing an opinion piece?", "choose a clear opinion, list two or three reasons, then plan a closing", ["write the closing first and never state an opinion", "list only jokes", "copy a story with no claim"], "Plan the structure first.", true],
  ["A classmate wrote only “I like parks.” How can they improve it?", "add reasons with facts or examples and a concluding sentence", ["delete the opinion", "add unrelated math facts", "write only one word"], "Grow the opinion with support.", true],
  ["Which pair shows opinion then matching reason?", "“We need more library books” / “Waiting lists show many books are always checked out”", ["“We need more library books” / “The library has a door”", "“We need more library books” / “My shoes are blue”", "“We need more library books” / “Tuesday is a day”"], "The reason must support the claim.", true],
  ["Why should an opinion piece end with a concluding statement?", "it reminds the reader of the opinion after the reasons", ["it introduces a brand-new topic", "it erases the reasons", "it lists spelling words only"], "Closings wrap the argument.", true],
];

export const LANGUAGE_4: Unit[] = [
  bankUnit({
    id: "id-g4-opinion-writing",
    title: "Opinion Writing",
    emoji: "✏️",
    blurb: "Introduce an opinion, back it with reasons and wrap it up",
    parentNote:
      "Idaho's Grade 4 writing standard 4.W.RW.2 asks students to write arguments that introduce a topic, express a clear opinion supported with facts, details and reasons, and provide a concluding statement. Children practice those moves by choosing introductions, relevant reasons, linking words, order and closings. They are not asked to write a full essay here.",
    standards: ["4.W.RW.2", "writing arguments that introduce a topic, support an opinion with facts and reasons, and end with a concluding statement"],
    items: OPINION,
  }),
];
