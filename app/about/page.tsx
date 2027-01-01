import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { siteData } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "About",
  description: "Meet Nishita: a warm, thoughtful host who brings people together and makes every celebration feel like its own."
};

export default function AboutPage() {
  return (
    <main>
      <section className="page-hero">
        <div className="page-hero-inner">
          <div className="eyebrow">The person behind the presence</div>
          <h1>Presence, personality<br /><em>and a little spontaneity.</em></h1>
          <p>For me, hosting is about people. It is about reading a room, finding the right energy and making every guest feel part of the celebration.</p>
        </div>
      </section>

      <section className="section about-story">
        <Reveal className="about-photo">
          <Image src="/images/Nishita-hero-1.webp" alt="Nishita sharing a moment with the audience" fill priority sizes="(max-width: 760px) 88vw, 42vw" />
        </Reveal>
        <Reveal className="about-story-copy" delay={.1}>
          <div className="section-kicker">Hello, I’m Nishita</div>
          <h2 className="section-title">I make moments<br /><em>feel like memories.</em></h2>
          <p className="body-copy">Whether it is a room full of industry leaders or a dance floor full of family and friends, my goal stays the same: create a space where people connect, celebrate and enjoy being there. I bring thoughtful preparation, confident stage presence and an instinct for the moment.</p>
          <p className="body-copy">Every event begins with listening: understanding the people, the purpose and the feeling you want your guests to take home. The rest is a little planning, a lot of heart and knowing when to let a moment unfold.</p>
          <div className="achievement-row">
            <div className="achievement"><strong>Thoughtful</strong><span>Every detail considered</span></div>
            <div className="achievement"><strong>Present</strong><span>In tune with the room</span></div>
            <div className="achievement"><strong>Personal</strong><span>Always your celebration</span></div>
          </div>
        </Reveal>
      </section>

      <section className="section philosophy-band">
        <Reveal>
          <div className="section-kicker">A hosting philosophy</div>
          <h2 className="section-title">The best moments<br />never feel <em>scripted.</em></h2>
        </Reveal>
        <Reveal delay={.1}>
          <p className="philosophy-quote">“A great host makes the room feel like it belongs to everyone in it.”</p>
          <p className="body-copy">That means balancing a clear plan with the freedom to respond to what is happening in the room. Warmth first, the right words at the right time, and always space for the unexpected.</p>
        </Reveal>
      </section>

      <section className="contact-panel">
        <div>
          <div className="section-kicker">Your people. Your story.</div>
          <h2 className="section-title">Let’s make the<br /><em>next moment yours.</em></h2>
        </div>
        <Link href="/contact" className="button-light">Work with Nishita <ArrowUpRight size={14} /></Link>
      </section>
    </main>
  );
}
