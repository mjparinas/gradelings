import type { Metadata } from "next";
import { ViewingBanner } from "@/components/ViewingBanner";
import { TeacherGate } from "@/components/teachers/TeacherGate";

export const metadata: Metadata = {
  title: "For teachers",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <>
      <ViewingBanner />
      <TeacherGate />
    </>
  );
}
