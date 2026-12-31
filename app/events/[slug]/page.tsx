import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { VideoPlaceholder } from "@/components/video-placeholder";
import { EventBackButton } from "@/components/event-back-button";
import { siteData } from "@/lib/site-data";

type EventPageProps = { params: Promise<{ slug: string }> };

function getEvent(slug: string) {
  return siteData.categories.find(category => category.slug === slug);
}

export function generateStaticParams() {
  return siteData.categories.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: EventPageProps): Promise<Metadata> {
  const { slug } = await params;
  const event = getEvent(slug);
  return event ? { title: event.title, description: event.introduction } : {};
}

export default async function EventPage({ params }: EventPageProps) {
  const { slug } = await params;
  const event = getEvent(slug);
  if (!event) notFound();

  const categoryIndex = siteData.categories.indexOf(event);

  return (
    <main>
      <section className={`event-hero event-hero--${event.slug.replace("-events", "").replace("-nights", "").replace("-carnival", "").replace("-emcee", "").replace("-celebrations", "")}`}>
        <div className="event-hero-copy">
          <EventBackButton />
          <div className="eyebrow">Nitisha · Experiences / 0{categoryIndex + 1}</div>
          <h1>{event.title}<br /><em>{event.accent}</em></h1>
          <p>{event.introduction}</p>
          <Link href="/contact" className="button-light" style={{ marginTop: 15 }}>Enquire about your event <ArrowUpRight size={14} /></Link>
        </div>
        <div className="event-hero-photo">
          <Image src={event.image} alt={event.imageAlt} fill priority sizes="(max-width: 760px) 88vw, 44vw" />
        </div>
      </section>

      <section className="section event-intro-grid">
        <Reveal>
          <div className="section-kicker">{event.shortTitle} · A closer look</div>
          <h2 className="section-title">{event.sectionTitle}</h2>
        </Reveal>
        <Reveal delay={.1}>
          <p className="body-copy">{event.detail}</p>
          <p className="body-copy">Every celebration has its own pace. The hosting is shaped around your people, your plans and the moments you want everyone to remember.</p>
        </Reveal>
      </section>

      <section className="section" style={{ paddingTop: 4 }}>
        <Reveal>
          <div className="section-kicker">Gallery · 0{categoryIndex + 1}</div>
          <h2 className="section-title">Scenes from the <em>celebration.</em></h2>
        </Reveal>
        <div className={`gallery-grid gallery-grid--${categoryIndex + 1}`} style={{ marginTop: 31 }}>
          {event.gallery.map((image, index) => (
            <Reveal key={`${image}-${index}`} delay={index * .07} className="gallery-tile">
              <Image src={image} alt={`${event.title} event gallery placeholder ${index + 1}`} fill sizes="(max-width: 760px) 46vw, 30vw" />
              <span>{event.shortTitle} · Event photo placeholder / 0{index + 1}</span>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section" style={{ paddingTop: 8 }}>
        <Reveal>
          <div className="section-kicker">A little of the atmosphere</div>
          <h2 className="section-title">Hear the room <em>come alive.</em></h2>
        </Reveal>
        <div className="video-grid">
          <Reveal><VideoPlaceholder title={`${event.shortTitle} · Event film`} image={event.gallery[0]} videoUrl={event.videoUrl} /></Reveal>
          <Reveal delay={.1}><VideoPlaceholder title="Nitisha · On stage" image={siteData.videoPoster} /></Reveal>
        </div>
      </section>

      <section className="contact-panel">
        <div>
          <div className="section-kicker">{event.bookingPrompt}</div>
          <h2 className="section-title">Let’s make it<br /><em>feel like yours.</em></h2>
        </div>
        <Link href="/contact" className="button-light">Tell me about your event <ArrowUpRight size={14} /></Link>
      </section>

      <div className="section" style={{ paddingTop: 28, paddingBottom: 28 }}>
        <Link href="/#experiences" className="back-link"><ArrowLeft size={14} /> Back to all experiences</Link>
      </div>
    </main>
  );
}
