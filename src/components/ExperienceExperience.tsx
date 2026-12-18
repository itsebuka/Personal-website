"use client";

import Image from "next/image";
import { ArrowUpRight, CalendarDays, ChevronDown, FileText, GraduationCap, X } from "lucide-react";
import { useState } from "react";
import { experienceEntries } from "@/data/portfolio";
import { Reveal, SectionHeader } from "@/components/PortfolioPrimitives";

const academicReports = [
  ["100L · Semester 1", "/images/results/100L_Sem1.png", "2023/2024 · GPA 4.17 · CGPA 4.17"],
  ["100L · Semester 2", "/images/results/100L_Sem2.png", "2023/2024 · GPA 2.74 · CGPA 3.43"],
  ["200L · Semester 1", "/images/results/200L_Sem1.png", "2024/2025 · GPA 3.15 · CGPA 3.32"],
  ["200L · Semester 2", "/images/results/200L_Sem2.png", "2024/2025 · GPA 3.84 · CGPA 3.44"],
  ["300L · Semester 1", "/images/results/2025_2026_sem1.png", "2025/2026 · GPA 2.24 · CGPA 3.19"],
  ["300L · Semester 2", "/images/results/300L_Sem2.png", "2025/2026 · GPA 3.90 · CGPA 3.31"],
] as const;

const fieldImages = [
  ["Injection substation", "/images/siwes/siwes-02.jpg"],
  ["Transformer yard", "/images/siwes/siwes-05.png"],
  ["Switchgear panels", "/images/siwes/siwes-21.png"],
  ["Control cabinet", "/images/siwes/siwes-27.jpg"],
] as const;

export default function ExperienceExperience() {
  const [expanded, setExpanded] = useState<string | null>("vireon");
  const [selectedReport, setSelectedReport] = useState<(typeof academicReports)[number] | null>(null);

  return <div className="page-shell">
    <SectionHeader index="03 / 07" eyebrow="Timeline / field notes" title="A record of learning in motion." intro="Professional work, university study and earlier education belong to the same story: building the judgement to move between theory, tools and real-world constraints." />
    <div className="timeline">
      {experienceEntries.map((entry, index) => {
        const open = expanded === entry.id;
        return <Reveal key={entry.id} delay={index * .04}><article className={`timeline-item ${entry.active ? "active" : ""}`}>
          <div className="timeline-dot"><span className="mono-label">0{index + 1}</span></div>
          <div className="card timeline-card">
            <button type="button" className="timeline-head" onClick={() => setExpanded(open ? null : entry.id)} aria-expanded={open} style={{ width: "100%", background: "transparent", border: 0, color: "inherit", textAlign: "left", padding: 0 }}>
              <div className="timeline-brand"><Image src={entry.logo} alt={`${entry.organisation} logo`} width={48} height={48} className="timeline-logo" /><div><h2>{entry.organisation}</h2><h3>{entry.role}</h3></div></div>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}><span className="timeline-period mono-label">{entry.period}</span><ChevronDown size={17} className={open ? "rotate-180" : ""} aria-hidden="true" /></div>
            </button>
            <p>{entry.description}</p>
            {open && <div className="timeline-details">
              <div><p className="timeline-detail-label mono-label">Responsibilities / record</p><ul>{entry.responsibilities.map((item) => <li key={item}>{item}</li>)}</ul></div>
              <div><p className="timeline-detail-label mono-label">Applied domains</p><div className="tag-list" style={{ margin: 0, padding: 0 }}>{entry.skills.map((skill) => <span className="tag" key={skill}>{skill}</span>)}</div>{entry.documents && <div style={{ marginTop: 20 }}><p className="timeline-detail-label mono-label">Supporting documents</p><div className="timeline-docs">{entry.documents.map((doc) => <a className="doc-chip" href={doc.href} target="_blank" rel="noopener noreferrer" key={doc.href}><FileText size={13} style={{ verticalAlign: "-2px", marginRight: 5 }} />{doc.label}</a>)}</div></div>}{entry.websiteUrl && <a href={entry.websiteUrl} className="text-link" target="_blank" rel="noopener noreferrer" style={{ marginTop: 18 }}>Organisation site <ArrowUpRight size={14} /></a>}</div>
            </div>}
          </div>
        </article></Reveal>;
      })}
    </div>

    <div className="section-rule"><span className="mono-label">Academic record archive</span></div>
    <div className="record-grid" style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
      {academicReports.map((report, index) => <Reveal key={report[0]} delay={index * .03}><button type="button" className="card record-card" onClick={() => setSelectedReport(report)} style={{ textAlign: "left", color: "inherit" }}><div className="record-top"><span className="icon-box"><GraduationCap size={17} /></span><span className="record-year mono-label">{report[2].split(" · ")[0]}</span></div><h2>{report[0]}</h2><p>{report[2].split(" · ").slice(1).join(" · ")}</p><div className="record-footer"><span className="mono-label">Open report</span><ArrowUpRight size={15} /></div></button></Reveal>)}
    </div>
    <div className="card note-card" style={{ marginTop: 20, display: "flex", alignItems: "center", gap: 16 }}><FileText className="accent" size={20} /><p><a className="text-link" href="/files/transcripts/official_transcript.pdf" target="_blank" rel="noopener noreferrer">Open the official academic transcript <ArrowUpRight size={14} /></a></p></div>

    <div className="section-rule"><span className="mono-label">Ikeja Electric / field archive</span></div>
    <div className="project-grid" style={{ gridTemplateColumns: "repeat(4, 1fr)" }}>{fieldImages.map(([label, src], index) => <Reveal key={src} delay={index * .05}><figure className="card" style={{ margin: 0, minHeight: 210 }}><Image src={src} alt={label} fill sizes="(max-width: 800px) 100vw, 25vw" style={{ objectFit: "cover", opacity: .78 }} /><figcaption className="mono-label" style={{ position: "absolute", left: 14, bottom: 14, zIndex: 1, color: "white", textShadow: "0 1px 8px black" }}>{label}</figcaption></figure></Reveal>)}</div>

    {selectedReport && <div className="modal-backdrop" role="presentation" onClick={() => setSelectedReport(null)}><div className="modal" role="dialog" aria-modal="true" aria-label={selectedReport[0]} onClick={(event) => event.stopPropagation()}><button type="button" className="modal-close" onClick={() => setSelectedReport(null)} aria-label="Close report"><X size={16} /></button><div className="record-top"><div><p className="eyebrow">Academic report</p><h2 className="display" style={{ fontSize: 30, margin: 0 }}>{selectedReport[0]}</h2><p className="muted">{selectedReport[2]}</p></div><CalendarDays className="accent" /></div><div style={{ position: "relative", aspectRatio: "16 / 11", marginTop: 24, border: "1px solid var(--line)" }}><Image src={selectedReport[1]} alt={`${selectedReport[0]} academic report`} fill sizes="(max-width: 800px) 100vw, 700px" style={{ objectFit: "contain" }} /></div></div></div>}
  </div>;
}
