import type { Unit } from "../../types";
import { bankUnit, type Q } from "../own";

// Arkansas's own Grade 3 math units for equal shares of squares, hexagons and equilateral triangles as unit
// fractions (3.NPV.7), and unit and non-unit fractions on number lines including values greater than 1 (3.NPV.8, 3.NPV.9).

const EQUAL_SHARES: Q[] = [
  ["A square is cut into 2 equal parts. Each part is…", "1/2", ["1/3", "1/4", "2/2"], "Two equal parts are halves."],
  ["A square is cut into 4 equal parts. Each part is…", "1/4", ["1/2", "1/3", "1/8"], "Four equal parts are fourths."],
  ["An equilateral triangle is cut into 2 equal parts. Each part is…", "1/2", ["1/3", "1/4", "2/3"], "Two equal shares of the triangle."],
  ["An equilateral triangle is cut into 3 equal parts. Each part is…", "1/3", ["1/2", "1/4", "1/6"], "Three equal shares are thirds."],
  ["A regular hexagon is cut into 2 equal parts. Each part is…", "1/2", ["1/3", "1/6", "2/6"], "Two equal shares of the hexagon."],
  ["A regular hexagon is cut into 3 equal parts. Each part is…", "1/3", ["1/2", "1/6", "1/4"], "Three equal shares are thirds."],
  ["A regular hexagon is cut into 6 equal parts. Each part is…", "1/6", ["1/3", "1/2", "1/8"], "Six equal shares are sixths."],
  ["A square is cut into 8 equal parts. Each part is…", "1/8", ["1/4", "1/6", "1/2"], "Eight equal shares are eighths."],
  ["Which shape was cut into equal thirds?", "an equilateral triangle cut into 3 matching pieces", ["a square cut into 2 pieces", "a hexagon cut into 2 pieces", "a triangle cut into 4 unequal pieces"], "Three equal parts make thirds."],
  ["Which shape shows fourths?", "a square cut into 4 matching pieces", ["a hexagon cut into 3 pieces", "a triangle cut into 2 pieces", "a square cut into 3 pieces"], "Four equal parts make fourths."],
  ["A hexagon has 6 equal triangle pieces. One piece is…", "1/6 of the hexagon", ["1/3 of the hexagon", "1/2 of the hexagon", "6/1 of the hexagon"], "One of six equal parts."],
  ["Two of six equal hexagon pieces together are…", "2/6 or 1/3 of the hexagon", ["1/6 of the hexagon", "2/3 of the hexagon", "6/2 of the hexagon"], "Two sixths make one third of the whole."],
  ["If a square is split into equal halves, how many parts are there?", "2", ["3", "4", "6"], "Halves means 2 equal parts."],
  ["If a hexagon is split into equal sixths, how many parts are there?", "6", ["3", "4", "8"], "Sixths means 6 equal parts."],
  ["Equal shares of a shape must…", "be the same size", ["look different colors", "have different sizes", "overlap"], "Equal means the same amount of the whole."],
  ["A triangle cut into 3 parts that are not the same size shows…", "not equal shares", ["halves", "thirds", "fourths"], "Unequal pieces are not unit fractions of the whole."],
  ["One equal share of a hexagon cut into 3 matching parts is written…", "1/3", ["3/1", "1/6", "2/3"], "The bottom number is how many equal parts."],
  ["One equal share of a square cut into 8 matching parts is written…", "1/8", ["8/1", "1/4", "2/8"], "Eight equal parts → eighths."],
  ["Which whole is split into unit fractions of 1/4?", "a square with 4 equal parts", ["a triangle with 2 equal parts", "a hexagon with 3 equal parts", "a square with 2 equal parts"], "Fourths need 4 equal parts."],
  ["Three equal triangle pieces that make one equilateral triangle are each…", "1/3", ["1/2", "1/4", "3/3"], "Three equal shares.", true],
  ["Six small equal triangles fill a hexagon. Five of them are…", "5/6 of the hexagon", ["1/6 of the hexagon", "5/5 of the hexagon", "6/5 of the hexagon"], "Five of the six equal parts.", true],
  ["A square folded into 4 matching smaller squares shows unit fractions of…", "1/4", ["1/2", "1/3", "1/8"], "Each small square is one fourth.", true],
  ["Why can a hexagon show sixths easily?", "it can be split into 6 equal triangular pieces", ["it has 4 sides", "it is a circle", "it only shows halves"], "A regular hexagon tiles with 6 equal triangles.", true],
  ["Two equal shares of any of these shapes (square, hexagon, equilateral triangle) are each…", "1/2", ["1/3", "1/4", "2/1"], "Two equal parts are always halves of that whole.", true],
  ["Four of eight equal square parts are the same amount as…", "1/2 of the square", ["1/8 of the square", "1/4 of the square", "4/4 of the square"], "4/8 = 1/2.", true],
  ["Which is a unit fraction?", "1/6", ["2/6", "3/4", "5/8"], "A unit fraction has 1 as the top number.", true],
];

const FRACTION_LINES: Q[] = [
  ["On a number line from 0 to 1 cut into 4 equal parts, the first mark after 0 is…", "1/4", ["1/2", "1/3", "3/4"], "One jump of four equal jumps."],
  ["On a number line from 0 to 1 cut into 3 equal parts, the mark in the middle is…", "1/3", ["2/3", "1/2", "1/4"], "The first of three equal jumps."],
  ["On a number line from 0 to 1 cut into 8 equal parts, 2 jumps from 0 is…", "2/8 or 1/4", ["1/8", "2/2", "8/2"], "Two of eight equal jumps."],
  ["Where is 1/2 on a number line from 0 to 1?", "halfway between 0 and 1", ["at 0", "at 1", "closer to 0 than to 1"], "Half means the midpoint."],
  ["Where is 3/4 on a number line from 0 to 1 cut into fourths?", "3 jumps from 0 toward 1", ["1 jump from 0", "at 1", "at 0"], "Three of four equal jumps."],
  ["A number line goes from 0 to 2 and is cut into halves. Where is 3/2?", "at 1 1/2, halfway between 1 and 2", ["at 1", "at 2", "at 1/2"], "3/2 = 1 + 1/2."],
  ["A number line goes from 0 to 2 and is cut into fourths. Where is 5/4?", "one fourth past 1", ["at 1", "at 5", "before 1"], "5/4 = 1 + 1/4."],
  ["Which fraction is greater than 1?", "5/4", ["3/4", "1/2", "2/8"], "When the top is greater than the bottom, the fraction is greater than 1."],
  ["Which fraction is a unit fraction on the number line?", "1/6", ["5/6", "3/4", "2/3"], "Unit fractions have 1 on top."],
  ["On a 0 to 1 line cut into sixths, 1/6 is…", "the first mark after 0", ["the mark at 1", "halfway", "the third mark"], "One of six equal jumps."],
  ["On a 0 to 1 line cut into sixths, 5/6 is…", "one jump before 1", ["at 1", "at 0", "halfway"], "Five of six jumps from 0."],
  ["What mixed number equals 7/4?", "1 3/4", ["1 1/4", "2 3/4", "7/1"], "7 ÷ 4 = 1 remainder 3."],
  ["What improper fraction equals 1 1/2?", "3/2", ["2/3", "1/2", "5/2"], "1 1/2 = 2/2 + 1/2 = 3/2."],
  ["On a line from 0 to 2 cut into thirds, where is 4/3?", "one third past 1", ["at 1", "at 4", "before 1"], "4/3 = 1 + 1/3."],
  ["Which point is farthest right on a 0 to 2 number line?", "7/4", ["1/2", "3/4", "1"], "7/4 = 1.75, which is past 1.", true],
  ["Which fraction is between 0 and 1?", "3/8", ["5/4", "9/8", "2/1"], "Top smaller than bottom.", true],
  ["A line from 0 to 1 is cut into 8 equal parts. The mark at 4/8 is the same place as…", "1/2", ["1/4", "1/8", "2"], "4/8 simplifies to 1/2.", true],
  ["How many equal jumps from 0 to 1 are needed to show eighths?", "8", ["4", "6", "2"], "Eighths need 8 equal parts.", true],
  ["On a 0 to 2 line in halves, the points are 0, 1/2, 1, 3/2, and…", "2", ["5/2", "1/4", "3"], "Two wholes.", true],
  ["Which shows a non-unit fraction greater than 1?", "5/3", ["1/3", "2/3", "1/5"], "5/3 is more than one whole.", true],
  ["Locate 2/3: the line is cut into thirds from 0 to 1. 2/3 is…", "two jumps from 0", ["one jump from 0", "at 1", "past 1"], "Two of three equal jumps."],
  ["Locate 6/4 on a 0 to 2 line cut into fourths.", "at 1 2/4 (or 1 1/2)", ["at 6", "at 1", "at 1/4"], "6/4 = 1 + 2/4.", true],
  ["A unit fraction is always…", "less than or equal to 1", ["greater than 1", "equal to 2", "negative"], "1/b is at most 1 when b ≥ 1."],
  ["Which fraction sits at the same point as 2?", "8/4", ["4/8", "2/8", "1/2"], "8/4 = 2.", true],
  ["On a number line, fractions greater than 1 sit…", "to the right of 1", ["to the left of 0", "exactly at 0", "between 0 and 1/2 only"], "Numbers grow as you move right.", true],
  ["1/4, 2/4, 3/4, 4/4 on a line show…", "fourths from 0 to 1", ["halves only", "numbers greater than 2", "sixths"], "Each jump is one fourth.", true],
];

export const UNITS: Unit[] = [
  bankUnit({
    id: "ar-g3-equal-shares",
    title: "Equal Shares of Shapes",
    emoji: "⬡",
    blurb: "Unit fractions from squares, hexagons and triangles",
    parentNote:
      "Splitting squares, regular hexagons and equilateral triangles into equal shares and naming each share as a unit fraction (halves, thirds, fourths, sixths and eighths).",
    standards: ["3.NPV.7", "partitioning squares, regular hexagons and equilateral triangles into equal shares as unit fractions"],
    items: EQUAL_SHARES,
  }),
  bankUnit({
    id: "ar-g3-fraction-lines",
    title: "Fractions on a Number Line",
    emoji: "📍",
    blurb: "Unit and non-unit fractions, including past 1",
    parentNote:
      "Placing unit fractions and other fractions on number lines, including fractions greater than one (improper fractions and mixed numbers) with denominators 2, 3, 4, 6 and 8.",
    standards: ["3.NPV.8; 3.NPV.9", "representing unit and non-unit fractions on the number line, including fractions greater than one"],
    items: FRACTION_LINES,
  }),
];
