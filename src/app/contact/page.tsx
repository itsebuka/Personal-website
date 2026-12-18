import ContactExperience from "@/components/ContactExperience";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact | Ebuka Eleogu",
  description:
    "Contact Ebuka Eleogu about engineering projects, technical questions or collaboration.",
};

export default function CertificationsPage() {
  return <ContactExperience />;
}
