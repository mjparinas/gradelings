import { bankUnit, sourceItems } from "../own";

export const SCIENCE_AND_SOCIETY_9 = [
  bankUnit({
    id: "nm-g9-national-lab-science",
    title: "Research at New Mexico's Labs",
    emoji: "🔬",
    blurb: "From scientific models to applications.",
    parentNote: "Practices interpreting and summarizing sources about New Mexico national labs' roles in nuclear science and civilian innovation, including how modeling, experiments, instruments, software, and data fit together.",
    standards: ["HS-SS-1 NM", "using sources to explain New Mexico's role in nuclear science and innovation"],
    items: [
      ...sourceItems({ type: "passage", title: "Isotopes for medicine", paragraphs: [
        "At Los Alamos, a particle accelerator helps produce radioactive isotopes used in research and medicine. Chemists separate useful isotopes from other material and test the product. Medical teams can use some of these isotopes to study how an organ works.",
      ] }, [
        ["Which part of this example uses nuclear science?", "producing radioactive isotopes", ["scheduling an appointment", "filing a purchase order"], "Radioactive isotopes involve changes in atomic nuclei."],
        ["Which device helps produce the isotopes?", "a particle accelerator", ["an optical telescope", "a solar receiver"], "Identify the hardware in the source."],
        ["What is the role of the chemistry team?", "separate and test the product", ["design a hospital waiting room", "combine radio signals from space"], "Look for the step after production."],
        ["What is the applied use in this example?", "studying organ function", ["measuring the distance to a star", "testing how fast a river flows"], "Applied research uses science to address a practical need."],
        ["Which sequence describes how the product reaches an application?", "produce, separate and test, then use in a medical study", ["run a scan, then produce an isotope from the picture", "separate the product, then decide whether to produce it"], "Follow the material from the lab to the medical team.", true],
        ["What information should a medical team receive about a batch?", "its identity and quality-test results", ["the number of desks in the lab", "the lab's cafeteria schedule"], "Choose information that verifies what the material is.", true],
      ]),
      ...sourceItems({ type: "passage", title: "Using neutrons to study materials", paragraphs: [
        "At the Los Alamos Neutron Science Center, researchers use neutrons to investigate materials. Detectors record how neutrons scatter after interacting with a sample. Software turns those readings into patterns that researchers compare with predictions about the material's structure.",
      ] }, [
        ["Which instrument records the experimental readings?", "a detector", ["a word processor", "a solar mirror"], "Find the hardware that records scattering."],
        ["What do the readings describe?", "how neutrons scatter", ["how fast plants grow", "how much rain falls"], "Follow what happens after the neutrons meet the sample."],
        ["What job does the software do?", "turn readings into patterns for analysis", ["decide the outcome before the test", "replace the sample with a prediction"], "The software processes data from the detector."],
        ["Which activity is an experiment?", "recording scattering from a real sample", ["writing a prediction about the sample", "drawing the planned setup"], "An experiment collects measurements from the material."],
        ["What could scientists do if the measured pattern differs from the prediction?", "check the measurements and reconsider the model", ["discard all results that differ", "report the prediction as a measurement"], "A mismatch can reveal a measurement issue or a limit in the model.", true],
        ["Which information path matches the source?", "sample scattering → detectors → software → analysis", ["analysis → prediction → detectors → sample selection", "software → detectors → sample scattering → hardware design"], "Start with the event the instrument observes.", true],
      ]),
      ...sourceItems({ type: "passage", title: "Modeling materials in Albuquerque and Los Alamos", paragraphs: [
        "At the Center for Integrated Nanotechnologies, a joint Sandia and Los Alamos facility, scientists study materials at very small scales. They use computer models to predict material behavior and instruments to test samples. Model and measurement can guide the design of new materials.",
      ] }, [
        ["Which two national labs work together at the center?", "Sandia and Los Alamos", ["NRAO and the USGS", "the state water office and the weather service"], "Find the two lab names."],
        ["What does the computer model produce?", "a prediction of material behavior", ["a direct measurement of the physical sample", "a finished material ready to use"], "A model describes what we expect to happen."],
        ["How can scientists test what a model predicts?", "measure a physical sample with instruments", ["read the same prediction twice", "choose a prediction that sounds right"], "Collect evidence outside the model."],
        ["What could designers use the results for?", "deciding how to make a new material", ["measuring traffic flow without any traffic data", "determining the date of the next eclipse"], "Link material behavior to a design choice."],
        ["Which activity is an example of theoretical work?", "developing a model of how a material behaves", ["taking a reading from a physical sample", "packaging a finished sample"], "Theoretical work develops explanations and predictions.", true],
        ["What makes a prediction useful for an experiment?", "it says what result to look for under stated conditions", ["it avoids describing any result", "it guarantees that a test is unnecessary"], "A useful prediction can be compared with a measurement.", true],
      ]),
      ...sourceItems({ type: "passage", title: "From light to useful heat", paragraphs: [
        "At Sandia's solar test site in Albuquerque, mirrors direct sunlight toward a receiver. Engineers can use a simulation to compare designs and then test a physical system. Sensors track temperatures so the team can check performance and improve the design.",
      ] }, [
        ["What supplies the energy in this system?", "sunlight", ["wind", "flowing river water"], "Follow the energy the mirrors redirect."],
        ["Which equipment directs light to the receiver?", "mirrors", ["temperature sensors", "a computer display"], "Separate equipment that directs light from equipment that measures heat."],
        ["What information do the sensors collect?", "temperature readings", ["annual job totals", "the size of an isotope batch"], "Sensors measure what happens during the physical test."],
        ["What can a simulation help the engineers do before a physical test?", "compare predicted performance of designs", ["collect physical temperature readings", "guarantee a design will never fail"], "A simulation estimates how designs may behave."],
        ["Which comparison best checks whether the simulation worked well?", "predicted temperature and measured temperature under matching conditions", ["project cost and the length of the team's report", "the price of a mirror and the air temperature in another city"], "Compare the same quantity in the model and the test.", true],
        ["How does this example connect science and engineering?", "heat measurements guide changes to a practical design", ["mirrors replace the need for measurements", "the test shows how to produce medical isotopes"], "The measurements help engineers decide what to change.", true],
      ]),
    ],
  }),
  bankUnit({
    id: "nm-g9-water-decisions",
    title: "Making a Case for Saving Water",
    emoji: "💧",
    blurb: "Use evidence to advise decision makers.",
    parentNote: "Practices selecting claims, evidence, and scientific reasoning for New Mexico water decisions. The lesson invites students to make their own case. The sample records are fictional.",
    standards: ["HS-SS-2 NM", "using claims, scientific evidence, and reasoning to advise decision makers about a New Mexico water challenge"],
    items: [
      ...sourceItems({ type: "passage", title: "Practice case: repairing water mains", paragraphs: [
        "A New Mexico town is deciding where to look for water leaks. A test on one block found water flowing through a main while all customer meters on the block read zero. After a crew repaired a cracked pipe on that block, flow through the main dropped.",
      ] }, [
        ["Which claim is best supported?", "repairing the cracked pipe reduced water loss on that block", ["every main in town leaks at the same rate", "all water use in town ended after the repair"], "Keep the claim within the area the crew tested."],
        ["Which observation supports the claim most directly?", "flow fell after the crew repaired the pipe", ["the crew worked on a New Mexico street", "the town held a meeting"], "Look for what changed after the repair."],
        ["Why do the zero readings on customer meters matter?", "they make customer use unlikely to explain the observed flow", ["they show the main had no water flowing in it", "they prove every customer's meter is broken"], "Compare water entering the block with water the customers used.", true],
        ["Which explanation connects the evidence to the claim?", "water can escape a cracked pipe before reaching customer meters", ["the water must have evaporated from customers' taps", "pipe repairs increase the amount of rain"], "Trace how water could leave the system without reaching a meter.", true],
        ["What should the town measure before making a town-wide estimate?", "before-and-after flows on more blocks", ["the number of chairs at the meeting", "the age of only the repaired pipe"], "A town-wide estimate needs more than one block."],
        ["What is a reasonable next action?", "check other blocks for similar signs of leakage", ["replace all pipes without inspecting them", "end all leak checks after one repair"], "Use the result to decide where more evidence would help."],
      ]),
      ...sourceItems({ type: "passage", title: "Practice case: planting in town parks", paragraphs: [
        "A New Mexico parks team tested two equal-sized plots through one dry summer. Both received similar sunlight. The grass plot used 800 gallons of irrigation water. The plot with drought-tolerant plants used 300 gallons. Both plots stayed healthy.",
      ] }, [
        ["Which claim matches the trial?", "the drought-tolerant plot used less irrigation water that summer", ["all parks will save the same amount of water", "grass can never grow in New Mexico"], "Make the claim about the plots that were measured."],
        ["Which evidence compares the plots directly?", "irrigation records show 800 gallons versus 300 gallons", ["both plots were in New Mexico", "the team worked during the summer"], "Use the numbers that measure the outcome."],
        ["How much less irrigation water did the second plot use?", "500 gallons", ["300 gallons", "800 gallons"], "Subtract the smaller measured use from the larger use."],
        ["Why did the team compare plots of equal size?", "plot area could affect how much water the plants need", ["equal size makes every plant need the same water", "plot size tells exactly how much rain fell"], "A fair comparison keeps important conditions similar.", true],
        ["Which reasoning links the evidence to a possible park decision?", "healthy plants that need less irrigation could cut demand in similar plots", ["more irrigation must always mean healthier plants", "using less irrigation makes it rain more"], "Explain how the planting choice can change water demand.", true],
        ["What would strengthen a recommendation for more parks?", "results from additional sites and seasons", ["a photo of the two plots on planting day", "one person's favorite flower color"], "Find out whether the result repeats under other conditions."],
      ]),
      ...sourceItems({ type: "passage", title: "Practice case: planning for a dry year", paragraphs: [
        "A New Mexico community draws water from a river fed in part by mountain snow. This spring, measurements show a shallower snowpack than usual. Stream gauges also show lower river flow than in recent springs. Rain later in the season could still affect supply.",
      ] }, [
        ["What is the strongest claim the data support?", "the community should prepare for possible lower water supply", ["the river is certain to run dry", "the community must stop measuring the river"], "The data suggest a risk while later rain can change the outcome."],
        ["Which measurements directly support concern about supply?", "snowpack and streamflow readings", ["household addresses and road widths", "wind direction and streetlight counts"], "Look for measurements of potential supply and current flow."],
        ["What connects the snow measurement to river supply?", "melting snow contributes water to the river", ["snow depth controls the number of homes", "snow cannot contribute to a river"], "Follow the water from the mountains to the river."],
        ["Which detail makes an exact prediction hard?", "rain later in the season can change supply", ["the river has a name", "people know where the gauges are"], "Look for a factor that has yet to happen.", true],
        ["What would help the community revise its plan as conditions change?", "new rainfall and streamflow readings", ["the date the river got its name", "the number of signs near the river"], "Choose measurements that track changes in water supply."],
        ["Which recommendation explains both the risk and the uncertainty?", "plan for lower flow and update the plan as rain and flow are measured", ["plan for zero flow because low snowpack guarantees it", "wait until next year because the readings show no present risk"], "A decision can respond to risk while allowing for new evidence.", true],
      ]),
      ...sourceItems({ type: "passage", title: "Practice case: checking groundwater", paragraphs: [
        "A New Mexico community tracks water levels in a well. Its records show the level went down in three dry years, then rose after a wet winter when pumping also fell. The board wants to know what caused the rise before changing its conservation plan.",
      ] }, [
        ["Which claim is directly supported by the records?", "the well level rose after the wet winter", ["the well level rose every year", "pumping increased during the wet winter"], "Choose the result the community actually observed."],
        ["What two conditions changed before the rise?", "more precipitation and less pumping", ["less precipitation and more pumping", "more pumping and a longer record"], "Look for both changes in the second sentence."],
        ["How could a drop in pumping affect groundwater levels?", "less water is removed from underground", ["more water is removed from underground", "the well measurement stops tracking water"], "Pumping withdraws groundwater."],
        ["Why is it hard to tell which change caused most of the rise?", "precipitation and pumping changed at the same time", ["water levels were never measured", "both factors stayed the same"], "The record does not isolate the effect of either change.", true],
        ["What records would help separate the effects?", "water levels, precipitation and pumping across more years", ["one photo of the well", "only the dates of board meetings"], "Compare years when pumping and weather change in different ways.", true],
        ["What should the board say about this result?", "the rise is encouraging and needs more evidence before attributing a cause", ["one winter proves conservation has no effect", "one winter proves precipitation has no effect"], "Report what happened and what the record can explain.", true],
      ]),
    ],
  }),
];
