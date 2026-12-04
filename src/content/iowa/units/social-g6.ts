import type { Unit } from "../../types";
import { bankUnit, type Q } from "../own";

// Iowa Grade 6 social studies, Ancient and Medieval World Studies: how Iowa's geography, natural resources and climate
// compare with other regions of the world (SS.6.9). The rest of the grade is practised with adopted units (see
// ../plan/social.ts).

const GEOGRAPHY: Q[] = [
  ["Iowa sits in the middle of North America, far from any…", "ocean", ["river", "farm", "city"], "It is an inland state."],
  ["Most of Iowa was once covered by tallgrass…", "prairie", ["desert", "rainforest", "tundra"], "Prairie grass built deep soil."],
  ["Iowa's richest natural resource for farming is its…", "deep, fertile soil", ["gold mines", "oil wells", "coral reefs"], "Glaciers and wind left thick soil."],
  ["Two big rivers form Iowa's eastern and western edges: the Mississippi and the…", "Missouri", ["Amazon", "Nile", "Thames"], "They meet south of Iowa."],
  ["Iowa's climate is continental, which means…", "hot summers and cold winters", ["warm all year", "rain every day", "no seasons"], "Places far from oceans have bigger temperature swings."],
  ["Compared with a coastal region, Iowa's winters are often…", "colder", ["warmer", "the same", "rainier only"], "Oceans keep nearby temperatures milder."],
  ["A tropical region near the equator usually has…", "warm weather all year", ["long, snowy winters", "no rain ever", "ice sheets"], "The sun is high in the sky there."],
  ["A desert region gets…", "very little rain", ["daily snow", "constant fog", "no wind"], "Plants and people must save water."],
  ["Mountain regions often have…", "cooler temperatures and steeper slopes", ["only flat farmland", "no rivers", "coral beaches"], "Elevation changes the climate."],
  ["Iowa's land is mostly…", "rolling plains and gentle hills", ["high mountain peaks", "volcanoes", "ocean cliffs"], "It is good for farms and roads."],
  ["Wind power works well in Iowa because the prairie is…", "open and windy", ["always calm", "covered in ice", "underwater"], "Turbines need steady wind."],
  ["Compared with a rainforest, Iowa gets…", "less rain each year", ["far more rain", "no rain", "only snow"], "Rainforests are among Earth's wettest places."],
  ["A coastal fishing town depends on the sea. An Iowa farm town depends more on…", "soil and rainfall", ["coral reefs", "ocean tides", "harbor ships"], "Resources shape jobs."],
  ["Loess hills in western Iowa were built by…", "wind-blown dust after the ice age", ["ocean waves", "volcanoes", "people with trucks"], "Loess is fine soil carried by wind."],
  ["Floods can happen in Iowa when…", "rivers rise after heavy rain or snowmelt", ["the desert expands", "the ocean tide comes in", "mountains erupt"], "Flat land near rivers floods more easily."],
  ["Tornadoes are more common on open plains like Iowa's than in…", "dense mountain valleys", ["every desert", "every rainforest", "every city"], "Open flat land lets storms organize."],
  ["A region with glaciers and permafrost is much…", "colder than Iowa", ["hotter than Iowa", "drier than every desert", "the same as Iowa"], "Polar and high mountain climates stay cold."],
  ["Iowa grows a lot of corn and soybeans because of its…", "soil, rain and summer warmth", ["ocean harbors", "desert irrigation only", "mountain terraces"], "Crops need the right mix of land and climate."],
  ["Compared with a desert oasis, Iowa's water usually comes from…", "rivers, rainfall and groundwater", ["only melted icebergs", "only desalination plants", "only mountain snow year-round"], "Iowa is not arid."],
  ["A Mediterranean-type climate has dry summers and mild, wet winters. Iowa's summers are…", "warm and often rainy enough for crops", ["always dry like a desert", "freezing all summer", "foggy every day"], "Continental summers differ from Mediterranean ones."],
  ["Why might people in a mountain region terrace hillsides for farms?", "steep slopes need flat steps to hold soil", ["Iowa requires it", "oceans force it", "deserts have no soil"], "Geography shapes farming methods."],
  ["Why do many world maps show Iowa as part of the Midwest plains?", "it is inland, mostly flat and agricultural", ["it is an island", "it is a desert", "it sits on the equator"], "Regions group places with similar features."],
  ["A coastal city often trades by ship. Iowa towns historically traded more by…", "river barge and later railroad", ["submarine", "camel caravan only", "space rocket"], "Rivers linked Iowa to bigger markets."],
  ["Compared with tropical islands, Iowa has a greater risk of…", "blizzards and ice", ["year-round hurricanes only", "no storms", "constant drought with no rain ever"], "Latitude and continentality matter."],
  ["How is Iowa's prairie soil different from thin mountain soil?", "prairie soil is deeper and richer for crops", ["mountain soil is always richer", "both have no nutrients", "prairie soil is only sand"], "Grass roots built Iowa's soil over time.", true],
  ["If Iowa's climate became much drier, like a steppe or desert fringe, farms would need…", "more irrigation or different crops", ["more ocean ports", "taller mountains", "less planning"], "Climate limits what grows easily.", true],
  ["Why compare Iowa with other world regions in geography class?", "to see how land, climate and resources shape life everywhere", ["to rename Iowa", "to erase maps", "to end farming"], "Comparison builds geographic thinking.", true],
  ["A rainforest and Iowa both can have rivers, but rainforests usually have…", "much denser forests and heavier yearly rain", ["colder winters", "more blizzards", "no living things"], "Biome differences are clear.", true],
];

export const SOCIAL_6: Unit[] = [
  bankUnit({
    id: "ia-g6-iowa-geography",
    title: "Iowa & the World",
    emoji: "🌍",
    blurb: "Prairie, rivers and climate compared",
    parentNote: "How Iowa's geography, natural resources and climate compare with other regions of the world: inland prairie plains and fertile soil, the Mississippi and Missouri rivers, a continental climate with hot summers and cold winters, and contrasts with coastal, tropical, desert and mountain regions (without naming other US states).",
    standards: ["SS.6.9", "comparing Iowa's geography, natural resources and climate to other regions of the world"],
    items: GEOGRAPHY,
  }),
];
