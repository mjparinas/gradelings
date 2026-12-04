import { lesson, type GradeLessons } from "../../lessons";

// Lessons for Missouri Grade 9 units that the shared lesson files do not cover.
export const LESSONS: GradeLessons = {
  "science/mo-g9-genes-variation": lesson(
    [
      "Asexual reproduction copies one parent's genes, so offspring are nearly identical.",
      "Sexual reproduction mixes genes from two parents, so offspring vary more.",
      "A mutation changes DNA. That can change a protein, which may help, harm or do nothing to the organism.",
    ],
    "A needed protein breaks after a gene change. Harmful, beneficial or neutral?",
    ["The protein no longer works.", "A needed trait is lost, so the change is likely harmful."],
    "harmful",
  ),
  "science/mo-g9-embryo-patterns": lesson(
    [
      "Embryos are organisms in early development. Pictures of stages are pictorial data.",
      "Many vertebrates share early features such as tails and throat pouches that later change.",
      "Species whose embryos stay similar longer are usually more closely related, even if adults look different.",
    ],
    "Two species look different as adults, but their early embryo stages match. What does that suggest?",
    ["Adult shape alone can hide relationships.", "Shared early patterns point to common ancestry."],
    "they share a common ancestor",
  ),
};
