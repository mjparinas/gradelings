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
};
