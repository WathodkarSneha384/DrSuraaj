"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Logo from "./Logo";

export type NavLink = { href: string; label: string; badge?: string };

export default function Header({
  links,
  cta = { href: "/#contact", label: "Book Appointment" },
}: {
  links: NavLink[];
  cta?: NavLink;
}) {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const close = () => setOpen(false);
  const label = (l: NavLink) => (
    <>
      {l.label}
      {l.badge && <span className="nav-badge">{l.badge}</span>}
    </>
  );
  // In-page anchors ("#services") stay plain <a>; page links use <Link>.
  const item = (l: NavLink) => {
    if (l.href.startsWith("#")) return <a href={l.href} onClick={close}>{label(l)}</a>;
    const current = l.href !== "/" && !l.href.includes("#") && path?.replace(/\/?$/, "/") === l.href;
    return (
      <Link href={l.href} onClick={close} className={current ? "active" : undefined} aria-current={current ? "page" : undefined}>
        {label(l)}
      </Link>
    );
  };

  return (
    <header className="nav">
      <div className="wrap" style={{ position: "relative" }}>
        <Link href="/" className="brand" aria-label="Dr. Suraaj Clinic & Advanced Wellness Center home">
          <Logo />
          <div>
            <span className="brand-name">Dr. Suraaj Clinic</span>
            <span className="brand-sub">&amp; Advanced Wellness Center</span>
          </div>
        </Link>
        <nav aria-label="Main">
          <ul id="menu" className={open ? "open" : undefined}>
            {links.map((l) => (
              <li key={l.href}>{item(l)}</li>
            ))}
          </ul>
        </nav>
        {cta.href.startsWith("#") ? (
          <a href={cta.href} className="btn btn-primary nav-cta">{cta.label}</a>
        ) : (
          <Link href={cta.href} className="btn btn-primary nav-cta">{cta.label}</Link>
        )}
        <button className="menu-btn" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  );
}
