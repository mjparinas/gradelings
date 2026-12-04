import type { Unit, Visual } from "../../types";
import { bankUnit, type Q } from "../own";

// Michigan Grade 6 social studies: population pyramids (6 – G2.2.4) and climographs (6 – G3.1.1). Charts use made-up
// data for practice. Live GIS and satellite tools (6 – G1.2.5) are not covered here.

const YOUNG_PYRAMID: Visual = {
  type: "bars",
  title: "Share of population by age (%)",
  bars: [
    { label: "0–14", value: 42 },
    { label: "15–64", value: 55 },
    { label: "65+", value: 3 },
  ],
};

const AGING_PYRAMID: Visual = {
  type: "bars",
  title: "Share of population by age (%)",
  bars: [
    { label: "0–14", value: 13 },
    { label: "15–64", value: 63 },
    { label: "65+", value: 24 },
  ],
};

const BALANCED_PYRAMID: Visual = {
  type: "bars",
  title: "Share of population by age (%)",
  bars: [
    { label: "0–14", value: 22 },
    { label: "15–64", value: 64 },
    { label: "65+", value: 14 },
  ],
};

const TROPICAL_CLIMO: Visual = {
  type: "table",
  title: "Climograph data (made-up coastal city)",
  headers: ["Month", "Temp (°F)", "Rain (in)"],
  rows: [
    ["Jan", 80, 8],
    ["Apr", 82, 9],
    ["Jul", 81, 7],
    ["Oct", 80, 8],
  ],
};

const DESERT_CLIMO: Visual = {
  type: "table",
  title: "Climograph data (made-up desert town)",
  headers: ["Month", "Temp (°F)", "Rain (in)"],
  rows: [
    ["Jan", 55, 0.4],
    ["Apr", 75, 0.2],
    ["Jul", 98, 0.1],
    ["Oct", 78, 0.3],
  ],
};

const HIGH_LAT_CLIMO: Visual = {
  type: "table",
  title: "Climograph data (made-up high-latitude town)",
  headers: ["Month", "Temp (°F)", "Rain (in)"],
  rows: [
    ["Jan", 5, 1.0],
    ["Apr", 28, 1.2],
    ["Jul", 55, 2.5],
    ["Oct", 30, 1.5],
  ],
};

const MIDLAT_CLIMO: Visual = {
  type: "table",
  title: "Climograph data (made-up mid-latitude city)",
  headers: ["Month", "Temp (°F)", "Rain (in)"],
  rows: [
    ["Jan", 28, 2.0],
    ["Apr", 52, 3.0],
    ["Jul", 75, 3.5],
    ["Oct", 55, 2.5],
  ],
};

const PEOPLE: Q[] = [
  ["A population pyramid shows a country's population by…", "age groups (and often sex)", ["favorite sports only", "street names", "cloud types"], "Bars for each age band make the shape."],
  ["The base of a population pyramid shows…", "the youngest age groups", ["only people over 65", "mountain height", "rainfall"], "Age rises toward the top of the chart."],
  ["A very wide base on a population pyramid usually means…", "a high birth rate and many young people", ["almost no children", "only older adults", "equal age groups with no change"], "Many children make the bottom bars tall."],
  ["A pyramid that is narrow at the base and wider near the top suggests…", "an aging population with fewer young people", ["a baby boom with many children", "no adults at all", "only newborns"], "More people in older age bands means an older population."],
  ["Birth rate is…", "how many babies are born for a given population size", ["how many mountains a country has", "the price of food", "average rainfall"], "It helps explain a wide or narrow base."],
  ["Death rate is…", "how many people die for a given population size", ["how many roads are built", "the height of bars on a map", "the number of languages"], "Lower death rates often mean more people live into older ages."],
  ["If many people leave a country during working ages, the middle of the pyramid may…", "look thinner than expected", ["always get wider", "turn into a climograph", "show only rainfall"], "Migration changes age structure."],
  ["A large share of children often means a country will soon need…", "more schools and jobs for young people", ["only nursing homes", "no food", "fewer teachers forever"], "Age structure shapes future needs."],
  [
    "What does this made-up pyramid suggest?",
    "a young population with a high birth rate",
    ["an older population with few children", "no working-age people", "equal shares in every age band"],
    "The 0–14 bar is the tallest of the young share.",
    ,
    YOUNG_PYRAMID,
  ],
  [
    "Which description fits this made-up population?",
    "an older population with a low birth rate",
    ["a very young, fast-growing population", "no older adults", "only children"],
    "The 65+ share is large compared with 0–14.",
    ,
    AGING_PYRAMID,
  ],
  [
    "In this made-up chart, which age group is the largest share?",
    "15–64",
    ["0–14", "65+", "they are all equal"],
    "Compare the three bar heights.",
    ,
    BALANCED_PYRAMID,
  ],
  [
    "Compared with the young-looking pyramid, an aging pyramid usually has…",
    "a larger share of people 65 and older",
    ["a much wider 0–14 base", "no working-age adults", "only rainfall data"],
    "Aging means more people in the top bars.",
    ,
    AGING_PYRAMID,
  ],
  ["A climograph shows…", "average temperature and precipitation by month", ["only election results", "population by age", "road lengths"], "It combines climate data for one place."],
  ["On a climograph, precipitation is usually…", "rainfall or other water falling each month", ["population age", "bridge height", "library hours"], "Rain and snow count as precipitation."],
  ["Places near the equator often have…", "warm temperatures most months", ["ice all year with no change", "no sunlight ever", "only winter months"], "Latitude strongly shapes climate."],
  ["A desert climograph usually shows…", "very little rain in most months", ["heavy rain every month", "ice every day", "no temperature data"], "Deserts are dry."],
  [
    "What pattern do these made-up coastal temperatures show?",
    "warm temperatures all year with little change",
    ["a freezing winter and hot summer only", "no rain in any month", "temperatures below zero every month"],
    "Jan and Jul are both near 80°F.",
    ,
    TROPICAL_CLIMO,
  ],
  [
    "Which month is hottest in this made-up desert town?",
    "Jul",
    ["Jan", "Apr", "Oct"],
    "Find the highest temperature.",
    ,
    DESERT_CLIMO,
  ],
  [
    "This high-latitude town is coldest in…",
    "Jan",
    ["Apr", "Jul", "Oct"],
    "Find the lowest temperature.",
    true,
    HIGH_LAT_CLIMO,
  ],
  [
    "In the mid-latitude city table, which month has the most rain?",
    "Jul",
    ["Jan", "Apr", "Oct"],
    "Compare the Rain column.",
    true,
    MIDLAT_CLIMO,
  ],
  ["Why can two places at different latitudes have different ecosystems?", "temperature and rainfall patterns change with latitude", ["latitude never affects climate", "climographs ignore temperature", "only population pyramids matter"], "Climate helps set which plants and animals thrive.", true],
  ["A country with a wide pyramid base and falling death rates may see…", "rapid population growth for a time", ["immediate population disappearance", "no need for schools", "only desert climates"], "Many children plus longer lives raise population.", true],
  ["If a climograph shows hot, dry summers and mild, wetter winters, the place is likely…", "a mid-latitude location with a seasonal climate", ["always frozen at the pole", "wet and hot every single month", "without any seasons"], "Seasonal swings show up in month-by-month data.", true],
  ["Reading a population pyramid and a climograph together can help explain…", "how age structure and climate both shape life in a place", ["only one city's bridge votes", "secret passwords", "nothing about geography"], "Geography links people and physical conditions.", true],
  ["Elevation can make a place cooler than nearby lowlands at the same latitude because…", "temperature often falls as elevation rises", ["rain always stops at mountains", "pyramids measure elevation", "climographs ignore months"], "Mountain towns can be cooler than coasts.", true],
  ["Male–female differences on a detailed pyramid can show…", "uneven numbers of males and females in some ages", ["only rainfall totals", "bridge repair votes", "library closing times"], "Wars, migration or jobs can skew those bars.", true],
  ["A made-up pyramid with about 40% aged 0–14 suggests the country may need…", "many schools and future jobs", ["mostly care homes only", "no food production", "fewer young workers forever"], "A large child share points to education demand.", true],
  ["Compared with a tropical coastal climograph, a high-latitude climograph usually shows…", "much colder winters", ["warmer temperatures every month", "identical rain every day", "no need for coats"], "Distance from the equator and seasons matter.", true],
];

export const SOCIAL_6: Unit[] = [
  bankUnit({
    id: "mi-g6-people-climate",
    title: "People, Pyramids & Climographs",
    emoji: "📊",
    blurb: "Age structure and monthly climate charts",
    parentNote: "Reading population pyramids (age structure, birth and death rates) and climographs (monthly temperature and precipitation) with made-up practice data. This unit does not use live GIS or satellite tools.",
    standards: [
      "6-G2.2.4; 6-G3.1.1",
      "interpreting population pyramids and comparing climographs from different latitudes and locations",
    ],
    items: PEOPLE,
  }),
];
