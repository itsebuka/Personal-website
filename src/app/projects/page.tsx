import ProjectsExperience from "@/components/ProjectsExperience";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects",
  description: "Featured projects by Ebuka Eleogu: 3DOF Robotic Arm, 4-bit Magnitude Comparator PCB, and Voltage Stability Prediction Model.",
};

export default function ProjectsPage() {
  return <ProjectsExperience />;
}
