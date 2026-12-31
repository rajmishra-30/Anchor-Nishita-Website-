 "use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className="site-header">
      <Link href="/" className="brand" onClick={close}>Nitisha<span>.</span></Link>
      <nav className={`nav-links ${open ? "open" : ""}`} id="site-navigation">
        <Link href="/" onClick={close}>Home</Link>
        <Link href="/about" onClick={close}>About</Link>
        <Link href="/#experiences" onClick={close}>Experiences</Link>
        <Link href="/#showreel" onClick={close}>Showreel</Link>
        <Link href="/#testimonials" onClick={close}>Kind Words</Link>
      </nav>
      <div className="header-actions">
        <Link href="/contact" className="nav-cta">Let's Connect <ArrowUpRight size={14}/></Link>
        <button className="menu-button" type="button" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="site-navigation" onClick={() => setOpen(!open)}>{open ? <X size={20}/> : <Menu size={20}/>}</button>
      </div>
    </header>
  );
}