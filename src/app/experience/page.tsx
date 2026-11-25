import type { Metadata } from "next";
import Journey from "@components/Journey";
import CtaBanner from "@components/CtaBanner";

// The Experience page: every company, each card opening its own page.
export default function ExperiencePage() {
  return (
    <>
      <Journey />
      <CtaBanner />
    </>
  );
}

export const metadata: Metadata = { title: "Experience" };
