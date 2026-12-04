import { bankUnit, sourceItems } from "../own";

export const SCIENCE_AND_SOCIETY_5 = bankUnit({
  id: "nm-g5-science-improves-lives",
  title: "New Mexico Science at Work",
  emoji: "🔬",
  blurb: "How research makes a difference.",
  parentNote: "Practices gathering details from short sources and connecting the work of New Mexico scientists and engineers to its impact on growers, research teams, and people using new technologies.",
  standards: ["5-SS-1 NM", "using sources to explain how New Mexico scientists and engineers improve technology and help people"],
  items: [
    ...sourceItems({ type: "passage", title: "Chiles growers can count on", paragraphs: [
      "Fabián García studied chile plants in Las Cruces. He selected plants that produced peppers with a more dependable size and heat. A variety with these traits helped growers supply peppers that met buyers' needs.",
    ] }, [
      ["What did García study?", "chile plants", ["fruit trees", "soil insects"], "Find what he selected."],
      ["Which traits did García want to make more dependable?", "pepper size and heat", ["leaf color and shape", "root length and weight"], "Find the two traits in the second sentence."],
      ["Who could use the results to decide what to plant?", "chile growers", ["telescope operators", "water meter installers"], "Think about who uses seeds to grow crops."],
      ["Which summary connects the research to its benefit?", "Selecting plants helped growers supply more consistent peppers.", ["Growing peppers helped astronomers collect signals.", "Measuring soil helped growers identify the oldest farm."], "Link what García did to what growers gained.", true],
      ["What would best support a claim that a variety has consistent size?", "sizes from many peppers of that variety", ["the name of the variety", "the size of one pepper"], "Compare many peppers to see how much sizes vary.", true],
      ["Which report would give useful details about García's plant trials?", "a university report about his chile research", ["a recipe using dried chile", "an ad for hot sauce"], "Look for a source that explains the tests."],
    ]),
    ...sourceItems({ type: "passage", title: "Combining signals from space", paragraphs: [
      "The Very Large Array near Socorro uses many radio antennas. Engineers and technicians keep the antennas working and computers combine their signals. Astronomers use the combined readings to make detailed maps of radio sources in space.",
    ] }, [
      ["What do the antennas collect?", "radio signals", ["soil samples", "temperature readings from the ground"], "Identify what the computers combine."],
      ["Who keeps the antennas working?", "engineers and technicians", ["farmers and cooks", "map readers and hikers"], "Look for the people who take care of the equipment."],
      ["What do the computers do with the signals?", "combine them", ["turn them into seeds", "send them back to the stars"], "The antennas gather signals and the computers bring them together."],
      ["What do astronomers make from the combined readings?", "maps of radio sources", ["plans of the antenna building", "maps showing local rain"], "Look for the result in the last sentence."],
      ["Which detail shows engineers and astronomers depend on each other?", "Astronomers use readings from equipment the engineers keep working.", ["Astronomers work on maps and farmers grow crops.", "Engineers use maps to count the days in a month."], "Connect equipment work to the readings scientists use.", true],
      ["Which source could explain how the array combines signals?", "a technical guide from the observatory", ["a travel ad about Socorro", "a photo of an antenna with no caption"], "Find the source that can explain the process.", true],
    ]),
    ...sourceItems({ type: "passage", title: "Testing ways to use sunlight", paragraphs: [
      "At a solar research site in Albuquerque, Sandia engineers test mirrors that direct sunlight at a receiver. The receiver gets hot. Researchers can try different designs and measure how well each one collects heat.",
    ] }, [
      ["What directs sunlight at the receiver?", "mirrors", ["batteries", "water pipes"], "Find the tool that redirects light."],
      ["What happens at the receiver?", "it heats up", ["it makes rain", "it measures wind"], "The mirrors send energy in sunlight to the receiver."],
      ["What can researchers measure to compare the designs?", "how well each design collects heat", ["how often it rains in another city", "how old the building is"], "Measure what the designs are meant to collect."],
      ["Which task is an example of engineering at the site?", "designing and testing a new receiver", ["listing the names of the streets", "drawing a calendar of school holidays"], "Engineers create and test designs."],
      ["How could the test help people designing solar equipment?", "show which design collects heat more effectively", ["guarantee that every day is sunny", "tell them what time school starts"], "Measurements let designers compare choices.", true],
      ["Which evidence would best compare two receivers?", "heat collected under the same sunlight", ["their names on a map", "the number of people at the site"], "Keep sunlight the same to compare the receivers fairly.", true],
    ]),
    ...sourceItems({ type: "passage", title: "Making a tool for medical scans", paragraphs: [
      "At Los Alamos, scientists and engineers use a particle accelerator to make certain radioactive isotopes. In medicine, some isotopes help doctors see how parts of the body are working. One team makes the material and another can use it in a scan.",
    ] }, [
      ["Which tool does the lab team use?", "a particle accelerator", ["a rain gauge", "a radio antenna"], "Find the machine named in the first sentence."],
      ["What does the lab team make?", "certain radioactive isotopes", ["radio antennas", "chile seeds"], "Look for the material the accelerator helps make."],
      ["Who uses some isotopes to learn how the body is working?", "doctors", ["farmers", "astronomers"], "Look for the people who use them in medicine."],
      ["Which sequence matches the source?", "make an isotope, then use it in a scan", ["scan a patient, then use that image to grow a plant", "build an antenna, then use it to measure body heat"], "Find where the material comes from and where it is used."],
      ["How is the work at the lab connected to health care?", "it helps supply materials used for some medical scans", ["it replaces every test a doctor uses", "it uses radio maps to find hospitals"], "Connect the product from the lab with what doctors do.", true],
      ["Which source would best explain how the scan helps a doctor?", "a hospital guide to the scan", ["a map of roads to the hospital", "a recipe from the hospital cafeteria"], "Look for a source that explains what the scan measures.", true],
    ]),
  ],
});
