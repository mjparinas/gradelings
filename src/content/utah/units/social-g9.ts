import type { Unit } from "../../types";
import { bankUnit, type Q } from "../own";

// Utah Grade 9 World Geography: proposing actions on human-environment issues (WG.1.4) and the effects of human
// movement on cities and the countryside (WG.2.3); globalization's challenges and opportunities for cultures (WG.3.6)
// and the costs, benefits and sustainability of development (WG.5.5).

const ISSUES_MOVEMENT: Q[] = [
  ["Geographic reasoning means thinking about…", "where things happen, why there, and how people and places affect each other", ["only memorizing capitals", "only the weather today"], "Geographers ask where, why there and so what."],
  ["A city floods often because it was built on a river's floodplain. Which action uses geographic reasoning to reduce the damage?", "restoring wetlands upstream and limiting building in the floodplain", ["building more homes beside the river", "paving more land near the river"], "Wetlands soak up floodwater; pavement makes runoff worse."],
  ["Smog builds up in Utah valleys during winter inversions. Which action would help most?", "driving less and cutting emissions on inversion days", ["burning more wood in fireplaces", "idling cars longer"], "The valley traps polluted air, so cutting the source matters."],
  ["A forest habitat is being cut into small pieces by new roads. Which action helps the animals that live there?", "building wildlife crossings and protecting corridors between patches", ["adding more roads", "removing the remaining trees"], "Animals need to move between habitat patches."],
  ["Which action best reduces the harm from wildfires near towns?", "managing fuels and keeping homes clear of brush", ["building homes deeper in dry forests", "stacking firewood against walls"], "Fire spreads through dry fuel."],
  ["Planting trees and building parks in a city mainly helps reduce…", "the urban heat island effect", ["the number of rivers", "earthquakes"], "Pavement and roofs soak up heat; trees shade and cool."],
  ["Which is a way to slow climate change?", "using more renewable energy such as solar and wind", ["burning more coal", "cutting down more forests"], "Burning fossil fuels adds carbon dioxide."],
  ["Low-lying coastal cities are at risk as sea levels rise. One action is to…", "restore coastal marshes and plan building away from the shore", ["build closer to the water", "remove sea walls"], "Marshes absorb storm surges."],
  ["Earthquake building codes in places near faults, such as the Wasatch Front, are an example of…", "reducing the effects of a natural hazard", ["preventing earthquakes", "causing earthquakes"], "We can't stop quakes, but we can build to withstand them."],
  ["Plastic trash washes into the ocean mainly from…", "land, through rivers and storm drains", ["the Moon", "deep-sea volcanoes"], "Most ocean plastic starts on land."],
  ["Urbanization means…", "a growing share of people living in cities", ["people moving from cities to farms", "cities shrinking"], "Today more than half the world lives in cities."],
  ["A push factor is something that…", "makes people want to leave a place", ["draws people to a new place", "keeps people from moving"], "War, drought and lack of jobs push people out."],
  ["A pull factor is something that…", "draws people to a new place", ["drives people away", "stops all travel"], "Jobs, safety and family pull people in."],
  ["Refugees are people who…", "are forced to flee their country because of war, persecution or disaster", ["move for a vacation", "move to a bigger house in the same town"], "Refugees cannot safely stay home."],
  ["When large numbers of people move from the countryside to cities quickly, cities may face…", "housing shortages, traffic and crowded services", ["empty schools", "fewer jobs needed"], "Fast growth strains a city."],
  ["When young people leave rural towns for cities, the rural towns may…", "lose workers, shops and schools", ["grow much larger", "get more jobs"], "Migration changes the places people leave, too."],
  ["Informal settlements (slums) form on the edges of fast-growing cities when…", "people arrive faster than affordable housing can be built", ["cities have too many houses", "no one moves to the city"], "Housing can't keep up with migration."],
  ["Immigrants often change a city's culture by…", "bringing new foods, languages, businesses and traditions", ["making it exactly like before", "removing all neighborhoods"], "Culture spreads with people."],
  ["The Great Migration in the United States was the movement of millions of African Americans from the South to cities in the North and West, mainly because of…", "segregation, violence and the pull of factory jobs", ["a gold rush", "a war with Mexico"], "Push and pull factors worked together."],
  ["Suburbs grew around many US cities after 1950 mainly because…", "cars and highways let people live farther from work", ["cities banned houses", "farms needed more workers"], "Transportation shapes where people live."],
  ["Utah's Wasatch Front has grown quickly. One effect on the land is…", "farmland turning into houses and roads", ["more wilderness", "fewer people"], "Growth spreads cities outward."],
  ["A refugee camp near a border grows to 100,000 people. Which need is most urgent?", "clean water, food and shelter", ["new sports stadiums", "luxury shopping"], "Basic needs come first.", true],
  ["A city is growing quickly and losing farmland at its edges. Which plan uses geographic reasoning to protect farmland?", "building more homes closer together near public transit", ["building larger lots farther out", "moving all farms into the city"], "Building up and closer leaves more open land.", true],
  ["Which pair correctly matches a push factor and a pull factor?", "drought at home (push) and jobs in a city (pull)", ["jobs in a city (push) and war at home (pull)", "safety (push) and famine (pull)"], "Push drives people out; pull draws them in.", true],
  ["Habitat loss and climate change are both global issues. Why do solutions often need cooperation between countries?", "their causes and effects cross borders", ["only one country is affected", "each country can solve them alone easily"], "Air, water and animals don't stop at borders.", true],
  ["A country's population shifts from 20% urban to 70% urban in 60 years. What does this show?", "rapid urbanization", ["people moving to farms", "a shrinking population"], "A rising urban share means urbanization.", true],
];

const GLOBAL_DEVELOPMENT: Q[] = [
  ["Globalization means…", "countries and people becoming more connected through trade, travel, media and ideas", ["countries cutting all ties", "everyone moving to one country"], "Goods, money, people and ideas cross borders faster than ever."],
  ["Which is an opportunity globalization creates for a culture?", "selling crafts and foods to buyers around the world", ["losing every tradition", "never meeting other people"], "Global markets can reach new customers."],
  ["Which is a challenge globalization can create for a culture?", "local languages and traditions fading as global brands and media spread", ["more ways to share music", "new trade partners"], "Strong global media can crowd out local culture."],
  ["Fast-food chains opening in many countries is an example of…", "cultural diffusion through globalization", ["isolation", "a natural disaster"], "Ideas and businesses spread across borders."],
  ["The internet helps a small community keep its language alive by…", "letting people share lessons, music and stories online", ["banning the language", "making everyone speak one language"], "Technology can help as well as harm."],
  ["When factories move to countries with lower wages, workers in the old location may…", "lose jobs", ["get raises", "work fewer hours for more pay"], "Globalization creates winners and losers."],
  ["Many people around the world now watch the same movies and listen to the same songs. One concern is that…", "cultures may become more alike and lose unique traditions", ["no one will watch movies", "music will stop"], "This is sometimes called cultural homogenization."],
  ["Tourism brings money to a place but can also…", "crowd sacred or fragile sites and change local ways of life", ["only help", "stop all travel"], "Weigh benefits against costs."],
  ["A country with a high standard of living usually has…", "good health care, education and housing for most people", ["low life expectancy", "few schools"], "Standard of living measures how well people live."],
  ["Gross domestic product (GDP) per person measures…", "the average value of goods and services produced per person", ["the number of rivers", "the size of a country's army"], "It is one sign of development."],
  ["Which change usually shows a country is developing?", "falling poverty rates and more children in school", ["more children dying young", "fewer people who can read"], "Development improves lives."],
  ["Building a large dam for electricity can bring benefits, but one cost is that it…", "floods land where people and wildlife lived", ["makes electricity free everywhere", "stops all rain"], "Development has costs as well as benefits."],
  ["Sustainable development means…", "meeting today's needs without harming future generations' ability to meet theirs", ["using every resource right away", "never building anything"], "Think about the long term."],
  ["Clearing rainforest for farms and mines can raise incomes but also…", "destroys habitats and releases stored carbon", ["creates new rainforest", "cools the planet"], "Environmental change is a cost of development."],
  ["When girls have equal access to school, a country often sees…", "higher incomes and healthier families", ["fewer people working", "lower literacy"], "Educating girls is one of the strongest drivers of development."],
  ["Indigenous peoples may be harmed by development when…", "their land is taken for mines, dams or farms without their consent", ["they are asked and agree to a plan", "their rights are protected"], "Consent and land rights matter."],
  ["Access to education helps development because…", "educated workers can do more skilled jobs", ["it lowers literacy", "it makes fewer jobs"], "Skills raise productivity."],
  ["A new mine creates jobs but pollutes a river that farmers use. This is an example of…", "a trade-off between economic benefits and environmental costs", ["development with no costs", "a cultural festival"], "Look at who gains and who loses."],
  ["Microloans (very small loans) help many people in poor areas…", "start small businesses and earn income", ["buy luxury cars", "close their shops"], "Small amounts of money can make a big difference."],
  ["Which goal is part of sustainable development?", "clean energy that can last for generations", ["using up all groundwater quickly", "dumping waste in rivers"], "Sustainable means it can keep going.", true],
  ["Global trade lets a small farming country export coffee. One risk is that…", "if coffee prices fall, the whole economy suffers", ["coffee will grow faster", "other countries will stop drinking water"], "Depending on one export is risky.", true],
  ["Country A's poverty rate fell from 40% to 15% while its forests shrank by half. How would you describe its development?", "it brought benefits for people but large environmental costs", ["it had no benefits", "it had no costs"], "Look at both the benefit and the cost.", true],
  ["A global company opens a factory in a small town abroad. Which is both an opportunity and a challenge for local culture?", "new jobs and goods, but pressure to change local ways of life", ["only higher pollution", "only free money"], "Globalization usually brings both.", true],
  ["Which evidence best shows that development has been sustainable over 20 years?", "incomes rose while forests, water and soil stayed healthy", ["incomes rose for one year", "forests disappeared"], "Sustainability means gains that last without harming resources.", true],
  ["Why might a community choose to protect its traditional language even as it joins global trade?", "language carries its history, stories and identity", ["languages never matter", "trade requires one language"], "Culture is part of who people are.", true],
  ["When women can own land and get loans, development often…", "speeds up, because more people can invest in farms and businesses", ["stops", "slows down"], "Gender equality is part of development.", true],
];

export const SOCIAL_9: Unit[] = [
  bankUnit({
    id: "ut-g9-issues-and-movement",
    title: "Solving Problems and Human Movement",
    emoji: "🧭",
    blurb: "Actions on pollution, hazards and habitat loss, and how migration shapes places",
    parentNote:
      "Using geographic reasoning to judge actions on natural disasters, pollution, climate change and habitat loss (including Utah's winter inversions and Wasatch Front growth), and how urbanization, immigration and refugee movements change cities and the countryside. Proposing and defending a full plan is a class project.",
    standards: ["WG.1.4; WG.2.3", "proposing actions that mitigate issues such as natural disasters, pollution, climate change and habitat loss, and the effects of human movement on urban and rural places"],
    items: ISSUES_MOVEMENT,
  }),
  bankUnit({
    id: "ut-g9-globalization-development",
    title: "Globalization and Development",
    emoji: "🌐",
    blurb: "What a connected world means for cultures, and the costs and benefits of development",
    parentNote:
      "How globalization creates both opportunities and challenges for cultures, and how to weigh the costs, benefits and sustainability of development in terms of poverty, standard of living, Indigenous peoples, the environment, gender equality and education.",
    standards: ["WG.3.6; WG.5.5", "how globalization creates challenges and opportunities for cultures, and the costs, benefits and sustainability of development"],
    items: GLOBAL_DEVELOPMENT,
  }),
];
