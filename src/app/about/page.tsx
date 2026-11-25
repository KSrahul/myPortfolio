import type { Metadata } from "next";
import About from "@components/About";
import CtaBanner from "@components/CtaBanner";

export default function AboutPage() {
  return (
    <>
      <About />
      <CtaBanner />
    </>
  );
}

export const metadata: Metadata = { title: "About" };
