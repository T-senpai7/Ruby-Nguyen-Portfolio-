import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { POSTS, type Post } from "../data/content";
import { gsap, prefersReducedMotion } from "../utils/gsap";

export function BlogIndex() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".journal-index > .eyebrow, .journal-index .page-title", {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
      }).from(
        ".journal-story",
        {
          y: 26,
          opacity: 0,
          duration: 0.7,
          stagger: 0.1,
          clearProps: "transform",
        },
        "-=0.35",
      );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="frame inner-page journal-index" ref={rootRef}>
      <p className="eyebrow">The Learning Journey</p>
      <h1 className="page-title">
        Field <em>journal</em>
      </h1>
      {POSTS.map((post) => (
        <article key={post.slug} className="journal-story">
          <a href={`#/blog/${post.slug}`} aria-label={`Read ${post.title}`}>
            <img
              src={post.img}
              width="1440"
              height="1080"
              alt="Entrance to Dong Nai Children’s House"
            />
          </a>
          <div>
            <p className="smalltype">{post.date} · Photography</p>
            <h2>
              <a href={`#/blog/${post.slug}`}>{post.title}</a>
            </h2>
            <p>{post.excerpt}</p>
            <a className="text-link" href={`#/blog/${post.slug}`}>
              Read the story
            </a>
          </div>
        </article>
      ))}
    </section>
  );
}

function PhotoEssay({ photos }: { photos: Post["gallery"] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const photo = index === null ? null : photos[index];

  function openPhoto(i: number) {
    setIndex(i);
    dialog.current?.showModal();
  }

  function step(delta: number) {
    setIndex((current) =>
      current === null
        ? null
        : (current + delta + photos.length) % photos.length,
    );
  }

  function onKeyDown(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      step(event.key === "ArrowRight" ? 1 : -1);
    }
  }

  return (
    <section className="journal-gallery" aria-labelledby="gallery-heading">
      <div className="section-line">
        <h2 id="gallery-heading">
          Photo <em>essay</em>
        </h2>
        <span className="smalltype">{photos.length} photographs</span>
      </div>
      <div className="photo-essay">
        {photos.map((image, i) => (
          <button
            key={image.src}
            type="button"
            onClick={() => openPhoto(i)}
            aria-label={`Enlarge photo ${i + 1}. ${image.alt}`}
            aria-haspopup="dialog"
          >
            <img src={image.src} alt="" loading="lazy" />
            <span aria-hidden="true" className="enlarge-icon">
              +
            </span>
          </button>
        ))}
      </div>
      <dialog
        className="photo-dialog"
        ref={dialog}
        aria-label="Dong Nai Children’s House photographs"
        onKeyDown={onKeyDown}
        onClose={() => setIndex(null)}
      >
        <div className="viewer">
          <div className="viewer-top">
            <span className="smalltype">Dong Nai Children’s House</span>
            <button
              type="button"
              autoFocus
              onClick={() => dialog.current?.close()}
            >
              Close
            </button>
          </div>
          <div className="viewer-photo">
            {photo && <img src={photo.src} alt={photo.alt} />}
          </div>
          <div className="viewer-bottom">
            <p aria-live="polite" aria-atomic="true">
              {index !== null && (
                <>
                  <span className="smalltype">
                    {index + 1} / {photos.length}
                  </span>
                  {photo?.alt}
                </>
              )}
            </p>
            <div>
              <button type="button" onClick={() => step(-1)}>
                Previous
              </button>
              <button type="button" onClick={() => step(1)}>
                Next
              </button>
            </div>
          </div>
        </div>
      </dialog>
    </section>
  );
}

export function BlogPost({ post }: { post: Post }) {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".reading header > *", {
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.07,
      }).from(
        ".reading-cover",
        {
          y: 26,
          opacity: 0,
          duration: 0.75,
          clearProps: "transform",
        },
        "-=0.3",
      );

      gsap.from(".photo-essay button", {
        y: 22,
        opacity: 0,
        duration: 0.55,
        stagger: 0.05,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: ".photo-essay",
          start: "top 86%",
          once: true,
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, [post.slug]);

  return (
    <article className="frame inner-page reading" ref={rootRef}>
      <a className="text-link" href="#/blog">
        Journal
      </a>
      <header>
        <p className="smalltype">
          {post.date} · {post.read}
        </p>
        <h1>{post.title}</h1>
        <p>By {post.author}</p>
      </header>
      <img
        className="reading-cover"
        src={post.img}
        width="1440"
        height="1080"
        alt="Entrance to Dong Nai Children’s House"
      />
      <div className="reading-body">
        {post.body.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      {post.gallery.length > 0 && <PhotoEssay photos={post.gallery} />}
    </article>
  );
}
