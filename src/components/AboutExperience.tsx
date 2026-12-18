import { Brain, Factory, ShieldCheck } from "lucide-react";
import { Reveal, SectionHeader } from "@/components/PortfolioPrimitives";

const pillars = [
  { number: "01", title: "Who I am & mindset", icon: Brain, text: "Quiet by nature and serious about the work, I like to understand how systems behave before I try to improve them. I am building a broad engineering foundation through coursework, internships and hands-on projects." },
  { number: "02", title: "Industrial vision", icon: Factory, text: "Long term, I want to contribute to industrial development, advanced engineering and meaningful technology in Nigeria. This is an ambition I am working toward — not a claim that I have already arrived." },
  { number: "03", title: "Engineering focus", icon: ShieldCheck, text: "My current orbit includes hardware design, PCB layout, embedded systems, mechanical CAD, power distribution and AI-assisted software development. The common thread is making complex systems more useful." },
];

export default function AboutExperience() {
  return (
    <div className="page-shell">
      <SectionHeader index="01 / 07" eyebrow="Personal dossier" title="Built between disciplines." intro="I am Ebuka Chukwu... Eleogu, an Electrical and Electronics Engineering undergraduate at Pan-Atlantic University. My work sits at the intersection of physical systems, software and a long-term interest in industrial capability." />
      <Reveal>
        <div className="intro-grid">
          <article className="card quote-panel"><p>“I want to understand enough of the system to build something that holds up outside the lab.”</p></article>
          <div className="side-notes">
            <article className="card note-card"><p className="eyebrow">Now</p><h2>Learning by making</h2><p>Current study and practical work span electrical engineering, hardware design, embedded systems, power infrastructure and AI.</p></article>
            <article className="card note-card"><p className="eyebrow">Based in</p><h2>Lagos, Nigeria</h2><p>B.Eng. Electrical and Electronics Engineering · Pan-Atlantic University</p></article>
          </div>
        </div>
      </Reveal>
      <div className="about-pillars">
        {pillars.map(({ number, title, icon: Icon, text }, index) => <Reveal key={title} delay={index * .06}><article className="card pillar"><div className="card-kicker"><span className="mono-label">{number}</span><span className="icon-box"><Icon size={18} /></span></div><h2>{title}</h2><p>{text}</p></article></Reveal>)}
      </div>
    </div>
  );
}
