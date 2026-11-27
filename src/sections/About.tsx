import { useEffect, useRef, useState, type CSSProperties } from "react";

import { aboutContent } from "../data/about";

/**
 * About / separate environment.

 */

/* ------------------------------------------------------------------ */
/* Lightweight deterministic particle field                            */
/* ------------------------------------------------------------------ */

interface Particle {
  id: number;
  /** horizontal position, % of viewport width */
  x: number;
  /** vertical offset above the horizon glow, px */
  bottomOffset: number;
  /** diameter, px */
  size: number;
  /** peak opacity, 0..1 */
  opacity: number;
  /** static subtle blur, px */
  blur: number;
  /** negative animation-delay for seamless staggering, seconds */
  delay: number;
  /** slight horizontal drift while rising, px */
  drift: number;
}

/** Deterministic PRNG (no Math.random at render; StrictMode-safe). */
function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Constant upward speed for every particle, seconds per loop. */
const PARTICLE_SPEED_S = 14;

function buildParticles(seed: number, count: number): Particle[] {
  const rand = mulberry32(seed);
  const particles: Particle[] = [];
  for (let i = 0; i < count; i++) {
    particles.push({
      id: i,
      x: 2 + rand() * 96,
      bottomOffset: -6 + rand() * 16,
      size: 1.4 + rand() * 3.2,
      opacity: 0.3 + rand() * 0.45,
      blur: rand() * 1.4,
      // stagger across the whole loop so emission feels continuous
      delay: -(rand() * PARTICLE_SPEED_S),
      drift: -12 + rand() * 24,
    });
  }
  return particles;
}

/** Sparse, subtle starfield as a static CSS background-image list. */
function buildStarfield(seed: number, count: number): string {
  const rand = mulberry32(seed);
  const layers: string[] = [];
  for (let i = 0; i < count; i++) {
    const x = (rand() * 100).toFixed(2);
    const y = (rand() * 100).toFixed(2);
    const size = (0.4 + rand() * 1.1).toFixed(2);
    const alpha = (0.1 + rand() * 0.4).toFixed(2);
    layers.push(
      `radial-gradient(${size}px ${size}px at ${x}% ${y}%, rgba(255,255,255,${alpha}), transparent 100%)`,
    );
  }
  return layers.join(", ");
}

const PARTICLES = buildParticles(0x5eed, 34);
const STARFIELD = buildStarfield(0xa11ce, 72);

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */

export function About() {
  const {
    name,
    eyebrow,
    headline,
    intro,
    education,
    journey,
    approach,
    exploring,
    closing,
    portrait,
  } = aboutContent;

  const [portraitFailed, setPortraitFailed] = useState(false);
  const showPortrait = portrait.src.length > 0 && !portraitFailed;

  // About is always mounted; when it is opened (#about -> :target) reset
  // its inner scroll so it always opens at the top. No motion involved.
  const scrollRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const resetScroll = () => {
      if (window.location.hash === "#about") {
        scrollRef.current?.scrollTo({ top: 0 });
      }
    };
    resetScroll();
    window.addEventListener("hashchange", resetScroll);
    return () => window.removeEventListener("hashchange", resetScroll);
  }, []);

  return (
    <section id="about" className="about" aria-labelledby="about-title">
      {/* Recreated planetary-horizon background. Decorative only. */}
      <div className="about__sky" aria-hidden="true">
        <div
          className="about__starfield"
          style={{ backgroundImage: STARFIELD }}
        />
        <div className="about__aura" />
        <div className="about__planet" />
        <div
          className="about__particles"
          style={{ "--p-speed": `${PARTICLE_SPEED_S}s` } as CSSProperties}
        >
          {PARTICLES.map((p) => (
            <span
              key={p.id}
              className="about-particle"
              style={
                {
                  "--p-x": `${p.x}%`,
                  "--p-bottom": `${p.bottomOffset}px`,
                  "--p-size": `${p.size}px`,
                  "--p-opacity": `${p.opacity}`,
                  "--p-blur": `${p.blur}px`,
                  "--p-delay": `${p.delay}s`,
                  "--p-drift": `${p.drift}px`,
                } as CSSProperties
              }
            />
          ))}
        </div>
      </div>

      <div className="about__scroll" ref={scrollRef}>
        <div className="about__content">
          <header className="about__header">
            <p className="about__eyebrow">{eyebrow}</p>
            <h1 id="about-title" className="about__headline">
              {headline.map((line, i) => (
                <span key={i} className="about__headline-line">
                  {line}
                </span>
              ))}
            </h1>
            <p className="about__name">{name}</p>
          </header>

          <div className="about__layout">
            <div className="about__main">
              <div className="about__intro">
                {intro.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              <section
                className="about__section"
                aria-labelledby="about-education"
              >
                <h2 id="about-education" className="about__section-title">
                  {education.title}
                </h2>
                <article className="about__education">
                  <p className="about__education-degree">{education.degree}</p>
                  <p className="about__education-institution">
                    {education.institution}
                  </p>
                  <p className="about__education-university">
                    {education.university}
                  </p>
                  <p className="about__education-dates">{education.dates}</p>
                  {education.note ? (
                    <p className="about__education-note">{education.note}</p>
                  ) : null}
                </article>
              </section>

              <section
                className="about__section"
                aria-labelledby="about-journey"
              >
                <h2 id="about-journey" className="about__section-title">
                  {journey.title}
                </h2>
                {journey.paragraphs.map((para, i) => (
                  <p key={i} className="about__prose">
                    {para}
                  </p>
                ))}
                {/* {journey.todo ? <p className="about__todo">{journey.todo}</p> : null} */}
              </section>

              <section
                className="about__section"
                aria-labelledby="about-approach"
              >
                <h2 id="about-approach" className="about__section-title">
                  {approach.title}
                </h2>
                {approach.paragraphs.map((para, i) => (
                  <p key={i} className="about__prose">
                    {para}
                  </p>
                ))}
                {/* {approach.todo ? <p className="about__todo">{approach.todo}</p> : null} */}
              </section>

              <section
                className="about__section"
                aria-labelledby="about-exploring"
              >
                <h2 id="about-exploring" className="about__section-title">
                  {exploring.title}
                </h2>
                {exploring.paragraphs.map((para, i) => (
                  <p key={i} className="about__prose">
                    {para}
                  </p>
                ))}
                {exploring.todo ? (
                  <p className="about__todo">{exploring.todo}</p>
                ) : null}
              </section>
            </div>

            {/* Portrait — right side; secondary to the text. */}
            <aside className="about__portrait-col" aria-label="Portrait">
              <figure className="about__portrait-figure">
                {showPortrait ? (
                  <img
                    className="about__portrait-img"
                    src={portrait.src}
                    alt={portrait.alt}
                    style={{ objectPosition: portrait.objectPosition }}
                    loading="eager"
                    decoding="async"
                    onError={() => setPortraitFailed(true)}
                  />
                ) : (
                  <div
                    className="about__portrait-fallback"
                    role="img"
                    aria-label={portrait.alt}
                  >
                    <span aria-hidden="true">{name}</span>
                  </div>
                )}
                {portrait.caption ? (
                  <figcaption className="about__portrait-caption">
                    {portrait.caption}
                  </figcaption>
                ) : null}
              </figure>
            </aside>
          </div>

          <blockquote className="about__closing">
            <p>{closing}</p>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
