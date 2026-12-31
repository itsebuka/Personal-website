"use client";

import { Award, Trophy, Music, Globe, Shield, GraduationCap, Brain, CheckCircle2, Medal } from "lucide-react";
import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

interface Milestone {
  id: string;
  timeframe: string;
  title: string;
  issuer: string;
  description: string;
  category: "engineering" | "beyond";
  icon: LucideIcon;
}

const achievementsList: Milestone[] = [
  {
    id: "robotics-lead",
    timeframe: "2025",
    title: "Robotics Project Lead",
    issuer: "Pan-Atlantic University",
    description:
      "Led a design team in the mechanical and electrical integration of a 3DOF robotic arm for industrial and educational purposes.",
    category: "engineering",
    icon: Award,
  },
  {
    id: "quiz-runnerup",
    timeframe: "2025",
    title: "Quiz Competition Runner-Up",
    issuer: "Pan-Atlantic University",
    description:
      '2nd place runner-up in the "A little about everything" quiz competition held at Pan-Atlantic University.',
    category: "engineering",
    icon: Brain,
  },
  {
    id: "geography-3rd",
    timeframe: "2023",
    title: "3rd Best in Geography",
    issuer: "Maryland Comprehensive",
    description:
      "Ranked 3rd best student in Geography studies across my entire secondary school.",
    category: "engineering",
    icon: Globe,
  },
  {
    id: "best-graduating",
    timeframe: "2017",
    title: "Best Graduating Student",
    issuer: "Holly Garden School",
    description:
      "Awarded Best Graduating Student in my primary school set.",
    category: "engineering",
    icon: GraduationCap,
  },
  {
    id: "chess-medallist",
    timeframe: "2021 to 2023",
    title: "Chess Championship Medallist",
    issuer: "Maryland Comprehensive",
    description:
      "Won the Silver medal in the Junior Chess Championship and the Gold medal in the Senior Chess Championship during interhouse competitions.",
    category: "beyond",
    icon: Medal,
  },
  {
    id: "best-goalkeeper",
    timeframe: "2017 to 2023",
    title: "Best Goalkeeper",
    issuer: "Maryland Comprehensive",
    description:
      "Won a total of 9 golden glove awards across 9 terms. Recorded the most cleansheets and most saves ever made in MCSS history.",
    category: "beyond",
    icon: Shield,
  },
  {
    id: "goal-scorer",
    timeframe: "2021 to 2022",
    title: "Highest Goal Scorer",
    issuer: "Helmbridge Football Club",
    description:
      "Highest goal scorer for two consecutive years. Scored 120+ goals across a short 5-year stay at Helmbridge.",
    category: "beyond",
    icon: Trophy,
  },
  {
    id: "100m-bronze",
    timeframe: "2021",
    title: "100m Race Bronze Medal",
    issuer: "Maryland Comprehensive",
    description:
      "Won the bronze medal in the 100m sprint during secondary school.",
    category: "beyond",
    icon: Medal,
  },
  {
    id: "school-pianist",
    timeframe: "2017 to 2023",
    title: "School Pianist (Part Time)",
    issuer: "Maryland Comprehensive",
    description:
      "Served as the part-time school pianist during my time at Maryland Comprehensive Secondary School.",
    category: "beyond",
    icon: Music,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

function AchievementCard({ item }: { item: Milestone }) {
  const IconComp = item.icon;
  return (
    <motion.div
      variants={itemVariants}
      className="bg-[#111111] border border-[#222222] rounded-xl p-6 flex flex-col gap-5 hover:border-[#383838] transition-colors duration-200"
    >
      {/* Icon + Timeframe row */}
      <div className="flex items-center justify-between gap-3">
        <div className="w-11 h-11 rounded-xl border border-[#2a2a2a] bg-[#161616] flex items-center justify-center shrink-0">
          <IconComp className="w-5 h-5 text-white" />
        </div>
        <span className="font-mono text-xs text-zinc-400 border border-[#262626] bg-[#161616] px-2.5 py-0.5 rounded-full">
          {item.timeframe}
        </span>
      </div>

      {/* Title & Issuer */}
      <div>
        <h3 className="font-sans text-base sm:text-lg font-semibold text-white leading-snug">
          {item.title}
        </h3>
        <p className="font-sans text-xs text-zinc-500 mt-1">
          {item.issuer}
        </p>
      </div>

      {/* Description */}
      <p className="font-sans text-sm text-zinc-400 leading-relaxed flex-1">
        {item.description}
      </p>

      {/* Footer row */}
      <div className="flex items-center justify-between pt-4 border-t border-[#1e1e1e] mt-auto">
        <span className="font-sans text-[10px] text-zinc-500 uppercase tracking-widest">
          Record Verified
        </span>
        <span className="flex items-center gap-1.5 font-sans text-xs text-zinc-400">
          <CheckCircle2 className="w-3.5 h-3.5" />
          Verified
        </span>
      </div>
    </motion.div>
  );
}

export default function Achievements() {
  const engineering = achievementsList.filter((a) => a.category === "engineering");
  const beyond = achievementsList.filter((a) => a.category === "beyond");

  return (
    <section
      id="achievements"
      className="min-h-[calc(100vh-4rem)] md:min-h-[calc(100vh-5rem)] flex flex-col items-center justify-start px-6 sm:px-10 lg:px-12 py-10 sm:py-14 scroll-area"
    >
      <div className="w-full max-w-[1600px] mx-auto">

        {/* Section heading */}
        <div className="text-center mb-10 sm:mb-12">
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-white tracking-tight">
            Credentials &amp; Achievements
          </h2>
          <p className="font-sans text-sm sm:text-base text-zinc-400 mt-3 max-w-2xl mx-auto">
            Engineering leadership and academic honors first, followed by life outside the lab.
          </p>
        </div>

        {/* Engineering & Academic Honors */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-5">
            <h3 className="font-sans text-xs uppercase tracking-widest text-zinc-400 font-semibold">
              Engineering &amp; Academic
            </h3>
            <div className="flex-1 h-px bg-[#1f1f1f]" />
          </div>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6"
          >
            {engineering.map((item) => (
              <AchievementCard key={item.id} item={item} />
            ))}
          </motion.div>
        </div>

        {/* Beyond Engineering */}
        <div>
          <div className="flex items-center gap-3 mb-5">
            <h3 className="font-sans text-xs uppercase tracking-widest text-zinc-500 font-semibold">
              Beyond Engineering
            </h3>
            <div className="flex-1 h-px bg-[#1f1f1f]" />
          </div>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
          >
            {beyond.map((item) => (
              <AchievementCard key={item.id} item={item} />
            ))}
          </motion.div>
        </div>

      </div>
    </section>
  );
}
