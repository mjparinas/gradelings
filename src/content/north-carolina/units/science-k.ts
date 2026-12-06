import type { Unit } from "../../types";
import { bankUnit } from "../own";

// Kindergarten physical science: where things are (PS.K.2.1). Position words only. Motion (how things move) stays with
// the shared push-and-pull unit.

export const SCIENCE_K: Unit[] = [
  bankUnit({
    id: "nc-k-position",
    title: "Where Things Are",
    emoji: "📍",
    blurb: "In front, behind, above, below and beside.",
    parentNote:
      "Practices position words for where objects are: in front of, behind, between, on top of, under, above, below and beside.",
    standards: ["PS.K.2.1", "comparing where objects are using position words"],
    items: [
      ["The cat is in front of the box. The cat is…", "closer to you than the box", ["behind the box", "under the box"], "In front of means nearer to you."],
      ["A ball is behind the chair. The ball is…", "on the far side of the chair", ["in front of the chair", "on top of the chair"], "Behind means on the far side."],
      ["The cup is on top of the table. The cup is…", "above the table", ["under the table", "beside the table"], "On top of means above."],
      ["The rug is under the bed. The rug is…", "below the bed", ["on top of the bed", "beside the bed"], "Under means below."],
      ["A bird is above the tree. The bird is…", "higher than the tree", ["under the tree", "inside the tree"], "Above means higher than."],
      ["The shoes are below the shelf. The shoes are…", "under the shelf", ["on top of the shelf", "beside the shelf"], "Below means under."],
      ["The pencil is beside the book. The pencil is…", "next to the book", ["under the book", "inside the book"], "Beside means next to."],
      ["Sam stands between the door and the window. Sam is…", "in the middle of them", ["behind both", "on top of both"], "Between means in the middle of two things."],
      ["Which word means next to?", "beside", ["under", "above"], "Beside means next to."],
      ["Which word means higher than?", "above", ["below", "behind"], "Above means higher than."],
      ["Which word means lower than?", "below", ["above", "beside"], "Below means lower than."],
      ["A hat on top of a head is…", "above the head", ["under the head", "behind the room"], "On top of means above."],
      ["A toy under a chair is…", "below the chair", ["above the chair", "beside the chair"], "Under means below."],
      ["The backpack is in front of the door. It is…", "closer to you than the door", ["behind the door", "above the door"], "In front of means closer to you."],
      ["The book is between the cup and the bag. The book is…", "in the middle of the cup and the bag", ["behind both", "under both"], "Between means in the middle.", true],
      ["Which two words both mean up high?", "above and on top of", ["under and below", "behind and beside"], "Above and on top of both mean higher.", true],
      ["Which two words both mean down low?", "under and below", ["above and on top of", "in front of and behind"], "Under and below both mean lower.", true],
      ["A plane is above the clouds. The clouds are…", "below the plane", ["above the plane", "beside the plane"], "If the plane is above, the clouds are below.", true],
      ["You sit in front of the teacher. The teacher is…", "behind you", ["under you", "beside the sky"], "In front of you means the teacher is behind you.", true],
      ["The lamp is beside the bed, not under it. The lamp is…", "next to the bed", ["below the bed", "inside the bed"], "Beside means next to, not under.", true],
      ["A bird flies above the roof. The roof is…", "below the bird", ["above the bird", "in front of the bird"], "Above the roof means the roof is below.", true],
      ["Which word means in the middle of two things?", "between", ["beside", "behind"], "Between is the middle of two things.", true],
      ["The ball rolls under the table. The ball is…", "below the table", ["on top of the table", "above the table"], "Under means below.", true],
      ["Mia is behind the line. The line is…", "in front of Mia", ["under Mia", "on top of Mia"], "Behind the line means the line is in front.", true],
      ["A flag is above the school. The school is…", "below the flag", ["above the flag", "beside the flag"], "Above the school means the school is below.", true],
      ["The crayon is between the red one and the blue one. It is…", "in the middle", ["behind both", "under both"], "Between means in the middle.", true],
    ],
  }),
];
