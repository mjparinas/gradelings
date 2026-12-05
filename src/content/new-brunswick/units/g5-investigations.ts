import type { Visual } from "../../types";
import { bankUnit } from "../own";

const rampResults: Visual = {
  type: "table",
  title: "Pull needed to move the same box",
  headers: ["Ramp", "Trial 1 (N)", "Trial 2 (N)"],
  rows: [["Long", 4, 4], ["Short", 7, 8]],
};

const pulseResults: Visual = {
  type: "table",
  title: "Example pulse readings for one learner",
  headers: ["When", "Beats in one minute"],
  rows: [["Before walking", 76], ["Just after walking", 98], ["After resting", 79]],
};

export const planningInvestigations = bankUnit({
  id: "nb-planning-investigations-5",
  title: "Plan and Read an Investigation",
  emoji: "🔍",
  blurb: "Plan fair tests, read measurements and choose evidence for a conclusion.",
  parentNote: "Practise planning investigations about simple machines and human systems, recording observations and communicating what the results support.",
  standards: ["Scientific Literacy: Investigation, Scientific Literacy: Communication", "planning investigations, collecting data and communicating procedures, results and conclusions about simple machines and human systems"],
  items: [
    ["Which question can you test with two ramps and a force meter?", "How does ramp length affect the pull needed?", ["Which ramp looks nicest?", "Who invented ramps first?", "Which ramp will everyone prefer?"], "Choose a question whose answer can be measured."],
    ["To test ramp length at the same height, what should stay the same?", "The box pulled up each ramp", ["The length of each ramp", "The measured pull on both ramps", "The number written on the ramp label"], "The box should stay the same so you can compare lengths."],
    ["What should you change when testing how ramp covering affects pull?", "The material covering the ramp", ["The weight of the box", "The person recording the data", "The distance printed on the force meter"], "Change the surface you want to investigate."],
    ["Which tool measures how hard you pull a box up a ramp?", "A force meter", ["A thermometer", "A measuring cup", "A stopwatch"], "A force meter measures a pull in newtons."],
    ["Which test needs the same load and turning method each time?", "Comparing two winch handle lengths", ["Naming the parts of a winch", "Sketching where a winch is stored", "Listing the colours of winches"], "Keeping the load and method steady makes the lengths easier to compare."],
    ["What do the ramp readings show?", "The long ramp needed less pull in both trials.", ["Both ramps needed the same pull.", "The short ramp needed less pull in both trials.", "The long ramp needed more pull in its second trial."], "Compare the two rows, one trial at a time.", undefined, rampResults],
    ["Which detail belongs in the procedure for reproducing the ramp test?", "How high the end of each ramp was", ["Everyone's favourite ramp", "The colour of the recording sheet", "The order students arrived at school"], "The ramp heights are needed to repeat the same setup."],
    ["Which heading fits a table that records how far a pulley lifts a load?", "Distance lifted (cm)", ["Load colour (cm)", "Time (cm)", "Force (seconds)"], "A heading should name the measurement and its unit."],
    ["When should a class record its resting pulse for a walking investigation?", "After resting and before walking", ["Only halfway through the walk", "Only while walking quickly", "Only the next school day"], "A before-walk reading gives a starting point for the comparison."],
    ["When was the measured pulse highest?", "Just after walking", ["Before walking", "After resting", "It was the same each time."], "Find the largest count in the table.", undefined, pulseResults],
    ["What conclusion does the pulse table support?", "This learner's pulse rose after walking, then fell after resting.", ["Everyone's pulse rises by exactly 22 beats.", "The walk made the pulse fall before resting.", "The resting pulse reached 98 beats per minute."], "Describe the pattern in these readings for this learner.", true, pulseResults],
    ["How can you compare breaths before and after a short walk fairly?", "Count for the same amount of time both times.", ["Count for longer after the walk.", "Count only deep breaths after walking.", "Use a different definition of a breath each time."], "The counts need the same time window."],
    ["Which is a measurement for a breathing-rate investigation?", "The number of breaths in one minute", ["How tall the recorder is", "The colour of the stopwatch", "How loudly instructions were read"], "Rate means how many breaths happen in a set time."],
    ["Which observation can a hand reaction test record?", "How far a ruler fell before it was caught", ["The colour of the classroom wall", "How hard the ruler was to print", "The cost of the recorder's notebook"], "Measure the distance the ruler falls before the catch."],
    ["How can each ruler-drop trial start fairly?", "Release the ruler from the same starting position.", ["Change the ruler length each time.", "Give earlier warnings on some trials.", "Start the ruler lower on the last trial."], "A consistent starting position makes the trials comparable."],
    ["Why record each of three ruler-drop trials?", "To see how much the results vary", ["To guarantee every result is identical", "To make the ruler fall more slowly", "To replace the first result with a guess"], "Repeats show whether one reading is unusual."],
    ["What can a hinge-and-cardboard arm model help you investigate?", "How the position of a pull changes the arm's movement", ["How the heart sends blood around the body", "How food is broken down in the stomach", "How fast sound travels across the room"], "The hinge represents a joint and a pull makes the arm move."],
    ["To compare two arm models, what could you measure after the same pull?", "How far each model arm moved", ["The notebook's width", "The colour of each table", "How many desks are in the room"], "Measure the movement you want to compare."],
    ["In a model of the stomach mixing food, what could you record?", "The size of soft-food pieces after the same mixing time", ["The shape of the classroom windows", "The number of lights above the table", "The height of the person reading the timer"], "Changes in the food pieces are observable in the model."],
    ["Which claim fits results from a bag model of stomach mixing?", "Mixing broke the soft pieces into smaller pieces in the model.", ["The bag proves exactly how a real stomach works.", "All foods break down at the same rate.", "The model measured the effect of stomach acid."], "Describe what the model actually showed.", true],
    ["Which graph would show pulse readings in the order they were taken?", "A line graph with the measurement times in order", ["A map of the walking route without readings", "A pie chart of the walkers' names", "A picture of a clock with no data"], "The line graph makes the change over time visible.", true],
    ["One force reading is very different and the box may have caught on an edge. What should you do?", "Keep the reading, note what happened and repeat the trial.", ["Erase it and guess a replacement.", "Keep only that reading.", "Change both ramps and compare anyway."], "The note and a repeat help explain an unusual result.", true],
    ["Which result gives the clearest evidence about ramp length?", "Tests at the same height with the same box and surface", ["One test with a heavier box on the short ramp", "Tests that changed length, height and surface at once", "A vote about which ramp looks easiest"], "Keep other factors steady to see what changes with length.", true],
    ["What should go with your conclusion in an investigation poster?", "The key measurements that support it", ["An unrelated diagram", "A prediction labelled as a result", "Only the title of the experiment"], "Show your readers the evidence behind the conclusion.", true],
  ],
});
