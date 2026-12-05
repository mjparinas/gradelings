import type { Unit } from "../../types";
import { bankUnit } from "../own";

// Grade 1 economics: supply and demand (1.E.1.2, 1.E.1.3), in concrete choices a six-year-old can picture. No prices in
// dollars, so the same questions work in every region that might later share the idea.

export const SOCIAL_1: Unit[] = [
  bankUnit({
    id: "nc-g1-supply-demand",
    title: "Supply and Demand",
    emoji: "🛒",
    blurb: "How much there is, and how much people want.",
    parentNote:
      "Practices supply (how much is for sale) and demand (how much people want), and how that changes the choices people make.",
    standards: ["1.E.1.2; 1.E.1.3", "how supply and demand are related, and how they change the choices people make"],
    items: [
      ["Supply means how much of something…", "is for sale", ["people want to buy", "a store is called"], "Supply is the amount available."],
      ["Demand means how much people…", "want to buy", ["have made", "can count"], "Demand is what people want."],
      ["A shop has many apples and few buyers. Supply is…", "high", ["none", "the same as demand"], "Lots for sale means a high supply."],
      ["Many children want the last ball. Demand is…", "high", ["zero", "the supply"], "Lots of people wanting it means high demand."],
      ["Few toys are left and many children want one. People may…", "wait or pick another toy", ["each get two", "pay nothing"], "Low supply and high demand means not everyone gets one."],
      ["A store has more bananas than people want. People can…", "choose bananas more easily", ["find no bananas", "only buy apples"], "High supply makes a choice easier."],
      ["When supply is high and demand is low, things are…", "easier to get", ["impossible to get", "gone forever"], "More for sale than people want means leftovers."],
      ["When supply is low and demand is high, things are…", "harder to get", ["free for everyone", "easier to get"], "Many people want a small amount."],
      ["A baker makes lots of bread and few people buy it. The baker may…", "make less bread next time", ["make much more", "close the town"], "Leftovers can lead a maker to produce less."],
      ["A lemonade stand runs out. Many people wanted some. Demand was…", "higher than the supply", ["zero", "lower than the supply"], "They wanted more than there was."],
      ["Supply and demand help people decide…", "what to buy or make", ["the weather", "their birthday"], "They shape choices."],
      ["If nobody wants a toy, demand for it is…", "low", ["high", "always the same"], "Few people wanting it means low demand."],
      ["A farm grows many pumpkins. The supply of pumpkins is…", "high", ["zero", "a kind of demand"], "A big crop means a high supply."],
      ["Two snacks are for sale. The one more people want has…", "higher demand", ["no supply", "no name"], "Demand is about wanting."],
      ["A shop lowers the price of hats nobody is buying. That can…", "make more people want the hats", ["end all hats", "erase the supply"], "A lower price can raise demand.", true],
      ["Rain ruins a berry crop, so fewer berries are for sale. Supply…", "falls", ["rises", "becomes the demand"], "Less to sell means a lower supply.", true],
      ["When a toy is hard to find, a family might…", "pick a different toy", ["buy ten of them", "skip the choice"], "Low supply changes what people choose.", true],
      ["Lots of milk and few buyers can lead stores to…", "lower the price", ["hide all the milk", "ban milk"], "Leftovers often bring a lower price.", true],
      ["High demand for buses after school means…", "many children want a ride then", ["no one needs a bus", "supply is a feeling"], "Demand is high when many people want something.", true],
      ["A maker who sees a good sell out fast may…", "make more of it", ["stop making it", "throw the rest away"], "High demand can lead to more supply later.", true],
      ["There is not enough, and many people want it. People must…", "choose, because there is not enough", ["take as much as they want", "skip every choice"], "Limited supply forces a choice.", true],
      ["Which pair is high supply and low demand?", "many kites, few buyers", ["one kite, many buyers", "no kites, many buyers"], "High supply means lots for sale.", true],
      ["Which pair is low supply and high demand?", "few tickets, many fans", ["many tickets, few fans", "many tickets, no fans"], "A small amount and many people who want it.", true],
      ["One bakery has a long line. People may…", "wait or eat somewhere else", ["all be served at once", "get bread for free"], "High demand and limited supply change the choice.", true],
      ["If supply rises and demand stays the same, getting it is…", "easier", ["impossible", "against the rules"], "More for sale makes it easier to get.", true],
      ["A store orders more of what people want because demand…", "shows what people choose", ["tells the weather", "ends all orders"], "Stores follow what people want.", true],
    ],
  }),
];
