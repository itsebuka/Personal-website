"use client";

import Link from "next/link";
import { Cpu, Radio, CircuitBoard, Globe, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

interface ProofLink {
  label: string;
  href: string;
}

interface Specialty {
  title: string;
  focus: string;
  description: string;
  tags: string[];
  proof: ProofLink[];
  icon: LucideIcon;
}

const specialties: Specialty[] = [
  {
    title: "Hardware Design & CAD",
    focus: "Mechanical & Enclosures",
    description:
      "Modeling custom hardware enclosures and mechanical components in Fusion 360, focusing on 3D enclosure tolerancing, component fitment, and thermal considerations.",
    tags: ["Fusion 360", "3D CAD Modeling", "Enclosure Tolerances", "Component Fitment", "Thermal Considerations"],
    proof: [
      { label: "Hardware Archive", href: "/projects/hardware-archive" },
      { label: "3DOF Robotic Arm", href: "/projects/robotic-arm" },
    ],
    icon: Cpu,
  },
  {
    title: "Embedded Systems",
    focus: "Firmware & Microcontrollers",
    description:
      "Developing low-latency sensor interfaces and firmware drivers for STM32 and ESP32 microcontrollers. Writing bare-metal C/C++ code, configuring hardware interrupts, timers, and peripheral communications (SPI, I2C, UART).",
    tags: ["STM32", "C / C++", "ESP32", "Bare Metal Firmware", "I2C / SPI / UART", "Sensor Interfaces"],
    proof: [
      { label: "3DOF Robotic Arm", href: "/projects/robotic-arm" },
      { label: "PCB Design Core", href: "/projects/pcb-design-core" },
    ],
    icon: CircuitBoard,
  },
  {
    title: "PCB Design & Prototyping",
    focus: "Schematics to Fabrication",
    description:
      "End-to-end PCB design in KiCad from schematic capture to manufacturable board layout, including analogue and digital routing rules, BOM optimization, and hardware component sourcing.",
    tags: ["KiCad", "Schematic Capture", "PCB Layout", "BOM Optimization & Sourcing", "Multilayer Routing"],
    proof: [
      { label: "PCB Design Core", href: "/projects/pcb-design-core" },
    ],
    icon: Radio,
  },
  {
    title: "Applied AI & Full-Stack",
    focus: "RAG, ML & Web Systems",
    description:
      "Building modern web applications using React, Next.js, and TypeScript, alongside Python ML and retrieval-augmented generation (RAG) systems designed for real-world deployment.",
    tags: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Python", "RAG Architecture", "AI Coding Agents", "Prompt Engineering"],
    proof: [
      { label: "Apollo Clinical AI", href: "/projects/apollo-clinical-ai" },
      { label: "Poseidon Grid Map", href: "/projects/poseidon-ikeja-grid-map" },
      { label: "Voltage Stability Model", href: "/projects/voltage-stability-model" },
    ],
    icon: Globe,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="min-h-[calc(100vh-4rem)] md:min-h-[calc(100vh-5rem)] flex flex-col items-center justify-start sm:justify-center px-6 sm:px-10 lg:px-12 py-10 sm:py-14 scroll-area"
    >
      <div className="w-full max-w-[1600px] mx-auto">
        {/* Section Heading & Introductory Essay */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-white tracking-tight">
            My Skills
          </h2>
          <p className="font-sans text-sm sm:text-base text-zinc-400 mt-3 leading-relaxed">
            As an Electrical &amp; Electronics Engineering undergraduate at Pan-Atlantic University, my academic coursework grounds me in core engineering principles. Beyond the classroom, I build across 3D CAD, embedded firmware, PCB layout, and applied AI software — backed by shipped projects below.
          </p>
        </div>

        {/* 4-Card 2x2 Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6"
        >
          {specialties.map((item) => {
            const IconComp = item.icon;
            return (
              <motion.div
                variants={itemVariants}
                key={item.title}
                className="bg-[#111111] border border-[#222222] rounded-xl p-6 sm:p-8 flex flex-col gap-5 hover:border-[#383838] transition-colors duration-200"
              >
                {/* Icon + Title Header */}
                <div className="flex items-center justify-between gap-4 border-b border-[#1f1f1f] pb-4">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-11 h-11 rounded-xl border border-[#2a2a2a] bg-[#161616] flex items-center justify-center shrink-0">
                      <IconComp className="w-5 h-5 text-white" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-sans text-lg font-semibold text-white leading-snug">
                        {item.title}
                      </h3>
                      <span className="font-sans text-xs text-zinc-500 block mt-0.5">
                        {item.focus}
                      </span>
                    </div>
                  </div>
                  <span className="font-mono text-[11px] text-zinc-500 shrink-0">
                    {item.tags.length} tools
                  </span>
                </div>

                {/* Description */}
                <p className="font-sans text-sm text-zinc-400 leading-relaxed flex-1">
                  {item.description}
                </p>

                {/* Skill tag badges */}
                <div className="flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-sans text-xs text-zinc-300 px-3 py-1 bg-[#181818] border border-[#282828] rounded-md hover:text-white hover:border-[#444444] transition-colors duration-150"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Related project proof links */}
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-4 border-t border-[#1e1e1e] mt-auto">
                  <span className="font-sans text-[10px] uppercase tracking-widest text-zinc-500">
                    Applied in
                  </span>
                  {item.proof.map((p) => (
                    <Link
                      key={p.href}
                      href={p.href}
                      className="inline-flex items-center gap-1 font-sans text-xs font-medium text-zinc-300 hover:text-white transition-colors"
                    >
                      {p.label}
                      <ArrowUpRight className="w-3 h-3 text-zinc-500" />
                    </Link>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
