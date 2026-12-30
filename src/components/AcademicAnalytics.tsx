"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  TrendingUp,
  Award,
  Layers,
  Cpu,
  Target,
  Activity,
  ChevronRight,
} from "lucide-react";
import {
  ACADEMIC_SEMESTERS,
  computeDomainStats,
  type CompetencyDomain,
} from "@/data/academics";

const GRADE_COLORS: Record<string, string> = {
  A: "text-emerald-300 bg-emerald-500/10 border-emerald-500/30",
  B: "text-sky-300 bg-sky-500/10 border-sky-500/30",
  C: "text-zinc-300 bg-zinc-500/10 border-zinc-500/30",
  D: "text-amber-300 bg-amber-500/10 border-amber-500/30",
  E: "text-orange-300 bg-orange-500/10 border-orange-500/30",
  F: "text-rose-300 bg-rose-500/10 border-rose-500/30",
};

const RADAR_SHORT_LABELS: Record<CompetencyDomain, string> = {
  "Practical Labs & SIWES": "Labs & SIWES",
  "Communications & Enterprise": "Comms & Ent.",
  "AI, Computing & Software": "AI & Software",
  "Thermofluids & Materials": "Thermo & Mat.",
  "Core Electrical & Electronics": "Core EEE",
  "Math, Physics & Modeling": "Math & Physics",
};

export default function AcademicAnalytics() {
  const [selectedSemIdx, setSelectedSemIdx] = useState<number>(
    ACADEMIC_SEMESTERS.length - 1
  );
  const [hoveredDomain, setHoveredDomain] = useState<CompetencyDomain | null>(null);

  const allCourses = useMemo(
    () => ACADEMIC_SEMESTERS.flatMap((s) => s.courses),
    []
  );
  const domainStats = useMemo(
    () => computeDomainStats(ACADEMIC_SEMESTERS),
    []
  );

  const latest = ACADEMIC_SEMESTERS[ACADEMIC_SEMESTERS.length - 1];
  const prev = ACADEMIC_SEMESTERS[ACADEMIC_SEMESTERS.length - 2];
  const gpaDelta = +(latest.gpa - prev.gpa).toFixed(2);
  const totalUnits = ACADEMIC_SEMESTERS.reduce((sum, s) => sum + s.units, 0);
  const totalCourses = allCourses.length;
  const aGrades = allCourses.filter((c) => c.grade === "A").length;
  const selectedSem = ACADEMIC_SEMESTERS[selectedSemIdx];

  const gradeCounts = useMemo(() => {
    const counts: Record<"A" | "B" | "C" | "D" | "E" | "F", number> = {
      A: 0,
      B: 0,
      C: 0,
      D: 0,
      E: 0,
      F: 0,
    };
    for (const c of allCourses) counts[c.grade] += 1;
    return counts;
  }, [allCourses]);

  // SVG Trajectory Chart geometry
  const chartW = 720;
  const chartH = 290;
  const padL = 46;
  const padR = 28;
  const padT = 24;
  const padB = 40;
  const plotW = chartW - padL - padR;
  const plotH = chartH - padT - padB;
  const minY = 1.5;
  const maxY = 5.0;

  const xFor = (i: number) =>
    padL + (i / (ACADEMIC_SEMESTERS.length - 1)) * plotW;
  const yFor = (val: number) =>
    padT + ((maxY - val) / (maxY - minY)) * plotH;

  const gpaPoints = ACADEMIC_SEMESTERS.map((s, i) => `${xFor(i)},${yFor(s.gpa)}`).join(" ");
  const cgpaPoints = ACADEMIC_SEMESTERS.map((s, i) => `${xFor(i)},${yFor(s.cgpa)}`).join(" ");
  const gpaArea = `${xFor(0)},${padT + plotH} ${gpaPoints} ${xFor(
    ACADEMIC_SEMESTERS.length - 1
  )},${padT + plotH}`;

  // SVG Hexagonal Radar geometry
  const radarSize = 360;
  const cx = radarSize / 2;
  const cy = radarSize / 2;
  const radius = 112;
  const orderedRadarDomains = useMemo(
    () =>
      [
        "Practical Labs & SIWES",
        "AI, Computing & Software",
        "Communications & Enterprise",
        "Thermofluids & Materials",
        "Core Electrical & Electronics",
        "Math, Physics & Modeling",
      ] as CompetencyDomain[],
    []
  );

  const radarStatMap = useMemo(() => {
    const map = new Map<CompetencyDomain, (typeof domainStats)[number]>();
    for (const d of domainStats) map.set(d.domain, d);
    return map;
  }, [domainStats]);

  const vertexPoint = (idx: number, pct: number) => {
    const angle = -Math.PI / 2 + (idx * 2 * Math.PI) / orderedRadarDomains.length;
    const r = (pct / 100) * radius;
    return {
      x: cx + r * Math.cos(angle),
      y: cy + r * Math.sin(angle),
      lx: cx + (radius + 32) * Math.cos(angle),
      ly: cy + (radius + 24) * Math.sin(angle),
    };
  };

  const radarPolygonPoints = orderedRadarDomains
    .map((dom, idx) => {
      const stat = radarStatMap.get(dom);
      const val = stat?.weightedAverage ?? 0;
      const pt = vertexPoint(idx, val);
      return `${pt.x},${pt.y}`;
    })
    .join(" ");

  return (
    <section className="min-h-[calc(100vh-4rem)] md:min-h-[calc(100vh-5rem)] px-6 py-10 sm:py-14 scroll-area">
      <div className="w-full max-w-7xl mx-auto flex flex-col gap-8">
        {/* Top Breadcrumb + Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#1f1f1f] pb-6">
          <div>
            <Link
              href="/experience"
              className="inline-flex items-center gap-1.5 font-sans text-xs text-zinc-400 hover:text-white transition-colors mb-3"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Professional Timeline
            </Link>
            <div className="flex items-center gap-2.5 mb-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-purple-300 bg-purple-500/10 border border-purple-500/25 px-2.5 py-0.5 rounded-full">
                <Activity className="w-3 h-3 text-purple-400" />
                Academic Telemetry · PAU BEng EEE
              </span>
            </div>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-tight">
              Academic Performance &amp; Competency Matrix
            </h1>
            <p className="font-sans text-sm sm:text-base text-zinc-400 mt-2 max-w-3xl">
              Quantitative breakdown across {ACADEMIC_SEMESTERS.length} verified semesters (100L–300L), {totalCourses} courses, and {totalUnits} credit units at Pan-Atlantic University.
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <a
              href="/files/transcripts/official_transcript.pdf"
              download
              className="bg-white text-black font-sans font-semibold text-xs py-2.5 px-4 rounded-lg hover:bg-zinc-200 transition-colors"
            >
              Download Redacted Transcript
            </a>
          </div>
        </div>

        {/* 4 KPI Telemetry Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          <div className="bg-[#111111] border border-[#222222] rounded-xl p-5 flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                Cumulative CGPA
              </span>
              <Target className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="font-mono text-2xl sm:text-3xl font-bold text-white">
                {latest.cgpa.toFixed(2)}
              </span>
              <span className="font-mono text-xs text-zinc-500">/ 5.00</span>
            </div>
            <span className="font-sans text-xs text-zinc-400">
              {(3.5 - latest.cgpa).toFixed(2)} pts to 2:1 (3.50) threshold
            </span>
          </div>

          <div className="bg-[#111111] border border-[#222222] rounded-xl p-5 flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                Latest GPA ({latest.shortLabel})
              </span>
              <TrendingUp className="w-4 h-4 text-purple-400" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="font-mono text-2xl sm:text-3xl font-bold text-white">
                {latest.gpa.toFixed(2)}
              </span>
              <span className="font-mono text-xs text-emerald-400">
                {gpaDelta >= 0 ? `+${gpaDelta.toFixed(2)}` : gpaDelta.toFixed(2)} vs prev
              </span>
            </div>
            <span className="font-sans text-xs text-zinc-400">
              {latest.totalPoints} grade pts across {latest.units} units
            </span>
          </div>

          <div className="bg-[#111111] border border-[#222222] rounded-xl p-5 flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                Distinctions (A)
              </span>
              <Award className="w-4 h-4 text-amber-400" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="font-mono text-2xl sm:text-3xl font-bold text-white">
                {aGrades}
              </span>
              <span className="font-mono text-xs text-zinc-500">
                / {totalCourses} courses
              </span>
            </div>
            <span className="font-sans text-xs text-zinc-400">
              {Math.round((aGrades / totalCourses) * 100)}% A-grade rate (5 in 300L S2)
            </span>
          </div>

          <div className="bg-[#111111] border border-[#222222] rounded-xl p-5 flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                Strongest Domain
              </span>
              <Cpu className="w-4 h-4 text-cyan-400" />
            </div>
            <div className="font-sans text-base sm:text-lg font-bold text-white leading-snug">
              {domainStats[0]?.domain}
            </div>
            <span className="font-mono text-xs text-cyan-300">
              {domainStats[0]?.weightedAverage}% weighted avg
            </span>
          </div>
        </div>

        {/* Main Charts Row: GPA Trajectory + Competency Radar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* GPA & CGPA Trajectory Chart */}
          <div className="lg:col-span-7 bg-[#111111] border border-[#222222] rounded-xl p-6 flex flex-col gap-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#1f1f1f] pb-4">
              <div>
                <h2 className="font-sans text-base sm:text-lg font-semibold text-white">
                  GPA &amp; CGPA Trajectory
                </h2>
                <p className="font-sans text-xs text-zinc-500 mt-0.5">
                  Click any semester node to inspect its full course breakdown below
                </p>
              </div>
              <div className="flex items-center gap-4 text-xs font-mono">
                <span className="inline-flex items-center gap-1.5 text-purple-300">
                  <span className="w-2.5 h-2.5 rounded-full bg-purple-400" />
                  Semester GPA
                </span>
                <span className="inline-flex items-center gap-1.5 text-emerald-300">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                  Cumulative CGPA
                </span>
              </div>
            </div>

            <div className="w-full overflow-x-auto">
              <svg
                viewBox={`0 0 ${chartW} ${chartH}`}
                className="w-full h-auto min-w-[520px]"
                role="img"
                aria-label="Semester GPA and Cumulative CGPA Chart"
              >
                <defs>
                  <linearGradient id="gpaFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#a855f7" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#a855f7" stopOpacity="0.0" />
                  </linearGradient>
                </defs>

                {/* Horizontal gridlines */}
                {[2.0, 2.5, 3.0, 3.5, 4.0, 4.5, 5.0].map((tick) => {
                  const y = yFor(tick);
                  const isTarget = tick === 3.5;
                  return (
                    <g key={tick}>
                      <line
                        x1={padL}
                        y1={y}
                        x2={chartW - padR}
                        y2={y}
                        stroke={isTarget ? "#34d399" : "#222222"}
                        strokeOpacity={isTarget ? 0.45 : 1}
                        strokeDasharray={isTarget ? "5 5" : undefined}
                        strokeWidth={1}
                      />
                      <text
                        x={padL - 10}
                        y={y + 4}
                        textAnchor="end"
                        fill={isTarget ? "#6ee7b7" : "#71717a"}
                        fontSize="11"
                        fontFamily="monospace"
                      >
                        {tick.toFixed(1)}
                      </text>
                    </g>
                  );
                })}

                {/* 2:1 Target Label */}
                <text
                  x={chartW - padR}
                  y={yFor(3.5) - 6}
                  textAnchor="end"
                  fill="#6ee7b7"
                  fontSize="10"
                  fontFamily="monospace"
                >
                  2:1 THRESHOLD (3.50)
                </text>

                {/* GPA Area */}
                <polygon points={gpaArea} fill="url(#gpaFill)" />

                {/* CGPA Line */}
                <polyline
                  fill="none"
                  stroke="#34d399"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points={cgpaPoints}
                />

                {/* GPA Line */}
                <polyline
                  fill="none"
                  stroke="#a855f7"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points={gpaPoints}
                />

                {/* Data Nodes */}
                {ACADEMIC_SEMESTERS.map((sem, idx) => {
                  const x = xFor(idx);
                  const yGpa = yFor(sem.gpa);
                  const yCgpa = yFor(sem.cgpa);
                  const isSelected = idx === selectedSemIdx;
                  return (
                    <g
                      key={sem.id}
                      className="cursor-pointer"
                      onClick={() => setSelectedSemIdx(idx)}
                    >
                      {/* Vertical highlight */}
                      {isSelected && (
                        <line
                          x1={x}
                          y1={padT}
                          x2={x}
                          y2={padT + plotH}
                          stroke="#ffffff"
                          strokeOpacity="0.15"
                          strokeDasharray="3 3"
                        />
                      )}

                      {/* CGPA dot */}
                      <circle
                        cx={x}
                        cy={yCgpa}
                        r={isSelected ? 5 : 4}
                        fill="#0a0a0a"
                        stroke="#34d399"
                        strokeWidth="2.2"
                      />

                      {/* GPA dot */}
                      <circle
                        cx={x}
                        cy={yGpa}
                        r={isSelected ? 7 : 5}
                        fill={isSelected ? "#ffffff" : "#0a0a0a"}
                        stroke="#a855f7"
                        strokeWidth="2.5"
                      />

                      {/* Value callout */}
                      <text
                        x={x}
                        y={yGpa - 12}
                        textAnchor="middle"
                        fill={isSelected ? "#ffffff" : "#d4d4d8"}
                        fontSize="11"
                        fontWeight={isSelected ? "700" : "500"}
                        fontFamily="monospace"
                      >
                        {sem.gpa.toFixed(2)}
                      </text>

                      {/* X-axis label */}
                      <text
                        x={x}
                        y={chartH - 12}
                        textAnchor="middle"
                        fill={isSelected ? "#ffffff" : "#71717a"}
                        fontSize="11"
                        fontWeight={isSelected ? "700" : "400"}
                        fontFamily="monospace"
                      >
                        {sem.shortLabel}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Hexagonal Competency Radar */}
          <div className="lg:col-span-5 bg-[#111111] border border-[#222222] rounded-xl p-6 flex flex-col gap-4">
            <div className="border-b border-[#1f1f1f] pb-4">
              <h2 className="font-sans text-base sm:text-lg font-semibold text-white">
                Engineering Competency Radar
              </h2>
              <p className="font-sans text-xs text-zinc-500 mt-0.5">
                Unit-weighted average across 6 academic domains
              </p>
            </div>

            <div className="flex-1 flex items-center justify-center">
              <svg
                viewBox={`0 0 ${radarSize} ${radarSize}`}
                className="w-full max-w-[330px] h-auto"
                role="img"
                aria-label="Engineering Competency Radar Chart"
              >
                {/* Concentric rings */}
                {[25, 50, 75, 100].map((ring) => {
                  const pts = orderedRadarDomains
                    .map((_, idx) => {
                      const pt = vertexPoint(idx, ring);
                      return `${pt.x},${pt.y}`;
                    })
                    .join(" ");
                  return (
                    <polygon
                      key={ring}
                      points={pts}
                      fill="none"
                      stroke="#222222"
                      strokeWidth="1"
                    />
                  );
                })}

                {/* Spokes */}
                {orderedRadarDomains.map((dom, idx) => {
                  const outer = vertexPoint(idx, 100);
                  const stat = radarStatMap.get(dom);
                  const isActive = hoveredDomain === dom;
                  return (
                    <g key={dom}>
                      <line
                        x1={cx}
                        y1={cy}
                        x2={outer.x}
                        y2={outer.y}
                        stroke="#262626"
                        strokeWidth="1"
                      />
                      <text
                        x={outer.lx}
                        y={outer.ly}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        fill={isActive ? "#ffffff" : "#a1a1aa"}
                        fontSize="10"
                        fontFamily="monospace"
                      >
                        {RADAR_SHORT_LABELS[dom]}
                      </text>
                      <text
                        x={outer.lx}
                        y={outer.ly + 12}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        fill={isActive ? "#c084fc" : "#71717a"}
                        fontSize="9.5"
                        fontFamily="monospace"
                      >
                        {stat?.weightedAverage ?? 0}%
                      </text>
                    </g>
                  );
                })}

                {/* Data Polygon */}
                <motion.polygon
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  points={radarPolygonPoints}
                  fill="rgba(168, 85, 247, 0.22)"
                  stroke="#a855f7"
                  strokeWidth="2.2"
                />

                {/* Vertex Dots */}
                {orderedRadarDomains.map((dom, idx) => {
                  const stat = radarStatMap.get(dom);
                  const pt = vertexPoint(idx, stat?.weightedAverage ?? 0);
                  return (
                    <circle
                      key={dom}
                      cx={pt.x}
                      cy={pt.y}
                      r={hoveredDomain === dom ? 5.5 : 4}
                      fill="#ffffff"
                      stroke="#a855f7"
                      strokeWidth="2"
                      onMouseEnter={() => setHoveredDomain(dom)}
                      onMouseLeave={() => setHoveredDomain(null)}
                      className="cursor-pointer"
                    />
                  );
                })}
              </svg>
            </div>
          </div>
        </div>

        {/* Competency Strengths Breakdown + Grade Distribution */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Domain Strengths List */}
          <div className="lg:col-span-8 bg-[#111111] border border-[#222222] rounded-xl p-6 flex flex-col gap-5">
            <div className="flex items-center justify-between border-b border-[#1f1f1f] pb-4">
              <div>
                <h2 className="font-sans text-base sm:text-lg font-semibold text-white">
                  Strengths &amp; Competency Breakdown
                </h2>
                <p className="font-sans text-xs text-zinc-500 mt-0.5">
                  Ranked by unit-weighted average score across your transcript
                </p>
              </div>
              <Layers className="w-4 h-4 text-zinc-500" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {domainStats.map((stat, i) => (
                <div
                  key={stat.domain}
                  onMouseEnter={() => setHoveredDomain(stat.domain)}
                  onMouseLeave={() => setHoveredDomain(null)}
                  className={`p-4 rounded-xl border transition-colors ${
                    hoveredDomain === stat.domain
                      ? "bg-[#161616] border-[#444444]"
                      : "bg-[#0d0d0d] border-[#222222]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-sans text-sm font-semibold text-white">
                      {i + 1}. {stat.domain}
                    </span>
                    <span className="font-mono text-sm font-bold text-purple-300">
                      {stat.weightedAverage}%
                    </span>
                  </div>

                  <div className="w-full h-1.5 bg-[#1a1a1a] rounded-full overflow-hidden mb-3">
                    <div
                      className="h-full bg-gradient-to-r from-purple-500 to-cyan-400 rounded-full"
                      style={{ width: `${stat.weightedAverage}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500">
                    <span>
                      {stat.courseCount} courses · {stat.totalUnits} units
                    </span>
                    <span className="text-emerald-400">
                      {stat.distinctions} A-grade{stat.distinctions === 1 ? "" : "s"}
                    </span>
                  </div>
                  <p className="font-sans text-xs text-zinc-400 mt-2 truncate">
                    Top: <span className="text-zinc-200">{stat.topCourse.code}</span> ({stat.topCourse.score}%)
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Grade Distribution */}
          <div className="lg:col-span-4 bg-[#111111] border border-[#222222] rounded-xl p-6 flex flex-col gap-5">
            <div className="border-b border-[#1f1f1f] pb-4">
              <h2 className="font-sans text-base sm:text-lg font-semibold text-white">
                Grade Distribution
              </h2>
              <p className="font-sans text-xs text-zinc-500 mt-0.5">
                Across all {totalCourses} completed courses
              </p>
            </div>

            <div className="flex flex-col gap-3 flex-1 justify-center">
              {(["A", "B", "C", "D", "E", "F"] as const).map((grade) => {
                const count = gradeCounts[grade];
                const pct = Math.round((count / totalCourses) * 100);
                return (
                  <div key={grade} className="flex items-center gap-3">
                    <span
                      className={`w-7 h-7 rounded-md border font-mono text-xs font-bold flex items-center justify-center shrink-0 ${GRADE_COLORS[grade]}`}
                    >
                      {grade}
                    </span>
                    <div className="flex-1 h-2 bg-[#1a1a1a] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-white/75 rounded-full"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <span className="font-mono text-xs text-zinc-400 w-16 text-right">
                      {count} ({pct}%)
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Interactive Semester Course Breakdown */}
        <div className="bg-[#111111] border border-[#222222] rounded-xl p-6 flex flex-col gap-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#1f1f1f] pb-4">
            <div>
              <h2 className="font-sans text-base sm:text-lg font-semibold text-white">
                Semester Course Telemetry
              </h2>
              <p className="font-sans text-xs text-zinc-500 mt-0.5">
                {selectedSem.session} · {selectedSem.level} {selectedSem.semester} — GPA {selectedSem.gpa.toFixed(2)} | CGPA {selectedSem.cgpa.toFixed(2)}
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {ACADEMIC_SEMESTERS.map((sem, idx) => (
                <button
                  key={sem.id}
                  onClick={() => setSelectedSemIdx(idx)}
                  className={`px-3 py-1.5 rounded-lg font-mono text-xs transition-colors cursor-pointer ${
                    idx === selectedSemIdx
                      ? "bg-white text-black font-semibold"
                      : "bg-[#181818] text-zinc-400 border border-[#262626] hover:text-white"
                  }`}
                >
                  {sem.shortLabel}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#1f1f1f] font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                  <th className="py-2.5 pr-4">Code</th>
                  <th className="py-2.5 pr-4">Course</th>
                  <th className="py-2.5 pr-4">Domain</th>
                  <th className="py-2.5 pr-4 text-right">Units</th>
                  <th className="py-2.5 pr-4 text-right">Score</th>
                  <th className="py-2.5 text-right">Grade</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1a1a1a] font-sans text-xs sm:text-sm">
                {selectedSem.courses.map((course) => (
                  <tr key={`${selectedSem.id}-${course.code}`} className="hover:bg-[#161616]/70">
                    <td className="py-3 pr-4 font-mono text-xs text-zinc-400 whitespace-nowrap">
                      {course.code}
                    </td>
                    <td className="py-3 pr-4 text-zinc-200 font-medium">
                      {course.title}
                    </td>
                    <td className="py-3 pr-4 text-xs text-zinc-500 whitespace-nowrap">
                      {course.domain}
                    </td>
                    <td className="py-3 pr-4 font-mono text-xs text-zinc-400 text-right">
                      {course.units}
                    </td>
                    <td className="py-3 pr-4 font-mono text-xs text-white text-right">
                      {course.score.toFixed(0)}%
                    </td>
                    <td className="py-3 text-right">
                      <span
                        className={`inline-flex items-center justify-center w-6 h-6 rounded border font-mono text-xs font-bold ${GRADE_COLORS[course.grade]}`}
                      >
                        {course.grade}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-[#1e1e1e] text-xs text-zinc-500">
            <span>
              Total: {selectedSem.courses.length} courses · {selectedSem.units} units · {selectedSem.totalPoints} points
            </span>
            <Link
              href="/experience"
              className="inline-flex items-center gap-1 text-zinc-300 hover:text-white transition-colors"
            >
              View original redacted reports
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
