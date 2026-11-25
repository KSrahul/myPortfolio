import type { Metadata } from "next";
import Skills from "@components/Skills";
import CtaBanner from "@components/CtaBanner";

export default function SkillsPage() {
  return (
    <>
      <Skills />
      <CtaBanner />
    </>
  );
}

export const metadata: Metadata = { title: "Skills" };
