import { lesson, type GradeLessons } from "./index";

const math: GradeLessons = {
  "math/decimal-multiply-divide": lesson(
    ["Multiply as if there were no decimal points.", "Count the decimal places in the numbers you started with.", "Give your answer that many decimal places."],
    "0.6 × 4 = ?",
    ["Ignore the point: 6 × 4 = 24.", "0.6 has 1 decimal place.", "So the answer has 1 decimal place: 2.4."],
    "2.4",
  ),
  "math/patterns-and-graphs": lesson(
    ["A rule links x and y, like y = 2x + 1.", "Put a number in for x to find y.", "Plot each (x, y) point. A straight line shows a steady pattern."],
    "For y = 2x + 1, what is y when x = 3?",
    ["Replace x with 3.", "2 × 3 = 6.", "6 + 1 = 7."],
    "7",
  ),
  "math/equations": lesson(
    ["Follow the order of operations: brackets first.", "Then multiply and divide, left to right.", "Then add and subtract, left to right."],
    "4 + 3 × 2 = ?",
    ["Multiply first: 3 × 2 = 6.", "Then add: 4 + 6 = 10."],
    "10",
  ),
  "math/transformations": lesson(
    ["A translation slides a shape without turning it.", "A reflection flips a shape over a line.", "A rotation turns a shape around a point."],
    "A shape moves 3 squares to the right and does not turn or flip. Which transformation is it?",
    ["It only slides.", "A slide is a translation."],
    "A translation",
  ),
  "math/thousandths-to-billions": lesson(
    ["Each place is worth 10 times the place to its right, and one tenth of the place to its left.", "Read big numbers in groups of three digits. Billions come before millions.", "Thousandths are the third place after the decimal point."],
    "What is the value of the 7 in 4.073?",
    ["Tenths: 0. Hundredths: 7.", "The 7 is in the hundredths place.", "Its value is 0.07."],
    "0.07",
  ),
  "math/facts-and-factors": lesson(
    ["A factor divides a number evenly. 3 and 4 are factors of 12.", "The greatest common factor (GCF) is the biggest factor two numbers share.", "The least common multiple (LCM) is the smallest multiple they share."],
    "Find the GCF of 12 and 18.",
    ["Factors of 12: 1, 2, 3, 4, 6, 12.", "Factors of 18: 1, 2, 3, 6, 9, 18.", "The biggest shared one is 6."],
    "6",
  ),
  "math/mixed-numbers-and-ratios": lesson(
    ["To change a mixed number to an improper fraction, multiply the whole by the bottom and add the top.", "A ratio compares two amounts, like 2 to 3.", "Equivalent ratios multiply or divide both parts by the same number."],
    "Write 2 3/4 as an improper fraction.",
    ["2 × 4 = 8.", "8 + 3 = 11.", "Keep the bottom: 11/4."],
    "11/4",
  ),
  "math/percents-and-budgets": lesson(
    ["Percent means out of 100.", "Find 10% by dividing by 10. Find 1% by dividing by 100.", "For a discount, find the percent of the price, then subtract it."],
    "A $40 shirt is 25% off. What is the sale price?",
    ["25% is one quarter: $40 ÷ 4 = $10 off.", "$40 − $10 = $30."],
    "$30",
  ),
  "math/perimeter-and-area": lesson(
    ["Perimeter is the distance around. Add every side.", "Triangle area = base × height ÷ 2.", "Parallelogram area = base × height. Trapezoid area = (a + b) × height ÷ 2."],
    "A triangle has a base of 8 cm and a height of 5 cm. What is its area?",
    ["8 × 5 = 40.", "40 ÷ 2 = 20."],
    "20 cm²",
  ),
  "math/angles-and-triangles": lesson(
    ["Angles are measured in degrees. A right angle is 90°, a straight line is 180°.", "The three angles in any triangle add to 180°.", "Acute is under 90°. Obtuse is between 90° and 180°."],
    "A triangle has angles of 50° and 70°. What is the third angle?",
    ["50 + 70 = 120.", "180 − 120 = 60."],
    "60°",
  ),
  "math/volume-and-capacity": lesson(
    ["Volume is the space inside a solid, in cubic units like cm³.", "Volume of a rectangular prism = length × width × height.", "1 cm³ holds 1 mL. 1000 mL is 1 L."],
    "A box is 5 cm long, 4 cm wide and 3 cm high. What is its volume?",
    ["5 × 4 = 20.", "20 × 3 = 60."],
    "60 cm³",
  ),
  "math/probability": lesson(
    ["Probability = favourable outcomes ÷ all possible outcomes.", "It can be written as a fraction, a decimal or a percent.", "Experimental probability comes from trials. Theoretical comes from counting outcomes."],
    "A die is rolled. What is the probability of an even number?",
    ["Even numbers: 2, 4, 6. That is 3 outcomes.", "There are 6 outcomes in all.", "3/6 = 1/2."],
    "1/2",
  ),
  "math/numbers-6": lesson(
    ["Integers are whole numbers and their opposites: …, −2, −1, 0, 1, 2, ….", "On a number line, numbers to the right are greater.", "To compare decimals, line up the places and compare from the left."],
    "Which is greater, −3 or −7?",
    ["On a number line, −3 is to the right of −7.", "Numbers further right are greater."],
    "−3",
  ),
  "math/factors-6": lesson(
    ["A prime number has exactly two factors: 1 and itself.", "A factor tree splits a number into primes.", "Divisibility rules help: even numbers divide by 2, and digits that add to a multiple of 3 divide by 3."],
    "Write 12 as a product of prime factors.",
    ["12 = 2 × 6.", "6 = 2 × 3.", "So 12 = 2 × 2 × 3."],
    "2 × 2 × 3",
  ),
  "math/fractions-6": lesson(
    ["To add or subtract fractions with different bottoms, find a common denominator.", "Rename each fraction, then add or subtract the tops.", "To multiply a whole number by a fraction, multiply by the top and divide by the bottom."],
    "1/2 + 1/3 = ?",
    ["Common denominator: 6.", "1/2 = 3/6 and 1/3 = 2/6.", "3/6 + 2/6 = 5/6."],
    "5/6",
  ),
  "math/percents-6": lesson(
    ["Percent means out of 100.", "Use 10% (divide by 10) and 1% (divide by 100) to build other percents.", "A ratio compares amounts. A rate compares different units, like km per hour."],
    "What is 30% of 50?",
    ["10% of 50 = 5.", "30% is three of those: 3 × 5 = 15."],
    "15",
  ),
  "math/algebra-6": lesson(
    ["A variable is a letter that stands for a number.", "Add like terms: 3n + 2n = 5n.", "To evaluate, replace the letter with its number, then use the order of operations."],
    "Evaluate 2n + 3 when n = 4.",
    ["Replace n with 4: 2 × 4 + 3.", "Multiply first: 8.", "Then add: 8 + 3 = 11."],
    "11",
  ),
  "math/data-6": lesson(
    ["Discrete data is counted (pets). Continuous data is measured (height).", "A broken-line graph shows how something changes over time.", "The range is the greatest value minus the least value."],
    "Test scores: 6, 9, 7, 10. What is the range?",
    ["Greatest: 10. Least: 6.", "10 − 6 = 4."],
    "4",
  ),
  "math/probability-6": lesson(
    ["Probability can be a fraction, a decimal or a percent.", "For two independent events, multiply their probabilities.", "Independent means the first event does not change the second."],
    "A fair coin is flipped twice. What is the probability of two heads?",
    ["Each flip: 1/2 for heads.", "1/2 × 1/2 = 1/4."],
    "1/4",
  ),
  "math/shapes-6": lesson(
    ["Quadrilaterals have 4 sides. Their parallel sides and equal sides tell the type.", "A coordinate grid has four quadrants. Write points as (x, y).", "Combine moves one at a time: slide, then flip, then turn."],
    "In which quadrant is the point (−2, 3)?",
    ["x = −2 means 2 left.", "y = 3 means 3 up.", "Left and up is the top-left quadrant (Quadrant II)."],
    "Quadrant II",
  ),
  "math/measure-6": lesson(
    ["To change metric units, multiply or divide by 10, 100 or 1000.", "Surface area is the total area of all the faces of a solid.", "Add up the area of each face."],
    "Find the surface area of a cube with edges of 3 cm.",
    ["One face: 3 × 3 = 9 cm².", "A cube has 6 faces.", "6 × 9 = 54."],
    "54 cm²",
  ),
  "math/money-6": lesson(
    ["Ways to pay include cash, debit, credit and online transfers.", "Interest is the cost of borrowing money, or the reward for saving it.", "A goal, a plan and a budget help you save for something."],
    "You save $15 a week. How many weeks to save $120?",
    ["Divide the goal by the weekly amount.", "120 ÷ 15 = 8."],
    "8 weeks",
  ),
  "math/integer-moves-ab": lesson(
    ["On a number line, adding moves right and subtracting moves left.", "Opposites, like +4 and −4, add to zero.", "To compare integers, the one further right is greater."],
    "−2 + 5 = ?",
    ["Start at −2.", "Move 5 to the right: −1, 0, 1, 2, 3."],
    "3",
  ),
  "math/exponents-ab": lesson(
    ["An exponent tells how many times to multiply the base: 2³ = 2 × 2 × 2.", "A common factor divides two numbers evenly.", "To evaluate a power, multiply, then follow the order of operations."],
    "What is 2³ + 1?",
    ["2³ = 2 × 2 × 2 = 8.", "8 + 1 = 9."],
    "9",
  ),
  "math/symmetry-ab": lesson(
    ["A shape has line symmetry if a fold makes both halves match.", "Congruent shapes have the same size and the same shape.", "A tessellation covers a flat surface with no gaps or overlaps."],
    "How many lines of symmetry does an equilateral triangle have?",
    ["Each line goes from a corner to the middle of the opposite side.", "There are 3 corners."],
    "3",
  ),
  "math/mb-integers": lesson(
    ["Integers include positive numbers, negative numbers and zero.", "Zero is the middle of the number line. Negatives are left of it.", "A number further right on the number line is greater."],
    "Order from least to greatest: 2, −5, 0.",
    ["Negatives are the least: −5.", "Then zero, then the positive."],
    "−5, 0, 2",
  ),
  "math/mb-line-graphs": lesson(
    ["A line graph shows how something changes over time.", "Read the labels and scale on both axes first.", "A rising line means increasing. A falling line means decreasing."],
    "A plant is 4 cm on day 1 and 10 cm on day 4. How much did it grow?",
    ["Find the two points on the line.", "10 − 4 = 6."],
    "6 cm",
  ),
  // Washington
  "math/wa-g6-fraction-division": lesson(
    ["To divide by a fraction, multiply by its reciprocal (flip it).", "Keep the first fraction, change ÷ to ×, flip the second.", "Simplify the answer."],
    "What is 3/4 ÷ 1/8?",
    ["3/4 × 8/1 = 24/4.", "24/4 = 6."],
    "6",
  ),
  "math/wa-g6-statistics": lesson(
    ["Mean: add the values and divide by how many there are.", "Median: the middle value in order. Range: greatest − least.", "IQR: Q3 − Q1, the spread of the middle half."],
    "What is the mean of 4, 7, 9 and 12?",
    ["4 + 7 + 9 + 12 = 32.", "32 ÷ 4 = 8."],
    "8",
  ),
  "math/wa-g6-coordinate-plane": lesson(
    ["Left of 0 is negative x. Below 0 is negative y.", "Quadrant I is (+, +), II is (−, +), III is (−, −), IV is (+, −).", "Across an axis, one coordinate changes sign."],
    "How far apart are (−3, 2) and (5, 2)?",
    ["Same y, so count across.", "3 to get to 0, then 5 more: 3 + 5."],
    "8 units",
  ),
  "math/wa-g6-unit-rates": lesson(
    ["A unit rate is the amount for 1.", "Divide the total by the number of units.", "Compare unit prices to find the better buy."],
    "4 notebooks cost $6.00. What is the price of one?",
    ["$6.00 ÷ 4 = $1.50."],
    "$1.50",
  ),
  "math/wa-g6-nets": lesson(
    ["A net is a solid unfolded flat.", "Find the area of every face in the net.", "Add them all: that is the surface area."],
    "A box is 2 cm by 3 cm by 4 cm. What is its surface area?",
    ["Two 2 × 3 faces: 12.", "Two 2 × 4 faces: 16.", "Two 3 × 4 faces: 24.", "12 + 16 + 24 = 52."],
    "52 cm²",
  ),
  // Texas
  "math/tx-g6-integer-moves": lesson(
    ["A number and its opposite make zero: 5 + (−5) = 0.", "Adding a negative number is like moving left on the number line.", "Subtracting a number is the same as adding its opposite: 3 − (−4) = 3 + 4."],
    "What is −6 + 9?",
    ["Start at −6 and move 9 to the right.", "−6 + 6 = 0, then 3 more."],
    "3",
  ),
  "math/tx-g6-banking-and-credit": lesson(
    ["A debit card spends money already in your checking account; a credit card borrows money you must repay.", "In a check register, add deposits and subtract withdrawals, checks and transfers out.", "Paying bills on time builds a good credit history, which lenders check in a credit report."],
    "Balance $200. Deposit $50. Check written for $35. What is the new balance?",
    ["200 + 50 = 250.", "250 − 35 = 215."],
    "$215",
  ),
  // New York
  "math/ny-g6-long-division": lesson(
    ["Divide, multiply, subtract, bring down: repeat until every digit is used.", "Start with the fewest digits on the left that the divisor fits into.", "Check by multiplying the answer by the divisor."],
    "1176 ÷ 24 = ?",
    ["24 goes into 117 four times: 4 × 24 = 96, and 117 − 96 = 21.", "Bring down the 6: 216. 24 goes into 216 nine times exactly.", "Check: 49 × 24 = 1176."],
    "49",
  ),
  "math/ny-g6-squares-cubes": lesson(
    ["A perfect square is a number of unit squares that fills a square: 5 × 5 = 5² = 25.", "A perfect cube is a number of unit cubes that fills a cube: 3 × 3 × 3 = 3³ = 27.", "That is why the exponent 2 is read “squared” and 3 is read “cubed”."],
    "How many unit cubes build a cube with 4 on each edge?",
    ["Each layer is 4 × 4 = 16 cubes.", "There are 4 layers: 16 × 4 = 64."],
    "64 = 4³",
  ),
  "math/ny-g6-data-distributions": lesson(
    ["Describe data by its typical value, its spread and its shape.", "The mean and the median sum up all the values in one typical number.", "The range and the IQR sum up in one number how much the values vary."],
    "Find the median and the range of 3, 5, 6, 8, 13.",
    ["The middle value is 6, so the median is 6.", "13 − 3 = 10, so the range is 10."],
    "Median 6, range 10",
  ),
  // California
  "math/ca-g6-long-division": lesson(
    ["Divide: how many times does the divisor go into the first digits?", "Multiply and subtract, then bring down the next digit.", "Repeat until no digits are left. Check by multiplying the quotient by the divisor."],
    "What is 7488 ÷ 24?",
    ["74 ÷ 24 = 3, 74 − 72 = 2. Bring down 8: 28.", "28 ÷ 24 = 1, 28 − 24 = 4. Bring down 8: 48.", "48 ÷ 24 = 2.", "Check: 312 × 24 = 7488."],
    "312",
  ),
  "math/ca-g6-expressions": lesson(
    ["A letter stands for a number you don't know.", "The distributive property: 3(2 + x) = 6 + 3x.", "Two expressions are equivalent if they are equal for every value of the letter."],
    "Write an expression equivalent to 4(x + 5).",
    ["Multiply each term by 4.", "4 × x = 4x and 4 × 5 = 20."],
    "4x + 20",
  ),
  "math/ca-g6-data-shape": lesson(
    ["The centre of the data is a typical value, like the median.", "The spread tells how far apart the values are, like the range.", "The shape tells where values pile up (a peak) and whether a tail stretches to one side."],
    "Data: 2, 3, 3, 3, 4, 4, 9. Describe the spread and shape.",
    ["Range = 9 − 2 = 7.", "Most values are low, with one value far to the right: a tail to the right."],
    "Range 7, tail to the right",
  ),
  // Florida
  "math/fl-g6-absolute-value": lesson(
    ["Absolute value is the distance from 0.", "Distance is never negative.", "Compare absolute values to see which is farther from 0."],
    "What is |−9|?",
    ["−9 is 9 steps from 0."],
    "9",
  ),
  "math/fl-g6-multiply-integers": lesson(
    ["Same signs give a positive answer.", "Different signs give a negative answer.", "Divide integers with the same rule."],
    "(−6) × (−4) = ?",
    ["Both are negative, so the answer is positive.", "6 × 4 = 24."],
    "24",
  ),
  "math/fl-g6-common-factor": lesson(
    ["Find a number that divides both parts of a sum.", "Write the sum as that factor times a sum.", "Check with the distributive property."],
    "Rewrite 12 + 18 using a common factor.",
    ["6 goes into 12 and 18.", "12 = 6 × 2 and 18 = 6 × 3."],
    "6(2 + 3)",
  ),
  "math/fl-g6-expressions-inequalities": lesson(
    ["Plus and more than mean add. Minus and less than mean subtract.", "At least means ≥. At most means ≤.", "Test a value to see if it makes it true."],
    "Write: 5 more than x.",
    ["More than means add.", "x + 5."],
    "x + 5",
  ),
  "math/fl-g6-statistical-questions": lesson(
    ["A statistical question expects different answers.", "It can be answered by collecting data.", "Asking about one person is not statistical."],
    "Is 'How tall are the students in our class?' statistical?",
    ["Heights vary.", "It needs data from many students."],
    "yes",
  ),
  "math/fl-g6-box-plots": lesson(
    ["A box plot shows five numbers: minimum, lower quartile, median, upper quartile and maximum.", "Range = maximum − minimum.", "The box holds the middle half of the data."],
    "Minimum 4 and maximum 20. What is the range?",
    ["20 − 4 = 16."],
    "16",
  ),
  "math/fl-g6-rational-unknowns": lesson(
    ["An equation can hide a decimal or a fraction. Use inverse operations to find □.", "The unknown can sit in any place: □ + 0.3 = 1.1 or 3/4 − □ = 1/4.", "Check by putting your answer back into the equation."],
    "Find □: 0.5 + □ = 1.2",
    ["Subtract 0.5 from both sides.", "1.2 − 0.5 = 0.7."],
    "0.7",
  ),
};

// Math lessons ship with the grade. The other subjects' lessons are a second download, fetched once the grade is in.
export const lessons: GradeLessons = math;
export const moreLessons = () => import("./g6-subjects").then((m) => m.lessons);
