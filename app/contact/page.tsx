import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Instagram, MapPin, Phone } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { siteData } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Nishita about your event, celebration or hosting enquiry."
};

export default function ContactPage() {
  return (
    <main>
      <section className="page-hero">
        <div className="page-hero-inner">
          <div className="eyebrow">Let’s create something memorable</div>
          <h1>Have a celebration<br /><em>coming up?</em></h1>
          <p>Share a few details and let’s talk about bringing your event to life.</p>
        </div>
      </section>
      <section className="section">
        <Reveal>
          <div className="section-kicker">Get in touch</div>
          <h2 className="section-title">Your event starts<br />with a <em>hello.</em></h2>
          <p className="body-copy" style={{ marginTop: 22 }}>For availability, event details and collaborations, reach out directly. I’d love to hear what you’re planning.</p>
          <div style={{ display: "grid", gap: 16, marginTop: 28 }}>
            <a className="instagram-link" href={`tel:${siteData.phone.replace(/[^\d+]/g, "")}`}><Phone size={17} /> {siteData.phone} <ArrowUpRight size={14} /></a>
            <a className="instagram-link" href={siteData.whatsappUrl} target="_blank" rel="noreferrer"><Phone size={17} /> WhatsApp <ArrowUpRight size={14} /></a>
            <a className="instagram-link" href={siteData.instagramUrl} target="_blank" rel="noreferrer"><Instagram size={17} /> {siteData.instagramHandle} <ArrowUpRight size={14} /></a>
            <span className="instagram-link"><MapPin size={17} /> {siteData.location}</span>
          </div>
          <a className="button-dark" style={{ marginTop: 30 }} href={siteData.whatsappUrl} target="_blank" rel="noreferrer">Enquire on WhatsApp <ArrowUpRight size={14} /></a>
          <Link className="back-link" href="/#experiences" style={{ display: "flex", marginTop: 38 }}>Explore event experiences <ArrowUpRight size={14} /></Link>
        </Reveal>
      </section>
    </main>
  );
}
