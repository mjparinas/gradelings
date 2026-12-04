import type { Unit } from "../../types";
import { bankUnit, type Q } from "../own";

// Arkansas's own Grade 2 math units: time relationships (2.GM.10) and elapsed time in hours or half hours (2.GM.11).
// Region-free US English; no Canadian money or places.

const TIME_RELATIONSHIPS: Q[] = [
  ["How many seconds are in 1 minute?", "60", ["30", "100", "24"], "A minute is 60 seconds."],
  ["How many minutes are in 1 hour?", "60", ["30", "24", "100"], "An hour is 60 minutes."],
  ["How many hours are in 1 day?", "24", ["12", "60", "7"], "A day is 24 hours."],
  ["How many days are in 1 week?", "7", ["5", "10", "12"], "Sunday through Saturday makes 7 days."],
  ["About how many days are in 1 month?", "30", ["7", "12", "60"], "Most months have about 30 days."],
  ["How many months are in 1 year?", "12", ["7", "10", "24"], "January through December makes 12 months."],
  ["How many weeks are in 1 year?", "52", ["12", "24", "365"], "A year has 52 weeks."],
  ["Which is longer: 1 hour or 1 minute?", "1 hour", ["1 minute", "they are the same"], "An hour has 60 minutes."],
  ["Which is shorter: 1 second or 1 minute?", "1 second", ["1 minute", "they are the same"], "A minute has 60 seconds."],
  ["Which is longer: 1 day or 1 week?", "1 week", ["1 day", "they are the same"], "A week has 7 days."],
  ["Which is shorter: 1 month or 1 year?", "1 month", ["1 year", "they are the same"], "A year has 12 months."],
  ["How many minutes are in half an hour?", "30", ["15", "45", "60"], "Half of 60 is 30."],
  ["How many hours are in half a day?", "12", ["6", "24", "60"], "Half of 24 is 12."],
  ["How many days are in 2 weeks?", "14", ["7", "10", "12"], "7 + 7 = 14."],
  ["How many months are in half a year?", "6", ["3", "12", "24"], "Half of 12 is 6."],
  ["Which unit is best for how long it takes to blink?", "seconds", ["hours", "days", "months"], "A blink is very short."],
  ["Which unit is best for how long it takes to walk to school?", "minutes", ["seconds", "months", "years"], "A walk to school is longer than a few seconds."],
  ["Which unit is best for how long you sleep at night?", "hours", ["seconds", "weeks", "years"], "Sleep lasts several hours."],
  ["Which unit is best for how long summer vacation lasts?", "weeks or months", ["seconds", "minutes", "hours"], "Vacation lasts many days."],
  ["There are 60 minutes in an hour. How many minutes are in 2 hours?", "120", ["62", "90", "100"], "60 + 60 = 120.", true],
  ["There are 7 days in a week. How many days are in 3 weeks?", "21", ["14", "24", "30"], "7 + 7 + 7 = 21.", true],
  ["There are 24 hours in a day. How many hours are in 2 days?", "48", ["26", "36", "42"], "24 + 24 = 48.", true],
  ["Which list goes from shortest to longest?", "second, minute, hour, day", ["hour, minute, second, day", "day, hour, minute, second"], "Start with the shortest unit.", true],
  ["Which list goes from longest to shortest?", "year, month, week, day", ["day, week, month, year", "week, year, day, month"], "A year is longest.", true],
  ["How many seconds are in 2 minutes?", "120", ["62", "90", "200"], "60 + 60 = 120.", true],
  ["A school week has 5 school days. Is that a full calendar week?", "no", ["yes", "sometimes"], "A full week has 7 days.", true],
];

const ELAPSED_TIME: Q[] = [
  ["Soccer practice starts at 3:00 and ends at 4:00. How long is practice?", "1 hour", ["30 minutes", "2 hours", "15 minutes"], "From 3 to 4 is 1 hour."],
  ["Lunch starts at 12:00 and ends at 12:30. How long is lunch?", "30 minutes", ["1 hour", "15 minutes", "2 hours"], "From 12:00 to 12:30 is half an hour."],
  ["A movie starts at 2:00 and ends at 4:00. How long is the movie?", "2 hours", ["1 hour", "30 minutes", "3 hours"], "From 2 to 4 is 2 hours."],
  ["Reading starts at 7:00 and ends at 7:30. How long is reading?", "30 minutes", ["1 hour", "15 minutes", "2 hours"], "Half an hour later."],
  ["A trip starts at 9:00 and ends at 11:00. How long is the trip?", "2 hours", ["1 hour", "3 hours", "30 minutes"], "Count: 9 to 10, then 10 to 11."],
  ["Art starts at 1:00. It lasts 1 hour. What time does it end?", "2:00", ["1:30", "3:00", "12:00"], "Add 1 hour to 1:00."],
  ["Music starts at 10:00. It lasts 30 minutes. What time does it end?", "10:30", ["11:00", "10:15", "9:30"], "Add half an hour."],
  ["A nap starts at 1:30 and ends at 2:30. How long is the nap?", "1 hour", ["30 minutes", "2 hours", "15 minutes"], "From half past 1 to half past 2."],
  ["Gym starts at 2:30 and ends at 3:00. How long is gym?", "30 minutes", ["1 hour", "15 minutes", "2 hours"], "From 2:30 to 3:00 is half an hour."],
  ["A bus ride starts at 8:00 and ends at 9:30. How long is the ride?", "1 hour 30 minutes", ["30 minutes", "2 hours", "1 hour"], "From 8 to 9 is 1 hour, then 30 more minutes."],
  ["Dinner starts at 6:00. It lasts 1 hour. What time does it end?", "7:00", ["6:30", "8:00", "5:00"], "Add 1 hour."],
  ["A show starts at 5:00 and ends at 5:30. How long is the show?", "30 minutes", ["1 hour", "15 minutes", "2 hours"], "Half an hour."],
  ["School starts at 8:00 and ends at 3:00. How many hours is that?", "7 hours", ["5 hours", "6 hours", "8 hours"], "Count from 8 to 3: 8→9→10→11→12→1→2→3.", true],
  ["A walk starts at 4:30 and ends at 5:30. How long is the walk?", "1 hour", ["30 minutes", "2 hours", "15 minutes"], "Same minutes, 1 hour later."],
  ["Practice ends at 5:00. It lasted 1 hour. What time did it start?", "4:00", ["4:30", "5:30", "3:00"], "Go back 1 hour from 5:00."],
  ["A lesson ends at 11:30. It lasted 30 minutes. What time did it start?", "11:00", ["10:30", "12:00", "11:15"], "Go back half an hour."],
  ["From 3:00 to 5:30 is…", "2 hours 30 minutes", ["1 hour 30 minutes", "3 hours", "2 hours"], "3 to 5 is 2 hours, then 30 minutes more.", true],
  ["From 9:30 to 11:00 is…", "1 hour 30 minutes", ["30 minutes", "2 hours", "1 hour"], "9:30 to 10:30 is 1 hour, then 30 more minutes.", true],
  ["A game starts at 2:00. It lasts 2 hours. What time does it end?", "4:00", ["3:00", "4:30", "5:00"], "Add 2 hours to 2:00."],
  ["Recess starts at 10:00 and ends at 10:30. How long is recess?", "30 minutes", ["1 hour", "15 minutes", "45 minutes"], "Half an hour."],
  ["A flight leaves at 1:00 and lands at 3:30. How long is the flight?", "2 hours 30 minutes", ["1 hour 30 minutes", "3 hours", "2 hours"], "1 to 3 is 2 hours, plus 30 minutes.", true],
  ["Chores start at 4:00. They last 30 minutes. What time do they end?", "4:30", ["5:00", "4:15", "3:30"], "Add half an hour."],
  ["A class starts at 9:00 and ends at 10:00. How long is the class?", "1 hour", ["30 minutes", "2 hours", "15 minutes"], "From 9 to 10."],
  ["Swim lesson starts at 6:30 and ends at 7:30. How long is the lesson?", "1 hour", ["30 minutes", "2 hours", "15 minutes"], "Same minutes, next hour."],
  ["From noon (12:00) to 2:00 is…", "2 hours", ["1 hour", "30 minutes", "12 hours"], "12 to 1 to 2.", true],
  ["A bake starts at 3:30 and needs 1 hour. What time is it done?", "4:30", ["4:00", "5:30", "3:00"], "Add 1 hour to 3:30.", true],
];

export const UNITS: Unit[] = [
  bankUnit({
    id: "ar-g2-time-relationships",
    title: "Seconds to Years",
    emoji: "⏱️",
    blurb: "How time units fit together",
    parentNote:
      "How seconds, minutes, hours, days, weeks, months and years relate: 60 seconds in a minute, 60 minutes in an hour, 24 hours in a day, 7 days in a week, and 12 months in a year.",
    standards: ["2.GM.10", "describing relationships among seconds, minutes, hours, days, weeks, months and years"],
    items: TIME_RELATIONSHIPS,
  }),
  bankUnit({
    id: "ar-g2-elapsed-time",
    title: "How Long Did It Take?",
    emoji: "⌛",
    blurb: "Elapsed time in hours and half hours",
    parentNote:
      "Solving start-and-end problems with elapsed time in whole hours or half hours, including finding how long something lasted and what time it ends.",
    standards: ["2.GM.11", "solving real-world problems with elapsed time in half hours or hours"],
    items: ELAPSED_TIME,
  }),
];
