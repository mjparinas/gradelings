import type { Unit } from "../../types";
import { bankUnit, type Q } from "../own";

// Arkansas's own Grade 6 social studies units (`ar-` ids) for World History: the development of currency
// (E.1.6.7) and flag etiquette with the role of flags in world history (C.1.6.4).

const CURRENCY: Q[] = [
  ["Trading goods for goods without money is called…", "barter", ["banking", "taxation", "inflation"], "Two people swap what each wants."],
  ["A problem with barter is that…", "each person must want what the other has", ["goods never have value", "trade is always free", "money is required by nature"], "That is the coincidence of wants."],
  ["Early people often used shells, cattle or grain as…", "commodity money", ["credit cards", "stock shares", "mortgages"], "A useful good that others accept."],
  ["Metal coins made trade easier because they are…", "portable, durable and widely accepted", ["heavy enough no one can move them", "only useful for decoration", "impossible to count"], "Coins travel well."],
  ["Currency is…", "money used as a medium of exchange", ["a kind of river", "a school subject", "a type of tax only"], "It stands for value in trade."],
  ["A medium of exchange is something people…", "accept in payment for goods and services", ["use only as decoration", "bury and never spend", "eat instead of food"], "It makes buying and selling smoother."],
  ["Which sequence best shows how exchange developed?", "barter → commodity money → coins → paper money", ["paper money → barter → coins", "coins → barter → nothing", "credit cards → barter → shells"], "Simpler forms came first."],
  ["Paper money works when people…", "trust that others will accept it", ["can melt it into tools", "eat it when hungry", "use it as clothing"], "Trust makes fiat money useful."],
  ["In early river-valley civilizations, people often paid taxes in…", "grain or goods", ["credit cards", "email", "airline miles"], "Before coins were common."],
  ["Lydia (in Anatolia) is famous for early…", "metal coins", ["paper money", "credit cards", "stock markets"], "About 600 BCE."],
  ["Chinese merchants later used…", "paper notes for large payments", ["only barter forever", "seashells for ships", "ice as money"], "Paper was lighter than heavy coins."],
  ["Specialization of labor helped create a need for…", "easier ways to trade", ["ending all trade", "living alone", "hiding all goods"], "People made different things."],
  ["A store of value means money can…", "be saved and used later", ["only be spent today", "never keep its worth", "only buy food"], "You can hold it for the future."],
  ["A unit of account means money…", "lets people compare prices easily", ["cannot measure value", "is only for kings", "has no numbers"], "Prices use the same units."],
  ["Why did heavy bags of grain make a poor everyday currency?", "they were hard to carry for small trades", ["grain never had value", "people refused food", "grain could not be counted"], "Coins are lighter."],
  ["Silver and gold were valued as money partly because they are…", "scarce and lasting", ["as common as dirt", "quick to rust away", "impossible to divide"], "Scarcity helps keep value."],
  ["When two traders use the same currency, trade usually becomes…", "faster and clearer", ["impossible", "slower than barter always", "illegal"], "Shared money lowers friction."],
  ["Bank notes began as…", "promises to pay metal on demand", ["songs about money", "maps of rivers", "school report cards"], "Paper stood for stored metal."],
  ["Inflation means…", "prices rise and each unit of money buys less", ["prices always fall", "money disappears", "barter returns overnight"], "Too much money chasing goods.", true],
  ["Why might a civilization stamp a ruler's face on a coin?", "to show the coin is official and trusted", ["to make the metal heavier", "to end all trade", "to hide the metal"], "Authority backs the currency.", true],
  ["Digital payments today still work as currency because people…", "accept them as payment", ["can melt phones into gold", "must barter first", "never trust banks"], "Acceptance is what matters.", true],
  ["A silk merchant who accepts silver coins instead of silk for silk is using money as a…", "medium of exchange", ["weather report", "military order", "poem"], "Coins stand between goods.", true],
  ["Compared with barter, coins reduce the need to…", "find someone who wants exactly your goods", ["make any goods", "count anything", "agree on value ever"], "Money splits the trade into two steps.", true],
  ["Which is the best example of commodity money?", "salt or cattle used in payment", ["a modern dollar bill", "a credit card", "a stock tip"], "The item itself has use or value.", true],
];

const FLAG: Q[] = [
  ["When the American flag is displayed, it should never…", "touch the ground", ["fly on a sunny day", "be seen outdoors", "hang from a pole"], "Keep it clean and off the ground."],
  ["The Pledge of Allegiance is said while facing…", "the flag", ["the floor", "a closed book", "the nearest window only"], "Look at the flag you honor."],
  ["Flying the flag at half-staff shows…", "respect and mourning", ["a birthday party", "a sports win", "that it is windy"], "Halfway down the pole."],
  ["During the national anthem, people often…", "stand and face the flag", ["sit and look away", "cover the flag", "fold it into a square at once"], "A sign of respect."],
  ["A worn-out American flag should be…", "retired respectfully, often by burning in a ceremony", ["thrown in the trash", "left on the ground", "buried under a road"], "Do not toss it like trash."],
  ["Flags are symbols that often stand for…", "a nation, state or group", ["only the weather", "a single tree", "a lunch menu"], "They mark belonging and place."],
  ["The Arkansas flag and the American flag should both be…", "treated with respect", ["dragged on the floor", "used as tablecloths", "left in the mud"], "Flag etiquette covers both."],
  ["When the American flag and another flag fly on the same pole, the American flag is…", "at the top", ["always at the bottom", "hidden inside", "removed first forever"], "US flag etiquette."],
  ["In many countries, a national flag is raised to show…", "pride and identity", ["that schools are closed forever", "the end of maps", "that money is free"], "A shared symbol."],
  ["At night, an outdoor American flag should be…", "lighted if it stays up, or taken down", ["left in the dark always", "buried", "painted black"], "Illumination or retirement for the night."],
  ["Folding the American flag into a triangle is a…", "ceremonial way to store it with respect", ["way to make it larger", "punishment", "game for recess"], "A folded triangle is traditional."],
  ["Waving a flag in a parade is fine when people…", "hold it up carefully and keep it off the ground", ["let it drag behind them", "wipe the street with it", "sit on it"], "Carry it with care."],
  ["A school displays both the US and Arkansas flags. Proper etiquette says…", "treat both with respect; the US flag has the place of honor", ["ignore the US flag", "use them as curtains", "fly neither"], "State and national symbols together."],
  ["In world history, armies and cities often carried flags to…", "identify who they were", ["cook food", "measure rain", "replace maps forever"], "A visible marker."],
  ["When a visiting country's flag is shown with the US flag, both should be…", "flown at the same height on separate poles when possible", ["torn on purpose", "hidden indoors always", "placed under a car"], "Equal respect among nations."],
  ["Saying the Pledge of Allegiance is a way to…", "promise loyalty to the country the flag represents", ["order lunch", "change the weather", "end recess"], "A pledge is a promise."],
  ["Using the flag as clothing or as a tablecloth is…", "disrespectful under common etiquette", ["required by law everywhere", "the only correct use", "how flags are stored"], "Flags are not everyday fabric."],
  ["A flag that is dirty or torn should be…", "cleaned or retired, not left flying in poor condition", ["flown until it falls apart on the ground", "cut into toys", "sold as scrap only"], "Keep a displayed flag in good shape."],
  ["Why do many nations have strict customs about their flags?", "flags stand for the people and the country", ["flags have no meaning", "flags are only for sports", "flags measure temperature"], "Symbols matter.", true],
  ["If you see a flag about to touch the ground while being raised, you should…", "help keep it off the ground", ["step on it", "pull it down hard into the mud", "ignore it"], "Protect it.", true],
  ["Half-staff after a national tragedy shows…", "shared mourning", ["a parade for fun", "a weather warning only", "that school is canceled forever"], "A public sign of respect.", true],
  ["Demonstrating how to fold or raise a flag is best done…", "offline with a real flag and a grown-up", ["by dragging it across a floor first", "while eating on it", "by leaving it outside in a storm overnight"], "Practice handling with care in person.", true],
  ["In world history, capturing an enemy's flag often meant…", "a symbol of victory", ["better weather", "cheaper food forever", "a new calendar"], "Flags stood for the side that carried them.", true],
  ["The US Flag Code is a set of…", "guidelines for respectful display", ["math formulas", "recipes", "sports scores"], "It guides etiquette.", true],
];

export const UNITS: Unit[] = [
  bankUnit({
    id: "ar-g6-currency",
    title: "The Rise of Currency",
    emoji: "🪙",
    blurb: "From barter to coins and paper money",
    parentNote:
      "Sequences how exchange developed from barter to commodity money, coins and paper currency (E.1.6.7), and why shared money made trade easier for early civilizations.",
    standards: ["E.1.6.7", "sequencing the development of currency as a medium of exchange"],
    items: CURRENCY,
  }),
  bankUnit({
    id: "ar-g6-flag-etiquette",
    title: "Flags & Respect",
    emoji: "🏳️",
    blurb: "Flag etiquette and what flags mean",
    parentNote:
      "Proper etiquette for the Arkansas and American flags, and how flags have stood for nations and groups in world history (C.1.6.4). Demonstrating raising, folding and retiring a real flag stays offline with a grown-up; the app uses choice scenarios only.",
    standards: ["C.1.6.4", "proper etiquette for the Arkansas and American flags, and the role of flags in world history"],
    items: FLAG,
  }),
];
