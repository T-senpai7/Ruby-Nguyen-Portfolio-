import { CONTACT } from "../data/content";
import { RubyMark } from "./Nav";
export function Footer() {
  return (
    <footer className="site-footer">
      <div className="frame footer-inner">
        <div className="footer-brand">
          <a className="wordmark" href="#/">
            <RubyMark />
            Ruby Nguyen
          </a>
          <p>The Learning Journey</p>
        </div>
        <a className="footer-email" href={`mailto:${CONTACT.email}`}>
          {CONTACT.email}
        </a>
        <a href={CONTACT.instagram} target="_blank" rel="noreferrer">
          Instagram
        </a>
      </div>
    </footer>
  );
}
