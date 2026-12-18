import { CheckCircle2 } from "lucide-react";
import { achievements } from "@/data/portfolio";
import { Reveal, SectionHeader } from "@/components/PortfolioPrimitives";

export default function AchievementsExperience() {
  return <div className="page-shell">
    <SectionHeader index="05 / 07" eyebrow="Milestones / personal record" title="Proof of range, not a résumé of everything." intro="Achievements outside formal engineering work still shape how I approach teams, practice and difficult problems. Each record is kept in its original context." />
    <div className="record-grid">
      {achievements.map((item, index) => { const Icon = item.icon; return <Reveal key={item.id} delay={index * .04}><article className="card record-card"><div className="record-top"><span className="icon-box"><Icon size={18} /></span><span className="record-year mono-label">{item.timeframe}</span></div><h2>{item.title}</h2><p className="faint" style={{ marginBottom: 10 }}>{item.issuer}</p><p>{item.description}</p><div className="record-footer"><span className="mono-label">Personal record</span><span className="status-mark"><span aria-hidden="true" />Verified</span></div></article></Reveal>; })}
    </div>
    <Reveal><div className="card note-card" style={{ marginTop: 20, display: "flex", gap: 14, alignItems: "center" }}><CheckCircle2 className="accent" size={18} /><p>Records are presented as achievements and experiences, not as substitutes for professional credentials.</p></div></Reveal>
  </div>;
}
