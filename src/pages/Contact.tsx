import { useState } from "react";
import { RubyMark } from "../components/Nav";
import { BIO, CONTACT } from "../data/content";

export default function Contact() {
  const [message, setMessage] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setMessage("Email address copied.");
    } catch {
      setMessage("Select the email address above to copy it.");
    }
  }

  return (
    <div className="contact-page">
      <section className="frame inner-page correspondence">
        <h1 className="page-title">
          Get in <em>touch</em>
        </h1>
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
            Instagram <span>@pink_ruby0402</span>
          </a>
          <a href={CONTACT.facebook} rel="noreferrer" target="_blank">
            Facebook <span>Ngoc Nguyen</span>
          </a>
        </div>
      </section>
    </div>
  );
}
