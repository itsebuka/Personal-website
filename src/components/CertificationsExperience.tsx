"use client";

import { Award, Download, ExternalLink, FileText, X } from "lucide-react";
import { useState } from "react";
import { certifications, type CertificateRecord } from "@/data/portfolio";
import { Reveal, SectionHeader } from "@/components/PortfolioPrimitives";

function Brand({ brand }: { brand: CertificateRecord["brand"] }) {
  const label = brand === "pau" ? "BRIDGIA" : brand === "autodesk" ? "FUSION" : brand.toUpperCase();
  return <span className={`brand-chip ${brand}`}>{label}</span>;
}

export default function CertificationsExperience() {
  const [selected, setSelected] = useState<CertificateRecord | null>(null);
  return <div className="page-shell">
    <SectionHeader index="06 / 07" eyebrow="Credentials / continuing education" title="Evidence for the work behind the work." intro="Completed credentials are linked to their source PDFs. Active courses are labelled as in progress so the record stays accurate as the learning continues." />
    <div className="certificate-grid">
      {certifications.map((cert, index) => <Reveal key={cert.id} delay={index * .05}><button type="button" className="card certificate-card" onClick={() => setSelected(cert)} style={{ textAlign: "left", color: "inherit" }}><div className="record-top"><Brand brand={cert.brand} /><span className="mono-label" style={{ color: cert.status === "completed" ? "var(--accent)" : "var(--muted)" }}>{cert.status === "completed" ? "Completed" : "In progress"}</span></div><h2>{cert.title}</h2><p className="faint" style={{ marginBottom: 10 }}>{cert.issuer} · {cert.year}</p><p>{cert.description}</p><div className="certificate-files"><span className="text-link">View credential <ExternalLink size={14} /></span>{cert.files.length > 0 && <span className="mono-label faint">{cert.files.length} document{cert.files.length > 1 ? "s" : ""}</span>}</div></button></Reveal>)}
    </div>
    {selected && <div className="modal-backdrop" role="presentation" onClick={() => setSelected(null)}><div className="modal" role="dialog" aria-modal="true" aria-label={selected.title} onClick={(event) => event.stopPropagation()}><button type="button" className="modal-close" onClick={() => setSelected(null)} aria-label="Close credential details"><X size={16} /></button><div className="record-top"><div><p className="eyebrow">{selected.id}</p><h2 className="display" style={{ fontSize: 32, margin: 0, maxWidth: 620 }}>{selected.title}</h2><p className="muted">{selected.issuer} · {selected.year}</p></div><Award className="accent" /></div><p style={{ marginTop: 24 }}>{selected.description}</p><div className="section-rule" style={{ margin: "28px 0 16px" }}><span className="mono-label">Attached documents</span></div>{selected.files.length > 0 ? <div className="timeline-docs">{selected.files.map((file) => <div key={file.filename} className="doc-chip" style={{ display: "flex", alignItems: "center", gap: 8 }}><FileText size={14} />{file.label}<a href={`/files/certificates/${file.filename}`} target="_blank" rel="noopener noreferrer" aria-label={`Open ${file.label}`}><ExternalLink size={13} /></a><a href={`/files/certificates/${file.filename}`} download aria-label={`Download ${file.label}`}><Download size={13} /></a></div>)}</div> : <p className="faint">This course is currently in progress; no completion document is available yet.</p>}</div></div>}
  </div>;
}
