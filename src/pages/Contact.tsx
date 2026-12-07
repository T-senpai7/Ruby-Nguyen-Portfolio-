import { useEffect, useRef, useState } from "react";
import { RubyMark } from "../components/Nav";
import { BIO, CONTACT } from "../data/content";
import { gsap, prefersReducedMotion } from "../utils/gsap";

export default function Contact() {
  const [message, setMessage] = useState("");
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".correspondence .page-title", {
        y: 26,
        opacity: 0,
        duration: 0.65,
      })
        .from(
          ".contact-card, .contact-aside",
          {
            y: 28,
            opacity: 0,
            duration: 0.7,
            stagger: 0.1,
            clearProps: "transform",
          },
          "-=0.4",
        )
        .from(
          ".socials a",
          {
            y: 16,
            opacity: 0,
            duration: 0.5,
            stagger: 0.08,
            clearProps: "transform",
          },
          "-=0.35",
        );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setMessage("Email address copied.");
    } catch {
      setMessage("Select the email address above to copy it.");
    }
  }

  return (
    <div className="contact-page" ref={rootRef}>
      <section className="frame inner-page correspondence">
        <h1 className="page-title">
          Get in <em>touch</em>
        </h1>
        <div className="contact-layout">
          <div className="contact-main">
            <div className="contact-card">
              <div className="contact-top">
                <p>{BIO.fullName}</p>
                <RubyMark />
              </div>
              <p className="eyebrow">Email</p>
              <a className="email" href={`mailto:${CONTACT.email}`}>
                {CONTACT.email}
              </a>
              <div className="contact-actions">
                <a className="button solid" href={`mailto:${CONTACT.email}`}>
                  Write an email
                </a>
                <button className="text-link" type="button" onClick={copy}>
                  Copy address
                </button>
              </div>
              <p aria-live="polite" className="copy-status">
                {message}
              </p>
            </div>
            <div className="socials">
              <a href={CONTACT.instagram} rel="noreferrer" target="_blank">
                Instagram <span>@pink_ruby0402 ↗</span>
              </a>
              <a href={CONTACT.facebook} rel="noreferrer" target="_blank">
                Facebook <span>Ngoc Nguyen ↗</span>
              </a>
            </div>
          </div>
          <aside className="contact-aside" aria-label="Availability details">
            <span className="contact-status-pill">✦ OPEN FOR COLLABS</span>
            <dl className="contact-meta">
              <div>
                <dt>BASED IN</dt>
                <dd>Melbourne / Ho Chi Minh City</dd>
              </div>
              <div>
                <dt>STUDYING</dt>
                <dd>Professional Communications, RMIT</dd>
              </div>
              <div>
                <dt>RESPONSE TIME</dt>
                <dd>Usually within 24 hours</dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>
    </div>
  );
}
