"use client";

import { useState } from "react";
import { Download, ExternalLink, X, FileText, Layers, Clock, Sparkles, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface CertificateFile {
  year: string;
  filename: string;
}

interface Certificate {
  id: string;
  title: string;
  issuer: string;
  year: string;
  status: "completed" | "in-progress" | "coming-soon";
  files: CertificateFile[];
  verifyUrl?: string;
  description: string;
  extendedOverview: string[];
  highlights: string[];
  skills: string[];
  brand: "pau" | "autodesk" | "nvidia" | "udemy";
}

function BridgiaLogo({ className = "w-16 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 140 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <text x="2" y="29" fill="#0066FF" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="800" fontSize="27" letterSpacing="-0.8">
        Bridgia
      </text>
      <rect x="108" y="10" width="5.5" height="22" rx="2.75" fill="#0066FF" />
      <rect x="117" y="10" width="5.5" height="22" rx="2.75" fill="#FFC107" />
      <rect x="126" y="10" width="5.5" height="22" rx="2.75" fill="#28A745" />
    </svg>
  );
}

function AutodeskLogo({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="15" y="25" width="80" height="70" rx="8" fill="#682A09" />
      <path d="M5 20 L25 5 L90 5 L90 68 L25 68 L5 72 Z" fill="#FF8D36" />
      <rect x="18" y="5" width="72" height="63" rx="4" fill="#FF6600" />
      <path d="M44 16 H66 V24 H53 V31 H63 V38 H53 V52 H44 Z" fill="#FFFFFF" />
      <text x="56" y="86" textAnchor="middle" fill="#FFFFFF" fontFamily="system-ui, sans-serif" fontWeight="800" fontSize="21">360</text>
    </svg>
  );
}

function NvidiaLogo({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12.0003 3C7.02975 3 3.00029 7.02946 3.00029 12C3.00029 16.9705 7.02975 21 12.0003 21C16.9708 21 21.0003 16.9705 21.0003 12C21.0003 7.02946 16.9708 3 12.0003 3ZM9.85197 16.2755C7.7558 15.6888 6.27137 13.7915 6.27137 11.5303C6.27137 8.87786 8.42398 6.72525 11.0764 6.72525C13.2084 6.72525 15.0211 8.11899 15.6599 10.0435C14.7397 9.54924 13.6841 9.27092 12.5645 9.27092C10.2227 9.27092 8.32439 11.1692 8.32439 13.5111C8.32439 14.6186 8.74955 15.6269 9.44474 16.3807L9.85197 16.2755Z" />
    </svg>
  );
}

function UdemyLogo({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2L1 8l11 6 9-4.91V17h2V8L12 2zm0 8.47L4.23 7 12 2.77 19.77 7 12 10.47zM3 10.75v5.75L12 22l9-5.5v-5.75l-9 4.91-9-4.91z" />
    </svg>
  );
}

const certificates: Certificate[] = [
  {
    id: "CERT-IRP-2023-2025",
    title: "Industry Readiness Program (3-Year Consecutive Graduate)",
    issuer: "Pan-Atlantic University / Bridgia",
    year: "2023 to 2025",
    status: "completed",
    files: [
      { year: "2023 Certificate", filename: "2023 IRP Certificate.pdf" },
      { year: "2024 Certificate", filename: "2024 IRP Certificate.pdf" },
      { year: "2025 Certificate", filename: "2025 IRP Certificate.pdf" },
    ],
    brand: "pau",
    description:
      "Successfully completed the Industry Readiness Program across three consecutive years (2023, 2024, and 2025). A structured professional development programme equipping students with workplace-ready competencies, technical excellence, and industry leadership skills.",
    extendedOverview: [
      "The Pan-Atlantic University / Bridgia Industry Readiness Program is a multi-year professional acceleration track designed to bridge the gap between university engineering theory and real-world industry execution.",
      "Completing all three consecutive cohorts (2023 to 2025) trained me to operate effectively in structured engineering environments, communicate technical decisions clearly to stakeholders, and execute projects with professional discipline.",
    ],
    highlights: [
      "Three consecutive annual completions from 100L through 300L (2023, 2024, and 2025)",
      "Structured training in engineering professionalism, teamwork, and workplace communication",
      "Problem-solving workshops focused on real-world Nigerian and global industry standards",
    ],
    skills: [
      "Technical Communication",
      "Engineering Leadership",
      "Cross-Functional Teamwork",
      "Workplace Readiness",
      "Professional Ethics",
      "Project Execution",
    ],
  },
  {
    id: "CERT-FUSION-2024",
    title: "Autodesk Fusion 360 Certification",
    issuer: "Autodesk",
    year: "2024",
    status: "completed",
    files: [{ year: "2024 Certificate", filename: "Autodesk Fusion Certificate.pdf" }],
    brand: "autodesk",
    description:
      "Certified in Autodesk Fusion 360, covering 3D mechanical design, CAD modelling, enclosure tolerancing, and product simulation workflows.",
    extendedOverview: [
      "This Autodesk certification validates practical proficiency in parametric 3D mechanical design and manufacturing-ready CAD modeling using Fusion 360.",
      "I apply these workflows directly to design custom hardware enclosures, mounting brackets, and multi-part mechanical assemblies with realistic clearances, tolerances, and STL/STEP export pipelines for 3D printing and fabrication.",
    ],
    highlights: [
      "Parametric sketching, solid/surface modeling, and multi-body mechanical assemblies",
      "Enclosure design with real-world PCB fitment clearances and manufacturing tolerances",
      "Preparing fabrication exports (.stl, .step, .f3d) for rapid prototyping and 3D printing",
    ],
    skills: [
      "Autodesk Fusion 360",
      "Parametric 3D CAD",
      "Enclosure Design",
      "Geometric Tolerancing",
      "Mechanical Assemblies",
      "STL / STEP Export",
    ],
  },
  {
    id: "CERT-NVIDIA-RAG",
    title: "NVIDIA RAG Certification",
    issuer: "NVIDIA",
    year: "2026",
    status: "completed",
    files: [{ year: "2026 Certificate", filename: "NVIDIA RAG Certification.pdf" }],
    brand: "nvidia",
    description:
      "Certified by NVIDIA in Retrieval-Augmented Generation (RAG), covering embedding pipelines, vector databases, and production-grade LLM integration.",
    extendedOverview: [
      "NVIDIA's Retrieval-Augmented Generation (RAG) certification focuses on building accurate, grounded AI systems that retrieve verified domain documents instead of hallucinating answers.",
      "These exact architectural patterns power Apollo, my clinical AI decision support assistant, combining document chunking, dense embeddings, semantic retrieval, and citation tracking under strict memory constraints.",
    ],
    highlights: [
      "Document ingestion, chunking strategies, and dense vector embedding pipelines",
      "Semantic retrieval, vector indexing, and relevance re-ranking for higher answer precision",
      "Connecting external knowledge bases to LLMs with grounded source attribution",
    ],
    skills: [
      "Retrieval-Augmented Generation",
      "Vector Databases",
      "Semantic Search",
      "Embedding Pipelines",
      "LLM Orchestration",
      "Citation Grounding",
    ],
  },
  {
    id: "CERT-NVIDIA-DL",
    title: "Fundamentals of Deep Learning",
    issuer: "NVIDIA",
    year: "2026",
    status: "completed",
    files: [{ year: "2026 Certificate", filename: "NVIDIA Deep Learning Certificate.pdf" }],
    brand: "nvidia",
    description:
      "Certified by NVIDIA in Fundamentals of Deep Learning (Certification ID: fGlm5MqzSgmxBBPSECveLw). Covered neural network architecture design, Computer Vision, Natural Language Processing, and GPU model optimization.",
    extendedOverview: [
      "Issued by the NVIDIA Deep Learning Institute, this credential covers the end-to-end mechanics of designing, training, evaluating, and optimizing deep neural networks on GPU hardware.",
      "It strengthened my mathematical and practical foundation across convolutional architectures for vision, sequence/transformer models for language, and transfer learning techniques for real-world datasets.",
    ],
    highlights: [
      "Training neural networks from scratch, backpropagation, regularization, and tuning",
      "Convolutional Neural Networks (CNNs) and data augmentation for Computer Vision",
      "Transfer learning with pre-trained models and GPU-accelerated training workflows",
    ],
    skills: [
      "Deep Learning",
      "Neural Networks",
      "Computer Vision (CNNs)",
      "Natural Language Processing",
      "Transfer Learning",
      "GPU Optimization",
    ],
  },
  {
    id: "CERT-UDEMY-PCB",
    title: "Crash Course Electronics and PCB Design",
    issuer: "Udemy · Andre LaMothe",
    year: "Dec 2026",
    status: "completed",
    files: [
      {
        year: "Dec 2026 Certificate (112 hrs)",
        filename: "Udemy Crash Course Electronics and PCB Design.pdf",
      },
    ],
    verifyUrl: "https://ude.my/UC-38a32f87-229a-4eed-bada-8e920ca14c94",
    brand: "udemy",
    description:
      "Completed 112-hour comprehensive engineering coursework covering analog and digital electronics, schematic capture, component specification, and multilayer PCB layout (Certificate ID: UC-38a32f87-229a-4eed-bada-8e920ca14c94).",
    extendedOverview: [
      "An intensive 112-hour practical electronics and hardware engineering course taught by Andre LaMothe, walking from fundamental physics and circuit theory all the way to designing, fabricating, and bringing up real printed circuit boards.",
      "It directly reinforced my KiCad PCB Design Core builds, covering power supply regulation, passive and active component selection, schematic capture, differential and ground plane routing rules, and DFM/Gerber handoff.",
    ],
    highlights: [
      "112 hours of hands-on analog, digital, transistor, op-amp, and power electronics design",
      "End-to-end schematic capture, custom footprint creation, and multilayer PCB layout",
      "Design Rule Checks (DRC), BOM optimization, Gerber generation, and board bring-up",
    ],
    skills: [
      "Analog & Digital Electronics",
      "PCB Layout & Routing",
      "Schematic Capture",
      "Power Supply Design",
      "Component Specification",
      "Gerber / DFM Handoff",
    ],
  },
  {
    id: "CERT-UDEMY-MCU",
    title: "Mastering Microcontroller & Embedded Driver Development",
    issuer: "Udemy · FastBit Embedded Brain Academy",
    year: "2026",
    status: "in-progress",
    files: [],
    brand: "udemy",
    description:
      "In-depth bare-metal firmware development for ARM Cortex-M microcontrollers. Writing peripheral drivers (GPIO, I2C, SPI, USART, NVIC, Timers) from scratch in C.",
    extendedOverview: [
      "A deep-dive bare-metal embedded systems course focused on ARM Cortex-M (STM32) microcontroller architecture, memory maps, bus matrices, and register-level peripheral programming without relying on high-level HAL abstractions.",
      "Currently completing driver implementations from scratch in Embedded C, configuring clocks, interrupts, and serial communication protocols directly via microcontroller reference manuals.",
    ],
    highlights: [
      "ARM Cortex-M architecture, vector tables, NVIC interrupt priorities, and clock trees",
      "Writing register-level C drivers from scratch for GPIO, SPI, I2C, and USART",
      "Hardware debugging using datasheets, reference manuals, and logic analyzers",
    ],
    skills: [
      "Embedded C",
      "ARM Cortex-M / STM32",
      "Bare-Metal Drivers",
      "GPIO / SPI / I2C / USART",
      "NVIC & Interrupts",
      "Register-Level Programming",
    ],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function Certifications() {
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);

  const renderLogo = (brand: Certificate["brand"]) => {
    switch (brand) {
      case "autodesk":
        return <AutodeskLogo className="w-6 h-6" />;
      case "nvidia":
        return <NvidiaLogo className="w-6 h-6 text-[#76b900]" />;
      case "udemy":
        return <UdemyLogo className="w-6 h-6" />;
      case "pau":
      default:
        return <BridgiaLogo className="w-16 h-6" />;
    }
  };

  return (
    <section
      id="certifications"
      className="min-h-[calc(100vh-4rem)] md:min-h-[calc(100vh-5rem)] flex flex-col items-center justify-start sm:justify-center px-6 sm:px-10 lg:px-12 py-10 sm:py-14 scroll-area"
    >
      <div className="w-full max-w-[1600px] mx-auto">
        {/* Section heading */}
        <div className="text-center mb-10 sm:mb-12">
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-white tracking-tight">
            Certifications
          </h2>
          <p className="font-sans text-sm sm:text-base text-zinc-400 mt-3 max-w-2xl mx-auto">
            Verified credentials and professional qualifications.
          </p>
        </div>

        {/* 3-Column Card Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
        >
          {certificates.map((cert) => (
            <motion.div
              key={cert.id}
              variants={itemVariants}
              onClick={() => setSelectedCert(cert)}
              className="bg-[#111111] border border-[#222222] rounded-xl p-6 sm:p-7 flex flex-col gap-5 hover:border-[#444444] transition-colors duration-200 cursor-pointer group hover:bg-[#141414]"
            >
              {/* Card top row: Brand Logo + Status badge */}
              <div className="flex items-center justify-between gap-3">
                <div className="h-12 px-3 border border-[#2a2a2a] rounded-xl bg-[#161616] group-hover:border-[#444444] transition-colors flex items-center justify-center shrink-0">
                  {renderLogo(cert.brand)}
                </div>

                {cert.status === "coming-soon" ? (
                  <span className="font-sans text-[10px] uppercase tracking-wider bg-purple-500/10 border border-purple-500/25 text-purple-300 px-2.5 py-0.5 rounded-full flex items-center gap-1.5 shrink-0">
                    <Sparkles className="w-3 h-3 text-purple-400" />
                    Coming Soon
                  </span>
                ) : cert.status === "in-progress" ? (
                  <span className="font-sans text-[10px] uppercase tracking-wider bg-purple-500/10 border border-purple-500/25 text-purple-300 px-2.5 py-0.5 rounded-full flex items-center gap-1.5 shrink-0">
                    <Clock className="w-3 h-3 text-purple-400" />
                    In Progress
                  </span>
                ) : (
                  <span className="font-mono text-[10px] text-zinc-500 tracking-wider uppercase text-right">
                    {cert.year}
                  </span>
                )}
              </div>

              {/* Title & Issuer */}
              <div>
                <h3 className="font-sans text-base sm:text-lg font-semibold text-white leading-snug group-hover:text-zinc-200 transition-colors">
                  {cert.title}
                </h3>
                <p className="font-sans text-xs text-zinc-500 mt-1">
                  {cert.issuer} · {cert.year}
                </p>
              </div>

              {/* Description (unclipped so text never cuts off mid-line) */}
              <p className="font-sans text-sm text-zinc-400 leading-relaxed flex-1">
                {cert.description}
              </p>

              {/* Card Footer action row */}
              <div className="flex items-center justify-between pt-4 border-t border-[#1e1e1e] mt-auto">
                <span className="flex items-center gap-1.5 font-sans text-xs text-zinc-400 group-hover:text-white transition-colors">
                  <FileText className="w-3.5 h-3.5" />
                  View Details
                </span>
                <span className="flex items-center gap-1.5 font-sans text-xs text-zinc-500 group-hover:text-zinc-300 transition-colors">
                  {cert.status === "coming-soon" ? (
                    <span className="text-purple-300/90 flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-purple-400" />
                      Incoming
                    </span>
                  ) : cert.status === "in-progress" ? (
                    <span className="text-purple-300/90">Active Course</span>
                  ) : (
                    <>
                      <Layers className="w-3.5 h-3.5" />
                      {cert.files.length === 1 ? "1 Document" : `${cert.files.length} Docs`}
                    </>
                  )}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedCert && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#111111] border border-[#333333] rounded-xl w-full max-w-lg md:max-w-4xl lg:max-w-5xl p-6 sm:p-8 lg:p-10 relative flex flex-col gap-6 sm:gap-7 shadow-2xl max-h-[90vh] overflow-y-auto scroll-area"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedCert(null)}
                className="absolute top-5 right-5 text-zinc-500 hover:text-white p-1.5 rounded-lg transition-colors bg-[#1a1a1a] border border-[#2a2a2a]"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Header */}
              <div className="flex items-start gap-4 pr-12 border-b border-[#222222] pb-5">
                <div className="p-3.5 border border-[#2a2a2a] rounded-xl bg-[#1a1a1a] shrink-0">
                  {renderLogo(selectedCert.brand)}
                </div>
                <div className="min-w-0">
                  <span className="font-mono text-xs text-zinc-500 uppercase tracking-widest block mb-1">
                    {selectedCert.id}
                  </span>
                  <h3 className="font-sans text-xl sm:text-2xl font-bold text-white leading-snug">
                    {selectedCert.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-zinc-400 mt-1">
                    {selectedCert.issuer} · {selectedCert.year}
                  </p>
                </div>
              </div>

              {/* Extended Write-up */}
              <div className="flex flex-col gap-3 bg-[#161616] border border-[#262626] rounded-xl p-5 sm:p-6">
                <h4 className="font-sans text-xs font-bold uppercase tracking-wider text-zinc-400">
                  Qualification Overview
                </h4>
                <div className="flex flex-col gap-3">
                  {selectedCert.extendedOverview.map((para, idx) => (
                    <p key={idx} className="font-sans text-sm sm:text-base text-zinc-300 leading-relaxed">
                      {para}
                    </p>
                  ))}
                </div>
              </div>

              {/* Key Takeaways + Skills Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                {/* Key Highlights */}
                <div className="flex flex-col gap-3 bg-[#141414] border border-[#222222] rounded-xl p-5">
                  <h4 className="font-sans text-xs font-bold uppercase tracking-wider text-zinc-400">
                    What This Covers
                  </h4>
                  <ul className="flex flex-col gap-2.5">
                    {selectedCert.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-zinc-400 mt-0.5 shrink-0" />
                        <span className="font-sans text-xs sm:text-sm text-zinc-300 leading-relaxed">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Skills Gained */}
                <div className="flex flex-col gap-3 bg-[#141414] border border-[#222222] rounded-xl p-5">
                  <h4 className="font-sans text-xs font-bold uppercase tracking-wider text-zinc-400">
                    Skills &amp; Competencies Gained
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedCert.skills.map((skill) => (
                      <span
                        key={skill}
                        className="font-sans text-xs sm:text-sm text-zinc-200 px-3 py-1.5 bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Actions List */}
              <div className="flex flex-col gap-2.5 pt-2 border-t border-[#222222]">
                <h4 className="font-sans text-xs uppercase tracking-wider text-zinc-500 mb-1">
                  {selectedCert.status === "coming-soon"
                    ? "Incoming Certification Status"
                    : selectedCert.status === "in-progress"
                    ? "Certification Status"
                    : `Attached Documents (${selectedCert.files.length})`}
                </h4>
                {selectedCert.status === "coming-soon" ? (
                  <div className="p-3.5 bg-[#181818] border border-purple-500/30 rounded-lg flex flex-col gap-2">
                    <div className="flex items-center gap-2 text-xs font-semibold text-purple-300">
                      <Sparkles className="w-4 h-4 text-purple-400" />
                      Scheduled for Completion (2026)
                    </div>
                    <p className="font-sans text-xs text-zinc-400 leading-relaxed">
                      NVIDIA Deep Learning certification is scheduled for completion in 2026. Verified credential PDF will be published upon course completion.
                    </p>
                  </div>
                ) : selectedCert.status === "in-progress" ? (
                  <div className="p-3.5 bg-[#181818] border border-[#2a2a2a] rounded-lg flex flex-col gap-2">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#c073f8]">
                      <Clock className="w-4 h-4" />
                      Currently Enrolled &amp; Completing Modules
                    </div>
                    <p className="font-sans text-xs text-zinc-400 leading-relaxed">
                      Coursework is actively underway. Verified certificate PDF will be published and available for download upon course completion.
                    </p>
                  </div>
                ) : (
                  selectedCert.files.map((file) => (
                    <div key={file.filename} className="flex flex-col sm:flex-row sm:items-center justify-between p-3 bg-[#181818] border border-[#2a2a2a] rounded-lg gap-2">
                      <span className="font-sans text-xs font-medium text-white flex items-center gap-2">
                        <FileText className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                        {file.year}
                      </span>
                      <div className="flex items-center gap-2">
                        <a
                          href={`/files/certificates/${file.filename}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 sm:flex-none bg-white text-black font-sans font-semibold text-[11px] py-1.5 px-3 rounded text-center flex items-center justify-center gap-1 hover:bg-zinc-200 transition-colors"
                        >
                          <ExternalLink className="w-3 h-3" />
                          Open PDF
                        </a>
                        <a
                          href={`/files/certificates/${file.filename}`}
                          download
                          className="flex-1 sm:flex-none bg-[#222222] text-white border border-[#333333] font-sans font-semibold text-[11px] py-1.5 px-3 rounded text-center flex items-center justify-center gap-1 hover:bg-[#333333] transition-colors"
                        >
                          <Download className="w-3 h-3" />
                          Download
                        </a>
                      </div>
                    </div>
                  ))
                )}
                {selectedCert.verifyUrl && (
                  <a
                    href={selectedCert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center justify-center gap-1.5 w-full py-2 px-3 rounded-lg bg-[#181818] border border-[#2a2a2a] hover:border-[#444444] font-sans text-xs font-medium text-zinc-200 hover:text-white transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    Verify Credential on Udemy
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
