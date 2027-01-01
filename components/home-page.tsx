
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowDown, ArrowUpRight, Instagram } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { VideoPlaceholder } from "@/components/video-placeholder";
import { siteData } from "@/lib/site-data";

export function HomePage() {
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlide((current) => (current + 1) % siteData.heroImages.length);
    }, 6200);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <main>
      {/* HERO */}
      <section className="hero" aria-label="Nitisha, anchor and event host">
        <div className="hero-image-wrap" aria-hidden="true">
          {siteData.heroImages.map((image, index) => (
            <Image
              key={image.src}
              src={image.src}
              alt={image.alt}
              fill
              priority={index === 0}
              quality={95}
              loading={index === 0 ? undefined : "eager"}
              sizes=" 100vw"
              className={`hero-image ${slide === index ? "active" : ""}`}
              style={{
                objectPosition:
                  index === 1
                    ? "center 32%"
                    : index === 2
                    ? "center 36%"
                    : "center 37%",
              }}
            />
          ))}
        </div>

        <div className="hero-content">
          <div className="eyebrow hero-enter hero-enter-1">
            The voice behind the moments
          </div>

          <h1 className="display hero-enter hero-enter-2">
            Every event.
            <br />
            <em>A story worth</em>
            <br />
            remembering.
          </h1>

          <p className="hero-copy hero-enter hero-enter-3">
            Bringing people together, setting the energy and turning
            gatherings into memories that stay long after the lights go down.
          </p>

          <div className="hero-actions hero-enter hero-enter-4">
            <Link href="/contact" className="button-dark button-gold">
              Book Nitisha <ArrowUpRight size={14} />
            </Link>

            <Link href="/#experiences" className="button-light">
              Explore experiences <ArrowDown size={13} />
            </Link>
          </div>
        </div>

        <div className="hero-index" aria-live="polite">
          <b>0{slide + 1}</b> / 0{siteData.heroImages.length}
        </div>
      </section>

      {/* MARQUEE */}
      <div className="marquee-shell">
        <p className="sr-only">
          Event categories: {siteData.marqueeCategories.join(", ")}
        </p>

        <div className="marquee-track" aria-hidden="true">
          {Array.from({ length: 4 }, (_, sequence) => (
            <div className="marquee-sequence" key={`sequence-${sequence}`}>
              {siteData.marqueeCategories.map((category, index) => (
                <div className="marquee-item" key={`${category}-${index}`}>
                  {category}
                  <span>✳</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* INTRO */}
      <section className="section intro-section">
        <div className="intro-grid">
          <Reveal>
            <div className="section-kicker">
              A little about the experience
            </div>

            <h2 className="section-title">
              Not just hosting.
              <br />
              <em>Creating a feeling.</em>
            </h2>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="intro-copy">
              A great event is more than a well-planned schedule. It is the
              laughter between moments, the energy in a room and the feeling
              that every guest belongs. That is where I come in: with warmth,
              spontaneity and a little magic.
            </p>

            <Link href="/about" className="button-dark">
              Get to know me <ArrowUpRight size={14} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* EVENT CATEGORIES */}
      <section className="section" id="experiences">
        <Reveal>
          <div className="section-kicker">
            The stages I bring to life
          </div>

          <h2 className="section-title">
            Every celebration
            <br />
            has its own <em>rhythm.</em>
          </h2>
        </Reveal>

        <div className="category-grid">
          {siteData.categories.map((category, index) => (
            <Reveal
              key={category.slug}
              className={`category-card-reveal category-card-reveal--${index + 1}`}
              delay={(index % 3) * 0.06}
            >
              <Link
                href={`/events/${category.slug}`}
                className="category-card"
              >
                <Image
                  src={category.image}
                  alt={category.imageAlt}
                  fill
                  sizes="(max-width: 760px) 48vw, 34vw"
                  className="category-photo"
                />

                <span className="arrow" aria-hidden="true">
                  <ArrowUpRight size={16} />
                </span>

                <div className="category-card-inner">
                  <small>Experience / 0{index + 1}</small>
                  <h3>{category.title}</h3>
                  <p>{category.description}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ABOUT BAND */}
      <section className="section about-band">
        <Reveal className="about-band-image">
          <Image
            src="/images/nitisha-hero-1.webp"
            alt="Nitisha, bringing her warmth and energy to the stage"
            fill
            sizes="(max-width: 760px) 88vw, 45vw"
          />
        </Reveal>

        <Reveal className="about-copy" delay={0.1}>
          <div className="section-kicker">
            The person behind the mic
          </div>

          <h2 className="section-title">
            A voice that brings
            <br />
            <em>the room together.</em>
          </h2>

          <p>
            From elegant corporate evenings to full-of-life wedding
            celebrations, I believe every audience deserves a host who can
            read the room, connect with people and make the moments feel
            effortless.
          </p>

          <div className="stat-row">
            <div className="stat">
              <strong>One</strong>
              <span>Thoughtful host</span>
            </div>

            <div className="stat">
              <strong>Every</strong>
              <span>Moment matters</span>
            </div>
          </div>

          <Link
            href="/about"
            className="button-light"
            style={{ marginTop: 25 }}
          >
            More about Nitisha <ArrowUpRight size={14} />
          </Link>
        </Reveal>
      </section>

      {/* SHOWREEL */}
      <section className="section" id="showreel">
        <Reveal className="showreel-heading">
          <div>
            <div className="section-kicker">
              A glimpse of the energy
            </div>

            <h2 className="section-title">
              The moments speak
              <br />
              <em>for themselves.</em>
            </h2>
          </div>
        </Reveal>

        <div className="video-grid">
          <Reveal>
            <VideoPlaceholder
              title="Nitisha · Showreel"
              image={siteData.videoPoster}
              videoUrl={siteData.showreelUrl}
            />
          </Reveal>

          <Reveal delay={0.1}>
            <VideoPlaceholder
              title="On stage · Behind the moments"
              image="/images/event-corporate-placeholder.jpg"
            />
          </Reveal>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section" id="testimonials">
        <Reveal>
          <div className="section-kicker">
            Kind words, lasting memories
          </div>

          <h2 className="section-title">
            The sweetest part
            <br />
            is hearing it <em>after.</em>
          </h2>
        </Reveal>

        <div className="testimonial-grid">
          {siteData.testimonials.map((testimonial, index) => (
            <Reveal key={testimonial.event} delay={index * 0.08}>
              <article className="testimonial">
                <p>{testimonial.quote}</p>

                <div className="testimonial-foot">
                  <div className="testimonial-person">
                    {testimonial.name}
                    <br />
                    <span>
                      <span>{testimonial.event}</span>
                    </span>
                  </div>

                  <span className="stars" aria-label="5 out of 5 stars">
                    ★★★★★
                  </span>
                </div>

                <Image
                  className="testimonial-portrait"
                  src={testimonial.image}
                  alt={`Placeholder portrait for ${testimonial.name}`}
                  width={72}
                  height={88}
                />
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* INSTAGRAM */}
      <section className="section instagram-band">
        <div>
          <div className="section-kicker">
            A little more behind the scenes
          </div>

          <h2>Follow along between the moments.</h2>
        </div>

        <a
          className="instagram-link"
          href={siteData.instagramUrl}
          target="_blank"
          rel="noreferrer"
        >
          <Instagram size={17} />
          {siteData.instagramHandle}
          <ArrowUpRight size={14} />
        </a>
      </section>

      {/* CONTACT */}
      <section className="contact-panel">
        <div>
          <div className="section-kicker">
            Have a date in mind?
          </div>

          <h2 className="section-title">
            Let’s make it
            <br />
            <em>one to remember.</em>
          </h2>
        </div>

        <Link href="/contact" className="button-light">
          Start a conversation <ArrowUpRight size={14} />
        </Link>
      </section>
    </main>
  );
}
