import { lesson, type GradeLessons } from "../../lessons";

// Lessons for Colorado's Grade 9 units that the shared lesson files don't cover. Copies of Maine's government,
// personal finance and economics units already carry lessons under their co- ids in the shared g9 social file.
export const LESSONS: GradeLessons = {
  "social/co-g9-us-since-reconstruction": lesson(
    [
      "The 13th, 14th and 15th Amendments ended slavery and promised citizenship, equal protection and voting rights without regard to race.",
      "Jim Crow, the Great Migration, the New Deal, Amache, Brown and the Voting Rights Act show continuity, change, cause and effect.",
      "Primary sources come from the time; secondary sources interpret later. Compare accounts such as those of Sand Creek.",
    ],
    "What did the Voting Rights Act of 1965 ban?",
    [
      "It enforced the promise of the 15th Amendment.",
      "It struck at literacy tests and similar barriers.",
    ],
    "literacy tests and other voting barriers",
  ),
  "social/co-g9-people-and-places": lesson(
    [
      "Thematic maps and GIS show spatial patterns; latitude measures distance from the Equator.",
      "Push and pull factors, the Dust Bowl and the Great Migration explain why people move; most Coloradans live on the Front Range.",
      "Water tunnels, the Colorado River Compact and corridors like I-70 show how people reshape places.",
    ],
    "Where do most people in Colorado live?",
    [
      "Population clusters where jobs and transport meet.",
      "That belt of cities is called the Front Range.",
    ],
    "along the Front Range",
  ),
};
