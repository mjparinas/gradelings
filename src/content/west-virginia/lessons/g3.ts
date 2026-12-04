import { lesson, type GradeLessons } from "../../lessons";

// Lessons for West Virginia's Grade 3 units that the shared lesson files don't cover: West Virginia's own units, and
// units West Virginia teaches in a different grade from the one their shared lesson is written for (copied word for word).
export const LESSONS: GradeLessons = {
  "science/wv-g3-weather-climate": lesson(
    [
      "Weather is what the air is like today: hot, cold, rainy or windy.",
      "Climate is the usual weather over many years.",
      "Floodwalls, warnings and building on high ground reduce harm from storms and floods.",
    ],
    "Is 'Charleston gets snow most winters' about weather or climate?",
    [
      "It talks about many winters, not one day.",
      "A pattern over many years is climate.",
    ],
    "climate",
  ),
  "social/wv-g3-governments": lesson(
    [
      "Governments make rules, settle arguments and give services like roads and schools.",
      "A monarchy has a king or queen. In a democracy, the people hold the power.",
      "In a constitutional republic, people elect representatives to make laws. The Constitution sets rules for U.S. leaders.",
      "A tribal government is the government of a Native nation, with its own leaders and laws.",
    ],
    "Your class votes to pick a field trip. Which form of government is that like?",
    [
      "Every student gets a vote.",
      "When the people decide, it is a democracy.",
    ],
    "a democracy",
  ),
  "social/wv-g3-world-maps": lesson(
    [
      "West Virginia is a state in the United States, a country in North America. Charleston is the state capital, where West Virginia's government meets.",
      "The compass rose shows north, south, east and west, and in-between directions like northeast.",
      "The Equator circles Earth's middle; the Prime Meridian runs from pole to pole.",
    ],
    "On a map with north at the top, which way is a town up and to the left?",
    [
      "Up is north and left is west.",
      "Put them together: northwest.",
    ],
    "northwest",
  ),
  "social/wv-g3-explorers": lesson(
    [
      "European explorers wanted trade with Asia, gold, land and to spread their religion.",
      "Columbus sailed for Spain, Cabot sailed for England, and da Gama sailed around Africa for Portugal. France looked for a route to Asia through North America.",
      "A map key tells you which line shows each explorer's route.",
      "Exploration brought new maps and foods. Many Native nations faced disease, war and loss of land.",
    ],
    "Who sailed first: Columbus or John Cabot?",
    [
      "Columbus reached the Caribbean in 1492.",
      "Cabot reached North America in 1497, five years later.",
    ],
    "Columbus",
  ),
  "social/wv-g3-wv-regions": lesson(
    [
      "West Virginia has four physical regions: the Ohio River Valley, the Allegheny Plateau, the Allegheny Highlands and the Potomac Section.",
      "Each has its own cities and resources: river factories, plateau coal, highland forests and Potomac orchards.",
      "The state also has nine travel regions, like the Eastern Panhandle and Mountain Lakes.",
    ],
    "Harpers Ferry is in which travel region?",
    [
      "Harpers Ferry is in Jefferson County, near Maryland and Virginia.",
      "That is the Eastern Panhandle.",
    ],
    "the Eastern Panhandle",
  ),
  "social/wv-g3-wv-at-work": lesson(
    [
      "People's jobs often follow a place's resources: coal mining where there is coal.",
      "A raw material, like a log, becomes a product, like a table, step by step.",
      "SMART529 helps families save for college or training after high school.",
    ],
    "A log goes to a sawmill and becomes boards. What could the boards become next?",
    [
      "Boards are lumber for building.",
      "They could become a table.",
    ],
    "a table",
  ),
};
