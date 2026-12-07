import { lesson, type GradeLessons } from "../../lessons";

export const LESSONS: GradeLessons = {
  "social/va-g8-resources": lesson(
    ["Natural resources come from nature; human resources are people's skills; capital resources are tools, machines and buildings.", "Resources are unevenly spread, so they shape farming, mining, ports and trade.", "People disagree about using resources: jobs and products versus pollution and conservation."],
    "Oil fields are not found in every country equally. What does that show?",
    ["Some places have more of a resource than others.", "That is uneven distribution."],
    "Resources are unevenly distributed around the world.",
  ),
  "math/va-g8-box-plots": lesson(
    ["Ask a question that gives you a set of numbers, like how many minutes students travel to school. Then collect the measurements.", "Find the minimum, lower quartile, median, upper quartile and maximum. Mark them all on the same scale.", "Draw the box from the lower to the upper quartile and mark the median inside. Add whiskers to the minimum and maximum.", "Use the median to compare typical values and the width of the box to compare the spread of the middle half."],
    "The box runs from 8 to 14 minutes. How wide is the middle half of the data?",
    ["The edges are the lower and upper quartiles.", "14 − 8 = 6."],
    "6 minutes",
  ),
  "math/va-g8-translations-reflections": lesson(
    ["A translation slides a figure: add the move right or left to x, and the move up or down to y.", "A reflection over the x-axis keeps x and changes the sign of y. Over the y-axis it keeps y and changes the sign of x.", "Both moves keep the same size and shape. Move every vertex the same way."],
    "Point A(3, −2) is reflected over the y-axis. Where is A′?",
    ["Over the y-axis, x changes sign.", "3 becomes −3; y stays −2."],
    "(−3, −2)",
  ),
  "math/va-g8-multistep-inequalities": lesson(
    ["Solve an inequality like an equation: distribute, collect like terms, then get the variable alone.", "When you multiply or divide both sides by a negative number, flip the inequality sign.", "Graph it: an open circle for < or >, a closed circle for ≤ or ≥, and shade the numbers that work."],
    "Solve 3(x + 2) > 21.",
    ["Distribute: 3x + 6 > 21.", "Subtract 6: 3x > 15.", "Divide by 3: x > 5."],
    "x > 5",
  ),
  "math/tx-g7-tips-and-discounts": lesson(
    ["Find a percent of an amount by writing the percent as a decimal and multiplying: 20% of $45 = 0.2 × 45.", "A tip or tax is added to the price. A discount is taken away from it.", "Simple interest = principal × rate × time in years."],
    "A $60 jacket is 25% off. What is the sale price?",
    ["25% of 60 = 0.25 × 60 = 15.", "60 − 15 = 45."],
    "$45",
  ),
  "math/wa-g7-angles": lesson(
    ["Vertical angles sit across from each other where two lines cross; they are equal.", "Supplementary angles add up to 180°, like angles on a straight line. Complementary angles add up to 90°.", "Adjacent angles share a side and a vertex, so their measures can be added."],
    "Two angles are supplementary. One is 65°. What is the other?",
    ["Supplementary angles add to 180°.", "180 − 65 = 115."],
    "115°",
  ),
  "math/ny-g7-composite-area": lesson(
    ["A composite figure is made of simpler shapes, such as rectangles and triangles.", "Split it into those shapes, find each area, and add. For a cut-out part, subtract its area.", "For perimeter, add only the outside edges."],
    "An L shape is a 6 ft by 4 ft rectangle joined to a 2 ft by 3 ft rectangle. What is its area?",
    ["6 × 4 = 24 square feet.", "2 × 3 = 6 square feet.", "24 + 6 = 30."],
    "30 square feet",
  ),
};
