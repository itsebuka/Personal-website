import type { LucideIcon } from "lucide-react";
import {
  Award,
  Brain,
  CircuitBoard,
  Globe2,
  GraduationCap,
  Medal,
  Music,
  Shield,
  Trophy,
} from "lucide-react";

export interface Capability {
  title: string;
  label: string;
  description: string;
  tools: string[];
  evidence: string;
  icon: LucideIcon;
}

export const capabilities: Capability[] = [
  {
    title: "Hardware design & CAD",
    label: "CORE ENGINEERING",
    description:
      "Modeling custom hardware enclosures and mechanical components in Fusion 360, with attention to fitment, tolerancing and fabrication constraints.",
    tools: ["Fusion 360", "3D CAD", "Enclosures", "Mechanical assemblies"],
    evidence: "Hardware Archive · 3DOF Robotic Arm",
    icon: CircuitBoard,
  },
  {
    title: "Embedded systems",
    label: "CORE ENGINEERING",
    description:
      "Developing low-latency sensor interfaces and firmware drivers for STM32 and ESP32 microcontrollers using bare-metal C/C++ patterns.",
    tools: ["STM32", "ESP32", "C / C++", "I²C · SPI · UART"],
    evidence: "3DOF Robotic Arm · Embedded wiring",
    icon: Brain,
  },
  {
    title: "PCB design & prototyping",
    label: "CORE ENGINEERING",
    description:
      "Taking boards from schematic capture through component footprints, routing, BOM preparation and fabrication handoff in KiCad and EasyEDA.",
    tools: ["KiCad", "EasyEDA", "Schematic capture", "PCB layout"],
    evidence: "PCB Design Core · Voltage Comparator",
    icon: CircuitBoard,
  },
  {
    title: "Software & agentic AI",
    label: "SOFTWARE & INTELLIGENCE",
    description:
      "Building modern web and AI applications with React, Next.js and Python, using agentic workflows as an accelerator while keeping engineering decisions explicit.",
    tools: ["React", "Next.js", "TypeScript", "Python", "RAG"],
    evidence: "Apollo · Poseidon · This portfolio",
    icon: Globe2,
  },
];

export interface ExperienceEntry {
  id: string;
  period: string;
  organisation: string;
  role: string;
  logo: string;
  kind: "professional" | "academic" | "education";
  websiteUrl?: string;
  active?: boolean;
  description: string;
  responsibilities: string[];
  skills: string[];
  documents?: { label: string; href: string; meta?: string }[];
}

export const experienceEntries: ExperienceEntry[] = [
  {
    id: "vireon",
    period: "2026 — PRESENT",
    organisation: "Vireon Technologies",
    role: "PCB Designer & Associate CAD & Hardware Engineer",
    logo: "/images/logos/vireon.png",
    kind: "professional",
    active: true,
    description: "A current hardware engineering role spanning board design, mechanical CAD and prototype documentation.",
    responsibilities: [
      "Designing and laying out multi-layer PCBs for embedded and power electronics applications using KiCad.",
      "Creating and iterating on mechanical and electronic enclosure designs using Autodesk Fusion 360.",
      "Collaborating with the hardware team on component selection, design reviews and prototype bring-up.",
      "Producing manufacturing-ready Gerber files, BOMs and assembly documentation for fabrication handoff.",
    ],
    skills: ["PCB Design", "KiCad", "Fusion 360", "CAD Modelling", "Gerber Export", "DfM"],
  },
  {
    id: "ikeja-electric",
    period: "2026 — PRESENT",
    organisation: "Ikeja Electric Distribution Company",
    role: "Junior Electrical Engineering Intern",
    logo: "/images/logos/ikeja-electric.png",
    kind: "professional",
    websiteUrl: "https://www.ikejaelectric.com/",
    active: true,
    description: "Field-facing distribution engineering experience across substations, metering, documentation and fault response.",
    responsibilities: [
      "Performing quality assurance on meter installations and ensuring compliance with safety standards.",
      "Assisting senior engineers in fault analysis, network troubleshooting and power quality assessments across distribution substations.",
      "Conducting field tests, logging meter readings and maintaining technical documentation for grid operations.",
    ],
    skills: ["Power Systems", "Fault Analysis", "Field Testing", "Grid Operations", "Safety Standards"],
  },
  {
    id: "pau",
    period: "2023 — PRESENT",
    organisation: "Pan-Atlantic University",
    role: "B.Eng. Electrical and Electronics Engineering",
    logo: "/images/logos/pau.png",
    kind: "academic",
    websiteUrl: "https://pau.edu.ng/",
    active: true,
    description: "A 5-year Bachelor of Engineering programme in the School of Science and Technology.",
    responsibilities: [
      "Department of Electrical and Electronics Engineering.",
      "Coursework across circuit analysis, digital logic, microcontrollers, signals and systems, electromagnetics and control systems.",
      "Academic reports are available for the completed semesters shown below.",
    ],
    skills: ["Circuit Analysis", "Digital Logic", "Microcontrollers", "Signals & Systems", "Electromagnetics"],
    documents: [
      { label: "Official academic transcript", href: "/files/transcripts/official_transcript.pdf", meta: "PDF" },
    ],
  },
  {
    id: "mcss",
    period: "2017 — 2023",
    organisation: "Maryland Comprehensive Secondary School",
    role: "Science Student",
    logo: "/images/logos/mcss.png",
    kind: "education",
    websiteUrl: "https://mcssmaryland.org/",
    description: "Secondary education with a science focus and documented examination results.",
    responsibilities: [
      "Graduated with a 277 in the Unified Tertiary Matriculation Examination (UTME).",
      "Graduated with a distinction in the West African Senior School Certificate Examination (WASSCE / GCE).",
      "Gained admission into Pan-Atlantic University to study Electrical and Electronics Engineering.",
    ],
    skills: ["Grit", "Determination", "Perseverance", "Resilience", "Discipline"],
    documents: [
      { label: "JAMB UTME 2023 result slip", href: "/images/results/jamb_utme_2023.jpg", meta: "Image" },
      { label: "WASSCE private candidates 2023", href: "/images/results/gce_2023.jpg", meta: "Image" },
    ],
  },
  {
    id: "holly-garden",
    period: "2011 — 2017",
    organisation: "Holly Garden School",
    role: "Primary Education & Best Graduating Student",
    logo: "/images/logos/holly-garden.png",
    kind: "education",
    websiteUrl: "https://www.hollygardenschool.com/",
    description: "Foundational education and an early academic distinction.",
    responsibilities: [
      "Awarded Best Graduating Student of the Class of 2017.",
      "Completed Nursery through Primary 5 education with top academic honors.",
      "Passed National Common Entrance and competitive entrance exams into Wellspring College and MCSS.",
    ],
    skills: ["Academic Excellence", "Leadership", "Foundational Science & Math", "Curiosity"],
  },
];

export interface AchievementRecord {
  id: string;
  timeframe: string;
  title: string;
  issuer: string;
  description: string;
  icon: LucideIcon;
}

export const achievements: AchievementRecord[] = [
  { id: "robotics-lead", timeframe: "2025", title: "Robotics Project Lead", issuer: "Pan-Atlantic University", description: "Led a design team in the mechanical and electrical integration of a 3DOF robotic arm for industrial and educational purposes.", icon: Award },
  { id: "goal-scorer", timeframe: "2021 — 2022", title: "Highest Goal Scorer", issuer: "Helmbridge Football Club", description: "Highest goal scorer for two consecutive years. Scored 120+ goals across a short 5-year stay at Helmbridge.", icon: Trophy },
  { id: "school-pianist", timeframe: "2017 — 2023", title: "School Pianist (Part Time)", issuer: "Maryland Comprehensive", description: "Served as the part-time school pianist during my time at Maryland Comprehensive Secondary School.", icon: Music },
  { id: "geography-3rd", timeframe: "2023", title: "3rd Best in Geography", issuer: "Maryland Comprehensive", description: "Ranked 3rd best student in Geography studies across my entire secondary school.", icon: Globe2 },
  { id: "best-goalkeeper", timeframe: "2017 — 2023", title: "Best Goalkeeper", issuer: "Maryland Comprehensive", description: "Won 9 golden glove awards across 9 terms, recording the most clean sheets and saves in MCSS history.", icon: Shield },
  { id: "best-graduating", timeframe: "2017", title: "Best Graduating Student", issuer: "Primary School", description: "Awarded Best Graduating Student in my primary school set.", icon: GraduationCap },
  { id: "quiz-runnerup", timeframe: "2025", title: "Quiz Competition Runner-Up", issuer: "Pan-Atlantic University", description: "2nd place runner-up in the “A little about everything” quiz competition held at Pan-Atlantic University.", icon: Brain },
  { id: "100m-bronze", timeframe: "2021", title: "100m Race Bronze Medal", issuer: "Secondary School", description: "Won the bronze medal in the 100m sprint during secondary school.", icon: Medal },
  { id: "chess-medallist", timeframe: "2021 — 2023", title: "Chess Championship Medallist", issuer: "Secondary School", description: "Won Silver in the Junior Chess Championship and Gold in the Senior Chess Championship during interhouse competitions.", icon: Medal },
];

export interface CertificateRecord {
  id: string;
  title: string;
  issuer: string;
  year: string;
  status: "completed" | "in-progress";
  description: string;
  files: { label: string; filename: string }[];
  brand: "pau" | "autodesk" | "nvidia" | "udemy";
}

export const certifications: CertificateRecord[] = [
  {
    id: "CERT-IRP-2023-2025",
    title: "Industry Readiness Program (3-Year Consecutive Graduate)",
    issuer: "Pan-Atlantic University / Bridgia",
    year: "2023 — 2025",
    status: "completed",
    description: "Completed the Industry Readiness Program across three consecutive years. The programme focuses on workplace-ready competencies, technical excellence and industry leadership skills.",
    files: [
      { label: "2023 Certificate", filename: "2023 IRP Certificate.pdf" },
      { label: "2024 Certificate", filename: "2024 IRP Certificate.pdf" },
      { label: "2025 Certificate", filename: "2025 IRP Certificate.pdf" },
    ],
    brand: "pau",
  },
  { id: "CERT-FUSION-2024", title: "Autodesk Fusion 360 Certification", issuer: "Autodesk", year: "2024", status: "completed", description: "Certified in Autodesk Fusion 360, covering 3D mechanical design, CAD modelling, enclosure tolerancing and product simulation workflows.", files: [{ label: "2024 Certificate", filename: "Autodesk Fusion Certificate.pdf" }], brand: "autodesk" },
  { id: "CERT-NVIDIA-RAG", title: "NVIDIA RAG Certification", issuer: "NVIDIA", year: "2026", status: "completed", description: "NVIDIA credential covering retrieval-augmented generation, embedding pipelines, vector databases and LLM integration.", files: [{ label: "2026 Certificate", filename: "NVIDIA RAG Certification.pdf" }], brand: "nvidia" },
  { id: "CERT-NVIDIA-DL", title: "Fundamentals of Deep Learning", issuer: "NVIDIA", year: "2026", status: "completed", description: "NVIDIA credential covering neural network architecture, computer vision, natural language processing and GPU model optimization.", files: [{ label: "2026 Certificate", filename: "NVIDIA Deep Learning Certificate.pdf" }], brand: "nvidia" },
  { id: "CERT-UDEMY-PCB", title: "Crash Course Electronics and PCB Design", issuer: "Udemy · Andre LaMothe", year: "2026", status: "in-progress", description: "Coursework covering analog and digital electronics, schematic capture, component specification and multilayer PCB layout.", files: [], brand: "udemy" },
  { id: "CERT-UDEMY-MCU", title: "Mastering Microcontroller & Embedded Driver Development", issuer: "Udemy · FastBit Embedded Brain Academy", year: "2026", status: "in-progress", description: "Coursework in bare-metal firmware development for ARM Cortex-M microcontrollers and peripheral drivers in C.", files: [], brand: "udemy" },
];
