import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Download, ExternalLink, Github, Layers, Video } from "lucide-react";
import type { StaticProject } from "@/data/projects";
import ProjectArchiveExtras from "@/components/ProjectArchiveExtras";

const fileIcon: Record<string, string> = { pdf: "PDF", doc: "DOC", image: "IMG", zip: "ZIP", other: "FILE" };

export default function ProjectDetailExperience({ project }: { project: StaticProject }) {
  const Icon = project.icon;
  return <div className="page-shell" style={{ paddingTop: 54 }}>
    <Link href="/projects" className="text-link" style={{ marginBottom: 28 }}><ArrowLeft size={15} /> Back to project archive</Link>
    <article className="card detail-hero surface-grid"><div className="detail-icon"><Icon size={42} strokeWidth={1} /></div><div><p className="eyebrow">{project.tagline}</p><h1>{project.title}</h1><p>{project.description}</p><div className="hero-cta" style={{ marginTop: 24 }}>{project.links.map((link) => <a className="button-secondary" key={link.label} href={link.url} target="_blank" rel="noopener noreferrer">{link.kind === "github" ? <Github size={15} /> : <ExternalLink size={15} />}{link.label}</a>)}</div></div></article>
    <section className="card detail-section"><div className="record-top"><div><p className="eyebrow">System inventory</p><h2>Technology stack</h2></div><Layers className="accent" size={19} /></div><div className="tag-list" style={{ margin: 0, padding: 0 }}>{project.tech.map((tech) => <span className="tag" key={tech}>{tech}</span>)}</div></section>
    {project.videos && project.videos.length > 0 && <section className="card detail-section"><div className="record-top"><div><p className="eyebrow">Build archive</p><h2>Hardware demonstrations</h2></div><Video className="accent" size={19} /></div><div className="video-grid">{project.videos.map((video) => <article className="video-card" key={video.filename}><video controls playsInline preload="metadata" src={`/files/${project.id}/${video.filename}`} /><div><h3>{video.title}</h3>{video.description && <p>{video.description}</p>}</div></article>)}</div></section>}
    <ProjectArchiveExtras projectId={project.id} />
    <section className="card detail-section"><p className="eyebrow">Project notes</p><h2>Overview &amp; approach</h2><div className="detail-summary">{project.summary.map((paragraph, index) => <p key={`${project.id}-${index}`}>{paragraph}</p>)}</div></section>
    {project.files.length > 0 && <section className="card detail-section"><p className="eyebrow">Supporting material</p><h2>Files &amp; downloads</h2><div className="certificate-grid">{project.files.map((file) => <a className="card doc-chip" style={{ display: "flex", alignItems: "center", gap: 12, padding: 16 }} key={file.filename} href={`/files/${project.id}/${file.filename}`} download><span className="brand-chip">{fileIcon[file.type] ?? "FILE"}</span><span style={{ flex: 1 }}><strong style={{ display: "block", color: "var(--text)", fontSize: 12 }}>{file.label}</strong><span className="faint" style={{ fontSize: 10 }}>{file.filename}</span></span><Download size={15} /></a>)}</div></section>}
    <div className="project-footer" style={{ marginTop: 30 }}><Link className="text-link" href="/projects"><ArrowLeft size={15} /> All projects</Link><Link className="text-link" href="/contact">Discuss a related idea <ArrowUpRight size={15} /></Link></div>
  </div>;
}
