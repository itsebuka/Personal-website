import Link from "next/link";
import { Shield, Cpu, Brain, ArrowUpRight, Compass } from "lucide-react";

export default function About() {
  return (
    <section
      id="about"
      className="min-h-[calc(100vh-4rem)] md:min-h-[calc(100vh-5rem)] flex flex-col items-center justify-start sm:justify-center px-6 sm:px-10 lg:px-12 py-10 sm:py-14 scroll-area"
    >
      <div className="w-full max-w-[1600px] mx-auto flex flex-col gap-6 sm:gap-8">
        {/* Section Heading */}
        <div className="text-center mb-2 sm:mb-4">
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-white tracking-tight">
            About Me
          </h2>
          <p className="font-sans text-sm sm:text-base text-zinc-400 mt-3 max-w-2xl mx-auto">
            Electrical &amp; Electronics Engineering undergraduate building hardware, power systems, and software.
          </p>
        </div>

        {/* Top Editorial Split: Narrative (8 cols) + Quick Dossier (4 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
          {/* Narrative Card */}
          <div className="lg:col-span-8 bg-[#111111]/90 backdrop-blur-sm border border-[#222222] rounded-xl p-7 sm:p-10 flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-4">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-purple-300 w-fit bg-purple-500/10 border border-purple-500/25 px-3 py-1 rounded-full">
                <Compass className="w-3.5 h-3.5 text-purple-400" />
                Engineering Dossier
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white leading-snug">
                Building from first principles, from bare metal schematics to sovereign industrial systems.
              </h3>
              <p className="font-sans text-sm sm:text-base text-zinc-300 leading-relaxed">
                I&apos;m Chukwuebuka (Ebuka) Eleogu, an Electrical &amp; Electronics Engineering student at Pan-Atlantic University in Lagos, Nigeria. Quiet by temperament and relentless in execution, I spend my time studying how complex physical, electrical, and geopolitical systems actually work under the hood.
              </p>
              <p className="font-sans text-sm sm:text-base text-zinc-400 leading-relaxed">
                My long-term mission is to build a multi-sector hardware, robotics, and defense engineering enterprise that strengthens industrial capability and technological sovereignty across Nigeria and Africa.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-5 border-t border-[#1e1e1e]">
              <Link
                href="/projects"
                className="inline-flex items-center gap-1.5 font-sans text-xs sm:text-sm font-semibold text-black bg-white px-4 py-2 rounded-lg hover:bg-zinc-200 transition-colors"
              >
                Explore Shipped Builds
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 font-sans text-xs sm:text-sm font-medium text-zinc-300 hover:text-white border border-[#2a2a2a] hover:border-[#444444] bg-[#161616] px-4 py-2 rounded-lg transition-colors"
              >
                Engineering Capabilities
                <ArrowUpRight className="w-4 h-4 text-zinc-500" />
              </Link>
            </div>
          </div>

          {/* Quick Dossier Telemetry */}
          <div className="lg:col-span-4 bg-[#111111]/90 backdrop-blur-sm border border-[#222222] rounded-xl p-6 sm:p-8 flex flex-col justify-between gap-4">
            <div className="border-b border-[#1f1f1f] pb-3.5">
              <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-500 block">
                Profile Snapshot
              </span>
              <h3 className="font-sans text-base font-semibold text-white mt-1">
                Current Coordinates
              </h3>
            </div>

            <div className="flex flex-col divide-y divide-[#1e1e1e] flex-1 justify-center">
              <div className="py-3 flex items-center justify-between gap-4">
                <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                  Location
                </span>
                <span className="font-sans text-sm font-semibold text-white text-right">
                  Lagos, Nigeria
                </span>
              </div>
              <div className="py-3 flex items-center justify-between gap-4">
                <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                  Degree
                </span>
                <span className="font-sans text-sm font-semibold text-white text-right">
                  BEng Elect/Elect (PAU)
                </span>
              </div>
              <div className="py-3 flex items-center justify-between gap-4">
                <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                  Active Roles
                </span>
                <span className="font-sans text-sm font-semibold text-white text-right">
                  Vireon · Ikeja Electric
                </span>
              </div>
              <div className="py-3 flex items-center justify-between gap-4">
                <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                  Focus
                </span>
                <span className="font-sans text-sm font-semibold text-white text-right">
                  PCB · Embedded · Software
                </span>
              </div>
              <div className="py-3 flex items-center justify-between gap-4">
                <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                  Status
                </span>
                <span className="inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-emerald-400 text-right">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Head-down, Building
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Core Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {/* Pillar 1 */}
          <div className="bg-[#111111]/90 backdrop-blur-sm border border-[#222222] rounded-xl p-6 sm:p-7 flex flex-col gap-4 hover:border-[#383838] transition-colors duration-200">
            <div className="flex items-center gap-3.5 border-b border-[#1f1f1f] pb-4">
              <div className="w-11 h-11 rounded-xl border border-[#2a2a2a] bg-[#161616] flex items-center justify-center shrink-0">
                <Cpu className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-sans text-base font-semibold text-white">
                  First-Principles Engineering
                </h3>
                <span className="font-sans text-xs text-zinc-500 block mt-0.5">
                  Physics Before Fabrication
                </span>
              </div>
            </div>
            <p className="font-sans text-sm text-zinc-400 leading-relaxed">
              Before laying out a board or writing bare-metal firmware, I focus on understanding the underlying circuit behavior, tolerances, thermal limits, and failure modes.
            </p>
          </div>

          {/* Pillar 2 */}
          <div className="bg-[#111111]/90 backdrop-blur-sm border border-[#222222] rounded-xl p-6 sm:p-7 flex flex-col gap-4 hover:border-[#383838] transition-colors duration-200">
            <div className="flex items-center gap-3.5 border-b border-[#1f1f1f] pb-4">
              <div className="w-11 h-11 rounded-xl border border-[#2a2a2a] bg-[#161616] flex items-center justify-center shrink-0">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-sans text-base font-semibold text-white">
                  Industrial &amp; Sovereign Vision
                </h3>
                <span className="font-sans text-xs text-zinc-500 block mt-0.5">
                  Infrastructure &amp; Defense Tech
                </span>
              </div>
            </div>
            <p className="font-sans text-sm text-zinc-400 leading-relaxed">
              Driven to build real domestic hardware capacity spanning power distribution telemetry, autonomous robotics, and ruggedized electronics designed for local realities.
            </p>
          </div>

          {/* Pillar 3 */}
          <div className="bg-[#111111]/90 backdrop-blur-sm border border-[#222222] rounded-xl p-6 sm:p-7 flex flex-col gap-4 hover:border-[#383838] transition-colors duration-200">
            <div className="flex items-center gap-3.5 border-b border-[#1f1f1f] pb-4">
              <div className="w-11 h-11 rounded-xl border border-[#2a2a2a] bg-[#161616] flex items-center justify-center shrink-0">
                <Brain className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-sans text-base font-semibold text-white">
                  Cross-Stack Execution
                </h3>
                <span className="font-sans text-xs text-zinc-500 block mt-0.5">
                  Hardware Meets Software
                </span>
              </div>
            </div>
            <p className="font-sans text-sm text-zinc-400 leading-relaxed mb-1">
              Combining KiCad PCB design, Fusion 360 CAD, and STM32/ESP32 firmware with Python ML, offline RAG, and real-time GIS dashboards.
            </p>
            <div className="flex flex-wrap gap-1.5 mt-auto pt-3 border-t border-[#1e1e1e]">
              {["KiCad", "Fusion 360", "STM32 / ESP32", "Python / RAG"].map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-[11px] text-zinc-300 px-2.5 py-1 bg-[#181818] border border-[#282828] rounded-md"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
