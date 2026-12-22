"use client";

import { Cpu, Radio, CircuitBoard, Globe } from "lucide-react";
import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

interface Specialty {
  title: string;
  competence: number;
  description: string;
  tags: string[];
  icon: LucideIcon;
}

const specialties: Specialty[] = [
  {
    title: "Hardware Design & CAD",
    competence: 65,
    description:
      "Modeling custom hardware enclosures and mechanical components in Fusion 360, focusing on 3D enclosure tolerancing, component fitment, and thermal considerations.",
    tags: ["Fusion 360", "3D CAD Modeling", "Enclosure Tolerances", "Component Fitment", "Thermal Considerations"],
    icon: Cpu,
  },
  {
    title: "Embedded Systems",
    competence: 55,
    description:
      "Developing low-latency sensor interfaces and firmware drivers for STM32 and ESP32 microcontrollers. Writing bare-metal C/C++ code, configuring hardware interrupts, timers, and peripheral communications (SPI, I2C, UART).",
    tags: ["STM32", "C / C++", "ESP32", "Bare Metal Firmware", "I2C / SPI / UART", "Sensor Interfaces"],
    icon: CircuitBoard,
  },
  {
    title: "PCB Design & Prototyping",
    competence: 70,
    description:
      "End-to-end PCB design in KiCad from schematic capture to manufacturable board layout, including analogue and digital routing rules, BOM optimization, and hardware component sourcing.",
    tags: ["KiCad", "Schematic Capture", "PCB Layout", "BOM Optimization & Sourcing", "Multilayer Routing"],
    icon: Radio,
  },
  {
    title: "Agentic AI Coding",
    competence: 85,
    description:
      "Building modern web applications using React, Next.js, and TypeScript, supercharged by AI coding agents. I utilize agentic developer workflows to accelerate UI engineering, automate component architecture, and streamline full-stack web builds.",
    tags: ["React", "Next.js", "TypeScript", "Tailwind CSS", "AI Coding Agents", "Agentic Workflows", "Prompt Engineering", "HTML & CSS"],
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
      className="min-h-[calc(100vh-4rem)] md:min-h-[calc(100vh-5rem)] flex flex-col items-center justify-start sm:justify-center px-6 py-10 sm:py-14 scroll-area"
    >
      <div className="w-full max-w-7xl mx-auto">
        {/* Section Heading & Introductory Essay */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-white tracking-tight">
            My Skills
          </h2>
          <p className="font-sans text-sm sm:text-base text-zinc-400 mt-3 leading-relaxed">
            As an Electrical &amp; Electronics Engineering undergraduate at Pan-Atlantic University, my academic coursework provides a strong foundation in core engineering principles. Beyond the classroom, I have developed practical hands-on technical skills across 3D CAD modeling, embedded firmware development, PCB layout, and agentic AI software engineering.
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
                    <h3 className="font-sans text-lg font-semibold text-white leading-snug">
                      {item.title}
                    </h3>
                  </div>
                  <span className="font-mono text-sm font-semibold text-purple-300 shrink-0">
                    {item.competence}%
                  </span>
                </div>

                {/* Competence Progress Bar */}
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between text-[10px] uppercase tracking-widest">
                    <span className="font-sans text-zinc-500 font-medium">Proficiency</span>
                    <span className="font-sans text-zinc-500">{item.tags.length} capabilities</span>
                  </div>
                  <div className="w-full h-1.5 bg-[#1a1a1a] border border-[#262626] rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${item.competence}%` }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                      className="h-full bg-gradient-to-r from-purple-500 to-indigo-400 rounded-full"
                    />
                  </div>
                </div>

                {/* Description */}
                <p className="font-sans text-sm text-zinc-400 leading-relaxed flex-1">
                  {item.description}
                </p>

                {/* Skill tag badges */}
                <div className="flex flex-wrap gap-2 pt-4 border-t border-[#1e1e1e] mt-auto">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-sans text-xs text-zinc-300 px-3 py-1 bg-[#181818] border border-[#282828] rounded-md hover:text-white hover:border-[#444444] transition-colors duration-150"
                    >
                      {tag}
                    </span>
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
