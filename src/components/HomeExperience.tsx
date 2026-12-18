"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Download, Github, Linkedin, Mail, Send, Twitter } from "lucide-react";
import { useState } from "react";
import { Reveal, StatusMark } from "@/components/PortfolioPrimitives";

const socials = [
  { label: "GitHub", href: "https://github.com/itsebuka", icon: Github },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/ebuka-eleogu-39a423306?utm_source=share_via&utm_content=profile&utm_medium=member_android", icon: Linkedin },
  { label: "X", href: "https://x.com/jociefer", icon: Twitter },
];

export default function HomeExperience() {
  const [message, setMessage] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!message.trim()) return;
    const subject = encodeURIComponent("Portfolio inquiry");
    window.location.href = `mailto:eleogujoseph007@gmail.com?subject=${subject}&body=${encodeURIComponent(message)}`;
  }

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <Reveal>
          <p className="hero-kicker">Electrical &amp; Electronics Engineering undergraduate · Lagos, Nigeria</p>
          <h1 id="hero-title" className="hero-title">Build <em>systems</em><br />that matter.</h1>
          <p className="hero-subtitle">I&apos;m Ebuka — an engineer-in-training exploring the space between physical hardware, intelligent software and the infrastructure that makes both useful.</p>
          <div className="hero-cta">
            <Link href="/projects" className="button-primary">Explore the work <ArrowUpRight size={16} /></Link>
            <a href="/Ebuka_Eleogu_Resume.docx" download className="button-secondary"><Download size={16} /> Download CV</a>
          </div>
          <div className="hero-meta">
            <div><span className="mono-label">Current focus</span><strong>Hardware · embedded · AI</strong></div>
            <div><span className="mono-label">Status</span><strong><StatusMark>Learning in public</StatusMark></strong></div>
            <div><span className="mono-label">Navigate</span><strong><Link className="text-link" href="/about">Read the story <ArrowUpRight size={13} /></Link></strong></div>
          </div>
          <div className="social-row" style={{ marginTop: 28 }} aria-label="Social links">
            {socials.map(({ label, href, icon: Icon }) => <a key={label} className="social-link" href={href} target="_blank" rel="noopener noreferrer" aria-label={label}><Icon size={15} /></a>)}
            <a className="social-link" href="mailto:eleogujoseph007@gmail.com" aria-label="Email Ebuka"><Mail size={15} /></a>
          </div>
          <form className="home-message" onSubmit={handleSubmit}>
            <label htmlFor="quick-message" className="mono-label">Open a line of communication</label>
            <div className="home-message-row">
              <input id="quick-message" value={message} onChange={(event) => setMessage(event.target.value)} placeholder="A project, question or idea..." aria-label="Message" />
              <button type="submit" className="button-primary" aria-label="Send message"><Send size={15} /></button>
            </div>
          </form>
        </Reveal>
      </div>

      <Reveal delay={0.12} className="hero-visual">
        <div className="hero-frame surface-grid">
          <span className="hero-visual-label mono-label">FIELD NOTE / 001</span>
          <div className="hero-orbit" aria-hidden="true" />
          <div className="hero-signals" aria-hidden="true"><span /><span /><span /></div>
          <Image src="/avatar.png" alt="Ebuka Eleogu" width={640} height={640} priority className="hero-image" />
          <span className="hero-visual-label bottom mono-label">Hardware / power / intelligence<br /><strong>Curiosity is the control signal.</strong></span>
          <span className="hero-code mono-label" aria-hidden="true">E.E. / 2026</span>
        </div>
      </Reveal>
      <Link href="/about" className="hero-scroll mono-label"><ArrowDownRight size={14} /> Scroll to inspect</Link>
    </section>
  );
}
