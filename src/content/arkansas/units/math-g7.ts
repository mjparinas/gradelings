import type { Unit } from "../../types";
import { bankUnit, type Q } from "../own";

// Arkansas's own Grade 7 math unit: writing equations with independent and dependent variables and relating
// equations to tables and graphs (7.ALG.4, 7.ALG.5). Region-free US English.

const VARIABLES: Q[] = [
  ["In d = 50t, distance depends on time. Which is the independent variable?", "t (time)", ["d (distance)", "50", "neither"], "You choose the time; distance follows."],
  ["In C = 3n, cost depends on the number of notebooks. Which is the dependent variable?", "C (cost)", ["n (notebooks)", "3", "neither"], "Cost depends on how many you buy."],
  ["A table shows hours worked and pay. Pay = 12 × hours. Which equation matches?", "p = 12h", ["h = 12p", "p = h + 12", "p = 12 − h"], "Pay is 12 times the hours."],
  ["A graph of y = 2x is a line through (0, 0) and (1, 2). When x = 3, y is…", "6", ["2", "3", "5"], "y = 2 × 3 = 6."],
  ["In a table, x goes 1, 2, 3 and y goes 5, 10, 15. Which equation fits?", "y = 5x", ["y = x + 5", "y = 5 − x", "x = 5y"], "Each y is 5 times x."],
  ["Which variable do you usually put on the horizontal axis?", "the independent variable", ["the dependent variable", "always y", "always the larger number"], "Inputs go on the horizontal axis."],
  ["Temperature in a room rises 2° each hour from 60°. After h hours: T = …", "60 + 2h", ["2h", "60h", "h + 2"], "Start at 60 and add 2 per hour."],
  ["A taxi charges $3 plus $2 per mile. Cost c after m miles is…", "c = 3 + 2m", ["c = 2 + 3m", "c = 3m", "c = 5m"], "Fixed $3 plus $2 for each mile."],
  ["In y = 4x − 1, which is the dependent variable?", "y", ["x", "4", "−1"], "y depends on x."],
  ["A table pairs tickets sold with money earned at $8 each. Money depends on…", "tickets sold", ["the day of the week", "the color of the tickets", "nothing"], "More tickets → more money."],
  ["If y depends on x, and the table has x: 0, 1, 2 and y: 7, 10, 13, the equation is…", "y = 7 + 3x", ["y = 3x", "y = 7x", "y = x + 3"], "Start at 7; add 3 when x increases by 1."],
  ["On a graph of p = 4t, the point (2, 8) means…", "when t = 2, p = 8", ["when p = 2, t = 8", "the slope is 8", "t and p are equal"], "Read (independent, dependent)."],
  ["Which equation says “s is 9 more than r”?", "s = r + 9", ["r = s + 9", "s = 9r", "s = r − 9"], "s is what you get after adding 9 to r."],
  ["Water fills a tank at 5 liters per minute starting empty. Volume after m minutes…", "V = 5m", ["V = 5 + m", "V = m/5", "V = 5 − m"], "5 liters each minute from empty."],
  ["In a relationship, the independent variable is the one you…", "choose or control", ["always call y", "never graph", "must keep secret"], "It is the input."],
  ["A graph shows a line for y = x + 4. When x = 0, y is…", "4", ["0", "1", "−4"], "The y-intercept is 4."],
  ["Table: n = 1, 2, 3 and C = 8, 16, 24. C is…", "8 times n", ["8 more than n", "n divided by 8", "n minus 8"], "Each cost is 8 × n."],
  ["Which pair is independent → dependent for “pages read after t minutes at 2 pages per minute”?", "t → pages", ["pages → t", "2 → t", "pages → 2"], "Time drives how many pages."],
  ["An equation relating two quantities should use…", "a letter for each quantity", ["only numbers", "only one letter always called x", "no letters"], "Variables stand for the quantities."],
  ["If m is minutes and d is dollars saved at $0.50 per minute, which equation fits?", "d = 0.5m", ["m = 0.5d", "d = m + 0.5", "d = 0.5 − m"], "Half a dollar each minute."],
  ["A graph of a linear relationship looks like…", "a straight line", ["a circle", "a zigzag only", "scattered random dots"], "Constant rate → a line.", true],
  ["From a table for y = 3x + 2, when x = 4, y = …", "14", ["12", "6", "10"], "3 × 4 + 2 = 14.", true],
  ["Which statement matches  w = 15 − 2t ?", "w starts at 15 and falls by 2 each time t grows by 1", ["w grows by 15 each time", "t is always 15", "w equals 2t"], "Constant term 15; coefficient −2.", true],
  ["To check whether an equation matches a table, you…", "test each row in the equation", ["only look at the first row", "ignore the equation", "average the numbers"], "Every pair should fit.", true],
  ["On a graph, moving right along the horizontal axis means…", "the independent variable increases", ["the dependent variable must decrease", "time always stops", "the equation changes"], "Horizontal = input.", true],
  ["“Earnings depend on hours” means hours are…", "independent", ["dependent", "neither", "always 0"], "The cause/input is independent.", true],
];

export const UNITS: Unit[] = [
  bankUnit({
    id: "ar-g7-variables-tables",
    title: "Variables, Tables & Graphs",
    emoji: "📊",
    blurb: "Independent and dependent variables",
    parentNote:
      "Writing equations that relate two quantities, naming the independent and dependent variables, and connecting those equations to tables and graphs.",
    standards: [
      "7.ALG.4; 7.ALG.5",
      "writing an equation for dependent and independent variables, and relating the equation to tables and graphs",
    ],
    items: VARIABLES,
  }),
];
