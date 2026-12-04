import { lesson, type GradeLessons } from "./index";

const math: GradeLessons = {
  "math/numbers-to-10000": lesson(
    ["To round, look at the digit just to the right of your place.", "If it is 5 or more, round up. If it is 4 or less, stay.", "Change every digit after your place to 0."],
    "Round 4 763 to the nearest hundred.",
    ["The hundreds digit is 7. Look at the tens digit: 6.", "6 is 5 or more, so round up to 8 hundreds.", "4 800."],
    "4 800",
  ),
  "math/add-subtract": lesson(
    ["Line up the digits by place value.", "Work from the ones to the thousands.", "Regroup when a place has more than 9."],
    "4 582 + 2 749 = ?",
    ["Ones: 2 + 9 = 11. Write 1, regroup 1.", "Tens: 8 + 4 + 1 = 13. Write 3, regroup 1.", "Hundreds: 5 + 7 + 1 = 13. Write 3, regroup 1.", "Thousands: 4 + 2 + 1 = 7."],
    "7 331",
  ),
  "math/times-tables": lesson(
    ["Use facts you know to find the ones you don't.", "Split a number into easy parts.", "Division is the opposite of multiplication."],
    "7 × 8 = ?",
    ["5 × 8 = 40.", "2 × 8 = 16.", "40 + 16 = 56."],
    "56",
  ),
  "math/multiply-divide": lesson(
    ["Break the bigger number into tens and ones.", "Multiply each part.", "Add the parts back together."],
    "3 × 24 = ?",
    ["24 is 20 + 4.", "3 × 20 = 60 and 3 × 4 = 12.", "60 + 12 = 72."],
    "72",
  ),
  "math/patterns-and-tables": lesson(
    ["A table lists each step and its number.", "Find how much the numbers change each step.", "Use that rule to carry on the pattern."],
    "A pattern starts at 4 and adds 3 each time. What is the 5th number?",
    ["4, 7, 10, 13, 16.", "The 5th number is 16."],
    "16",
  ),
  "math/telling-time": lesson(
    ["An analog clock has hands. A digital clock shows numbers.", "A 24-hour clock counts the whole day: 13:00 is 1 p.m.", "For p.m. times after 12, add 12 to the hour."],
    "Write 3:45 p.m. on a 24-hour clock.",
    ["It is p.m., so add 12 to the hour.", "3 + 12 = 15."],
    "15:45",
  ),
  "math/fractions": lesson(
    ["The bottom number is how many equal parts. The top is how many we have.", "Equal fractions name the same amount: 1/2 = 2/4.", "Same bottom: compare tops. Same top: more parts means smaller pieces."],
    "Which is bigger: 1/6 or 1/9?",
    ["Same top number, 1.", "9 parts are smaller pieces, so 1/6 is bigger."],
    "1/6",
  ),
  "math/decimals": lesson(
    ["Tenths: 0.1 is one of ten equal parts. Hundredths: 0.01.", "A decimal point separates wholes from parts.", "Line up the decimal points to add and subtract."],
    "What is 3.3 + 3.5?",
    ["Line up the points.", "Tenths: 3 + 5 = 8. Ones: 3 + 3 = 6. Answer 6.8."],
    "6.8",
  ),
  "math/equations": lesson(
    ["An equation says two things are equal.", "Use the opposite operation to find the missing number.", "Check by putting your answer back in."],
    "☐ + 7 = 15. What is ☐?",
    ["Opposite of adding 7 is subtracting 7.", "15 − 7 = 8."],
    "8",
  ),
  "math/polygons-and-perimeter": lesson(
    ["Perimeter is the distance around a shape. Add all the sides.", "A regular polygon has all sides and angles equal.", "A line of symmetry splits a shape into matching halves."],
    "A rectangle is 17 m long and 11 m wide. What is its perimeter?",
    ["Two lengths and two widths.", "17 + 11 + 17 + 11 = 56."],
    "56 m",
  ),
  "math/graphs-and-chance": lesson(
    ["Read the title, labels and scale first.", "Check what each picture stands for.", "Compare by subtracting."],
    "A pictograph: each 🍂 stands for 10. How many 🍂 show 30?",
    ["30 ÷ 10 = 3.", "Draw 3 pictures."],
    "3",
  ),
  "math/money-and-change": lesson(
    ["Add dollars and cents carefully. Line up the decimal point.", "Change is what you paid minus the cost.", "Or count up from the cost to what you paid."],
    "A lunch box costs $4.65. You pay with $10. What is the change?",
    ["Count up: $4.65 + 35¢ = $5.", "$5 + $5 = $10, so $5.35."],
    "$5.35",
  ),
  "math/fractions-4": lesson(
    ["Count by fractions like counting by 1s: 1/4, 2/4, 3/4.", "The bottom number tells the size of the parts.", "Repeated addition is multiplication: 3 groups of 2/5."],
    "Count by fourths: 1/4, 2/4, 3/4, what comes next?",
    ["The top number grows by 1.", "4/4 is one whole."],
    "4/4",
  ),
  "math/decimals-4": lesson(
    ["A tenth is 1 of 10 equal parts: 0.1.", "9/10 is 0.9. Say it nine tenths.", "Line up decimal points to add and subtract."],
    "What is 2.6 + 3.9?",
    ["Tenths: 6 + 9 = 15, so write 5 and regroup 1.", "Ones: 2 + 3 + 1 = 6. Answer 6.5."],
    "6.5",
  ),
  "math/big-multiply": lesson(
    ["To multiply by 10, 100 or 1000, move each digit left.", "To divide, move the digits right.", "Use known facts: 6 × 8 helps with 60 × 8."],
    "What is 33 × 1000?",
    ["Move each digit 3 places left.", "33 becomes 33 000."],
    "33 000",
  ),
  "math/equations-4": lesson(
    ["Use n for the number you do not know.", "Undo the operation: the opposite of × is ÷.", "Check by putting your answer in."],
    "3 × n = 24. What is n?",
    ["Undo × 3 with ÷ 3.", "24 ÷ 3 = 8."],
    "8",
  ),
  "math/data-4": lesson(
    ["Mean: add all the numbers, then divide by how many.", "Median: the middle number when the data is in order.", "Mode: the number that appears most often."],
    "What is the median of 3, 9 and 5?",
    ["Put them in order: 3, 5, 9.", "The middle one is 5."],
    "5",
  ),
  "math/chance-4": lesson(
    ["A probability can be a fraction: favourable outcomes over all outcomes.", "Impossible is 0. Certain is 1 (a whole).", "More favourable outcomes means more likely."],
    "A bag has 3 red and 1 blue marble. What fraction are red?",
    ["There are 4 marbles in all.", "3 are red, so 3/4."],
    "3/4",
  ),
  "math/rectangles-and-grids": lesson(
    ["A rectangle has 4 right angles and 2 pairs of parallel sides.", "On a grid, the first number is across, the second is up.", "A slide, a flip and a turn do not change a shape's size."],
    "Point A is at (2, 5). Which number is across?",
    ["Coordinates are (across, up).", "The first number, 2, is across."],
    "2",
  ),
  "math/angles-and-area": lesson(
    ["Area is the space inside. Length × width for a rectangle.", "A right angle is a square corner (90°). Acute is smaller. Obtuse is bigger.", "Area is measured in square units, like cm²."],
    "A rectangle is 4 cm long and 3 cm wide. What is its area?",
    ["Multiply length by width.", "4 × 3 = 12."],
    "12 square cm",
  ),
  "math/metric-4": lesson(
    ["1 m = 100 cm. 1 L = 1000 mL. 1 kg = 1000 g.", "Going to a smaller unit: multiply.", "Going to a bigger unit: divide."],
    "4 L = ☐ mL",
    ["1 L is 1000 mL.", "4 × 1000 = 4000."],
    "4000 mL",
  ),
  "math/money-4": lesson(
    ["Add the cost of each item to find the total.", "Save means to keep money. Donate means to give it away.", "To find how many weeks to save, divide."],
    "Ana buys 3 notebooks at $8 each and a pen for $2. What is the total?",
    ["3 × $8 = $24.", "$24 + $2 = $26."],
    "$26",
  ),
  "math/primes-composites-ab": lesson(
    ["A factor divides a number with none left over.", "A prime number has exactly 2 factors: 1 and itself.", "A composite number has more than 2 factors."],
    "Is 22 prime or composite?",
    ["22 ÷ 2 = 11, so 2 is a factor.", "It has more than 2 factors."],
    "Composite",
  ),
  "math/order-of-operations-ab": lesson(
    ["Do brackets first.", "Then multiply and divide, left to right.", "Then add and subtract, left to right."],
    "2 × 8 + 3 = ?",
    ["Multiply first: 2 × 8 = 16.", "Then add: 16 + 3 = 19."],
    "19",
  ),
  "math/fractions-decimals-percent-ab": lesson(
    ["Percent means out of 100.", "50% = 1/2 = 0.5. 25% = 1/4 = 0.25.", "To write a fraction out of 100 as a decimal, say hundredths: 91/100 = 0.91."],
    "Sam answered 3 of 4 questions correctly. What percent?",
    ["3/4 = 75/100.", "75 out of 100 is 75%."],
    "75%",
  ),
  "math/shapes-angles-ab": lesson(
    ["Triangles by angles: acute, right or obtuse.", "A trapezoid has exactly one pair of parallel sides.", "A right angle is 90°. Acute is less. Obtuse is more."],
    "A triangle has angles 27°, 90° and 63°. What kind is it?",
    ["One angle is 90°, a right angle.", "So it is a right triangle."],
    "A right triangle",
  ),
  // Washington
  "math/wa-g4-customary": lesson(
    ["1 foot = 12 inches. 1 yard = 3 feet. 1 pound = 16 ounces.", "1 gallon = 4 quarts. 1 quart = 2 pints. 1 pint = 2 cups.", "Big unit to small unit: multiply."],
    "How many ounces are in 3 pounds?",
    ["1 pound = 16 ounces.", "3 × 16 = 48."],
    "48 ounces",
  ),
  "math/wa-g4-line-plots": lesson(
    ["A line plot or table shows how many things have each measurement.", "To compare lengths, subtract fractions with the same denominator.", "To compare groups, look at the same row in each group."],
    "The longest ribbon is 7/8 in and the shortest is 3/8 in. What is the difference?",
    ["7/8 − 3/8 = 4/8.", "4/8 = 1/2."],
    "1/2 inch",
  ),
  "math/wa-g4-times-as-many": lesson(
    ["“3 times as many” means multiply by 3.", "“3 more than” means add 3.", "If you know the bigger amount, divide to find the smaller one."],
    "Ana has 4 stickers. Jay has 3 times as many. How many does Jay have?",
    ["3 times as many as 4 is 3 × 4."],
    "12",
  ),
  // Virginia (copy of BC time & duration, without Canadian prompts)
  "math/va-g4-time-and-duration": lesson(
    ["Duration is how much time passes between a start and an end.", "Count up from the start time to the end time in easy jumps.", "Remember: 60 minutes in an hour and 24 hours in a day."],
    "A movie starts at 2:45 p.m. and ends at 4:30 p.m. How long is it?",
    ["2:45 to 3:00 is 15 minutes.", "3:00 to 4:30 is 1 hour 30 minutes.", "15 min + 1 h 30 min = 1 h 45 min."],
    "1 hour 45 minutes",
  ),
  // Texas
  "math/tx-g4-money-smarts": lesson(
    ["A fixed expense costs the same each month; a variable expense changes.", "Profit is the money earned minus the costs.", "Banks keep money safe, pay interest on savings and lend money to borrowers."],
    "A bake sale earns $60. Supplies cost $22. What is the profit?",
    ["Profit = money earned − costs.", "60 − 22 = 38."],
    "$38",
  ),
  // New York
  "math/ny-g4-angle-measure": lesson(
    ["Put the protractor's middle point on the vertex and line up 0° with one ray.", "Read the number the other ray passes, on the scale that starts at 0.", "An angle split into parts is the sum of the parts. A square corner is 90°, a straight angle 180°."],
    "A square corner is split into two angles. One is 35°. How big is the other?",
    ["The two parts add up to 90°.", "90 − 35 = 55."],
    "55°",
  ),
  "math/ny-g4-tenths-hundredths": lesson(
    ["One tenth is the same as ten hundredths: 1/10 = 10/100.", "To change tenths to hundredths, multiply the top and bottom by 10.", "To add tenths and hundredths, change the tenths to hundredths first."],
    "3/10 + 25/100 = ?",
    ["3/10 = 30/100.", "30/100 + 25/100 = 55/100."],
    "55/100",
  ),
  // California
  "math/ca-g4-tenths-hundredths": lesson(
    ["1 tenth is the same as 10 hundredths.", "To add tenths and hundredths, change the tenths into hundredths first.", "Then add the hundredths."],
    "What is 3/10 + 4/100?",
    ["3/10 = 30/100.", "30/100 + 4/100 = 34/100."],
    "34/100",
  ),
  "math/ca-g4-measure-angles": lesson(
    ["Put the protractor's centre on the angle's corner, with one ray on 0.", "Read the number where the other ray crosses the same scale.", "When an angle is split into parts, the parts add up to the whole angle."],
    "An angle is split into a 35° part and a 50° part. How big is the whole angle?",
    ["Angle measures add.", "35 + 50 = 85."],
    "85°",
  ),
  // Florida
  "math/fl-g4-big-numbers": lesson(
    ["Read big numbers in groups of three digits.", "Say the thousands part, then the rest.", "Round numbers to estimate."],
    "Write 305,040 in words.",
    ["305 thousand.", "Then 40."],
    "three hundred five thousand forty",
  ),
  "math/fl-g4-fraction-stories": lesson(
    ["Fractions with the same denominator add by adding numerators.", "To multiply a fraction by a whole number, multiply the numerator.", "Tenths can be written as hundredths."],
    "3 × 2/5 = ?",
    ["3 × 2 = 6.", "The denominator stays 5.", "6/5 = 1 1/5."],
    "1 1/5",
  ),
  "math/fl-g4-money-distance-time": lesson(
    ["Line up decimal points to add or subtract money.", "For elapsed time, add hours first, then minutes.", "Solve two-step problems one step at a time."],
    "A hike starts at 9:15 a.m. and lasts 2 h 30 min. When does it end?",
    ["9:15 + 2 h = 11:15.", "11:15 + 30 min = 11:45."],
    "11:45 a.m.",
  ),
  "math/pa-g4-data-displays": lesson(
    ["A bar graph, a pictograph and a table can hold the same facts.", "To move from a bar graph to a table, read the top of each bar on the scale.", "For a pictograph, count the pictures and multiply by what each picture stands for."],
    "Each picture stands for 5. A row has 4 pictures. What number goes in the table?",
    ["Count the pictures: 4.", "Multiply by 5: 4 × 5 = 20."],
    "20",
  ),
};

// Math lessons ship with the grade. The other subjects' lessons are a second download, fetched once the grade is in.
export const lessons: GradeLessons = math;
export const moreLessons = () => import("./g4-subjects").then((m) => m.lessons);
