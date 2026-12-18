import SkillsExperience from "@/components/SkillsExperience";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "Areas of specialty: Hardware Design & CAD, Power Systems & Diagnostics, Embedded Code & Microcontrollers, Agentic RAG & LLM Engineering, and PCB Design & Prototyping.",
};

export default function SkillsPage() {
  return <SkillsExperience />;
}
