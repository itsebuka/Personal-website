import AchievementsExperience from "@/components/AchievementsExperience";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Achievements",
  description: "Credentials and achievements of Ebuka Eleogu: Robotics Project Lead, 4-bit Comparator PCB, and Voltage Stability Prediction ML model.",
};

export default function AchievementsPage() {
  return <AchievementsExperience />;
}
