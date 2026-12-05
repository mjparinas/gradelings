import type { Unit } from "../../types";
import { units as ALBERTA_SOCIAL_8 } from "../../alberta/g8-social";
import { bankUnit } from "../own";
import { from, localCopy } from "./kit";

// Indiana Grade 7 social studies: Indiana's copy of Alberta's Japan unit, without its one question that names Mount
// Rainier as a wrong answer (7.H.9, 7.G.4); historical maps and natural resources in Africa, Asia and the Southwest
// Pacific (7.G.3, 7.G.5); and voluntary trade and currency exchange (7.E.1, 7.E.2).

export const SOCIAL_7: Unit[] = [
  localCopy(from(ALBERTA_SOCIAL_8, "japan-land-values-ab"), "in-g7-japan", [
    "7.H.9; 7.G.4",
    "Japan's islands and mountains and the ideas that shaped its culture",
  ]),
  bankUnit({
    id: "in-g7-maps-resources",
    title: "Maps Over Time and Resources",
    emoji: "🗺️",
    blurb: "Old maps, new borders and where resources are found",
    parentNote:
      "Practices reading historical maps of Africa, Asia and the Southwest Pacific (colonial empires, independence, old and new country names), and comparing where natural resources such as oil, diamonds, cobalt and fresh water are found and how they can affect a country's wealth.",
    standards: ["7.G.3; 7.G.5", "using historical maps to see changes in Africa, Asia and the Southwest Pacific, and how the distribution of natural resources affects a country's wealth"],
    items: [
      ["A map of Africa from 1914 shows most of the continent divided among…", "European colonial powers", ["the Mongol Empire", "independent African republics", "the Roman Empire"], "By 1914 only Ethiopia and Liberia were independent."],
      ["Which two African countries were independent on a map of Africa in 1914?", "Ethiopia and Liberia", ["Kenya and Nigeria", "Ghana and Senegal", "Algeria and Congo"], "Almost every other part of Africa was a European colony."],
      ["Compare a map of Africa from 1950 with one from 1980. The biggest change is that…", "most colonies had become independent countries", ["Europe had taken more colonies", "the continent had split in two", "the Sahara had disappeared"], "Ghana won independence in 1957, and many countries followed in the 1960s."],
      ["A map of South Asia from 1900 shows India as part of the…", "British Empire", ["Ottoman Empire", "Mali Empire", "Inca Empire"], "Britain ruled India until 1947."],
      ["In 1947, British India was divided into two independent countries, India and…", "Pakistan", ["Japan", "Sri Lanka", "Nepal"], "The division is called the Partition."],
      ["Before 1971, the land that is now Bangladesh was part of…", "Pakistan", ["China", "Japan", "Australia"], "It was called East Pakistan until it became independent."],
      ["A map of the 1200s shows one empire stretching from China to Eastern Europe. It is the…", "Mongol Empire", ["British Empire", "Inca Empire", "Roman Empire"], "Genghis Khan and his grandsons built it."],
      ["Maps of the Southwest Pacific from the late 1800s show Australia and New Zealand as…", "British colonies", ["parts of China", "Spanish colonies", "parts of Japan"], "Both later became independent countries."],
      ["The colony called the Gold Coast on old maps is the country now called…", "Ghana", ["Kenya", "Egypt", "Morocco"], "It took the name of an old West African empire."],
      ["The island country labeled Ceylon on old maps is now called…", "Sri Lanka", ["Thailand", "Iran", "Myanmar"], "It took the name Sri Lanka in 1972."],
      ["The country labeled Siam on older maps is now called…", "Thailand", ["Vietnam", "Indonesia", "Japan"], "Siam was never a European colony."],
      ["The country labeled Persia on older maps is now called…", "Iran", ["Iraq", "Turkey", "India"], "It is in Southwest Asia, beside the Persian Gulf."],
      ["Korea appeared on maps as a colony of Japan from 1910 until…", "1945", ["1776", "1492", "2010"], "Japan's empire ended with World War II."],
      ["Since the late 1940s, maps have shown Korea divided into…", "North Korea and South Korea", ["East Korea and West Korea", "three countries", "one country"], "The border is near the 38th parallel."],
      ["Historical maps help us see…", "how borders, names and empires changed over time", ["only today's weather", "the future", "the exact population today"], "Compare an old map with a new one."],
      ["A natural resource is…", "something from nature that people use", ["a product made in a factory", "a law", "a kind of money"], "Water, oil, soil and minerals are examples."],
      ["Many of the world's largest oil reserves are found around the…", "Persian Gulf", ["Himalayas", "Great Barrier Reef", "Gobi Desert"], "Saudi Arabia, Iraq, Kuwait and Iran border it."],
      ["Which African country is one of the world's biggest producers of diamonds?", "Botswana", ["Egypt", "Somalia", "Morocco"], "Diamond mining helped make Botswana one of Africa's wealthier countries."],
      ["Australia earns a lot from exporting…", "iron ore and coal", ["cocoa beans", "tea leaves", "rubber"], "Its mines ship ore to steelmakers in Asia."],
      ["Much of the world's cocoa, used to make chocolate, is grown in…", "Côte d'Ivoire and Ghana", ["Mongolia and Kazakhstan", "Japan and South Korea", "Saudi Arabia and Oman"], "Cocoa grows in warm, wet West Africa."],
      ["The Democratic Republic of the Congo has large deposits of cobalt, a metal used in…", "rechargeable batteries", ["wooden furniture", "cotton clothes", "paper"], "Phones and electric cars need cobalt."],
      ["Japan has few natural resources of its own, so it…", "imports raw materials and exports manufactured goods", ["exports oil", "does not trade", "mines all its own iron"], "Japan buys oil and ore and sells cars and electronics."],
      ["A resource that is scarce in much of Southwest Asia and North Africa is…", "fresh water", ["sand", "sunlight", "oil"], "Much of the region is desert."],
      ["The borders European powers drew on maps of Africa often…", "cut across the lands of ethnic groups", ["followed every language line exactly", "were drawn by African rulers", "were never used"], "Many borders were drawn in Europe, at the Berlin Conference of 1884–85.", true],
      ["A country rich in oil can still have many poor people if…", "the oil wealth is not shared or invested widely", ["oil is always free", "it sells too little sand", "oil makes every citizen rich automatically"], "Resources help most when their wealth reaches schools, health care and jobs.", true],
      ["Why can a country with few resources, like Japan or Singapore, still be wealthy?", "skilled workers, trade and technology create wealth", ["it finds new gold every year", "it does not trade", "wealth comes only from resources"], "People and know-how are resources too.", true],
      ["Depending on one resource, such as oil, can hurt a country when…", "the world price of that resource falls", ["it rains", "the country builds new schools", "more tourists visit"], "If the price drops, so does the country's income.", true],
      ["A map of Asia in 1900 and one from 1960 are compared. Which change would you expect to see?", "colonies such as India and Indonesia had become independent", ["the Mongol Empire had returned", "Japan had become a part of China", "no borders had changed"], "Many Asian colonies won independence after World War II.", true],
    ],
  }),
  bankUnit({
    id: "in-g7-trade-currency",
    title: "Trade and Currency",
    emoji: "💱",
    blurb: "Why countries trade and how they swap money",
    parentNote:
      "Practices how voluntary trade lets countries in Africa, Asia and the Southwest Pacific specialize and raise their standard of living, imports, exports and tariffs, the currencies of the region, exchange rates, and why international trade needs a way to exchange one country's money for another's.",
    standards: ["7.E.1; 7.E.2", "how voluntary trade benefits countries and raises standards of living, and how international trade requires a system for exchanging currencies"],
    items: [
      ["Voluntary trade happens when…", "both sides choose to trade because each expects to gain", ["one side is forced to trade", "only one side benefits", "a government takes goods"], "Voluntary means by choice."],
      ["In voluntary trade, if one side thinks it will lose, it can…", "choose not to trade", ["be forced to trade anyway", "take the other side's goods", "print the other country's money"], "No one has to agree to a trade."],
      ["When countries trade, consumers often get…", "more goods at lower prices", ["fewer choices", "higher prices for everything", "no new goods"], "Trade brings in goods that are cheaper to make elsewhere."],
      ["Japan builds cars and Australia mines iron ore. If they trade, both can…", "specialize in what they do best and have more", ["stop producing anything", "make everything themselves", "close their ports"], "Each makes what it is good at and trades for the rest."],
      ["Specialization means…", "producing the goods you make best or at the lowest cost", ["making every good yourself", "refusing to trade", "using only one currency"], "Specializing lets a country make more."],
      ["Goods a country sells to other countries are called…", "exports", ["imports", "tariffs", "budgets"], "Exports go out."],
      ["Goods a country buys from other countries are called…", "imports", ["exports", "subsidies", "budgets"], "Imports come in."],
      ["A tax on imported goods is called a…", "tariff", ["quota", "dividend", "loan"], "A tariff makes imports cost more."],
      ["Japan's currency is the…", "yen", ["rupee", "rand", "naira"], "Its symbol is ¥."],
      ["India's currency is the…", "rupee", ["yen", "won", "baht"], "Its symbol is ₹."],
      ["South Africa's currency is the…", "rand", ["yuan", "baht", "rupee"], "It is named after a ridge of hills rich in gold."],
      ["China's currency is the…", "yuan", ["rand", "yen", "naira"], "It is also called the renminbi."],
      ["Nigeria's currency is the…", "naira", ["won", "baht", "yen"], "Nigeria is in West Africa."],
      ["South Korea's currency is the…", "won", ["rupee", "rand", "yuan"], "North Korea also calls its money the won."],
      ["Why do countries need a way to exchange currencies?", "sellers want to be paid in their own country's money", ["all countries use the same money", "money cannot cross borders", "trade uses no money"], "A Japanese company pays its workers in yen."],
      ["An exchange rate tells you…", "how much of one currency you get for another", ["the price of gold only", "a country's population", "how fast cargo ships sail"], "For example, 1 US dollar might buy 150 yen."],
      ["A company in the United States buying goods from Japan usually needs to…", "exchange dollars for yen", ["pay in rupees", "pay in seashells", "never pay"], "The seller wants its own money."],
      ["If 1 US dollar buys 150 yen, how many yen do 4 dollars buy?", "600 yen", ["154 yen", "300 yen", "37.5 yen"], "Multiply: 4 × 150."],
      ["If 1 US dollar buys 80 rupees, how many rupees do 5 dollars buy?", "400 rupees", ["85 rupees", "16 rupees", "800 rupees"], "Multiply: 5 × 80."],
      ["Banks and traders around the world buy and sell currencies in the…", "foreign exchange market", ["farmers' market", "housing market", "school store"], "It is often called forex."],
      ["A traveler from India visiting Thailand changes rupees into…", "baht", ["yen", "rand", "naira"], "Thailand's currency is the baht."],
      ["If the yen gets stronger against the dollar, Japanese goods sold in the United States become…", "more expensive", ["cheaper", "free", "illegal"], "Each dollar buys fewer yen, so it takes more dollars to pay the same price.", true],
      ["A country with a weaker currency often finds that its exports…", "become cheaper for buyers in other countries", ["cannot be sold", "become more expensive abroad", "must be paid for in gold"], "Foreign buyers' money goes further.", true],
      ["Why does voluntary trade raise a country's standard of living?", "people get more goods and services than they could make alone", ["it lowers production", "it makes people work longer for less", "it ends specialization"], "Specializing and trading means more to go around.", true],
      ["Vietnam grows coffee and South Korea builds electronics. Trading lets both countries…", "consume more than if each made everything itself", ["produce less of everything", "stop specializing", "share one currency"], "Each country trades what it makes best.", true],
      ["A tariff on imported cars usually makes those cars…", "more expensive for consumers", ["cheaper for consumers", "free", "faster"], "The tax is added to the price.", true],
      ["Many countries in Southeast Asia work together to make trade easier through a group called…", "ASEAN", ["NATO", "OPEC", "the African Union"], "It stands for the Association of Southeast Asian Nations.", true],
    ],
  }),
];
