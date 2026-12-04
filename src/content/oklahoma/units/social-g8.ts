import type { Unit } from "../../types";
import { bankUnit } from "../own";
import { LAWMAKING } from "./lawmaking";

// Oklahoma Grade 8 social studies of its own: how a federal bill becomes law (8.C.4.4), from Washington's lawmaking bank
// without its Washington State items. The rest of the grade, United States history from 1754 to 1877, is adopted (../plan).

export const SOCIAL_8: Unit[] = [
  bankUnit({
    id: "ok-g8-lawmaking",
    title: "How a Bill Becomes Law",
    emoji: "📜",
    blurb: "Bills, committees, votes and vetoes",
    parentNote:
      "The roles of Congress and the President in making laws, and the steps a bill takes: introduction, committee hearings, floor debate and votes in both chambers, the conference committee, signing or veto and the override, with everyday examples such as paying for road repairs.",
    standards: ["8.C.4.4", "the constitutional roles of Congress and the President in making laws, and the steps of the legislative process"],
    items: LAWMAKING,
  }),
];
