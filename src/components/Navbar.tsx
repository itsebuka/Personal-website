"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import ThemeToggle from "@/components/ThemeToggle";

const navItems = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Skills", href: "/skills" },
  { name: "Experience", href: "/experience" },
  { name: "Projects", href: "/projects" },
  { name: "Achievements", href: "/achievements" },
  { name: "Certifications", href: "/certifications" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="nav-header">
      <div className="nav-inner">
        <Link href="/" className="brand" aria-label="Ebuka Eleogu home">
          <span className="brand-mark" aria-hidden="true">EE</span>
          <span className="brand-name">Ebuka Eleogu<span className="brand-meta">engineering / systems</span></span>
        </Link>

        <nav className="nav-links" aria-label="Main navigation">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className={`nav-link ${isActive(item.href) ? "active-link" : ""}`}>
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="nav-actions">
          <ThemeToggle />
          <button className="mobile-menu-btn" type="button" onClick={() => setMobileOpen((open) => !open)} aria-expanded={mobileOpen} aria-controls="mobile-nav-panel" aria-label={mobileOpen ? "Close navigation" : "Open navigation"}>
            {mobileOpen ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="mobile-dropdown" id="mobile-nav-panel">
          <nav aria-label="Mobile navigation">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setMobileOpen(false)} className={`nav-link ${isActive(item.href) ? "active-link" : ""}`}>
                {item.name}
              </Link>
            ))}
            <Link href="/contact" onClick={() => setMobileOpen(false)} className={`nav-link ${isActive("/contact") ? "active-link" : ""}`}>Contact</Link>
          </nav>
        </div>
      )}
    </header>
  );
}
