import { useEffect, useRef, useState } from "react";
import { gsap, prefersReducedMotion, ScrollTrigger } from "../utils/gsap";

export function RubyMark() {
  return (
    <svg
      className="ruby-mark"
      viewBox="0 0 36 32"
      aria-hidden="true"
      focusable="false"
    >
      <path fill="#a01e38" d="M7 2h22l7 9-18 20L0 11Z" />
      <path fill="#e36a7a" d="m7 2 4 9H0Z" />
      <path fill="#c63751" d="m7 2 11 1-7 8Z" />
      <path fill="#f3a1a8" d="m18 3 7 8H11Z" />
      <path fill="#6d122a" d="m29 2 7 9H25ZM0 11h11l7 20Z" />
      <path fill="#b52a44" d="M11 11h14l-7 20Z" />
    </svg>
  );
}

const items = [
  ["Home", "/"],
  ["Work", "/projects"],
  ["About", "/about"],
  ["Journal", "/blog"],
];

export function Nav({ path }: { path: string }) {
  const [open, setOpen] = useState(false);
  const mast = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = progressRef.current;
    if (!bar || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bar,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.15,
            invalidateOnRefresh: true,
          },
        },
      );
    }, mast);

    const raf = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => {
      cancelAnimationFrame(raf);
      ctx.revert();
    };
  }, [path]);

  useEffect(() => {
    if (!open) return;
    mast.current
      ?.querySelector<HTMLAnchorElement>(".nav-links a")
      ?.focus({ preventScroll: true });
    function dismiss(event: PointerEvent) {
      if (event.target instanceof Node && !mast.current?.contains(event.target))
        setOpen(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  return (
    <header
      className="mast"
      ref={mast}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <div className="frame nav-row">
        <a
          className="wordmark"
          href="#/"
          aria-label="Ruby Nguyen home"
          onClick={() => setOpen(false)}
        >
          <RubyMark />
          <span>Ruby Nguyen</span>
          <span className="wordmark-tag" aria-hidden="true">
            VOL. 01
          </span>
        </a>
        <nav
          className={open ? "nav-links expanded" : "nav-links"}
          id="main-links"
          aria-label="Main navigation"
        >
          {items.map(([label, route]) => (
            <a
              key={route}
              href={`#${route}`}
              aria-current={
                (route === "/" ? path === route : path.startsWith(route))
                  ? "page"
                  : undefined
              }
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>
        <a
          className="nav-contact"
          href="#/contact"
          aria-current={path === "/contact" ? "page" : undefined}
          onClick={() => setOpen(false)}
        >
          Get in touch
        </a>
        <button
          ref={toggle}
          className="menu-toggle"
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-controls="main-links"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span aria-hidden="true" />
          <span aria-hidden="true" />
        </button>
      </div>
      <div className="scroll-progress" ref={progressRef} aria-hidden="true" />
    </header>
  );
}
