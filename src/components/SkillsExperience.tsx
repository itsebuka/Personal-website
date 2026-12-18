import { ArrowUpRight } from "lucide-react";
import { capabilities } from "@/data/portfolio";
import { Reveal, SectionHeader } from "@/components/PortfolioPrimitives";

export default function SkillsExperience() {
  return (
    <div className="page-shell">
      <SectionHeader index="02 / 07" eyebrow="Capability map" title="Tools are only useful when they connect." intro="My technical practice is still developing. This page describes the domains I actively work in, the tools I use and the projects where those skills have been applied — without pretending that a percentage can measure engineering competence." />
      <div className="capability-grid">
        {capabilities.map((capability, index) => {
          const Icon = capability.icon;
          return <Reveal key={capability.title} delay={index * .06}><article className="card capability-card">
            <div className="capability-top"><span className="eyebrow">{capability.label}</span><span className="icon-box"><Icon size={18} /></span></div>
            <h2>{capability.title}</h2>
            <p>{capability.description}</p>
            <p className="evidence">Applied in <strong>{capability.evidence}</strong></p>
            <div className="tag-list">{capability.tools.map((tool) => <span className="tag" key={tool}>{tool}</span>)}</div>
          </article></Reveal>;
        })}
      </div>
      <div className="section-rule"><span className="mono-label">Working principle</span></div>
      <Reveal><div className="card note-card surface-grid" style={{ minHeight: 150, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 24 }}><div><h2>Learn the constraint before choosing the abstraction.</h2><p>Whether it is a PCB, a field installation, a model or a web interface, I am most interested in the decisions that make a system understandable, testable and useful.</p></div><ArrowUpRight className="accent" aria-hidden="true" /></div></Reveal>
    </div>
  );
}
