import { pick, randInt, textChoice } from "../../random";
import { money, moneyChoice, usd } from "../../texas/units/math-kit";
import type { Question } from "../../types";
import { mixUnit, type Difficulty } from "./kit";

const amounts = (d: Difficulty) => d === 1 ? randInt(5, 90) * 5 : randInt(25, 485);

function countMoney(d: Difficulty): Question {
  const bills = randInt(1, 3);
  const coins = [...Array<number>(bills).fill(100), 25, pick([5, 10, 25]), pick(d === 1 ? [5, 10] : [1, 5, 10, 25])];
  const total = coins.reduce((sum, value) => sum + value, 0);
  return moneyChoice("How much money is shown?", total, "Count the bills first, then add the coins.", [total - 5, total + 5, total + 10], coins);
}

function makeAmount(d: Difficulty): Question {
  const target = amounts(d);
  return {
    kind: "coins",
    prompt: `Make ${money(target)} with bills and coins.`,
    hint: "Start with the largest bill or coin that fits, then count on.",
    target,
    coins: [1, 5, 10, 25, 100],
    currency: "USD",
  };
}

function compareMoney(d: Difficulty): Question {
  const a = amounts(d);
  const b = a + pick([-10, -5, 0, 5, 10]);
  const right = a === b ? "They are equal" : a > b ? "Rosa" : "Luis";
  const choices = ["Rosa", "Luis", "They are equal"];
  return usd(textChoice(`Rosa has ${money(a)}. Luis has ${money(b)}. Who has more?`, right, choices.filter((c) => c !== right), "Compare the dollars first, then the cents."));
}

function change(d: Difficulty): Question {
  const price = amounts(d);
  const item = pick(["book", "notebook", "game", "puzzle", "snack"]);
  const remaining = 500 - price;
  return moneyChoice(`A ${item} costs ${money(price)}. You pay with $5.00. What is your change?`, remaining, `Count up from ${money(price)} to $5.00, or subtract the price from $5.00.`, [remaining - 10, remaining - 5, remaining + 5, remaining + 10, remaining + 15]);
}

export const MONEY_3 = mixUnit({
  id: "va-g3-money-and-change",
  title: "Money & Change",
  emoji: "💵",
  blurb: "Count, compare and make change up to $5.00.",
  parentNote: "Counting and comparing US bills and coins, making an amount, and finding change for purchases of up to $5.00.",
  standards: ["3.NS.4", "counting, comparing and representing US money, and making change up to $5.00"],
  make: (d) => [countMoney(d), countMoney(d), compareMoney(d), compareMoney(d), makeAmount(d), makeAmount(d), change(d), change(d)],
});
