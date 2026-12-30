import AcademicAnalytics from "@/components/AcademicAnalytics";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Academic Telemetry & Performance | Ebuka Eleogu",
  description:
    "Interactive GPA trajectory, engineering competency radar, and semester-by-semester academic analytics for Ebuka Eleogu (BEng Electrical & Electronics Engineering, PAU).",
};

export default function AcademicsPage() {
  return <AcademicAnalytics />;
}
