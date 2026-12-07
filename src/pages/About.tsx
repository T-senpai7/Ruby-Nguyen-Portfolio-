import { useEffect, useRef } from "react";
import {
  BIO,
  EDUCATION,
  IMAGES,
  INTERESTS,
  PROJECTS,
  TOOLBOX,
} from "../data/content";
import { gsap, prefersReducedMotion } from "../utils/gsap";

export default function About() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".bio-grid figure", {
        y: 28,
        opacity: 0,
        duration: 0.8,
        clearProps: "transform",
      })
        .from(
          ".bio-grid .eyebrow",
          {
            y: 14,
            opacity: 0,
            duration: 0.5,
          },
          "-=0.55",
        )
        .from(
          ".bio-grid .page-title",
          {
            y: 30,
            opacity: 0,
            duration: 0.7,
            clearProps: "transform",
          },
          "-=0.4",
        )
        .from(
          ".bio-grid > div > p:not(.eyebrow), .about-links",
          {
            y: 18,
            opacity: 0,
            duration: 0.55,
            stagger: 0.08,
            clearProps: "transform",
          },
          "-=0.45",
        );

      gsap.utils.toArray<HTMLElement>(".resume-section").forEach((section) => {
        const heading = section.querySelector("h2");
        const items = section.querySelectorAll(
          ".profile-role, .school, .tool-row, .interest-card",
        );

        if (heading) {
          gsap.from(heading, {
            y: 22,
            opacity: 0,
            duration: 0.65,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 86%",
              once: true,
            },
          });
        }

        if (items.length > 0) {
          gsap.from(items, {
            y: 20,
            opacity: 0,
            duration: 0.6,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: section,
              start: "top 84%",
              once: true,
            },
          });
        }
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const scrollToInterests = () => {
    document
      .getElementById("my-interests")
      ?.scrollIntoView({
        behavior: prefersReducedMotion() ? "auto" : "smooth",
      });
  };

  return (
    <article className="frame inner-page about-page" ref={rootRef}>
      <div className="bio-grid">
        <figure>
          <img src={IMAGES.portrait} alt="Ruby Nguyen" />
          <figcaption className="smalltype">{BIO.fullName}</figcaption>
        </figure>
        <div>
          <p className="eyebrow">About me</p>
          <h1 className="page-title">
            Call me <em>Ruby.</em>
          </h1>
          <p className="intro-text">{BIO.intro}</p>
          <p>{BIO.approach}</p>
          <div className="about-links">
            <a className="text-link" href="#/contact">
              Get in touch
            </a>
            <a className="text-link" href="#/projects">
              Creative folio
            </a>
            <button
              type="button"
              className="text-link"
              onClick={scrollToInterests}
            >
              My interests
            </button>
          </div>
        </div>
      </div>
      <section className="resume-section">
        <h2>Internships</h2>
        <div>
          {PROJECTS.filter((project) => project.category === "Internship").map(
            (project) => (
              <a
                className="profile-role"
                key={project.slug}
                href={`#/projects/${project.slug}`}
              >
                <h3>{project.title}</h3>
                <p>{project.role}</p>
              </a>
            ),
          )}
        </div>
      </section>
      <section className="resume-section">
        <h2>Education</h2>
        <div>
          {[...EDUCATION].reverse().map((item) => (
            <div className="school" key={item.years}>
              <p className="smalltype">{item.years}</p>
              <h3>{item.school}</h3>
              <p>{item.title}</p>
              <ul>
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
      <section className="resume-section">
        <h2>Skills &amp; tools</h2>
        <div>
          {TOOLBOX.map((group) => (
            <div className="tool-row" key={group.group}>
              <strong>{group.group}</strong>
              <p>{group.items.join(" · ")}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="resume-section" id="my-interests">
        <h2>My interests</h2>
        <div className="interest-grid">
          {INTERESTS.map((item) => (
            <div className="interest-card" key={item.title}>
              <p className="smalltype">{item.tag}</p>
              <h3>{item.title}</h3>
              <p>{item.note}</p>
            </div>
          ))}
        </div>
      </section>
    </article>
  );
}
