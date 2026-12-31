import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteData } from "@/lib/site-data";

export function SiteFooter() {
  return <footer className="site-footer">
    <Link href="/" className="footer-brand">Nitisha.</Link>
    <nav className="footer-links" aria-label="Footer navigation">
      <Link href="/about">About</Link>
      <Link href="/#experiences">Experiences</Link>
      <Link href="/contact">Contact</Link>
    </nav>
    <div className="footer-meta">
      <span>{siteData.location}</span>
      <a href={siteData.instagramUrl} target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={12}/></a>
      <a href={siteData.whatsappUrl} target="_blank" rel="noreferrer">WhatsApp <ArrowUpRight size={12}/></a>
      <span>© {new Date().getFullYear()} {siteData.name}</span>
    </div>
  </footer>;
}