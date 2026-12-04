import { fromBank, type BankItem } from "../../bank";
import { UNITS as FLORIDA_MATH_6 } from "../../florida/units/math-g6";
import { sample } from "../../random";
import type { Visual } from "../../types";
import { from, mixUnit } from "./kit";

const boxPlots = from(FLORIDA_MATH_6, "fl-g6-box-plots");

function boxPlot(title: string, [min, lower, median, upper, max]: [number, number, number, number, number]): Visual {
  const middle = 1.5;
  const bottom = 1.35;
  const top = 1.65;
  return {
    type: "plot",
    title,
    xLabel: "minutes",
    xMin: 0,
    xMax: 22,
    xStep: 2,
    yMin: 1,
    yMax: 2,
    yStep: 3,
    series: [{
      dots: false,
      points: [
        { x: min, y: bottom }, { x: min, y: top }, { x: min, y: middle }, { x: lower, y: middle },
        { x: lower, y: bottom }, { x: upper, y: bottom }, { x: upper, y: top }, { x: lower, y: top },
        { x: lower, y: bottom }, { x: upper, y: bottom }, { x: upper, y: middle },
        { x: max, y: middle }, { x: max, y: top }, { x: max, y: bottom },
      ],
    }, {
      dots: false,
      points: [{ x: median, y: top }, { x: median, y: bottom }],
    }],
  };
}

const DATA_CYCLE: BankItem[] = [
  { prompt: "Which question will give data for a box plot of students' commutes?", right: "How many minutes does each student spend getting to school?", wrong: ["What is each student's favorite way to travel?", "Does the school have a bus?"], hint: "A box plot needs a set of numerical measurements." },
  { prompt: "To compare commute times for two grades, what should you record?", right: "Each sampled student's grade and commute time in minutes", wrong: ["Only the longest time in each grade", "Only which day you collected the data"], hint: "Keep each measurement and its group so you can make two box plots." },
  { prompt: "Which summary is enough to draw a box plot of reading times?", right: "Minimum, lower quartile, median, upper quartile and maximum", wrong: ["Mean, mode and range", "Shortest and longest time only"], hint: "The ends, box edges and middle line give five positions." },
  { prompt: "A box plot has Q1 = 15 and Q3 = 23. Where does the box go?", right: "from 15 to 23", wrong: ["from 0 to 23", "from 15 to 38"], hint: "The box starts at the lower quartile and ends at the upper quartile." },
  { prompt: "The two box plots have medians of 12 and 18 minutes. What can you report?", right: "The second group's median is 6 minutes higher", wrong: ["Every time in the second group is higher", "The second group's range is 6 minutes higher"], hint: "A median compares the middle values, while the range tracks the extremes." },
  { prompt: "Group A's box runs from 12 to 20. Group B's runs from 10 to 14. Which middle half is more spread out?", right: "Group A", wrong: ["Group B", "Both have the same spread"], hint: "Compare the interquartile ranges: 20 − 12 and 14 − 10." },
  { prompt: "What should you use to compare two box plots drawn on the same page?", right: "the same units and number scale", wrong: ["different units for each group", "the same median for both groups"], hint: "A common scale makes the positions and widths comparable." },
  { prompt: "Reading times are 4, 6, 8, 10, 12, 14, 16 and 18 minutes. Where does Q1 go?", right: "7 minutes", wrong: ["6 minutes", "11 minutes", "15 minutes"], hint: "Take the median of the lower half: (6 + 8) ÷ 2." },
  {
    prompt: "What is the median reading time in this box plot?",
    speak: "The reading times box plot starts at 2 minutes. Its box extends from 6 to 14, with a line inside at 8. It ends at 18. What is the median reading time?",
    visual: boxPlot("Reading times", [2, 6, 8, 14, 18]),
    right: "8 minutes", wrong: ["6 minutes", "10 minutes", "14 minutes"],
    hint: "Read the line inside the box, which can be closer to one edge than the other.",
  },
  {
    prompt: "What is the interquartile range of the running times?",
    speak: "The running times box plot starts at 4 minutes. Its box extends from 8 to 14, with a line inside at 12. It ends at 20. What is the interquartile range?",
    visual: boxPlot("Running times", [4, 8, 12, 14, 20]),
    right: "6 minutes", wrong: ["4 minutes", "8 minutes", "16 minutes"],
    hint: "Subtract the value at the left edge of the box from the value at the right edge.",
  },
];

export const BOX_PLOTS_8 = mixUnit({
  id: "va-g8-box-plots",
  title: boxPlots.title,
  emoji: boxPlots.emoji,
  blurb: "Investigate data with box plots.",
  parentNote: "Choosing a statistical question, collecting numerical data, using a five-number summary to build a box plot, and comparing groups.",
  standards: ["8.PS.2", "applying the data cycle with box plots"],
  make: (d) => [...sample(boxPlots.generate({ difficulty: d }), 4), ...fromBank(DATA_CYCLE, 4)],
});
