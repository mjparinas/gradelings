import type { Metadata } from "next";
import { ViewingBanner } from "@/components/ViewingBanner";
import { ParentApp } from "@/components/parents/ParentApp";

export const metadata: Metadata = {
  title: "For parents",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <>
      <ViewingBanner />
      <ParentApp />
    </>
  );
}
