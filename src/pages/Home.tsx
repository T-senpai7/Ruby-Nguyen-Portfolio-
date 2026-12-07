import { useEffect, useRef, useState } from "react";
import {
  BIO,
  CONTACT,
  FEATURED_PROJECTS,
  IMAGES,
  POSTS,
  PROJECTS,
} from "../data/content";
import { Reveal } from "../components/Reveal";
import { gsap, prefersReducedMotion } from "../utils/gsap";

function CoverPortrait() {
  return (
    <figure className="cover-portrait">
      <svg
        className="clip-defs"
        width="0"
        height="0"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <clipPath id="portrait-silhouette" clipPathUnits="objectBoundingBox">
            {/* The path follows the outline in Ruby’s original 3:4 photograph. */}
            <path
              transform="scale(.0022779043 .0017094017)"
              d="M234 81 C202 73 177 96 162 125 C148 150 144 178 148 211 C151 237 139 274 114 300 C100 303 77 306 62 316 C42 330 27 368 24 409 L50 419 C45 447 42 475 43 512 C44 545 39 559 41 585 L99 585 C96 572 99 553 103 533 C107 510 108 490 108 470 C111 486 112 504 116 520 C119 548 117 568 105 585 L315 585 C310 565 313 538 316 519 C321 496 331 473 337 448 C333 487 335 545 340 585 L393 585 C393 565 400 512 398 468 L395 431 L422 420 C422 389 415 363 398 341 C385 325 364 315 339 309 C329 285 320 266 320 238 C316 210 321 187 314 161 C310 141 299 117 282 98 C268 83 254 78 234 81 Z"
            />
          </clipPath>
        </defs>
      </svg>
      <div className="disc-position" aria-hidden="true">
        <div className="silver-disc" />
      </div>
      <img
        className="cover-r-logo"
        src="./images/Logo/logo%203.png"
        alt=""
        aria-hidden="true"
      />
      <img
        className="cover-photo"
        src={IMAGES.portrait}
        width="1149"
        height="1532"
        alt="Ruby Nguyen"
        fetchPriority="high"
      />
      <figcaption>{BIO.fullName}</figcaption>
    </figure>
  );
}

function Cover() {
  return (
    <section className="cover" aria-labelledby="cover-name">
      <div className="frame cover-inner">
        <div className="cover-heading">
          <p className="eyebrow">The Learning Journey</p>
          <h1 className="cover-name" id="cover-name">
            <span>Ruby</span> <em>Nguyen</em>
          </h1>
        </div>
        <div className="cover-intro">
          <p>
            <strong>Content creator</strong> working across radio, magazines and
            live events. Studying Professional Communications at RMIT.
          </p>
          <div className="cover-actions">
            <a className="button cover-button" href="#/projects">
              Explore my work
            </a>
            <a className="text-link" href={`mailto:${CONTACT.email}`}>
              Email Ruby
            </a>
          </div>
        </div>
        <CoverPortrait />
      </div>
    </section>
  );
}

function SelectedWork() {
  const [active, setActive] = useState(0);
  const selected = FEATURED_PROJECTS[active];
  if (!selected) return null;

  return (
    <section className="frame selected-work" aria-labelledby="selected-heading">
      <div className="section-line">
        <h2 id="selected-heading">
          Selected <em>work</em>
        </h2>
        <a className="text-link archive-link" href="#/projects">
          All {PROJECTS.length} projects
        </a>
      </div>
      <div className="feature-spread">
        <Reveal className="feature-preview">
          <figure>
            <a
              className="feature-plate reveal-photo"
              href={`#/projects/${selected.slug}`}
              aria-label={`View ${selected.title}`}
            >
              {FEATURED_PROJECTS.map((project, index) => (
                <img
                  key={project.slug}
                  className={`feature-image crop-${project.slug} ${active === index ? "current" : ""}`}
                  src={project.img}
                  alt=""
                  loading="lazy"
                />
              ))}
            </a>
            <figcaption>{selected.homeCaption}</figcaption>
          </figure>
        </Reveal>
        <ul className="feature-list">
          {FEATURED_PROJECTS.map((project, index) => (
            <li key={project.slug}>
              <a
                className={`feature-row ${active === index ? "previewed" : ""}`}
                href={`#/projects/${project.slug}`}
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse") setActive(index);
                }}
                onFocus={() => setActive(index)}
              >
                <img
                  className={`feature-thumb crop-${project.slug}`}
                  alt=""
                  src={project.img}
                  loading="lazy"
                />
                <div className="feature-text">
                  <span className="eyebrow">{project.category}</span>
                  <h3>{project.title}</h3>
                  <p>{project.role}</p>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function Home() {
  const post = POSTS[0];
  const journalLink = `#/blog/${post.slug}`;
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      // Cover Hero entrance timeline
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".cover-heading .eyebrow", {
        y: 16,
        opacity: 0,
        duration: 0.55,
      })
        .from(
          ".cover-name > span",
          {
            y: 36,
            opacity: 0,
            duration: 0.7,
            clearProps: "transform",
          },
          "-=0.35",
        )
        .from(
          ".cover-name em",
          {
            y: 36,
            opacity: 0,
            duration: 0.75,
            clearProps: "transform",
          },
          "-=0.52",
        )
        .from(
          ".cover-intro p",
          {
            y: 18,
            opacity: 0,
            duration: 0.6,
          },
          "-=0.45",
        )
        .from(
          ".cover-actions",
          {
            y: 16,
            opacity: 0,
            duration: 0.55,
            clearProps: "transform",
          },
          "-=0.4",
        )
        .from(
          ".silver-disc",
          {
            scale: 0.86,
            rotation: -22,
            opacity: 0,
            duration: 0.9,
            ease: "power2.out",
          },
          0.12,
        )
        .from(
          ".cover-r-logo",
          {
            scale: 0.9,
            y: 18,
            opacity: 0,
            duration: 0.85,
            ease: "power2.out",
          },
          0.16,
        )
        .fromTo(
          ".cover-photo",
          { xPercent: -50, x: 0, y: 28, opacity: 0 },
          {
            xPercent: -50,
            x: 0,
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: "power3.out",
          },
          0.18,
        )
        .from(
          ".cover-portrait figcaption",
          {
            opacity: 0,
            y: 14,
            duration: 0.55,
          },
          "-=0.45",
        );

      // Cover ScrollTrigger parallax
      gsap.to(".silver-disc", {
        y: 36,
        rotation: 18,
        ease: "none",
        scrollTrigger: {
          trigger: ".cover",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(".cover-r-logo", {
        y: -22,
        rotation: 4,
        ease: "none",
        scrollTrigger: {
          trigger: ".cover",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.fromTo(
        ".cover-photo",
        { xPercent: -50, x: 0, y: 0 },
        {
          xPercent: -50,
          x: 0,
          y: -14,
          ease: "none",
          scrollTrigger: {
            trigger: ".cover",
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        },
      );

      // Who is Ruby section GSAP timeline + Y2K CD & wave parallax
      const whoTl = gsap.timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: {
          trigger: ".who-band",
          start: "top 82%",
          once: true,
        },
      });
      whoTl
        .from(".who-header", {
          y: 16,
          opacity: 0,
          duration: 0.55,
        })
        .from(
          ".who-sec",
          {
            scale: 0.85,
            opacity: 0,
            duration: 0.45,
            clearProps: "transform",
          },
          "-=0.4",
        )
        .from(
          ".who-title",
          {
            y: 28,
            opacity: 0,
            duration: 0.65,
            clearProps: "transform",
          },
          "-=0.35",
        )
        .from(
          ".who-quote",
          {
            y: 24,
            opacity: 0,
            duration: 0.65,
            clearProps: "transform",
          },
          "-=0.4",
        )
        .from(
          ".who-highlight",
          {
            opacity: 0.35,
            duration: 0.45,
          },
          "-=0.3",
        )
        .from(
          ".who-card",
          {
            y: 26,
            opacity: 0,
            duration: 0.7,
            clearProps: "transform",
          },
          "-=0.55",
        )
        .from(
          ".who-facts > div, .who-link",
          {
            y: 12,
            opacity: 0,
            duration: 0.45,
            stagger: 0.06,
            clearProps: "transform",
          },
          "-=0.4",
        );

      gsap.to(".who-cd-3", {
        rotation: 18,
        y: -14,
        ease: "none",
        scrollTrigger: {
          trigger: ".who-band",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(".who-wave-back", {
        xPercent: -4,
        ease: "none",
        scrollTrigger: {
          trigger: ".who-band",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(".who-cd-1", {
        rotation: 24,
        y: -18,
        ease: "none",
        scrollTrigger: {
          trigger: ".who-band",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(".who-cd-2", {
        rotation: -20,
        y: 22,
        ease: "none",
        scrollTrigger: {
          trigger: ".who-band",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(".who-star", {
        scale: 1.25,
        opacity: 0.9,
        duration: 1.8,
        stagger: 0.35,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // Selected Work reveals
      gsap.from(".selected-work .section-line", {
        y: 22,
        opacity: 0,
        duration: 0.65,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".selected-work",
          start: "top 86%",
          once: true,
        },
      });

      gsap.from(".feature-row", {
        y: 22,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: ".feature-list",
          start: "top 86%",
          once: true,
        },
      });

      // Journal Band reveals & opposing print parallax
      gsap.from(".journal-teaser > *", {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.09,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: ".journal-band",
          start: "top 84%",
          once: true,
        },
      });

      gsap.fromTo(
        ".large-print",
        { y: 12, rotation: -3 },
        {
          y: -16,
          rotation: -6,
          ease: "none",
          scrollTrigger: {
            trigger: ".journal-band",
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );

      gsap.fromTo(
        ".small-print",
        { y: -10, rotation: 5 },
        {
          y: 18,
          rotation: 9,
          ease: "none",
          scrollTrigger: {
            trigger: ".journal-band",
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
      // Loud CTA section reveal + CD spin
      gsap.from(".loud-cta-copy > *", {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.09,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: ".loud-cta",
          start: "top 86%",
          once: true,
        },
      });

      gsap.from(".loud-cta-disc", {
        scale: 0.84,
        opacity: 0,
        duration: 0.85,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: ".loud-cta",
          start: "top 86%",
          once: true,
        },
      });

      gsap.to(".cta-cd-spin", {
        rotation: 360,
        duration: 18,
        repeat: -1,
        ease: "none",
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef}>
      <Cover />
      <section className="who-band" aria-labelledby="who-heading">
        <div className="who-bg" aria-hidden="true">
          <div className="who-cd who-cd-1" />
          <div className="who-cd who-cd-2" />
          <div className="who-cd who-cd-3" />
          <span className="who-star who-star-1">✦</span>
          <span className="who-star who-star-2">✦</span>
          <span className="who-star who-star-3">✧</span>
          <span className="who-star who-star-4">✦</span>
        </div>
        <div className="frame who-inner">
          <div className="who-header">
            <div className="who-eyebrow">
              <span className="who-sec">SEC. 01</span>
              <span>THE SHORT VERSION</span>
            </div>
            <span className="who-stars-inline" aria-hidden="true">
              ✦ ✦ ✦
            </span>
          </div>
          <h2 className="who-title" id="who-heading">
            Who is <em>Ruby?</em>
          </h2>
          <div className="who-grid">
            <blockquote className="who-quote">
              “I always seek new inspiration from my surroundings, flexibly deal
              with pressure, and focus on understanding my{" "}
              <mark className="who-highlight">target audience</mark> — creative
              language, attractive images, and a lot of{" "}
              <em>experimenting</em>.”
            </blockquote>
            <aside className="who-card" aria-label="Quick profile">
              <dl className="who-facts">
                <div>
                  <dt>FULL NAME</dt>
                  <dd>{BIO.fullName}</dd>
                </div>
                <div>
                  <dt>ALIAS</dt>
                  <dd>Ruby ✦ (same meaning as my Vietnamese name)</dd>
                </div>
                <div>
                  <dt>MAJOR</dt>
                  <dd>Professional Communications</dd>
                </div>
                <div>
                  <dt>SCHOOL</dt>
                  <dd>RMIT University, 2023 – now</dd>
                </div>
              </dl>
              <a className="who-link" href="#/about">
                READ THE LONG VERSION ↗
              </a>
            </aside>
          </div>
        </div>
        <div className="who-wave" aria-hidden="true">
          <svg
            viewBox="0 0 1440 96"
            preserveAspectRatio="none"
            focusable="false"
          >
            <path
              className="who-wave-back"
              d="M0,48 C240,92 480,8 720,44 C960,80 1200,12 1440,52 L1440,96 L0,96 Z"
              fill="rgba(148, 28, 57, 0.08)"
            />
            <path
              d="M0,64 C280,18 520,94 820,46 C1060,8 1260,72 1440,36 L1440,96 L0,96 Z"
              fill="var(--paper)"
              stroke="rgba(148, 28, 57, 0.16)"
              strokeWidth="1.5"
            />
          </svg>
        </div>
      </section>
      <SelectedWork />
      <section
        className="journal-band"
        aria-labelledby="journal-feature-heading"
      >
        <div className="frame home-journal">
          <div className="journal-teaser">
            <p className="eyebrow">Journal / Photo essay</p>
            <h2 id="journal-feature-heading">
              Dong Nai
              <br />
              <em>Children’s House</em>
            </h2>
            <p>{post.excerpt}</p>
            <a className="text-link" href={journalLink}>
              Read the photo essay
            </a>
          </div>
          <Reveal className="journal-prints">
            <a
              className="reveal-photo print-pair"
              href={journalLink}
              aria-label={`Read ${post.title}`}
            >
              <img
                className="large-print"
                src={post.gallery[2].src}
                alt={post.gallery[2].alt}
                loading="lazy"
              />
              <img
                className="small-print"
                src={post.gallery[4].src}
                alt={post.gallery[4].alt}
                loading="lazy"
              />
            </a>
          </Reveal>
        </div>
      </section>
      <section className="loud-cta" aria-labelledby="loud-cta-heading">
        <div className="frame loud-cta-inner">
          <div className="loud-cta-copy">
            <div className="loud-eyebrow">
              <span className="loud-sec">SEC. 04</span>
              <span>NO COLD EMAILS, JUST HI</span>
            </div>
            <h2 className="loud-title" id="loud-cta-heading">
              LET’S MAKE
              <br />
              <em>something</em> LOUD{" "}
              <span className="loud-sparkle" aria-hidden="true">
                ✦
              </span>
            </h2>
            <div className="loud-actions">
              <a className="loud-button" href={`mailto:${CONTACT.email}`}>
                START THE CONVERSATION ↗
              </a>
              <span className="loud-badge">✦ REPLIES FAST ✦</span>
            </div>
          </div>
          <div className="loud-cta-disc" aria-hidden="true">
            <div className="cta-cd">
              <div className="cta-cd-spin">
                <svg
                  className="cta-cd-svg"
                  viewBox="0 0 200 200"
                  width="200"
                  height="200"
                >
                  <defs>
                    <path
                      id="cta-cd-ring"
                      d="M 100,100 m -74,0 a 74,74 0 1,1 148,0 a 74,74 0 1,1 -148,0"
                    />
                  </defs>
                  <text className="cta-cd-text">
                    <textPath href="#cta-cd-ring" startOffset="0%">
                      RUBY NGUYEN ✦ VOL. 01 ✦ MADE TO PLAY ✦
                    </textPath>
                  </text>
                </svg>
              </div>
              <span className="cta-cd-sparkle cta-cd-sparkle-1">✦</span>
              <span className="cta-cd-sparkle cta-cd-sparkle-2">✦</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
