import type { Metadata } from "next";
import { pages, pageMeta } from "@constant";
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

export const metadata: Metadata = pageMeta("Skills", pages.skills, "Rahul Alam's skills: React, Next.js 16, TypeScript, headless architecture, performance, frontend security, analytics and deployment tools.");
