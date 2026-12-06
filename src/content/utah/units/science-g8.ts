import type { Unit, Visual } from "../../types";
import { bankUnit, type Q } from "../own";

// Utah Grade 8 science: ecosystem changes, carbon cycling and energy flow (8.3.3), and global temperature factors
// with regional climate effects (8.4.4).

const CO2_RISE: Visual = {
  type: "bars",
  title: "Atmospheric CO₂ (parts per million)",
  bars: [
    { label: "1900", value: 295 },
    { label: "1950", value: 310 },
    { label: "2000", value: 370 },
    { label: "2020", value: 415 },
  ],
};

const TEMP_RISE: Visual = {
  type: "bars",
  title: "Global average temperature change (°C since 1880)",
  bars: [
    { label: "1920", value: 0.0 },
    { label: "1960", value: 0.1 },
    { label: "2000", value: 0.6 },
    { label: "2020", value: 1.1 },
  ],
};

const ICE_LOSS: Visual = {
  type: "bars",
  title: "Arctic summer sea ice (million km²)",
  bars: [
    { label: "1980", value: 7.5 },
    { label: "1990", value: 6.5 },
    { label: "2000", value: 6.0 },
    { label: "2020", value: 4.0 },
  ],
};

const SNOWPACK: Visual = {
  type: "bars",
  title: "April snow water equivalent, Utah mountains (inches)",
  bars: [
    { label: "1990", value: 22 },
    { label: "2000", value: 19 },
    { label: "2010", value: 16 },
    { label: "2020", value: 14 },
  ],
};

const CARBON: Q[] = [
  ["Carbon cycles through ecosystems mainly because living things…", "take in carbon, use it, and release it again", ["destroy carbon forever", "only store carbon in rocks"], "Plants take in CO₂; animals eat plants; all organisms respire."],
  ["Plants pull carbon dioxide out of the air during…", "photosynthesis", ["respiration only", "erosion"], "They use light to build sugars from CO₂ and water."],
  ["When animals and plants break down food for energy, they release carbon dioxide through…", "cellular respiration", ["photosynthesis", "evaporation"], "Respiration returns CO₂ to the air."],
  ["Decomposers such as fungi and bacteria return carbon to the soil and air by breaking down…", "dead plants and animals", ["only rocks", "sunlight"], "Rotting matter feeds decomposers."],
  ["Much of Earth's carbon is stored for long periods in…", "fossil fuels and limestone rock", ["only the air", "rain clouds"], "Coal, oil and ancient seashells hold carbon."],
  ["A wildfire in a Wasatch forest releases carbon because it…", "burns plant material and sends CO₂ into the air", ["creates new carbon", "removes all carbon from Earth"], "Burning turns stored carbon into gas."],
  ["When farmers clear vegetation near the Jordan River, less carbon may be stored in…", "plants and soil", ["the ocean only", "Earth's core"], "Fewer plants mean less photosynthesis."],
  ["Energy from the sun enters most land ecosystems when plants use it to…", "make food through photosynthesis", ["reflect it all away", "store it only in rocks"], "Producers capture light energy."],
  ["In a food web around the Great Salt Lake wetlands, energy flows from plants to…", "herbivores, then carnivores", ["only back to the sun in one step", "rocks"], "Each level passes energy on."],
  ["Only a small fraction of energy passes to the next level in a food chain because organisms use most energy for…", "life processes and heat", ["making new suns", "storing all energy forever"], "Energy is lost at each step."],
  ["If a drought kills grasses in a Utah valley, herbivores may struggle because…", "less plant matter means less energy entering the food web", ["plants make energy from nothing", "drought adds energy"], "Producers support the web."],
  ["Replanting native trees along a stream in Salt Lake City can help stabilize carbon cycling because trees…", "take in CO₂ and store carbon in wood", ["remove all oxygen", "stop decomposition forever"], "Growing plants pull carbon from the air."],
  ["When an ecosystem loses many producers after a flood scours soil, the flow of energy usually…", "decreases for animals that depended on those plants", ["doubles instantly", "stops only in the oceans"], "Fewer producers mean less energy available."],
  ["Carbon in the atmosphere is part of the cycle when it is…", "used by plants and returned by respiration and decomposition", ["gone forever when breathed out", "only found in metal"], "The same carbon atoms are reused."],
  ["Scientists study carbon in Utah lake mud cores to learn…", "how ecosystems and climate changed over time", ["tomorrow's lottery numbers", "only modern traffic"], "Old layers hold clues to past cycles."],
  ["Methane from livestock and landfills is a carbon compound that can trap heat in the atmosphere. This can…", "add to warming that affects ecosystems", ["cool Earth instantly", "have no effect on living things"], "Warming changes habitats."],
  ["When wetland plants die and sink in slow water, some carbon may stay buried in…", "sediment", ["outer space", "the sun"], "Buried carbon leaves the fast cycle."],
  ["An insect outbreak that kills pine trees on the Wasatch Front changes the ecosystem by…", "reducing photosynthesis and altering food webs", ["adding unlimited new soil", "stopping the carbon cycle"], "Dead trees no longer take in CO₂."],
  ["Restoring a dry farm field to native shrubs near Provo can improve stability because diverse plants…", "support more species and steady nutrient cycling", ["remove all decomposers", "block the sun permanently"], "Healthy ecosystems cycle matter reliably."],
  ["To communicate how fire affects carbon cycling, a student should use…", "evidence from data, models and trusted sources", ["only opinions", "guesses with no sources"], "Science relies on evidence."],
  ["If permafrost thaws in distant polar regions, extra carbon may enter the air. Utah's sagebrush lands could feel effects through…", "changed climate patterns that alter local ecosystems", ["no connection at all", "instant ice ages in Utah"], "Climate links regions.", true],
  ["After a landslide strips vegetation from a Utah canyon, the carbon cycle there often…", "slows until new plants grow", ["speeds up forever with no plants", "stops globally"], "Producers must return for full cycling.", true],
  ["When humans burn gasoline in cars along the Wasatch Front, they move carbon that was stored in…", "fossil fuels into the atmosphere", ["living trees only", "fresh rainwater"], "Fossil fuels are ancient carbon.", true],
  ["A class compares CO₂ levels before and after a forest fire. This helps them evaluate how disturbances…", "change how carbon moves through an ecosystem", ["prove Earth has no carbon", "show fires create carbon atoms"], "Disturbances shift the cycle.", true],
  ["Algae in a mountain lake take in carbon during photosynthesis. Trout that eat insects that ate algae are…", "consumers in the energy flow from those producers", ["producers themselves", "not part of the food web"], "Energy moved up from algae.", true],
  ["Seasonal changes in Utah still show plants growing in spring. That pattern supports…", "ongoing cycling of carbon and energy each year", ["carbon leaving Earth each winter", "energy disappearing each fall"], "Growth pulls carbon in again.", true],
  ["Soil testing after years of overgrazing near the Great Salt Lake might show…", "less organic matter and weaker nutrient cycling", ["more carbon locked in plants than ever", "no link to living things"], "Healthy soil holds carbon from life.", true],
];

const CLIMATE: Q[] = [
  ["Burning coal, oil and natural gas adds greenhouse gases that can…", "trap heat and warm the atmosphere", ["block all sunlight", "cool Earth instantly"], "These fuels release CO₂."],
  ["The Sun's energy drives Earth's climate. A very small, long-term change in solar output can…", "be one of many factors scientists study", ["be the only factor that matters", "stop seasons"], "Scientists compare several causes."],
  ["Large volcanic eruptions can temporarily cool Earth by…", "sending ash and particles that block some sunlight", ["adding greenhouse gases only", "stopping the Sun"], "Dusty air reflects light."],
  ["Cutting forests for farmland can raise CO₂ because…", "fewer trees photosynthesize and some carbon is burned or rots quickly", ["trees absorb unlimited heat", "farms remove all carbon"], "Less forest means less carbon storage."],
  ["Fossil fuel use in cities such as Salt Lake City is linked to…", "emissions that contribute to global warming", ["cooler winters only in Utah", "no change in gases"], "Burning releases CO₂."],
  ["Scientists use ice cores, weather stations and satellites to study…", "patterns in temperature and greenhouse gases", ["only one day's weather", "fiction stories"], "Many data types show trends."],
  ["Rising global temperatures can shrink mountain snowpack in Utah, which affects…", "water supply for farms and cities", ["only ocean fish", "the Moon's orbit"], "Snow melts into streams."],
  ["Warmer winters may mean more winter rain and less snow in the Wasatch Range. That can…", "change when water reaches rivers", ["freeze the Great Salt Lake solid", "end gravity"], "Rain runs off faster than slow-melting snow."],
  ["Higher temperatures can worsen drought in Utah's deserts by…", "increasing evaporation from soil and reservoirs", ["adding more ocean water to Utah", "stopping all clouds"], "Heat dries the land."],
  ["As the Great Salt Lake shrinks, nearby communities may face more…", "dust and air-quality concerns", ["tropical hurricanes", "new oceans"], "Dry lake beds can blow dust."],
  ["Regional climate is the long-term pattern of weather in an area. Utah's regional climate includes…", "dry deserts, snowy mountains and warm summers", ["only one storm", "today's temperature alone"], "Climate is long-term."],
  ["Data show sea level rising over decades. One likely cause is…", "warming water expands and land ice melts", ["fish jumping higher", "wind pushing water sideways only"], "Ice and warm water add volume."],
  ["Agriculture can add methane and nitrous oxide. These gases…", "can trap heat like carbon dioxide does", ["reflect all sunlight away", "only cool the air"], "Several gases affect climate."],
  ["Driving less and using clean energy are ways to…", "lower emissions that contribute to warming", ["increase coal burning", "block the Sun"], "Less fossil fuel means fewer emissions."],
  ["Climate models help scientists predict how Utah's water and ecosystems might…", "change if warming continues", ["stay frozen for a million years", "ignore all data"], "Models test ideas with data."],
  ["Looking at this chart, what happened to atmospheric CO₂ from 1900 to 2020?", "it increased a lot", ["it dropped to zero", "it stayed exactly the same"], "Each later bar is taller.", undefined, CO2_RISE],
  ["According to this chart, global average temperature since 1880 has…", "risen over time", ["fallen steadily", "not changed"], "The bars go up toward 2020.", undefined, TEMP_RISE],
  ["This chart of Arctic summer sea ice suggests ice cover has…", "shrunk over the decades", ["doubled each year", "stayed at 10 million km²"], "Later bars are shorter.", undefined, ICE_LOSS],
  ["Utah mountain snowpack in April, shown here, has generally…", "decreased over these years", ["grown without limit", "stayed at 30 inches"], "Read the trend in the bars.", undefined, SNOWPACK],
  ["If Utah summers get hotter and drier, ski resorts on the Wasatch might…", "rely more on artificial snow and shorter seasons", ["gain unlimited natural snow", "move to the ocean"], "Warmth affects snow.", true],
  ["Comparing graphs of greenhouse gases, temperature and ice helps scientists…", "see whether patterns fit the idea that warming is linked to human emissions", ["ignore all measurements", "prove volcanoes cause all change"], "Several data sets together give stronger evidence.", true],
  ["A student in Salt Lake City asks why local air pollution sometimes traps heat. One connection is…", "certain pollutants and gases can add to warming near the valley", ["pollution always cools cities", "valleys block the Sun"], "Haze and gases can affect heat.", true],
  ["When global temperatures rise, Utah farmers may need to…", "adjust water use and crop choices for a changing climate", ["ignore all weather data", "grow only tropical bananas outdoors"], "Climate shapes agriculture.", true],
  ["Evidence that fossil fuels are a major factor in recent warming includes…", "rising CO₂ since industrial burning increased", ["volcanoes explaining all change", "no data since 1900"], "CO₂ tracks fossil fuel use.", true],
  ["Protecting wetlands near the Jordan River can help communities because wetlands…", "store water and carbon while cooling nearby areas", ["remove all rain forever", "produce gasoline"], "Wetlands buffer change.", true],
  ["Scientists communicate climate findings by…", "sharing graphs, methods and peer-reviewed studies", ["hiding all data", "using only rumors"], "Others must check the work.", true],
];

export const SCIENCE_8: Unit[] = [
  bankUnit({
    id: "ut-g8-carbon-energy-flow",
    title: "Carbon and Energy in Changing Ecosystems",
    emoji: "🌲",
    blurb: "How disturbances affect carbon cycling and energy flow",
    parentNote:
      "How ecosystem changes such as fire, drought and land use affect the stability of carbon cycling and the flow of energy, with Utah examples from the Wasatch Front, the Jordan River and the Great Salt Lake. Class investigations of local data go further than tap-to-answer practice.",
    standards: ["8.3.3", "how ecosystem changes affect the stability of cycling matter and flow of energy, with emphasis on the carbon cycle"],
    items: CARBON,
  }),
  bankUnit({
    id: "ut-g8-global-temperatures",
    title: "Global Temperatures and Utah's Climate",
    emoji: "🌡️",
    blurb: "Read data on warming and what it means for Utah",
    parentNote:
      "Factors that change global temperatures, interpreting graphs of gases, ice and temperature, and effects on Utah's regional climate such as snowpack and drought. Made-up charts match real trend directions; deeper data analysis belongs in class.",
    standards: ["8.4.4", "analyzing data on factors that change global temperatures and effects on regional climates"],
    items: CLIMATE,
  }),
];