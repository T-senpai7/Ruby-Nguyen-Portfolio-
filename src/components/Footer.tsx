import { useEffect, useRef } from "react";
import { BIO, CONTACT, PROJECTS } from "../data/content";
import { gsap, prefersReducedMotion } from "../utils/gsap";

const MARQUEE_ITEMS = [
  "THANKS FOR SCROLLING",
  "SEE YOU SOON",
  "STAY CURIOUS",
  "THE LEARNING JOURNEY",
];

function Barcode() {
  const bars = [
    2, 1, 3, 1, 2, 2, 1, 1, 3, 2, 1, 2, 1, 3, 1, 1, 2, 2, 1, 3, 1, 2, 1, 2, 1,
    3, 2, 1,
  ];
  let x = 0;
  return (
    <div className="footer-barcode" aria-hidden="true">
      <svg viewBox="0 0 112 28" width="118" height="30">
        <rect width="112" height="28" fill="#f9f7f2" rx="1" />
        <g transform="translate(6, 3)">
          {bars.map((w, i) => {
            const rectX = x;
            x += w + (i % 2 === 0 ? 1.5 : 2);
            return i % 2 === 0 ? (
              <rect
                key={i}
                x={rectX}
                y={0}
                width={w}
                height={22}
                fill="#181615"
              />
            ) : null;
          })}
        </g>
      </svg>
      <span className="barcode-code">893402·RUBY·90</span>
    </div>
  );
}

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const marqueeTween = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    const el = footerRef.current;
    const track = trackRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      if (track) {
        marqueeTween.current = gsap.to(track, {
          xPercent: -50,
          repeat: -1,
          ease: "none",
          duration: 24,
        });
      }

      gsap.from(".footer-col", {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: ".footer-grid",
          start: "top 88%",
          once: true,
        },
      });

      gsap.from(".footer-bottom", {
        y: 16,
        opacity: 0,
        duration: 0.55,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".footer-bottom",
          start: "top 95%",
          once: true,
        },
      });
    }, footerRef);

    return () => {
      marqueeTween.current = null;
      ctx.revert();
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  };

  return (
    <footer className="site-footer" ref={footerRef}>
      <div
        className="footer-marquee"
        aria-hidden="true"
        onMouseEnter={() => marqueeTween.current?.pause()}
        onMouseLeave={() => marqueeTween.current?.resume()}
      >
        <div className="footer-marquee-track" ref={trackRef}>
          {[0, 1].map((dup) => (
            <div className="footer-marquee-group" key={dup}>
              {MARQUEE_ITEMS.map((text, idx) => (
                <span className="marquee-item" key={`${dup}-${text}`}>
                  <span
                    className={
                      idx % 2 === 0 ? "sparkle-lime" : "sparkle-pink"
                    }
                  >
                    ✦
                  </span>
                  <span>{text}</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="frame footer-body">
        <div className="footer-grid">
          <div className="footer-col footer-brand-col">
            <p className="footer-eyebrow">VOL. 01 — THE LEARNING JOURNEY</p>
            <a className="footer-logo" href="#/">
              <img
                className="footer-mark"
                src="./images/Logo/logo%204.png"
                alt=""
                aria-hidden="true"
              />
              <span>
                Ruby <em>Nguyen</em>
              </span>
              <span className="sparkle-pink" aria-hidden="true">
                ✦
              </span>
            </a>
            <p className="footer-bio">
              {BIO.fullName} — content creator &amp; Professional Communications
              student, RMIT University.
            </p>
            <Barcode />
          </div>

          <div className="footer-col">
            <h2 className="footer-heading">SITEMAP</h2>
            <ul className="footer-list">
              <li>
                <a href="#/">— Home</a>
              </li>
              <li>
                <a href="#/about">— About</a>
              </li>
              <li>
                <a href="#/projects">— Projects</a>
              </li>
              <li>
                <a href="#/blog">— Journal</a>
              </li>
              <li>
                <a href="#/contact">— Contact</a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h2 className="footer-heading">ELSEWHERE</h2>
            <ul className="footer-list">
              <li>
                <a
                  href={CONTACT.instagram}
                  target="_blank"
                  rel="noreferrer"
                >
                  Instagram ↗
                </a>
              </li>
              <li>
                <a
                  href={CONTACT.facebook}
                  target="_blank"
                  rel="noreferrer"
                >
                  Facebook ↗
                </a>
              </li>
              <li>
                <a href={`mailto:${CONTACT.email}`}>Email Ruby ↗</a>
              </li>
              <li className="footer-count">
                {PROJECTS.length} projects indexed
              </li>
            </ul>
          </div>

          <div className="footer-col footer-colophon-col">
            <h2 className="footer-heading">COLOPHON</h2>
            <ul className="footer-colophon">
              <li>
                <span>Set in Barlow, Instrument &amp; IBM Mono</span>
              </li>
              <li>
                <span>Editorial rebuild, Y2K sprinkles</span>
              </li>
              <li>
                <span>Photos from the original site</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 RUBY NGUYEN ✦ NICE TO MEET YOU</p>
          <button
            type="button"
            className="back-to-top"
            onClick={scrollToTop}
          >
            BACK TO TOP ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
