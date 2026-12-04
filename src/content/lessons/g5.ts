import { lesson, type GradeLessons } from "./index";

const math: GradeLessons = {
  "math/patterns-and-equations": lesson(
    ["A pattern rule tells how each term changes.", "A letter, like n, stands for a mystery number.", "Do the opposite operation to find it: the opposite of × is ÷."],
    "n × 4 = 28",
    ["Undo × 4 by dividing by 4.", "28 ÷ 4 = 7."],
    "n = 7",
  ),
  "math/numbers-to-a-million": lesson(
    ["Each place is worth 10 times the place to its right.", "Read big numbers in groups of three digits: thousands, then ones.", "To compare, start at the left-most place and look for the first difference."],
    "Write four hundred twelve thousand, three hundred five in digits.",
    ["Thousands group: 412.", "Ones group: 305.", "Put them together: 412 305."],
    "412 305",
  ),
  "math/add-and-subtract": lesson(
    ["Line up the digits by place value.", "Add or subtract from the ones place and move left, regrouping when you need to.", "Estimate first by rounding, then check your answer is close."],
    "48 000 + 27 500 = ?",
    ["Estimate: 50 000 + 30 000 = 80 000.", "Add 48 000 + 27 500 = 75 500.", "75 500 is close to the estimate."],
    "75 500",
  ),
  "math/multiply": lesson(
    ["Break the bigger number into place values.", "Multiply each part, then add the parts together.", "Estimate by rounding to check your answer makes sense."],
    "23 × 14 = ?",
    ["23 × 10 = 230.", "23 × 4 = 92.", "230 + 92 = 322."],
    "322",
  ),
  "math/divide": lesson(
    ["Divide, multiply, subtract, bring down the next digit, and repeat.", "What is left over at the end is the remainder.", "Check by multiplying back and adding the remainder."],
    "47 ÷ 4 = ?",
    ["4 × 11 = 44.", "47 − 44 = 3 left over.", "So 47 ÷ 4 = 11 remainder 3."],
    "11 remainder 3",
  ),
  "math/equivalent-fractions": lesson(
    ["Equivalent fractions name the same amount.", "Multiply the top and bottom by the same number to make one.", "Divide the top and bottom by the same number to simplify."],
    "Write a fraction equivalent to 2/3 with a denominator of 12.",
    ["3 × 4 = 12, so multiply the top by 4 too.", "2 × 4 = 8."],
    "8/12",
  ),
  "math/decimals": lesson(
    ["Places after the point are tenths, hundredths, thousandths.", "To add or subtract, line up the decimal points.", "Fill empty places with zeros so the numbers match."],
    "5.5 + 5.25 = ?",
    ["Write 5.5 as 5.50.", "5.50 + 5.25 = 10.75."],
    "10.75",
  ),
  "math/area-and-perimeter": lesson(
    ["Perimeter is the distance around a shape: add all the sides.", "Area is the space inside: length × width for a rectangle.", "Perimeter is in units like cm. Area is in square units like cm²."],
    "A rectangle is 10 cm long and 4 cm wide. Find its perimeter and area.",
    ["Perimeter: 10 + 4 + 10 + 4 = 28 cm.", "Area: 10 × 4 = 40 cm²."],
    "28 cm and 40 cm²",
  ),
  "math/time-and-duration": lesson(
    ["Duration is how much time passes between a start and an end.", "Count up from the start time to the end time in easy jumps.", "Remember: 60 minutes in an hour and 24 hours in a day."],
    "A movie starts at 2:45 p.m. and ends at 4:30 p.m. How long is it?",
    ["2:45 to 3:00 is 15 minutes.", "3:00 to 4:30 is 1 hour 30 minutes.", "15 min + 1 h 30 min = 1 h 45 min."],
    "1 hour 45 minutes",
  ),
  "math/prisms-pyramids-and-moves": lesson(
    ["A prism has two matching bases. A pyramid has one base and triangle sides meeting at a point.", "The base shape names the solid: a triangular prism, a square pyramid.", "A slide, a flip and a turn move a shape without changing its size."],
    "A solid has a square base and four triangle faces that meet at a point. What is it?",
    ["One base and a point on top means a pyramid.", "The base is a square."],
    "A square pyramid",
  ),
  "math/graphs-and-chance": lesson(
    ["A double bar graph shows two sets of data side by side.", "Read the scale first, then compare the bar heights.", "Probability tells how likely an event is: from impossible to certain."],
    "A bag has 3 red and 1 blue marble. How likely is it that you draw red?",
    ["There are 4 marbles in all.", "3 of the 4 are red."],
    "3 out of 4 (likely)",
  ),
  "math/money-and-budgets": lesson(
    ["To make change, count up from the price to the amount you paid.", "A budget lists the money you get and the money you plan to spend.", "Money in minus money out tells what is left to save."],
    "You buy a $36.50 book and pay with $50. What is your change?",
    ["Count up: $36.50 to $40 is $3.50.", "$40 to $50 is $10.", "$3.50 + $10 = $13.50."],
    "$13.50",
  ),
  "math/numbers-100k": lesson(
    ["Each place is worth 10 times the place to its right.", "To compare numbers, check the left-most place first.", "Multiplying by 0.1 makes a number 10 times smaller. By 0.01, 100 times smaller."],
    "Which is greater, 48 215 or 48 251?",
    ["Same digits through the hundreds place: 48 2__.", "Tens place: 1 and 5. 5 is greater."],
    "48 251",
  ),
  "math/fractions-5": lesson(
    ["A mixed number has a whole part and a fraction, like 1 3/4.", "An improper fraction has a top bigger than the bottom: 7/4.", "When denominators match, add or subtract only the tops."],
    "3/8 + 2/8 = ?",
    ["The bottoms are the same.", "Add the tops: 3 + 2 = 5.", "Keep the bottom: 8."],
    "5/8",
  ),
  "math/decimals-5": lesson(
    ["A percent means out of 100. 25% is 25/100, or 0.25.", "Round decimals by looking at the digit after the place you need.", "Line up the decimal points to add or subtract."],
    "Write 0.35 as a percent.",
    ["0.35 is 35 hundredths.", "35 hundredths = 35/100 = 35%."],
    "35%",
  ),
  "math/multiply-divide-5": lesson(
    ["Know your facts to 12 × 12.", "For two-digit multiplying, split one number into tens and ones.", "A ratio compares two amounts. Equivalent ratios scale both amounts the same way."],
    "12 × 15 = ?",
    ["12 × 10 = 120.", "12 × 5 = 60.", "120 + 60 = 180."],
    "180",
  ),
  "math/algebra-5": lesson(
    ["A letter stands for an unknown number.", "Turn words into maths: \"3 more than n\" is n + 3.", "Do the same thing to both sides to solve."],
    "n + 7 = 15. What is n?",
    ["Take 7 away from both sides.", "n = 15 − 7 = 8."],
    "n = 8",
  ),
  "math/data-5": lesson(
    ["The mean is the total divided by how many values there are.", "The median is the middle value when the data is in order.", "The mode is the value that shows up most often."],
    "Find the mean of 4, 6 and 8.",
    ["Add: 4 + 6 + 8 = 18.", "Divide by 3 values: 18 ÷ 3 = 6."],
    "6",
  ),
  "math/probability-5": lesson(
    ["Probability = favourable outcomes ÷ all possible outcomes.", "It is between 0 (impossible) and 1 (certain).", "An experiment gives experimental probability. It gets close to the theoretical one with many trials."],
    "A spinner has 8 equal parts and 2 are blue. What is the probability of blue?",
    ["Favourable: 2.", "Possible: 8.", "2/8 simplifies to 1/4."],
    "1/4",
  ),
  "math/shapes-5": lesson(
    ["Triangles are named by sides (equilateral, isosceles, scalene) and by angles.", "Congruent shapes match exactly in size and shape.", "Coordinates (x, y): go across x, then up y."],
    "A triangle has sides 5 cm, 5 cm and 8 cm. What type is it by its sides?",
    ["Two sides are equal.", "That makes it isosceles."],
    "Isosceles",
  ),
  "math/measure-5": lesson(
    ["To change metric units, multiply or divide by 10, 100 or 1000.", "A protractor measures angles in degrees: line up the zero, read the scale.", "Area of a parallelogram = base × height."],
    "Change 3.5 m to centimetres.",
    ["1 m = 100 cm.", "3.5 × 100 = 350."],
    "350 cm",
  ),
  "math/money-5": lesson(
    ["Sales tax is added to the price at the till.", "Find the tax as a percent of the price, then add it on.", "A unit rate is the cost of one item or one unit."],
    "A $20 item has 10% tax. What is the total?",
    ["10% of $20 = $2.", "$20 + $2 = $22."],
    "$22",
  ),
  "math/divisibility-ab": lesson(
    ["A number divides by 2 if it is even, by 5 if it ends in 0 or 5, and by 10 if it ends in 0.", "It divides by 3 if its digits add to a multiple of 3.", "Zero divided by any number is 0."],
    "Is 123 divisible by 3?",
    ["Add the digits: 1 + 2 + 3 = 6.", "6 is a multiple of 3."],
    "Yes",
  ),
  "math/fraction-add-subtract-ab": lesson(
    ["When the denominators are the same, the pieces are the same size.", "Add or subtract only the numerators.", "Keep the denominator, then simplify if you can."],
    "7/10 − 3/10 = ?",
    ["The denominators are both 10.", "7 − 3 = 4, so 4/10.", "Simplify: 4/10 = 2/5."],
    "2/5",
  ),
  "math/symmetry-ab": lesson(
    ["A shape has line symmetry if a fold makes both halves match.", "It has rotational symmetry if it fits on itself after a turn less than a full turn.", "A regular polygon has as many lines of symmetry as it has sides."],
    "How many lines of symmetry does a square have?",
    ["A square folds in half down the middle two ways: 2 lines.", "It also folds along each diagonal: 2 more lines."],
    "4",
  ),
  "math/mb-mental-math-5": lesson(
    ["Use facts you know to find ones you do not: 6 × 8 is double 3 × 8.", "Break a number apart: 7 × 12 = 7 × 10 + 7 × 2.", "Doubling and halving can make a product easier."],
    "Use a trick: 9 × 7 = ?",
    ["9 × 7 is 10 × 7 minus one 7.", "70 − 7 = 63."],
    "63",
  ),
  "math/mb-measuring-5": lesson(
    ["There are 10 millimetres in 1 centimetre.", "Volume counts cubic units. Capacity is how much a container holds, in mL and L.", "1 L is 1000 mL."],
    "A jug holds 2.5 L. How many millilitres is that?",
    ["1 L = 1000 mL.", "2.5 × 1000 = 2500."],
    "2500 mL",
  ),
  "math/mb-quadrilaterals-5": lesson(
    ["Parallel lines stay the same distance apart and never meet.", "Perpendicular lines meet at a right angle.", "Sort quadrilaterals by parallel sides and equal sides."],
    "A quadrilateral has two pairs of parallel sides and four right angles. What could it be?",
    ["Two pairs of parallel sides: a parallelogram.", "Four right angles: a rectangle."],
    "A rectangle",
  ),
  // Washington
  "math/wa-g5-conversions": lesson(
    ["Big unit to small unit: multiply. Small unit to big unit: divide.", "Know the facts: 12 in = 1 ft, 16 oz = 1 lb, 4 qt = 1 gal, 100 cm = 1 m, 1000 g = 1 kg.", "Change to the same unit before you add or subtract."],
    "A rope is 4 yards long. How many feet is that?",
    ["1 yard = 3 feet.", "4 × 3 = 12."],
    "12 feet",
  ),
  "math/wa-g5-expressions": lesson(
    ["Do what is inside parentheses ( ) first, then brackets [ ].", "Then multiply and divide, left to right.", "Then add and subtract, left to right."],
    "What is 3 × [2 + (4 × 5)]?",
    ["4 × 5 = 20.", "2 + 20 = 22.", "3 × 22 = 66."],
    "66",
  ),
  "math/wa-g5-coordinates": lesson(
    ["A point is written (x, y).", "Start at (0, 0). Go right x units, then up y units.", "Points on the x-axis have y = 0."],
    "Start at (0, 0). Go 4 right and 2 up. Where are you?",
    ["x = 4, y = 2."],
    "(4, 2)",
    { type: "grid", size: 6, points: [{ x: 4, y: 2, label: "A" }] },
  ),
  "math/wa-g5-fraction-multiply": lesson(
    ["To multiply fractions, multiply the tops and multiply the bottoms.", "A fraction is a division: 3/4 means 3 ÷ 4.", "Dividing by a unit fraction asks how many of it fit."],
    "What is 2/3 × 3/5?",
    ["Tops: 2 × 3 = 6.", "Bottoms: 3 × 5 = 15.", "6/15 = 2/5."],
    "2/5",
  ),
  "math/wa-g5-add-unlike": lesson(
    ["Find a common denominator.", "Rename each fraction with that denominator.", "Add or subtract the tops. Keep the bottom. Simplify."],
    "What is 1/2 + 1/3?",
    ["Common denominator: 6.", "1/2 = 3/6 and 1/3 = 2/6.", "3/6 + 2/6 = 5/6."],
    "5/6",
  ),
  "math/wa-g5-volume": lesson(
    ["Volume counts the unit cubes that fill a solid.", "For a box, V = length × width × height.", "For two boxes stuck together, add their volumes."],
    "A box is 4 in long, 3 in wide and 2 in high. What is its volume?",
    ["4 × 3 = 12 cubes in one layer.", "2 layers: 12 × 2 = 24."],
    "24 cubic inches",
  ),
  // California
  "math/ca-g5-prime-factors": lesson(
    ["A prime number has exactly two factors: 1 and itself (2, 3, 5, 7, 11 …).", "Make a factor tree: split the number into two factors, then keep splitting any factor that isn't prime.", "The primes at the ends of the branches, multiplied together, make the number."],
    "Write 24 as a product of prime factors.",
    ["24 = 2 × 12.", "12 = 2 × 6, and 6 = 2 × 3.", "24 = 2 × 2 × 2 × 3."],
    "2 × 2 × 2 × 3",
  ),
  // Virginia (copy of California prime-factor trees)
  "math/va-g5-prime-factors": lesson(
    ["A prime number has exactly two factors: 1 and itself (2, 3, 5, 7, 11 …).", "Make a factor tree: split the number into two factors, then keep splitting any factor that isn't prime.", "The primes at the ends of the branches, multiplied together, make the number."],
    "Write 24 as a product of prime factors.",
    ["24 = 2 × 12.", "12 = 2 × 6, and 6 = 2 × 3.", "24 = 2 × 2 × 2 × 3."],
    "2 × 2 × 2 × 3",
  ),
  // Texas
  "math/tx-g5-fraction-times-divide": lesson(
    ["To multiply a whole number by a fraction, multiply the whole number by the top, then divide by the bottom.", "To divide a unit fraction by a whole number, split it into that many parts: 1/3 ÷ 2 = 1/6.", "To divide a whole number by a unit fraction, count how many fit: 4 ÷ 1/3 = 12."],
    "A recipe uses 3/4 cup of milk. How much milk for 4 batches?",
    ["4 × 3/4 = 12/4.", "12/4 = 3."],
    "3 cups",
  ),
  "math/tx-g5-taxes-and-budgets": lesson(
    ["Income tax and payroll tax come out of pay; sales tax is added when you buy; property tax is paid on homes and land.", "Gross income is all you earn. Net income is what is left after taxes and deductions.", "A budget is balanced when expenses are not more than income."],
    "Gross pay is $900. $135 is taken out for taxes. What is the net pay?",
    ["Net = gross − deductions.", "900 − 135 = 765."],
    "$765",
  ),
  // New York
  "math/ny-g5-fraction-line-plots": lesson(
    ["A line plot puts an X above the value of each measurement.", "To total the X marks at one value, multiply: 3 marks at 1/4 is 3 × 1/4 = 3/4.", "Add the totals for every value to get the total of all the measurements."],
    "A line plot shows 2 X marks at 1/2 inch and 3 X marks at 3/4 inch. What is the total length?",
    ["2 × 1/2 = 1.", "3 × 3/4 = 9/4 = 2 1/4.", "1 + 2 1/4 = 3 1/4."],
    "3 1/4 inches",
  ),
  "math/ca-g5-line-plots": lesson(
    ["Put one X above the mark for each measurement.", "To find a total, multiply each mark by its number of X's and add.", "To share the total equally, divide it by the number of measurements."],
    "Beakers hold 1/4, 1/4, 1/2 and 1 L of water. If it were shared equally, how much would each hold?",
    ["Total: 1/4 + 1/4 + 1/2 + 1 = 2.", "2 ÷ 4 = 1/2."],
    "1/2 L each",
  ),
  // Alberta (lifted into Grade 5 for Virginia and others)
  "math/central-tendency-ab": lesson(
    ["Mean: add the values and divide by how many there are.", "Median: the middle value when the data is in order. Mode: the most common value.", "An outlier is a value far from the rest. It pulls the mean most."],
    "Find the median of 3, 9, 5, 7, 4.",
    ["Put in order: 3, 4, 5, 7, 9.", "The middle value is 5."],
    "5",
  ),
  // Florida
  "math/fl-g5-decimal-shifts": lesson(
    ["Multiplying by 0.1 moves the decimal point 1 place left.", "Multiplying by 0.01 moves it 2 places left.", "Dividing by 0.1 moves it 1 place right."],
    "4.5 ÷ 0.1 = ?",
    ["Dividing by 0.1 makes it 10 times bigger.", "Move the point 1 place right."],
    "45",
  ),
  "math/fl-g5-division-stories": lesson(
    ["A ÷ B can be written as the fraction A/B.", "Read the story to decide what to do with a remainder.", "You may round up, drop it or share it."],
    "3 pizzas are shared by 4 people. How much does each get?",
    ["3 ÷ 4 = 3/4."],
    "3/4 of a pizza",
  ),
  "math/fl-g5-true-or-false": lesson(
    ["The equals sign means both sides have the same value.", "Work out each side.", "Compare the two values."],
    "Is 6 × 4 = 30 − 5 true?",
    ["6 × 4 = 24.", "30 − 5 = 25.", "24 and 25 are not equal."],
    "false",
  ),
  "math/fl-g5-solid-figures": lesson(
    ["A prism has two matching bases joined by rectangles.", "A pyramid has one base and faces that meet at a point.", "Count faces, edges and vertices."],
    "How many faces does a rectangular prism have?",
    ["Top and bottom: 2.", "Four sides: 4.", "2 + 4 = 6."],
    "6",
  ),
  "math/fl-g5-fraction-decimal-rectangles": lesson(
    ["Perimeter = 2 × (length + width).", "Area = length × width.", "Use decimals or fractions the same way as whole numbers."],
    "A rectangle is 2.5 m by 4 m. What is its area?",
    ["2.5 × 4 = 10."],
    "10 square metres",
  ),
  "math/fl-g5-mean-median": lesson(
    ["Mean: add the numbers and divide by how many there are.", "Median: the middle number when they are in order.", "Mode is the most common number. Range is biggest minus smallest."],
    "Find the mean of 4, 6, 8.",
    ["4 + 6 + 8 = 18.", "18 ÷ 3 = 6."],
    "6",
  ),
  "math/pa-g5-graph-scales": lesson(
    ["The scale on a graph counts by the same step each time.", "Pick a scale that reaches past the biggest number and counts by an easy step, such as 5, 10 or 20.", "A bar that ends halfway between two marks shows the number halfway between them."],
    "A bar ends halfway between 20 and 30. What does it show?",
    ["The marks are 10 apart.", "Half of 10 is 5.", "20 + 5 = 25."],
    "25",
  ),
};

// Math lessons ship with the grade. The other subjects' lessons are a second download, fetched once the grade is in.
export const lessons: GradeLessons = math;
export const moreLessons = () => import("./g5-subjects").then((m) => m.lessons);
