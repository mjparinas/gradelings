import type { Course } from "../types";
import { courses as alberta } from "../alberta/g5";
import { courses as manitoba } from "../manitoba/g5";
import { courses as ontario } from "../ontario/g5";
import { courses as saskatchewan } from "../saskatchewan/g5";
import { courses as novaScotia } from "../nova-scotia/g5";
import { acadiaLoyalists, wabanakiConfederacy, worldviewEconomics } from "./units/g5-social";
import { nervousSystem } from "./units/g5-science";
import { planningInvestigations } from "./units/g5-investigations";
import { atlanticMeetings } from "./units/g5-social-meetings";
import { frenchCourses } from "./french";
import { withLessons } from "../lessons";
import { LESSONS } from "./lessons/g5";
import { adopt, course, poolOf } from "./kit";

// New Brunswick Grade 5. Math citations provisionally use Grade 6 labels. Other subjects cite Grade 5 strands and big ideas.
// LESSONS adds how-it-works steps for New Brunswick's own units.


export const courses: Course[] = withLessons([
  course("5", "math", {
    share: {
      "numbers-to-a-million": ["Number: Number Sense", "representing and partitioning whole numbers to 1 000 000"],
      "add-and-subtract": ["Number: Operations", "estimation strategies, and adding and subtracting decimals"],
      multiply: ["Number: Operations", "mental strategies for multiplication, and two-digit by two-digit multiplication"],
      divide: ["Number: Operations", "dividing three-digit numbers by one-digit numbers, and interpreting remainders"],
      "equivalent-fractions": ["Number: Number Sense", "creating sets of equivalent fractions"],
      decimals: ["Number: Number Sense", "decimals to thousandths, relating them to fractions, and comparing and ordering them"],
      "patterns-and-equations": ["Patterns and Relations: Algebra", "pattern rules, and one-step equations with a variable"],
      "area-and-perimeter": ["Shape and Space: Measurement", "designing rectangles given perimeter or area"],
      "prisms-pyramids-and-moves": ["Shape and Space: 2-D Shapes and 3-D Objects", "edges, faces and sides, and single transformations of 2-D shapes"],
      "graphs-and-chance": ["Statistics and Probability: Data Analysis, Statistics and Probability: Chance and Uncertainty", "first- and second-hand data, double bar graphs, and the likelihood of outcomes"],
    },
    adopted: adopt(poolOf("math", manitoba, ontario, alberta), {
      "mb-mental-math-5": ["Number: Operations", "mental math strategies for multiplication and division facts"],
      "mb-measuring-5": ["Shape and Space: Measurement", "millimetres, volume and capacity"],
      "mb-quadrilaterals-5": ["Shape and Space: 2-D Shapes and 3-D Objects", "parallel and perpendicular lines and right angles in quadrilaterals"],
    }),
    order: ["numbers-to-a-million", "add-and-subtract", "mb-mental-math-5", "multiply", "divide", "equivalent-fractions", "decimals", "patterns-and-equations", "area-and-perimeter", "mb-measuring-5", "mb-quadrilaterals-5", "prisms-pyramids-and-moves", "graphs-and-chance"],
  }),
  course("5", "language", {
    share: {
      "reading-detectives": ["Reading: Reading Comprehension", "predicting, monitoring understanding and summarizing"],
      "plot-and-conflict": ["Reading: Text Analysis", "the structure of stories"],
      "figurative-language": ["Representations: Composition", "descriptive and figurative language"],
      "purpose-and-structure": ["Reading: Text Analysis", "text forms, purposes and organization patterns"],
      "context-clues": ["Reading: Vocabulary", "using context to work out word meaning"],
      "word-roots": ["Reading: Word Study", "Greek and Latin roots and word parts"],
      "verb-tenses": ["Representations: Sentence Structure", "verb tenses in writing"],
      "complex-sentences": ["Representations: Sentence Structure", "simple, compound and complex sentences"],
      "punctuation-power": ["Representations: Sentence Structure", "capitals, commas, colons and apostrophes"],
      "media-smarts": ["Reading: Text Analysis", "bias, point of view and persuasive techniques in media"],
    },
    adopted: adopt(poolOf("language", ontario, manitoba, alberta), {
      "group-talk-ab": ["Interactions: Expression", "talking and listening in a group"],
      "spelling-ab": ["Representations: Spelling", "spelling strategies"],
      "writing-audience-ab": ["Representations: Composition", "writing for a reader"],
      "style-and-perspective": ["Reading: Text Analysis", "style and perspective in texts"],
    }),
    order: ["group-talk-ab", "spelling-ab", "context-clues", "word-roots", "verb-tenses", "complex-sentences", "punctuation-power", "purpose-and-structure", "reading-detectives", "plot-and-conflict", "figurative-language", "style-and-perspective", "media-smarts", "writing-audience-ab"],
  }),
  course("5", "science", {
    share: {
      "simple-machines": ["Scientific Literacy: Sensemaking", "how simple machines change the size and direction of a force"],
      "digestion-and-breathing": ["Scientific Literacy: Sensemaking", "how the digestive and respiratory systems work"],
      "heart-bones-muscles": ["Scientific Literacy: Sensemaking", "how the circulatory and musculoskeletal systems work"],
    },
    adopted: adopt(poolOf("science", manitoba, saskatchewan, ontario, alberta), {
      "mb-weather-5": ["Scientific Literacy: Sensemaking", "weather and the water cycle"],
      "mb-friction-5": ["Scientific Literacy: Sensemaking", "forces, friction and machines"],
      "matter-changes-5": ["Scientific Literacy: Sensemaking", "physical and chemical changes"],
      "changes-of-state-5": ["Scientific Literacy: Sensemaking", "changes of state"],
    }),
    own: [nervousSystem, planningInvestigations],
    order: ["nb-nervous-system-5", "mb-weather-5", "mb-friction-5", "simple-machines", "digestion-and-breathing", "heart-bones-muscles", "nb-planning-investigations-5", "changes-of-state-5", "matter-changes-5"],
  }),
  course("5", "social", {
    share: {
      "learning-from-the-past": ["History: Sources and Methods", "how historians use evidence and thinking concepts to answer questions about the past"],
    },
    adopted: adopt(poolOf("social", ontario, manitoba, novaScotia), {
      "explorers-5": ["History: Events and Peoples", "interactions between the first and founding peoples of Atlantic Canada"],
    }),
    own: [atlanticMeetings, wabanakiConfederacy, acadiaLoyalists, worldviewEconomics],
    order: ["learning-from-the-past", "explorers-5", "nb-atlantic-meetings-5", "nb-acadia-loyalists-5", "nb-wabanaki-confederacy-5", "nb-worldview-economics-5"],
  }),
  ...frenchCourses("5"),
], LESSONS);
