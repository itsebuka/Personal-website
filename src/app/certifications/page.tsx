import type { Metadata } from "next";
import CertificationsExperience from "@/components/CertificationsExperience";

export const metadata: Metadata = {
  title: "Certifications",
  description: "Verified credentials and continuing education records for Ebuka Eleogu.",
};

export default function CertificationsPage() {
  return <CertificationsExperience />;
}
