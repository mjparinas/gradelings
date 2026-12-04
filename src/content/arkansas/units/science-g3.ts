import type { Unit } from "../../types";
import { SCIENCE_3 as washingtonScience3 } from "../../washington/units/science-35";
import { copyOf, from } from "./kit";

/** Arkansas's own Grade 3 science units (`ar-` ids): copies of other states' units without their places, plus Arkansas items. */
export const UNITS: Unit[] = [
  // A copy of wa-g3-weather-climate without its questions about other states' places.
  copyOf(
    from(washingtonScience3, "wa-g3-weather-climate"),
    {
      id: "ar-g3-weather-climate",
      title: "Weather & Climate",
      emoji: "🌦️",
      blurb: "Seasonal weather data and climates of the world.",
      parentNote:
        "Practices reading weather data for seasons and comparing climates in different regions (3-ESS2-1; 3-ESS2-2), with Arkansas examples such as hot, humid summers and tornado season. Keeping a real outdoor weather log is an offline companion; the app uses tables, graphs and datasets only.",
      standards: ["3-ESS2-1; 3-ESS2-2", "weather patterns by season and climates in different regions of the world"],
    },
    [
      ["Arkansas summers are usually…", "hot and humid", ["frozen all summer", "dry like a desert", "dark all day"], "Warm, damp air is common."],
      ["Tornadoes in Arkansas are most common in…", "spring", ["only midwinter", "never", "only on Christmas"], "Warm and cold air often meet then."],
      ["Snow in southern Arkansas is…", "uncommon", ["an everyday event", "there all summer", "required every week"], "Winters are usually mild."],
      ["A bar graph shows monthly rain. The tallest bar is the…", "rainiest month", ["driest month", "warmest month", "coldest month"], "Taller means more rain."],
      ["Little Rock gets much more rain than a desert city. Which climate is wetter?", "Little Rock's", ["the desert city's", "they are the same", "neither gets rain"], "Compare the yearly totals."],
      ["Climate is the weather a place has…", "over many years", ["on one afternoon", "only today", "for one hour"], "Weather is day to day.", true],
      ["A weather station records highs near 90 °F for many days. That pattern fits…", "summer", ["deep winter", "a polar climate", "a year-round freeze"], "Those are warm temperatures.", true],
    ],
  ),
];
