import { bankUnit, sourceItems } from "../own";

export const SCIENCE_1 = [
  bankUnit({
    id: "nm-g1-science-together",
    title: "Science Takes a Team",
    emoji: "🔍",
    blurb: "How New Mexicans do science together.",
    parentNote: "Uses short read-aloud stories to practice finding out how people with different jobs, skills and backgrounds work together in New Mexico science.",
    standards: ["1-SS-1 NM", "finding out how people in New Mexico work together to advance science and technology"],
    items: [
      ...sourceItems({ type: "story", lines: [
        "Near Socorro, a big telescope picks up radio waves from space.",
        "Engineers help keep it working. Astronomers use its readings to learn about space.",
      ] }, [
        ["Who helps keep the telescope working?", "engineers", ["astronomers", "farmers"], "Listen for who keeps the tool working."],
        ["Who studies space with the telescope?", "astronomers", ["gardeners", "bus drivers"], "An astronomer studies space."],
        ["What tool helps the team study space?", "a telescope", ["a rain gauge", "a garden rake"], "Listen for the tool near Socorro."],
        ["What does the telescope pick up?", "radio waves", ["raindrops", "rocks"], "Listen for what comes from space."],
        ["How do the engineers help the astronomers?", "they keep the tool working", ["they plant seeds", "they measure rain"], "The astronomers need a working telescope."],
        ["Why do the two jobs fit together?", "one keeps the tool working and one uses its readings", ["both grow crops", "both count raindrops"], "Think about how the tool helps people learn.", true],
      ]),
      ...sourceItems({ type: "story", lines: [
        "In Las Cruces, plant scientist Fabián García worked with chiles that local gardeners grew.",
        "He tested plants to find chiles that grew to a steady size.",
      ] }, [
        ["What did the gardeners grow?", "chiles", ["carrots", "apples"], "Listen for the plant García studied."],
        ["What did García do with the chile plants?", "tested them", ["counted stars", "built a telescope"], "He wanted to see how the plants grew."],
        ["What did García check about the chiles?", "how big they grew", ["how tall the clouds were", "how deep a stream was"], "Size tells how big something is."],
        ["Where did this chile work happen?", "Las Cruces", ["Socorro", "Santa Fe"], "Listen for the place at the start."],
        ["How did the gardeners help the study?", "they grew the kind of plant he tested", ["they fixed his telescope", "they studied the moon"], "García started with chiles that grew nearby."],
        ["What could García share with growers?", "what he learned about chile size", ["how to fix an antenna", "how to read a rain gauge"], "Think about what his tests could show.", true],
      ]),
      ...sourceItems({ type: "story", lines: [
        "Maya and Omar are on a class science team in New Mexico.",
        "Maya reads a rain gauge. Omar writes the reading on a chart.",
      ] }, [
        ["What tool does Maya read?", "a rain gauge", ["a clock", "a ruler"], "Listen for the tool Maya uses."],
        ["What does Omar put on the chart?", "the rain reading", ["the time of lunch", "the number of books"], "He writes what Maya reads."],
        ["Who reads how much rain fell?", "Maya", ["Omar", "both write it down"], "Maya uses the gauge."],
        ["Where can the class look up the reading later?", "on the chart", ["in the gauge box", "on a bus map"], "Omar saved it in one place."],
        ["How do Maya and Omar work together?", "one reads and one records", ["both carry the gauge home", "one counts stars and one waters plants"], "Each person does a different part."],
        ["What could help the class compare two rainy days?", "save each day's reading", ["erase the first day's reading", "record only the day with more rain"], "Keep both readings so you can compare them.", true],
      ]),
      ...sourceItems({ type: "story", lines: [
        "In Albuquerque, Margaret Gordon helps lead a team that tests ways to use sunlight.",
        "People on the team aim mirrors at a tower. They check how hot the top gets.",
      ] }, [
        ["Who helps lead the sunlight team?", "Margaret Gordon", ["Fabián García", "Maya"], "Listen for the person's name."],
        ["What does the team aim at the tower?", "mirrors", ["rain gauges", "telescopes"], "Listen for what sends light to the tower."],
        ["What does the team check after aiming the mirrors?", "how hot the top gets", ["how much rain fell", "how tall the tower is"], "The team wants to know how much the light heats the top."],
        ["Where does the team test ways to use sunlight?", "Albuquerque", ["Las Cruces", "Socorro"], "Listen for the place at the start."],
        ["Which two jobs help the team test its idea?", "aim the mirrors and check the heat", ["measure rain and look at stars", "count seeds and water plants"], "One job sends the light. The other checks what happens."],
        ["What could the team compare to learn if the mirrors warm the top?", "how hot it is before and after the mirrors are aimed", ["how tall the tower is before and after", "how many people are on the team"], "Compare the heat before and after the light reaches the top.", true],
      ]),
    ],
  }),
];
