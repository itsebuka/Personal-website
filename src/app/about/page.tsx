import AboutExperience from "@/components/AboutExperience";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "Learn about Ebuka Eleogu: Electronics & PCB Design student at Pan-Atlantic University and Junior Electrical Intern at Ikeja Electric.",
};

export default function AboutPage() {
  return <AboutExperience />;
}
