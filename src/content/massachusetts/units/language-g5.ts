import { fromBank, type BankItem } from "../../bank";
import { sample } from "../../random";
import type { OrderQuestion } from "../../types";
import { mixUnit } from "./kit";

const REVISE: BankItem[] = [
  { prompt: "Which revision shows how hard it was raining?", right: "Rain bounced off the steps and soaked our shoes.", wrong: ["It was raining outside.", "The sky looked gray.", "We walked down the steps."], hint: "Look for an effect you could see or feel." },
  { prompt: "Which revision makes 'We got there late' more precise?", right: "We reached the gym just as the second game began.", wrong: ["We didn't arrive early.", "We got there a little later.", "Everyone went to the gym."], hint: "Name the place and give the reader a clear clue about the time." },
  { prompt: "Which detail best supports a claim that the hall is too noisy?", right: "We can't hear the announcements over the chatter.", wrong: ["The hall has two doors.", "The announcements begin at nine.", "The benches are green."], hint: "Find an effect of the noise, not just a fact about the hall." },
  { prompt: "Which detail shows why the path needs a ramp?", right: "Two steps block the entrance from the path.", wrong: ["The path passes a garden.", "The sign by the path is blue.", "People walk there every morning."], hint: "Look for a barrier that a ramp would remove." },
  { prompt: "Which revision makes it clear that Emi lost the key?", right: "Emi told Noor, 'I lost the key.'", wrong: ["Emi told Noor that she lost the key.", "Emi told Noor about a lost key.", "Emi told Noor, 'You lost the key.'"], hint: "Name the person or give the reader an unambiguous quote." },
  { prompt: "Which sentence best ends a paragraph about saving water?", right: "Small changes can reduce how much water we use every day.", wrong: ["Some plants have yellow flowers.", "The faucet by the sink is silver.", "My favorite day is Friday."], hint: "The final sentence should return to the paragraph's main idea." },
  { prompt: "Which revision keeps the meaning of 'We whispered very quietly'?", right: "We whispered.", wrong: ["We called out.", "We stood in silence.", "We spoke to the whole room."], hint: "The verb already tells us the speakers were quiet." },
  { prompt: "Which sentence makes the cause of the delay clearest?", right: "The bus waited because a branch blocked the road.", wrong: ["The bus was delayed.", "A bus and a branch were on the road.", "The bus waited after dark."], hint: "Look for the sentence that says what made the bus stop." },
  { prompt: "Which opening fits a paragraph about building a bird feeder?", right: "You can make a bird feeder from an empty carton.", wrong: ["Birds often sing at sunrise.", "Our school has two tall trees.", "I bought a bag of seeds last week."], hint: "The opening should tell a reader what the whole paragraph will explain." },
  { prompt: "Which revision shows how Nia felt without naming the feeling?", right: "Nia gripped the microphone and took a shaky breath.", wrong: ["Nia was nervous.", "Nia felt worried about speaking.", "Nia had a feeling she could not explain."], hint: "Show a gesture or action that lets the reader infer the feeling." },
];

const EDIT: BankItem[] = [
  { prompt: "Which sentence needs a subject–verb agreement fix?", right: "The boxes on the shelf is empty.", wrong: ["The boxes on the shelf are empty.", "The box on the shelf is empty.", "The shelf above the boxes is empty."], hint: "Find the subject first. A nearby noun can distract you." },
  { prompt: "Which sentence slips out of the past tense?", right: "We folded the map and put it away, then we walk home.", wrong: ["We folded the map and put it away.", "We walked home after the game.", "We put the map away and walked home."], hint: "All the actions happened before now." },
  { prompt: "Which sentence needs a question mark?", right: "Where did you leave the basket.", wrong: ["I know where you left the basket.", "Please leave the basket here.", "The basket is beside the door."], hint: "A direct question asks for a reply." },
  { prompt: "Which sentence needs a capital letter at the start?", right: "after lunch, we hung up the poster.", wrong: ["We hung up the poster after lunch.", "Lunch ended at noon.", "After lunch, we found the poster."], hint: "Check the first word in each sentence." },
  { prompt: "Which sentence needs 'their' to show ownership?", right: "The players put there bags down.", wrong: ["The players put the bags down over there.", "Their bags are by the door.", "They're getting ready to play."], hint: "Use 'their' for something that belongs to a group." },
  { prompt: "Which draft needs an apostrophe to mean 'do not'?", right: "Please dont lean on the drying rack.", wrong: ["Please do not lean on the drying rack.", "Please don't move the drying rack.", "The drying rack is beside the sink."], hint: "The apostrophe goes where a letter is left out." },
  { prompt: "Which sentence repeats a word by accident?", right: "I checked the the last page for loose notes.", wrong: ["I checked the last page for loose notes.", "I checked that page for loose notes.", "I checked the last page and the cover."], hint: "Read slowly and look for two of the same word in a row." },
  { prompt: "Which draft is missing a period between two sentences?", right: "The bell rang we picked up our bags.", wrong: ["The bell rang. We picked up our bags.", "When the bell rang, we picked up our bags.", "The bell rang, so we picked up our bags."], hint: "Look for two complete thoughts run together." },
];

const PARAGRAPHS = [
  { topic: "a torn backpack", sentences: ["A strap tore on my way to school.", "At school, I tucked the torn strap inside the bag.", "That evening, I sewed the strap back on."] },
  { topic: "a seed tray", sentences: ["We filled the empty tray with soil.", "We pressed seeds into the soil and added water.", "A week later, green shoots appeared."] },
  { topic: "a puddle by the steps", sentences: ["Rain collected in a low spot by the steps.", "The puddle grew until it covered the bottom step.", "When the water drained away, we found leaves blocking the grate."] },
  { topic: "a missing library book", sentences: ["I noticed the book was missing when I packed my bag.", "I looked in the spot where I had been reading.", "I found the book under the chair and put it in my bag."] },
  { topic: "a wobbly model bridge", sentences: ["Our first model rocked when we set it down.", "We measured the legs and trimmed the longest one.", "This time, the model stood still on the table."] },
  { topic: "a surprise snowfall", sentences: ["On the way to school, I saw the first flakes.", "By lunchtime, the snow covered the field.", "After school, we followed our tracks across the field."] },
  { topic: "a class display", sentences: ["We sorted the photos into three groups.", "We made a heading for each group and pinned up the photos.", "Then we added captions below the photos."] },
  { topic: "a practice run", sentences: ["We marked the route before anyone started.", "The runners followed the route once at an easy pace.", "Afterward, we talked about where to slow down on the next run."] },
];

export const REVISION = mixUnit({
  id: "ma-g5-revise-a-draft",
  title: "Revise a Draft",
  emoji: "✏️",
  blurb: "Clear details, careful edits and ideas in order",
  parentNote: "Choose details that clarify a draft, identify sentences that need an edit and put related sentences in a logical order.",
  standards: ["W.5.5", "choosing clearer revisions, editing sentences and improving the order of ideas"],
  make: (difficulty) => {
    const order: OrderQuestion[] = sample(PARAGRAPHS, 2).map(({ topic, sentences }) => ({
      kind: "order",
      prompt: `Put the details about ${topic} in the order they happened.`,
      hint: "Which detail sets up the next one? Look for time clues and what had to happen first.",
      items: sentences.map((label, index) => ({ id: String(index), label })),
    }));
    const revisions = difficulty === 1 ? 3 : 4;
    return [...fromBank(REVISE, revisions), ...fromBank(EDIT, 6 - revisions), ...order];
  },
});
