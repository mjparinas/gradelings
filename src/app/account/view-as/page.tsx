import type { Metadata } from "next";
import { ViewAsForm } from "./ViewAsForm";

export const metadata: Metadata = { title: "View as a family", robots: { index: false, follow: false } };

export default function ViewAsPage() {
  return <ViewAsForm />;
}
