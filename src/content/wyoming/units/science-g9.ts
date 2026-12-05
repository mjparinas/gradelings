import type { Unit } from "../../types";
import { OWN_SCIENCE, SCIENCE_COPIES } from "../../california/units/science-g9";
import { bankUnit, type Q } from "../own";
import { copyOf, from } from "./kit";

// Wyoming Grade 9 science: a copy of California's ecosystem-dynamics unit without its California places, with Wyoming
// examples added, plus a unit on judging the validity and reliability of science claims (HS-ETS1-5).

const CA = [...SCIENCE_COPIES, ...OWN_SCIENCE];

const CLAIMS: Q[] = [
  ["A blog says \"all Wyoming winters are getting warmer\" after one mild January in one town. The claim is weak mainly because…", "it uses too little data from too few places", ["winters cannot change", "thermometers are never used", "blogs cannot mention weather"], "One month in one town is not enough."],
  ["Two studies of the same geyser measure eruption times with calibrated clocks and get nearly the same averages. That agreement makes the results more…", "reliable", ["popular", "expensive", "secret"], "Replication builds reliability."],
  ["A flyer claims a vitamin \"guarantees\" no colds, with no study cited. The claim is not scientific because it…", "cannot be checked against evidence", ["uses big words", "costs money", "mentions health"], "Scientific claims need testable evidence."],
  ["Which source is usually more reliable for a science claim?", "a peer-reviewed study with methods and data", ["an anonymous social-media post", "a rumor at lunch", "an ad with no data"], "Peer review and shared methods help."],
  ["A graph of river flow uses data from 30 years of gauges. Another claim uses one weekend photo. Which is stronger evidence?", "the 30-year gauge record", ["the weekend photo alone", "neither can ever help", "only photos count"], "Long records beat single snapshots."],
  ["A student claims \"wolves always raise willow height everywhere.\" A careful review finds willows recovered in some valleys but not others. The best next step is to…", "narrow the claim to places and conditions the data support", ["ignore the mixed results", "delete the wolf data", "stop studying ecosystems"], "Revise claims to match evidence."],
  ["\"Validity\" of a claim mainly asks whether…", "the evidence actually supports what is being claimed", ["the claim is popular", "the font looks scientific", "the author is famous"], "Does the reasoning fit the data?"],
  ["\"Reliability\" of a measurement mainly asks whether…", "repeating it under the same conditions gives similar results", ["it uses the newest tool", "it sounds certain", "it is written in all caps"], "Consistent repeats."],
  ["A lab notebook shows methods, units and raw numbers. Why does that strengthen a claim?", "others can check and repeat the work", ["notebooks make results automatic", "numbers never need units", "methods should stay secret"], "Transparency supports evaluation."],
  ["Claim A: \"Snowpack fell 20% at this site over 20 years (gauge data).\" Claim B: \"Snow is disappearing forever everywhere.\" Which is more valid on the given evidence?", "Claim A", ["Claim B", "both equally", "neither ever"], "A stays close to the measured record."],
  ["A magazine quotes one expert opinion with no data. A second article shows a table from a published study. Which better supports a science claim?", "the article with the published table", ["the single opinion alone", "whichever is longer", "whichever has more adjectives"], "Data beat unsupported opinion."],
  ["An experiment compares two snow-fence designs but the crews knew which fence was \"the new one\" and hoped it would win. A risk here is…", "bias in how results are judged", ["too much random chance only", "using wood", "measuring height"], "Expectations can skew judgment."],
  ["A claim about air quality cites three independent labs with similar readings. That pattern mainly raises…", "reliability", ["the cost of the claim", "the length of the title", "secrecy"], "Independent agreement."],
  ["Which claim is better supported?", "\"In this trial, treated plots grew 12% taller than untreated plots (n = 40).\"", ["\"Everyone knows treated plots are better.\"", "\"Trust us—it works.\"", "\"Buy more product.\""], "A specific, measured comparison."],
  ["A viral post uses a cropped graph that hides earlier years of recovery. The post's claim is less valid because…", "key context was removed from the evidence", ["graphs can never show trends", "recovery is impossible", "years do not matter"], "Missing context misleads."],
  ["Scientists disagree about a new insect survey. The most scientific response is to…", "gather more data and re-check methods", ["pick a side by popularity", "ban all surveys", "ignore insects"], "More evidence settles disputes."],
  ["A weather model forecast matched later radar for 8 of 10 storms. That record mainly speaks to the model's…", "reliability for those conditions", ["ability to stop storms", "popularity online", "cost"], "Past match rate."],
  ["Which material is least useful for evaluating a science claim?", "an ad that forbids checking its methods", ["a methods section", "a data table", "an error discussion"], "Hidden methods cannot be checked."],
  ["A claim says a filter \"removes all bacteria.\" Lab tests find some bacteria still pass. The claim should be…", "revised or rejected", ["kept word for word", "hidden from review", "called a law"], "Evidence overrides the slogan."],
  ["Two thermometers disagree by 5°C on the same water sample after calibration was skipped. The readings are less…", "reliable", ["wet", "blue", "historic"], "Uncalibrated tools drift."],
  ["A paper lists sample size, location and dates for sagebrush plots. Why does that help validity?", "you can judge whether the sample matches the claim's scope", ["dates never matter", "location is decoration", "sample size is only for ads"], "Scope must fit the claim.", true],
  ["Claim: \"This fertilizer always doubles yield.\" Evidence: one backyard pot. The mismatch shows a problem with…", "validity—the evidence does not support \"always\"", ["spelling only", "the color of the pot", "using soil"], "Overgeneralizing from thin evidence.", true],
  ["A meta-analysis combines many studies of the same question. Compared with one small study, it often improves…", "how strongly we can trust the overall pattern", ["the chance that no data exist", "secrecy of methods", "the need to avoid peer review"], "Many studies together.", true],
  ["An author changes the claim after new evidence arrives. That change is…", "normal in science when evidence requires it", ["proof the author was never scientific", "forbidden", "only for math"], "Claims follow evidence.", true],
  ["Which question best tests reliability?", "If we measure again the same way, do we get a similar result?", ["Is the author famous?", "Was the claim tweeted?", "Is the font green?"], "Repeatability.", true],
  ["Which question best tests validity?", "Do these data actually support this conclusion?", ["How many likes does it have?", "Was it printed in color?", "Is it short?"], "Support, not style.", true],
  ["A company funds a study of its own product and will not share the raw data. A careful reader should…", "treat the claim cautiously until methods and data can be checked", ["accept it automatically", "reject every company study forever without reading", "ignore funding"], "Transparency matters.", true],
  ["\"Anecdotes from three hikers\" versus \"a designed survey of 500 hikers with clear methods\" — which better supports a claim about trail conditions?", "the designed survey", ["the three anecdotes alone", "neither can ever help", "only anecdotes count"], "Larger, designed samples.", true],
  ["A student cites a .edu lab page that lists instruments, error bars and dates. Another cites a meme with no source. Which is stronger for evaluating claims?", "the lab page with methods and uncertainty", ["the meme", "whichever loads faster", "whichever uses exclamation marks"], "Methods and uncertainty help judgment.", true],
  ["If two reputable sources disagree, the best first move is to…", "compare their methods, data and scope", ["choose the louder headline", "assume both are jokes", "stop reading science"], "Inspect the evidence behind each.", true],
];

export const SCIENCE_9: Unit[] = [
  copyOf(
    from(CA, "ca-g9-ecosystems"),
    {
      id: "wy-g9-ecosystems",
      title: "Ecosystem Dynamics",
      emoji: "🐟",
      blurb: "Carrying capacity, energy pyramids and human impacts.",
      parentNote:
        "Practices carrying capacity, energy flow and the 10% rule, how ecosystems respond to disturbance, and solutions that reduce human impacts, with Wyoming examples like wolves and willows in Yellowstone, forests regrowing after the 1988 fires and cheatgrass in sagebrush.",
      standards: ["HS-LS2-6; HS-LS2-7", "how ecosystems keep or change their balance when conditions change, and solutions that reduce human impacts on biodiversity"],
    },
    [
      ["If sagebrush stores 10,000 units of energy, about how much reaches the jackrabbits that eat it?", "1,000 units", ["10,000 units", "100 units", "5,000 units"], "Only about 10% passes to the next level."],
      ["After wolves returned to Yellowstone in 1995, elk spent less time browsing along streams, and willows…", "grew back in many places", ["all died", "turned into grass", "stopped growing anywhere"], "A change at the top can ripple through an ecosystem."],
      ["The largest elk herd a valley can support through winter is its…", "carrying capacity", ["food web", "biome", "trophic level"], "Limited food, water and space set the limit."],
      ["After the 1988 Yellowstone fires, lodgepole pine seedlings sprouted from cones the heat opened. Over many years this is…", "ecological succession", ["extinction", "photosynthesis", "migration"], "Communities rebuild over time."],
      ["Cheatgrass spreading after a fire makes the next fire come sooner. Which solution would best help sagebrush recover?", "planting native grasses and sagebrush after fires", ["letting cheatgrass spread", "burning more often", "removing all plants"], "Restore natives before invaders take over."],
      ["Fertilizer running off fields into a reservoir can cause algae blooms that…", "use up oxygen fish need", ["add oxygen", "cool the water", "clean the water"], "Too many nutrients upset the balance.", true],
      ["Why do top predators like golden eagles have smaller populations than the rabbits they eat?", "less energy reaches higher trophic levels", ["eagles eat only plants", "rabbits are bigger than eagles", "energy grows at each level"], "Energy is lost at each step.", true],
    ],
  ),
  bankUnit({
    id: "wy-g9-evaluating-claims",
    title: "Evaluating Science Claims",
    emoji: "🔎",
    blurb: "Validity, reliability and evidence in materials you read",
    parentNote:
      "Practices Wyoming HS-ETS1-5: evaluating the validity and reliability of claims in a variety of materials—peer-reviewed studies, graphs, ads, blogs and short reports—by checking evidence, methods, sample size, bias and whether a conclusion matches its data.",
    standards: ["HS-ETS1-5", "evaluating the validity and reliability of claims in a variety of materials"],
    items: CLAIMS,
  }),
];
