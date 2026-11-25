import type { Metadata } from "next";
import Contact from "@components/Contact";

export default function ContactPage() {
  return <Contact />;
}

export const metadata: Metadata = { title: "Contact" };
