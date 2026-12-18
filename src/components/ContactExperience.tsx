"use client";

import { Github, Linkedin, Mail, Send, Twitter } from "lucide-react";
import { useState } from "react";
import { Reveal, SectionHeader } from "@/components/PortfolioPrimitives";

export default function ContactExperience() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const subject = encodeURIComponent(`Portfolio message from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\nReply to: ${form.email}`);
    window.location.href = `mailto:eleogujoseph007@gmail.com?subject=${subject}&body=${body}`;
  }
  return <div className="page-shell">
    <SectionHeader index="07 / 07" eyebrow="Contact / open channel" title="Have a system worth exploring?" intro="For a project, question or thoughtful introduction, send a message. The form opens your mail client so no message is stored by this site." />
    <div className="contact-grid">
      <Reveal><aside className="card contact-panel surface-grid"><p className="eyebrow">Connection details</p><h2>Let&apos;s make the first signal clear.</h2><p>I am especially interested in conversations around engineering education, hardware prototyping, embedded systems, power infrastructure and practical AI.</p><a className="text-link" href="mailto:eleogujoseph007@gmail.com"><Mail size={15} /> eleogujoseph007@gmail.com</a><div className="social-row" style={{ marginTop: 28 }}><a className="social-link" href="https://github.com/itsebuka" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={15} /></a><a className="social-link" href="https://www.linkedin.com/in/ebuka-eleogu-39a423306?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={15} /></a><a className="social-link" href="https://x.com/jociefer" target="_blank" rel="noopener noreferrer" aria-label="X"><Twitter size={15} /></a></div></aside></Reveal>
      <Reveal delay={.1}><form className="card contact-form" onSubmit={submit}><div className="field"><label htmlFor="contact-name">Your name</label><input id="contact-name" name="name" autoComplete="name" required value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Name" /></div><div className="field"><label htmlFor="contact-email">Email address</label><input id="contact-email" name="email" type="email" autoComplete="email" required value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="you@example.com" /></div><div className="field"><label htmlFor="contact-message">Message</label><textarea id="contact-message" name="message" required rows={7} value={form.message} onChange={(event) => setForm({ ...form, message: event.target.value })} placeholder="What would you like to talk about?" /></div><button className="button-primary" type="submit">Open mail client <Send size={15} /></button></form></Reveal>
    </div>
  </div>;
}
