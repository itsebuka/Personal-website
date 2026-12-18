"use client";

import Link from "next/link";
import { ArrowUpRight, Github } from "lucide-react";
import { useMemo, useState } from "react";
import { projects } from "@/data/projects";
import { Reveal, SectionHeader } from "@/components/PortfolioPrimitives";

const categoryById: Record<string, { category: string; kind: "robotics" | "hardware" | "pcb" | "power" | "ai" }> = {
  "robotic-arm": { category: "Robotics", kind: "robotics" },
  "hardware-archive": { category: "Hardware", kind: "hardware" },
  "pcb-design-core": { category: "PCB design", kind: "pcb" },
  "voltage-stability-model": { category: "Power systems", kind: "power" },
  "apollo-clinical-ai": { category: "Artificial intelligence", kind: "ai" },
  "poseidon-ikeja-grid-map": { category: "Power systems", kind: "power" },
};

const filters = ["All", "Robotics", "Hardware", "PCB design", "Power systems", "Artificial intelligence"];

export default function ProjectsExperience() {
  const [filter, setFilter] = useState("All");
  const visibleProjects = useMemo(() => projects.filter((project) => filter === "All" || categoryById[project.id]?.category === filter), [filter]);

  return <div className="page-shell">
    <SectionHeader index="04 / 07" eyebrow="Selected work / technical archive" title="Projects with a physical edge." intro="A curated record of things I have designed, modelled, built or investigated. Some are working prototypes, some are repositories in progress and some are ambitious systems still being developed." />
    <div className="filter-row" role="group" aria-label="Filter projects">
      {filters.map((item) => <button key={item} type="button" className={`filter-button ${filter === item ? "active" : ""}`} onClick={() => setFilter(item)}>{item}</button>)}
    </div>
    <div className="project-grid">
      {visibleProjects.map((project, index) => {
        const Icon = project.icon;
        const category = categoryById[project.id] ?? { category: "Engineering", kind: "hardware" as const };
        const github = project.links.find((link) => link.kind === "github");
        return <Reveal key={project.id} delay={index * .05}><article className="card project-card">
          <div className="project-art" data-kind={category.kind}><Icon className="project-art-icon" size={48} strokeWidth={1} /><div className="project-art-code mono-label">{category.category}<br />{String(index + 1).padStart(2, "0")} / 06</div></div>
          <div className="project-content"><div className="project-topline"><span className="project-number">{category.category}</span>{project.badge && <span className="project-badge">{project.badge}</span>}</div><h2>{project.title}</h2><p>{project.description}</p><div className="tag-list">{project.tech.slice(0, 5).map((tech) => <span className="tag" key={tech}>{tech}</span>)}</div><div className="project-footer"><Link className="text-link" href={`/projects/${project.id}`}>Inspect project <ArrowUpRight size={15} /></Link>{github && <a className="social-link" href={github.url} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} GitHub repository`}><Github size={15} /></a>}</div></div>
        </article></Reveal>;
      })}
    </div>
  </div>;
}
