import {
  Shield,
  Cpu,
  Brain,
} from "lucide-react";

export default function About() {
  return (
    <section
      id="about"
      className="min-h-[calc(100vh-4rem)] md:min-h-[calc(100vh-5rem)] flex flex-col items-center justify-start sm:justify-center px-6 sm:px-10 lg:px-12 py-10 sm:py-14 scroll-area"
    >
      <div className="w-full max-w-[1600px] mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-10 sm:mb-12">
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-white tracking-tight">
            About Me
          </h2>
          <p className="font-sans text-sm sm:text-base text-zinc-400 mt-3 max-w-2xl mx-auto">
            Personal Dossier, Industrial Vision &amp; Engineering Blueprint
          </p>
        </div>

        <div className="flex flex-col gap-6">
          {/* Editorial Quote / Directive Statement */}
          <div className="bg-[#111111] border border-[#222222] rounded-xl px-7 py-8 sm:px-12 sm:py-10 text-center relative overflow-hidden">
            <span
              aria-hidden="true"
              className="font-serif text-5xl sm:text-6xl leading-none text-zinc-700/60 select-none block mb-1"
            >
              &ldquo;
            </span>
            <p className="font-serif text-lg sm:text-xl md:text-2xl text-zinc-200 leading-relaxed italic max-w-4xl mx-auto">
              I have dedicated my life to attaining significant political, economic, and social leverage to pioneer industrial development, sovereign defense capabilities, and lasting prosperity in Nigeria.
            </p>
          </div>

          {/* 3 Main Pillars Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {/* Card 1: Identity & Mindset */}
            <div className="bg-[#111111] border border-[#222222] rounded-xl p-6 sm:p-7 flex flex-col gap-5 hover:border-[#383838] transition-colors duration-200">
              <div className="flex items-center gap-3.5 border-b border-[#1f1f1f] pb-4">
                <div className="w-11 h-11 rounded-xl border border-[#2a2a2a] bg-[#161616] flex items-center justify-center shrink-0">
                  <Brain className="w-5 h-5 text-white" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-sans text-base font-semibold text-white leading-snug">
                    Who I Am &amp; Mindset
                  </h3>
                  <span className="font-sans text-xs text-zinc-500 block mt-0.5">
                    Lagos, Nigeria
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-4 flex-1">
                <p className="font-sans text-sm text-zinc-300 leading-relaxed">
                  Introverted and quiet by nature, I am highly ambitious and driven by an unshakeable sense of purpose.
                </p>

                <p className="font-sans text-sm text-zinc-400 leading-relaxed pt-4 border-t border-[#1e1e1e] mt-auto">
                  In my free time, I analyze complex ideas, historical precedents, foreign policies, and systemic incentives to understand how the world operates.
                </p>
              </div>
            </div>

            {/* Card 2: Industrial Vision */}
            <div className="bg-[#111111] border border-[#222222] rounded-xl p-6 sm:p-7 flex flex-col gap-5 hover:border-[#383838] transition-colors duration-200">
              <div className="flex items-center gap-3.5 border-b border-[#1f1f1f] pb-4">
                <div className="w-11 h-11 rounded-xl border border-[#2a2a2a] bg-[#161616] flex items-center justify-center shrink-0">
                  <Shield className="w-5 h-5 text-white" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-sans text-base font-semibold text-white leading-snug">
                    Industrial Vision
                  </h3>
                  <span className="font-sans text-xs text-zinc-500 block mt-0.5">
                    Multi-Sector Directive
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-4 flex-1">
                <p className="font-sans text-sm text-zinc-300 leading-relaxed">
                  Aiming to pioneer a multi-sector industrial conglomerate spanning defense hardware, robotics invention, and advanced electronics.
                </p>

                <p className="font-sans text-sm text-zinc-400 leading-relaxed pt-4 border-t border-[#1e1e1e] mt-auto">
                  Aspiring to build a polymath industrial engine that drives African continental sovereignty and economic power.
                </p>
              </div>
            </div>

            {/* Card 3: Engineering Methodology */}
            <div className="bg-[#111111] border border-[#222222] rounded-xl p-6 sm:p-7 flex flex-col gap-5 hover:border-[#383838] transition-colors duration-200">
              <div className="flex items-center gap-3.5 border-b border-[#1f1f1f] pb-4">
                <div className="w-11 h-11 rounded-xl border border-[#2a2a2a] bg-[#161616] flex items-center justify-center shrink-0">
                  <Cpu className="w-5 h-5 text-white" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-sans text-base font-semibold text-white leading-snug">
                    Engineering Focus
                  </h3>
                  <span className="font-sans text-xs text-zinc-500 block mt-0.5">
                    First-Principles Execution
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-4 flex-1">
                <p className="font-sans text-sm text-zinc-300 leading-relaxed">
                  Driven by a principle-first habit: I seek deep, foundational comprehension of physics and mechanics before physical execution.
                </p>

                <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-[#1e1e1e]">
                  {[
                    "Robotics",
                    "Defense Systems",
                    "Electrical & Electronics",
                    "Hardware Prototyping",
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="font-sans text-xs text-zinc-300 px-3 py-1 bg-[#181818] border border-[#282828] rounded-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Clean 4-Column Status Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 bg-[#111111] border border-[#222222] rounded-xl overflow-hidden divide-y md:divide-y-0 md:divide-x divide-[#1f1f1f]">
            <div className="p-5 sm:p-6">
              <span className="font-sans text-[10px] uppercase tracking-widest text-zinc-500 block">
                Current Location
              </span>
              <span className="font-sans text-sm sm:text-base font-semibold text-white mt-1.5 block">
                Lagos, Nigeria
              </span>
            </div>
            <div className="p-5 sm:p-6">
              <span className="font-sans text-[10px] uppercase tracking-widest text-zinc-500 block">
                Academic Degree
              </span>
              <span className="font-sans text-sm sm:text-base font-semibold text-white mt-1.5 block">
                BEng Elect/Elect (PAU)
              </span>
            </div>
            <div className="p-5 sm:p-6">
              <span className="font-sans text-[10px] uppercase tracking-widest text-zinc-500 block">
                Core Specialization
              </span>
              <span className="font-sans text-sm sm:text-base font-semibold text-white mt-1.5 block">
                Defense &amp; Robotics
              </span>
            </div>
            <div className="p-5 sm:p-6">
              <span className="font-sans text-[10px] uppercase tracking-widest text-zinc-500 block">
                Operating Status
              </span>
              <span className="font-sans text-sm sm:text-base font-semibold text-white mt-1.5 block">
                Head-down, Working
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
