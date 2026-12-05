import { pick, randInt, sample, shuffle } from "../../random";
import type { ChoiceQuestion, GenerateOptions, Question, Unit } from "../../types";
import { type Maker, pickOne } from "../../washington/units/math-kit";
import { nes } from "../cite";

// Nebraska Kindergarten math: coins and time to the hour (MA.K.G.3). Nebraska places naming pennies, nickels and
// dimes, and reading whole-hour clocks (digital and analog with only the hour hand), in Kindergarten. Tap-to-answer
// with USD coin pictures and hour-hand-only clock visuals.

const COIN: Record<number, string> = { 1: "penny", 5: "nickel", 10: "dime" };
const COINS = [1, 5, 10] as const;
const COIN_LOOK: Record<number, string> = {
  1: "A penny is brown and worth 1¢.",
  5: "A nickel is silver, bigger than a dime, and worth 5¢.",
  10: "A dime is the smallest coin. It is silver and worth 10¢.",
};
const cents = (c: number): string => `${c}¢`;
const usd = <Q extends ChoiceQuestion>(q: Q): Q => ({ ...q, currency: "USD" });
const clockLabel = (h: number) => `${h}:00`;
const nextHour = (h: number, k = 1) => ((h - 1 + k + 120) % 12) + 1;

const nameCoin: Maker = (d) => {
  const c = d === 1 ? pick([1, 10]) : pick([...COINS]);
  const others = sample(
    COINS.filter((x) => x !== c),
    Math.min(2, COINS.length - 1),
  );
  return usd(
    pickOne(
      "What is this coin called?",
      COIN[c],
      others.map((o) => COIN[o]),
      COIN_LOOK[c],
      { type: "coins", coins: [c], currency: "USD" },
    ),
  );
};

const valueOfCoin: Maker = (d) => {
  const c = d === 1 ? pick([1, 10]) : pick([...COINS]);
  const others = sample(
    COINS.filter((x) => x !== c),
    2,
  );
  return usd(
    pickOne(
      `Which coin is worth ${cents(c)}?`,
      { label: COIN[c], coin: c },
      others.map((o) => ({ label: COIN[o], coin: o })),
      COIN_LOOK[c],
    ),
  );
};

const lookOfCoins: Maker = () => {
  const kind = pick(["brown", "smallest", "biggest"] as const);
  const opt = (c: number) => ({ label: COIN[c], coin: c });
  if (kind === "brown") {
    return usd(pickOne("Which coin is brown, not silver?", opt(1), sample([5, 10], 2).map(opt), "The penny is the brown coin."));
  }
  if (kind === "smallest") {
    return usd(pickOne("Which coin is the smallest?", opt(10), sample([1, 5], 2).map(opt), "The dime is the smallest coin."));
  }
  return usd(pickOne("Which coin is the biggest of these?", opt(5), sample([1, 10], 2).map(opt), "A nickel is bigger than a penny or a dime."));
};

const matchValue: Maker = () => {
  const c = pick([...COINS]);
  return usd(
    pickOne(
      `How much is a ${COIN[c]} worth?`,
      cents(c),
      sample(
        COINS.filter((x) => x !== c).map(cents),
        2,
      ),
      COIN_LOOK[c],
      { type: "coins", coins: [c], currency: "USD" },
    ),
  );
};

const clockParts: Maker = () => {
  const kind = pick(["short", "face", "digital", "colon"] as const);
  if (kind === "short") {
    return pickOne(
      "On an analog clock, which hand shows the hour?",
      "the short hand",
      ["the long hand", "the second hand"],
      "The short hand points to the hour.",
    );
  }
  if (kind === "face") {
    return pickOne(
      "An analog clock has numbers in a circle. What do those numbers show?",
      "the hours",
      ["the days of the week", "how many coins you have"],
      "The numbers 1 to 12 mark the hours.",
    );
  }
  if (kind === "digital") {
    return pickOne(
      "On a digital clock, which side shows the hour?",
      "the number before the colon",
      ["the number after the colon", "the blinking dots"],
      "In 3:00, the 3 is the hour.",
    );
  }
  return pickOne(
    "On a digital clock, what does the colon (:) separate?",
    "hours and minutes",
    ["days and months", "coins and bills"],
    "The colon sits between the hour and the minutes.",
  );
};

const readHourHand: Maker = () => {
  const h = randInt(1, 12);
  return pickOne(
    "What time does the hour hand show?",
    clockLabel(h),
    [clockLabel(nextHour(h)), clockLabel(nextHour(h, -1)), clockLabel(h === 12 ? 6 : ((h + 5) % 12) + 1)].slice(0, 3),
    "The short hand points to the hour. When it points right at a number, it is that hour o'clock.",
    { type: "clock", hour: h, minute: 0, hourOnly: true },
  );
};

const readDigital: Maker = () => {
  const h = randInt(1, 12);
  return pickOne(
    `A digital clock shows ${clockLabel(h)}. What time is it?`,
    `${h} o'clock`,
    [`${nextHour(h)} o'clock`, `${nextHour(h, -1)} o'clock`],
    "The number before the colon is the hour. :00 means o'clock.",
  );
};

const matchDigital: Maker = () => {
  const h = randInt(1, 12);
  return pickOne(
    "Which digital time matches the clock?",
    clockLabel(h),
    [clockLabel(nextHour(h)), clockLabel(nextHour(h, -1)), `${h}:30`].slice(0, 3),
    "When the hour hand points to a number, the digital clock shows that hour and :00.",
    { type: "clock", hour: h, minute: 0, hourOnly: true },
  );
};

const MAKERS: Maker[] = [nameCoin, valueOfCoin, lookOfCoins, matchValue, clockParts, readHourHand, readDigital, matchDigital];

export const MATH_K: Unit[] = [
  {
    id: "neb-k-coins-and-clocks",
    title: "Coins & Clocks",
    emoji: "🕒",
    blurb: "Name pennies, nickels and dimes, and read time to the hour",
    parentNote:
      "Nebraska Kindergarten math: your child names pennies, nickels and dimes and matches each to its value, names the parts of analog and digital clocks, and reads whole-hour times from a digital clock or from an analog clock that shows only the hour hand.",
    standards: nes(
      "MA.K.G.3.a; MA.K.G.3.b",
      "naming pennies, nickels and dimes and their values, naming clock parts, and telling time to the hour on digital clocks and on analog clocks that use only the hour hand",
    ),
    generate: (opts?: GenerateOptions): Question[] => {
      const d = opts?.difficulty ?? 2;
      const out: Question[] = [];
      let pool: Maker[] = [];
      while (out.length < 8) {
        if (!pool.length) pool = shuffle(MAKERS);
        out.push(pool.pop()!(d));
      }
      return out;
    },
  },
];
